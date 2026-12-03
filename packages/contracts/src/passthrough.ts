/**
 * REPASSE de telemetria crua (G1: gateway → Shell). Não é um Smart40Event.
 *
 * Usado para entregar à SPA o JSON da bancada no formato que as telas dos grupos já entendem:
 *  - G2: o JSON do nó "consolidar" do Node-RED (estacoes.<nome>.status);
 *  - G5: o bloco `estacoes.expedicao` (schemaVersion "1.0", proposta do G5).
 * A gateway NÃO traduz nem altera o conteúdo; o Shell publica `payload` como
 * `smart40:telemetria` (LEGACY_TELEMETRY_EVENT), que é o evento que a tela do G5 escuta.
 *
 * Isso não muda o contrato dos grupos: os eventos smart40:<type> continuam iguais.
 */
export const TELEMETRY_PASSTHROUGH = "telemetria.passthrough" as const;

export interface TelemetryPassthrough {
  kind: typeof TELEMETRY_PASSTHROUGH;
  /** De onde veio (ex.: "nodered/edge"). */
  source: string;
  /** Quando a gateway recebeu (ISO UTC). O horário da medição é o do próprio payload. */
  receivedAt: string;
  /** Objeto exatamente como a bancada enviou. */
  payload: Record<string, unknown>;
}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

export function isTelemetryPassthrough(v: unknown): v is TelemetryPassthrough {
  return isObj(v) && v.kind === TELEMETRY_PASSTHROUGH && typeof v.source === "string" && isObj(v.payload);
}

/** O bloco do G5 (`estacoes.expedicao` com schemaVersion) está presente? */
export function hasG5ExpeditionBlock(v: unknown): v is { estacoes: { expedicao: { schemaVersion: string } } } {
  if (!isObj(v) || !isObj(v.estacoes)) return false;
  const exp = v.estacoes.expedicao;
  return isObj(exp) && typeof exp.schemaVersion === "string";
}
