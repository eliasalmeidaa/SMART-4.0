/**
 * Entrada da API Gateway.  npm run gateway  →  http://localhost:8090
 *
 * Fonte padrão: mock_server_smart40.js (rode antes: npm run mock).
 * Quando os grupos entregarem as APIs reais, cada uma vira um adaptador em src/adapters/.
 */
import { config } from "./config";
import { createGateway } from "./server";
import { MockAdapter } from "./adapters/mock";
import { NodeRedAdapter } from "./adapters/nodered";
import { createG4Proxy, createGroupProxy } from "./g4-proxy";
import type { UpstreamAdapter } from "./adapters/types";

const adapters: Record<string, () => UpstreamAdapter> = {
  mock: () => new MockAdapter(config.mock),
  nodered: () => new NodeRedAdapter(config.nodered),
  // ihm: () => new IhmAdapter(...),            ← G2 (aguardando entrega)
  // robot: () => new RobotAdapter(...),        ← G3
  // G4 (Estação Estoque): repassado pela porta própria (g4-proxy.ts), não é um adaptador
  // expedition: () => new ExpeditionAdapter(...) ← G5
};

const make = adapters[config.source];
if (!make) {
  console.error(`[gateway] SMART40_SOURCE="${config.source}" não existe. Opções: ${Object.keys(adapters).join(", ")}`);
  process.exit(1);
}

function sourceInfo(): string {
  if (config.source === "mock") return `mock (${config.mock.url})`;
  if (config.source === "nodered") {
    const where = config.nodered.mode === "client" ? config.nodered.url : `Node-RED conecta em ws://localhost:${config.port}/edge?token=***`;
    return `nodered · modo ${config.nodered.mode} · ${where} · comandos p/ bancada: ${config.nodered.forwardCommands ? "LIGADOS ⚠️" : "desligados (dry-run)"}`;
  }
  return config.source;
}
if (config.source === "nodered" && config.nodered.mode === "edge" && !config.nodered.edgeToken) {
  console.error("[gateway] NODERED_MODE=edge exige EDGE_TOKEN definido.");
  process.exit(1);
}

const gw = createGateway(config, make());
const port = await gw.listen();

const g4 =
  config.g4.port > 0
    ? createG4Proxy({ ...config.g4, allowedOrigins: config.allowedOrigins, audit: (m) => console.log(`[gateway/audit] ${new Date().toISOString()} ${m}`) })
    : null;
const g4Port = g4 ? await g4.listen() : 0;

const g3 =
  config.g3.port > 0
    ? createGroupProxy({
        ...config.g3,
        allowedOrigins: config.allowedOrigins,
        label: "G3",
        titulo: "G3 (Robô UR)",
        comoIniciar:
          'No PC da bancada, na pasta <code>grupos/g3-robo</code>, rode <code>node server.mjs</code> (ligado ao Wi-Fi <b>Smart 4.0</b>).',
        descreverEscrita: (req) => {
          const url = req.url ?? "";
          if (req.method === "POST" && url.startsWith("/api/robo/comando")) {
            const acao = new URL(url, "http://x").searchParams.get("acao") ?? "?";
            return `COMANDO do robô UR: ${acao} (o servidor do G3 decide se executa)`;
          }
          return req.method !== "GET" && req.method !== "OPTIONS" && url.startsWith("/api/") ? `${req.method} ${url}` : null;
        },
        audit: (m) => console.log(`[gateway/audit] ${new Date().toISOString()} ${m}`),
      })
    : null;
const g3Port = g3 ? await g3.listen() : 0;


if (!config.jwt.secretFromEnv) {
  console.warn("[gateway] SMART40_JWT_SECRET não definido: usando segredo aleatório (tokens expiram ao reiniciar).");
}
console.log(`
================================================================
🛡  API GATEWAY SMART 4.0 — ${config.unitId}
================================================================
HTTP  http://localhost:${port}/api/health
WS    ws://localhost:${port}/ws?access_token=<JWT>
Login POST /api/auth/login  { "token": "aluno-token-grupo1" }
G3    http://localhost:${g3Port || "-"}  →  ${g3 ? config.g3.upstream : "desligado"} (Robô UR)
G4    http://localhost:${g4Port || "-"}  →  ${g4 ? config.g4.upstream : "desligado"} (Estação Estoque)
Fonte: ${sourceInfo()}
================================================================
`);

const shutdown = () => void Promise.all([gw.close(), g4?.close(), g3?.close()]).then(() => process.exit(0));
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
