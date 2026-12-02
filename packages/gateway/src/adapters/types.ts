/**
 * Contrato de um adaptador de fonte de dados (upstream).
 * Cada grupo/fonte real (IHM Siemens, Robô UR, QR, Expedição) vira UM adaptador
 * que converte o formato dele para Smart40Event. A SPA não percebe a troca.
 */
import type { CommandRequested, Smart40Event, TelemetryPassthrough } from "@smart40/contracts";
import type { WebSocket } from "ws";

export type UpstreamStatus = "CONNECTING" | "CONNECTED" | "DISCONNECTED";

export interface UpstreamAdapter {
  /** Nome para logs/health (ex.: "mock", "ihm-siemens"). */
  readonly name: string;
  readonly status: UpstreamStatus;
  /**
   * onEvent: eventos já no contrato. onPassthrough (opcional): bloco no formato próprio de um grupo,
   * repassado SEM alteração para a SPA (ex.: estacoes.expedicao do G5).
   */
  start(onEvent: (ev: Smart40Event) => void, onPassthrough?: (msg: TelemetryPassthrough) => void): void;
  stop(): void;
  /**
   * Repassa um comando JÁ VALIDADO pela gateway.
   * Retorna true se a fonte entende o comando; false = só registrado na interface.
   * Sprint 2: nenhum adaptador escreve em CLP/robô real.
   */
  sendCommand(cmd: CommandRequested): boolean;
  /** Opcional: aceita a conexão de uma fonte que liga NA gateway (rota /edge, ex.: Node-RED na bancada). */
  acceptEdge?(ws: WebSocket): void;
  /** Opcional: dados extras da fonte expostos em REST (ex.: estações e pedido atual do Node-RED). */
  details?(): Record<string, unknown>;
  /** Opcional: mensagem do ACK quando a fonte decide não repassar o comando. */
  notForwardedReason?(cmd: CommandRequested): string | null;
}
