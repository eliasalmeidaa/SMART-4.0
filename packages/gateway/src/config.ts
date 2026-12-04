/**
 * Configuração da API Gateway. TUDO que é sensível ou muda por unidade vem do
 * ambiente (.env do servidor) — nunca do bundle da SPA.
 */
import { randomBytes } from "node:crypto";

const env = process.env;
const list = (v: string | undefined, def: string[]) =>
  v ? v.split(",").map((s) => s.trim()).filter(Boolean) : def;

const jwtSecretFromEnv = env.SMART40_JWT_SECRET;

export const config = {
  port: Number(env.PORT ?? 8090),

  /** Unidade física (Sprint 2, seção 3.IV: isolar por unidade). */
  unitId: env.UNIT_ID ?? "UNIDADE-SP",

  jwt: {
    /** Sem SMART40_JWT_SECRET: segredo aleatório por execução (ok para aula, tokens morrem ao reiniciar). */
    secret: jwtSecretFromEnv ?? randomBytes(32).toString("hex"),
    secretFromEnv: Boolean(jwtSecretFromEnv),
    ttlSeconds: Number(env.SMART40_JWT_TTL_S ?? 8 * 3600),
  },

  /**
   * Tokens de sala de aula aceitos no login (POST /api/auth/login) e trocados por JWT.
   * São os mesmos do mock_server_smart40.js — não são credenciais reais.
   */
  classroomTokens: list(env.SMART40_CLASSROOM_TOKENS, [
    "smart40-token-2026",
    "aluno-token-grupo1",
    "aluno-token-grupo2",
    "aluno-token-grupo3",
    "aluno-token-grupo4",
    "aluno-token-grupo5",
  ]),

  /** Origens permitidas (CORS + handshake WS). localhost/127.0.0.1 sempre liberados em dev. */
  allowedOrigins: list(env.SMART40_ALLOWED_ORIGINS, ["http://localhost:9000", "https://smart40-planta.vercel.app", "https://smart40-shell.vercel.app"]),

  /**
   * Fonte de dados:
   *  "mock"    = mock_server_smart40.js do professor (Sprint 1)
   *  "nodered" = fluxo Node-RED da bancada (CLPs S7 + Elipse) — material "Grupo1-SPA-Nodered"
   */
  source: (env.SMART40_SOURCE ?? "mock") as "mock" | "nodered",

  mock: {
    url: env.MOCK_WS_URL ?? "ws://localhost:8080",
    /** Token do gateway no mock: fica SÓ no servidor. */
    token: env.MOCK_WS_TOKEN ?? "smart40-token-2026",
    reconnectMs: 1000,
  },

  nodered: {
    /**
     * "client": a gateway conecta no Node-RED (gateway no notebook, na mesma rede da bancada).
     * "edge":   o Node-RED conecta na gateway em /edge?token=... (gateway na nuvem/Render).
     */
    mode: (env.NODERED_MODE ?? "client") as "client" | "edge",
    url: env.NODERED_WS_URL ?? "ws://localhost:1880/ws",
    /** Obrigatório no modo "edge". Sem ele, /edge recusa qualquer conexão. */
    edgeToken: env.EDGE_TOKEN ?? "",
    /** Prefixo da origem que o validarComando do Node-RED aceita: "unidade1" → "unidade1-grupo2". */
    unitPrefix: env.NODERED_UNIT_PREFIX ?? "unidade1",
    /**
     * SEGURANÇA (runbook seção 8): por padrão a gateway NÃO repassa comandos ao Node-RED,
     * porque o Trilho 3 do fluxo escreve no CLP (s7 out). Só ligar com autorização OT.
     */
    forwardCommands: env.NODERED_FORWARD_COMMANDS === "true",
    reconnectMs: 2000,
  },

  /**
   * Porta do G4 (Estação Estoque, versão planta): a gateway do G1 repassa para o gateway do G4.
   * G4_PROXY_PORT=0 desliga.
   */
  g4: {
    port: Number(env.G4_PROXY_PORT ?? 8094),
    upstream: env.G4_UPSTREAM ?? "http://localhost:3000",
  },

  /**
   * Porta do G3 (Robô UR): a gateway do G1 repassa para o server.mjs do G3 (CLP Montagem + painel UR).
   * G3_PROXY_PORT=0 desliga.
   */
  g3: {
    port: Number(env.G3_PROXY_PORT ?? 8093),
    upstream: env.G3_UPSTREAM ?? "http://127.0.0.1:3001",
  },

  /** Limite de comandos por conexão/cliente (runbook seção 3: limitação de taxa). */
  commandRateLimit: { perSecond: Number(env.SMART40_CMD_RATE ?? 5) },

  /** Histórico de rastreabilidade mantido em memória (G4). */
  historyMax: Number(env.SMART40_HISTORY_MAX ?? 500),
};

export type GatewayConfig = typeof config;
