// @vitest-environment node
import { afterEach, describe, expect, it } from "vitest";
import WebSocket, { WebSocketServer } from "ws";
import { makeEvent, type CommandRequested, type Smart40Event } from "@smart40/contracts";
import { config } from "../src/config";
import { createGateway, type GatewayInstance } from "../src/server";
import { NodeRedAdapter } from "../src/adapters/nodered";
import { adaptNodeRedPayload, globalStatus, parsePiece, type NodeRedTelemetry } from "../src/adapters/nodered-mapping";

/** JSON igual ao publicado pelo nó "consolidar" do material do professor. */
const payload = (over: Partial<NodeRedTelemetry> = {}): NodeRedTelemetry => ({
  timestamp: new Date().toISOString(),
  roboUR: { posicaoCartesiana: { x: 350, y: -120, z: 215 }, posicaoJuntas: [0, 0, 0, 0, 0, 0], garraFechada: true },
  esteira: { motorLigado: true, pecaAtual: null },
  estacoes: {
    estoque: { status: "OPERANDO", magazine: 5 },
    processo: { status: "AGUARDANDO", magazine: 0 },
    montagem: { status: "OPERANDO", magazine: 2 },
    expedicao: { status: "AGUARDANDO", magazine: 0 },
  },
  pedidoAtual: { trackingCode: "TRK-1", componentId: 7, status: "EM_PRODUCAO" },
  ...over,
});

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

describe("tradução Node-RED → contrato", () => {
  it("status das estações vira estado global", () => {
    expect(globalStatus(payload())).toBe("RUNNING");
    const em = payload();
    em.estacoes.processo.status = "EMERGENCIA";
    expect(globalStatus(em)).toBe("EMERGENCY");
    const idle = payload();
    for (const k of ["estoque", "processo", "montagem", "expedicao"] as const) idle.estacoes[k].status = "AGUARDANDO";
    expect(globalStatus(idle)).toBe("READY");
  });

  it("gera machine/robot e não inventa dado que o fluxo não lê", () => {
    const [m, r] = adaptNodeRedPayload(payload()) as [Smart40Event<"machine.telemetry">, Smart40Event<"robot.telemetry">];
    expect(m.type).toBe("machine.telemetry");
    expect(m.data.conveyorSpeedPercent).toBeNull();
    expect(m.data.pneumaticPressureBar).toBeNull();
    expect(r.data.gripper).toBe("CLOSED");
    expect(r.data.tcp.x).toBe(350);
    expect(r.data.motorTemperatureC).toBeNull();
  });

  it("peça: aceita string ou objeto e aplica a regra ≥ 80%", () => {
    expect(parsePiece(null)).toBeNull();
    expect(parsePiece("PECA-9|LOTE-A")?.lot).toBe("LOTE-A");
    expect(parsePiece({ id: "P1", qualidade: 92 })?.result).toBe("APPROVED");
    expect(parsePiece({ id: "P2", qualidade: 70 })?.result).toBe("REJECTED");
    const evs = adaptNodeRedPayload(payload({ esteira: { motorLigado: true, pecaAtual: { id: "P3", qualidade: 90 } } }));
    expect(evs.find((e) => e.type === "traceability.piece-scanned")?.eventId).toBe("nodered-scan-P3");
  });
});

describe("NodeRedAdapter na gateway", () => {
  let gw: GatewayInstance | null = null;
  let fake: WebSocketServer | null = null;
  afterEach(async () => {
    await gw?.close();
    await new Promise<void>((r) => (fake ? fake.close(() => r()) : r()));
    gw = null;
    fake = null;
  });

  async function loginWs(port: number) {
    const r = await fetch(`http://127.0.0.1:${port}/api/auth/login`, { method: "POST", body: JSON.stringify({ token: "aluno-token-grupo2" }) });
    const { accessToken } = (await r.json()) as { accessToken: string };
    const ws = new WebSocket(`ws://127.0.0.1:${port}/ws?access_token=${accessToken}`);
    const msgs: Smart40Event[] = [];
    ws.on("message", (b) => msgs.push(JSON.parse(b.toString())));
    await new Promise((res) => ws.on("open", res));
    return { ws, msgs, accessToken };
  }

  it("modo client: lê o Node-RED e, por segurança, NÃO repassa comando sem autorização", async () => {
    fake = new WebSocketServer({ port: 0, path: "/ws" });
    const received: string[] = [];
    fake.on("connection", (s) => {
      s.on("message", (b) => received.push(b.toString()));
      s.send(JSON.stringify(payload({ esteira: { motorLigado: true, pecaAtual: { id: "PECA-1", qualidade: 95 } } })));
    });
    const url = `ws://127.0.0.1:${(fake.address() as { port: number }).port}/ws`;
    const adapter = new NodeRedAdapter({ ...config.nodered, mode: "client", url, forwardCommands: false });
    gw = createGateway({ ...config, source: "nodered" }, adapter);
    const port = await gw.listen(0);
    await wait(150);
    const { ws, msgs, accessToken } = await loginWs(port);
    await wait(50);
    expect(msgs.some((m) => m.type === "machine.telemetry")).toBe(true);
    expect(gw.store.getHistory()[0].pieceId).toBe("PECA-1");

    ws.send(JSON.stringify(makeEvent("command.requested", { commandId: "c1", target: "MACHINE", action: "START", originModule: "ihm", simulation: true } as CommandRequested, "ui")));
    await wait(100);
    ws.close();
    const ack = msgs.find((m) => m.type === "command.ack") as Smart40Event<"command.ack">;
    expect(ack.data.status).toBe("SIMULATED");
    expect(ack.data.message).toMatch(/NÃO enviado à bancada/);
    expect(received).toHaveLength(0);

    const st = await fetch(`http://127.0.0.1:${port}/api/plant/stations`, { headers: { Authorization: `Bearer ${accessToken}` } });
    const body = (await st.json()) as { estacoes: { estoque: { status: string } }; pedidoAtual: { trackingCode: string } };
    expect(body.estacoes.estoque.status).toBe("OPERANDO");
    expect(body.pedidoAtual.trackingCode).toBe("TRK-1");
  });

  it("modo edge: Node-RED conecta em /edge com token e recebe { acao, origem } quando autorizado", async () => {
    const adapter = new NodeRedAdapter({ ...config.nodered, mode: "edge", forwardCommands: true });
    gw = createGateway({ ...config, source: "nodered", nodered: { ...config.nodered, mode: "edge", edgeToken: "edge-123", forwardCommands: true } }, adapter);
    const port = await gw.listen(0);

    const bad = new WebSocket(`ws://127.0.0.1:${port}/edge?token=errado`);
    await new Promise((res) => bad.on("error", res));

    const edge = new WebSocket(`ws://127.0.0.1:${port}/edge?token=edge-123`);
    const toBancada: { acao: string; origem: string }[] = [];
    edge.on("message", (b) => toBancada.push(JSON.parse(b.toString())));
    await new Promise((res) => edge.on("open", res));
    edge.send(JSON.stringify(payload()));
    await wait(50);

    const { ws, msgs } = await loginWs(port);
    ws.send(JSON.stringify({ commandId: "c2", target: "MACHINE", action: "EMERGENCY_STOP", originModule: "ihm", simulation: true }));
    await wait(100);
    ws.close();
    edge.close();
    expect(toBancada[0]).toMatchObject({ acao: "EMERGENCY_STOP", origem: "unidade1-grupo2" });
    expect((msgs.find((m) => m.type === "command.ack") as Smart40Event<"command.ack">).data.status).toBe("SIMULATED");
  });
});

describe("repasse do bloco do G5 (estacoes.expedicao)", () => {
  it("chega pela /edge e vai para a SPA EXATAMENTE como veio, inclusive para quem conecta depois", async () => {
    const adapter = new NodeRedAdapter({ ...config.nodered, mode: "edge" });
    const gw = createGateway({ ...config, source: "nodered", nodered: { ...config.nodered, mode: "edge", edgeToken: "edge-g5" } }, adapter);
    const port = await gw.listen(0);
    try {
      const g5 = {
        origin: "medido",
        timestamp: new Date().toISOString(),
        estacoes: { expedicao: { schemaVersion: "1.0", unitId: "FIXTURE-N2", assetId: "EXPEDICAO", ocupacao: Array(12).fill(null), eventos: [] } },
      };
      const edge = new WebSocket(`ws://127.0.0.1:${port}/edge?token=edge-g5`);
      await new Promise((res) => edge.on("open", res));

      const r = await fetch(`http://127.0.0.1:${port}/api/auth/login`, { method: "POST", body: JSON.stringify({ token: "aluno-token-grupo1" }) });
      const { accessToken } = (await r.json()) as { accessToken: string };
      const ws1 = new WebSocket(`ws://127.0.0.1:${port}/ws?access_token=${accessToken}`);
      const got1: unknown[] = [];
      ws1.on("message", (b) => got1.push(JSON.parse(b.toString())));
      await new Promise((res) => ws1.on("open", res));

      edge.send(JSON.stringify(g5));
      await wait(80);
      const pt = got1.find((m) => (m as { kind?: string }).kind === "telemetria.passthrough") as { payload: unknown; source: string };
      expect(pt.payload).toEqual(g5); // sem nenhuma alteração
      expect(pt.source).toBe("nodered/edge");

      // cliente que conecta depois recebe o último bloco
      const ws2 = new WebSocket(`ws://127.0.0.1:${port}/ws?access_token=${accessToken}`);
      const got2: unknown[] = [];
      ws2.on("message", (b) => got2.push(JSON.parse(b.toString())));
      await new Promise((res) => ws2.on("open", res));
      await wait(50);
      expect((got2.find((m) => (m as { kind?: string }).kind === "telemetria.passthrough") as { payload: unknown }).payload).toEqual(g5);
      ws1.close();
      ws2.close();
      edge.close();
    } finally {
      await gw.close();
    }
  });
});

describe("repasse do JSON do Node-RED (G2)", () => {
  it("o JSON do nó consolidar vai inteiro para a SPA, além dos eventos do contrato", async () => {
    const adapter = new NodeRedAdapter({ ...config.nodered, mode: "edge" });
    const gw = createGateway({ ...config, source: "nodered", nodered: { ...config.nodered, mode: "edge", edgeToken: "edge-g2" } }, adapter);
    const port = await gw.listen(0);
    try {
      const edge = new WebSocket(`ws://127.0.0.1:${port}/edge?token=edge-g2`);
      await new Promise((res) => edge.on("open", res));
      const r = await fetch(`http://127.0.0.1:${port}/api/auth/login`, { method: "POST", body: JSON.stringify({ token: "aluno-token-grupo2" }) });
      const { accessToken } = (await r.json()) as { accessToken: string };
      const ws = new WebSocket(`ws://127.0.0.1:${port}/ws?access_token=${accessToken}`);
      const got: { kind?: string; type?: string; payload?: unknown }[] = [];
      ws.on("message", (b) => got.push(JSON.parse(b.toString())));
      await new Promise((res) => ws.on("open", res));
      const nr = payload();
      edge.send(JSON.stringify(nr));
      await wait(80);
      expect(got.find((m) => m.kind === "telemetria.passthrough")?.payload).toEqual(nr);
      expect(got.some((m) => m.type === "machine.telemetry")).toBe(true);
      ws.close();
      edge.close();
    } finally {
      await gw.close();
    }
  });
});
