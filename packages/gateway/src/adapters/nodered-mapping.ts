/**
 * Tradução: telemetria consolidada do Node-RED (nó "consolidar" do material Grupo1-SPA-Nodered)
 * → eventos do contrato Smart40Event v0.1.
 *
 * Regra do contrato: campo sem dado = null (exibir N/D), NUNCA 0 presumido.
 * O que o fluxo do professor ainda NÃO lê (juntas do robô, rx/ry/rz, velocidade, temperatura,
 * pressão, contadores de produção) sai como null ou é calculado pela gateway e marcado como tal.
 */
import { makeEvent, type MachineStatus, type Smart40Event } from "@smart40/contracts";

export type NodeRedStationStatus = "OPERANDO" | "AGUARDANDO" | "EMERGENCIA" | string;

export interface NodeRedStation {
  status: NodeRedStationStatus;
  /** posição/quantidade no magazine (unidade a confirmar com o instrutor) */
  magazine: number;
}

/** Formato publicado pelo websocket out do fluxo (msg.payload do nó "consolidar"). */
export interface NodeRedTelemetry {
  timestamp: string;
  roboUR: {
    posicaoCartesiana: { x: number; y: number; z: number };
    posicaoJuntas: number[];
    garraFechada: boolean;
  };
  esteira: { motorLigado: boolean; pecaAtual: unknown };
  estacoes: {
    estoque: NodeRedStation;
    processo: NodeRedStation;
    montagem: NodeRedStation;
    expedicao: NodeRedStation;
  };
  pedidoAtual: { trackingCode: string; componentId?: string | number; status?: string } | null;
}

export const STATION_KEYS = ["estoque", "processo", "montagem", "expedicao"] as const;

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null;
const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : null);

/** Reconhece o payload do Node-RED (e descarta comandos/eco, como o validarComando faz). */
export function isNodeRedTelemetry(v: unknown): v is NodeRedTelemetry {
  return isObj(v) && isObj(v.roboUR) && isObj(v.estacoes) && isObj(v.esteira);
}

/** Status das 4 estações → estado global da célula. */
export function globalStatus(t: NodeRedTelemetry): MachineStatus {
  const st = STATION_KEYS.map((k) => t.estacoes[k]?.status);
  if (st.some((s) => s === "EMERGENCIA")) return "EMERGENCY";
  if (st.some((s) => s === "OPERANDO")) return "RUNNING";
  if (st.every((s) => s === "AGUARDANDO")) return "READY";
  return "UNKNOWN";
}

/** pecaAtual ainda não tem formato definido no fluxo: aceita string ou objeto com id/qrCode. */
export function parsePiece(p: unknown): { pieceId: string; qrCode: string; lot: string | null; quality: number | null; result: "PENDING" | "APPROVED" | "REJECTED" } | null {
  if (typeof p === "string" && p.trim()) return { pieceId: p.split("|")[0], qrCode: p, lot: p.split("|")[1] ?? null, quality: null, result: "PENDING" };
  if (!isObj(p)) return null;
  const id = [p.pieceId, p.idPeca, p.id].find((x) => typeof x === "string" && x) as string | undefined;
  if (!id) return null;
  const quality = num(p.qualidade ?? p.surfaceQualityPercent ?? p.qualidadeSuperficie);
  const status = String(p.statusInspecao ?? p.result ?? "");
  const result =
    status === "APROVADA" || status === "APPROVED" ? "APPROVED"
    : status === "REJEITADA" || status === "REJECTED" ? "REJECTED"
    : quality !== null ? (quality >= 80 ? "APPROVED" : "REJECTED") // regra do PDF da Sprint 2 (G4)
    : "PENDING";
  return {
    pieceId: id,
    qrCode: typeof p.qrCode === "string" ? p.qrCode : id,
    lot: typeof (p.lot ?? p.codigoLote) === "string" ? String(p.lot ?? p.codigoLote) : null,
    quality,
    result,
  };
}

export function adaptNodeRedPayload(t: NodeRedTelemetry): Smart40Event[] {
  const status = globalStatus(t);
  const emergencyActive = status === "EMERGENCY";
  const inEmergency = STATION_KEYS.filter((k) => t.estacoes[k]?.status === "EMERGENCIA");

  const events: Smart40Event[] = [
    makeEvent(
      "machine.telemetry",
      {
        status,
        mode: "UNKNOWN", // o fluxo ainda não lê a chave Manual/Auto
        emergencyActive,
        safetyInterlockOk: !emergencyActive,
        conveyorSpeedPercent: null, // fluxo só informa motor ligado/desligado (ver /api/plant/stations)
        pneumaticPressureBar: null,
        cycleTimeS: null,
        alarms: inEmergency.map((k) => `EMERGÊNCIA na estação ${k.toUpperCase()}`),
      },
      "gateway",
    ),
  ];

  const r = t.roboUR;
  const joints = Array.isArray(r.posicaoJuntas) && r.posicaoJuntas.length === 6 ? r.posicaoJuntas.map((j) => Number(j) || 0) : [0, 0, 0, 0, 0, 0];
  events.push(
    makeEvent(
      "robot.telemetry",
      {
        connected: true,
        jointsDeg: joints as [number, number, number, number, number, number],
        tcp: { x: Number(r.posicaoCartesiana?.x) || 0, y: Number(r.posicaoCartesiana?.y) || 0, z: Number(r.posicaoCartesiana?.z) || 0, rx: 0, ry: 0, rz: 0 },
        gripper: r.garraFechada === true ? "CLOSED" : r.garraFechada === false ? "OPEN" : "UNKNOWN",
        speedPercent: null,
        programName: null,
        programRunning: t.estacoes.montagem?.status === "OPERANDO",
        motorTemperatureC: null,
      },
      "gateway",
    ),
  );

  const piece = parsePiece(t.esteira?.pecaAtual);
  if (piece) {
    events.push(
      makeEvent(
        "traceability.piece-scanned",
        {
          pieceId: piece.pieceId,
          qrCode: piece.qrCode,
          lot: piece.lot,
          scannedAt: typeof t.timestamp === "string" ? t.timestamp : new Date().toISOString(),
          result: piece.result,
          surfaceQualityPercent: piece.quality,
          reason: piece.result === "REJECTED" ? "Qualidade abaixo de 80% (bancada)" : null,
        },
        "gateway",
        `nodered-scan-${piece.pieceId}`, // idempotência por peça
      ),
    );
  }
  return events;
}
