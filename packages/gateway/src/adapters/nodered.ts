/**
 * Adaptador Node-RED — liga a API Gateway ao fluxo da bancada (CLPs S7 + Elipse).
 * Material de referência: "Fluxo Node-RED completo — material de apoio para o Grupo 1".
 *
 *   modo "client": gateway ──ws──► Node-RED  ws://<ip>:1880/ws   (gateway no notebook da bancada)
 *   modo "edge":   Node-RED ──ws──► gateway  wss://<gateway>/edge?token=EDGE_TOKEN  (gateway na nuvem)
 *
 * Nos dois modos o Node-RED publica a telemetria consolidada a cada 500 ms e recebe
 * comandos no formato { acao, origem } que o nó validarComando entende.
 */
import WebSocket from "ws";
import {
  hasG5ExpeditionBlock,
  makeEvent,
  TELEMETRY_PASSTHROUGH,
  type CommandRequested,
  type ModuleId,
  type Smart40Event,
  type TelemetryPassthrough,
} from "@smart40/contracts";
import type { UpstreamAdapter, UpstreamStatus } from "./types";
import { adaptNodeRedPayload, isNodeRedTelemetry, STATION_KEYS, type NodeRedTelemetry } from "./nodered-mapping";

export interface NodeRedAdapterOptions {
  mode: "client" | "edge";
  url: string;
  unitPrefix: string;
  forwardCommands: boolean;
  reconnectMs: number;
}

/** Comandos que o Trilho 3 do fluxo sabe rotear (switch "rotear comando"). */
const NODERED_ACTIONS = new Set(["START", "STOP", "RESET", "EMERGENCY_STOP"]);

const GROUP_OF: Record<ModuleId, number> = { shell: 1, ihm: 2, robot: 3, traceability: 4, expedition: 5 };

export class NodeRedAdapter implements UpstreamAdapter {
  readonly name = "nodered";
  status: UpstreamStatus = "DISCONNECTED";
  private ws: WebSocket | null = null;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private running = false;
  private onEvent: (ev: Smart40Event) => void = () => {};
  private onPassthrough: (msg: TelemetryPassthrough) => void = () => {};
  private last: NodeRedTelemetry | null = null;
  private lastAt: string | null = null;
  private pieces = new Map<string, "PENDING" | "APPROVED" | "REJECTED">();

  constructor(private opts: NodeRedAdapterOptions) {}

  start(onEvent: (ev: Smart40Event) => void, onPassthrough?: (msg: TelemetryPassthrough) => void): void {
    this.onEvent = onEvent;
    if (onPassthrough) this.onPassthrough = onPassthrough;
    this.running = true;
    if (this.opts.mode === "client") this.connect();
    else console.log("[gateway/nodered] modo edge: aguardando o Node-RED conectar em /edge");
  }

  stop(): void {
    this.running = false;
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
    this.ws?.removeAllListeners();
    this.ws?.close();
    this.ws = null;
    this.status = "DISCONNECTED";
  }

  /** Modo edge: a gateway entrega aqui o socket do Node-RED que conectou em /edge. */
  acceptEdge(ws: WebSocket): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) this.ws.close(4000, "substituído por nova conexão");
    this.bind(ws);
    this.status = "CONNECTED";
    console.log("[gateway/nodered] Node-RED conectado via /edge");
  }

  notForwardedReason(cmd: CommandRequested): string | null {
    if (!NODERED_ACTIONS.has(cmd.action) || cmd.target !== "MACHINE") return null;
    if (!this.opts.forwardCommands)
      return `${cmd.action} validado, mas NÃO enviado à bancada (NODERED_FORWARD_COMMANDS desligado — aguardando autorização OT).`;
    return null;
  }

  sendCommand(cmd: CommandRequested): boolean {
    if (!NODERED_ACTIONS.has(cmd.action) || cmd.target !== "MACHINE") return false;
    if (!this.opts.forwardCommands) return false; // segurança: o Trilho 3 escreve no CLP
    if (this.ws?.readyState !== WebSocket.OPEN) return false;
    this.ws.send(
      JSON.stringify({
        acao: cmd.action,
        origem: `${this.opts.unitPrefix}-grupo${GROUP_OF[cmd.originModule] ?? 1}`,
        commandId: cmd.commandId,
        timestamp: new Date().toISOString(),
        simulation: true,
      }),
    );
    return true;
  }

  /** Estações, esteira e pedido do Elipse (não cabem no contrato v0.1) → GET /api/plant/stations */
  details(): Record<string, unknown> {
    const t = this.last;
    return {
      source: "nodered",
      mode: this.opts.mode,
      upstream: this.status,
      commandsForwarded: this.opts.forwardCommands,
      lastTelemetryAt: this.lastAt,
      estacoes: t ? Object.fromEntries(STATION_KEYS.map((k) => [k, t.estacoes[k] ?? null])) : null,
      esteira: t ? { motorLigado: t.esteira?.motorLigado === true, pecaAtual: t.esteira?.pecaAtual ?? null } : null,
      pedidoAtual: t?.pedidoAtual ?? null,
    };
  }

  // ------------------------------------------------------------------ interno
  private connect(): void {
    if (!this.running) return;
    this.status = "CONNECTING";
    const ws = new WebSocket(this.opts.url);
    ws.on("open", () => {
      this.status = "CONNECTED";
      console.log(`[gateway/nodered] conectado em ${this.opts.url}`);
    });
    ws.on("error", (err) => console.warn(`[gateway/nodered] ${err.message}`));
    this.bind(ws);
  }

  private bind(ws: WebSocket): void {
    this.ws = ws;
    ws.on("message", (buf) => this.handle(buf.toString()));
    ws.on("close", () => {
      if (this.ws !== ws) return;
      this.ws = null;
      this.status = "DISCONNECTED";
      console.warn("[gateway/nodered] conexão com o Node-RED caiu");
      if (this.running && this.opts.mode === "client") this.timer = setTimeout(() => this.connect(), this.opts.reconnectMs);
    });
  }

  private handle(raw: string): void {
    let data: unknown;
    try {
      data = JSON.parse(raw);
    } catch {
      return;
    }
    // Repasse SEM alteração para a SPA (smart40:telemetria):
    //  - o JSON do nó "consolidar" do Node-RED inteiro → a tela do G2 lê estacoes.<nome>.status;
    //  - o bloco do G5 (estacoes.expedicao com schemaVersion) → a tela do G5.
    if (isNodeRedTelemetry(data) || hasG5ExpeditionBlock(data)) {
      this.onPassthrough({
        kind: TELEMETRY_PASSTHROUGH,
        source: `nodered/${this.opts.mode}`,
        receivedAt: new Date().toISOString(),
        payload: data as unknown as Record<string, unknown>,
      });
    }
    if (!isNodeRedTelemetry(data)) return; // ignora eco de comandos e mensagens desconhecidas
    this.last = data;
    this.lastAt = new Date().toISOString();

    const events = adaptNodeRedPayload(data);
    for (const ev of events) {
      if (ev.type === "traceability.piece-scanned") {
        const d = (ev as Smart40Event<"traceability.piece-scanned">).data;
        this.pieces.set(d.pieceId, d.result);
      }
      this.onEvent(ev);
    }

    // Contadores calculados pela gateway a partir das peças lidas (o fluxo ainda não lê contadores do CLP).
    const results = [...this.pieces.values()];
    this.onEvent(
      makeEvent(
        "expedition.metrics",
        {
          totalProduced: results.length,
          totalApproved: results.filter((r) => r === "APPROVED").length,
          totalRejected: results.filter((r) => r === "REJECTED").length,
          piecesPerMinute: null,
          outputQueueSize: null,
          activeOrders: data.pedidoAtual ? 1 : 0,
          oeePercentMock: null,
          isMock: true,
        },
        "gateway",
      ),
    );
  }
}
