// Sobe tudo o que o G1 precisa no PC da BANCADA, num terminal só (Ctrl+C encerra tudo):
//
//   npm run bancada          → API Gateway em modo /edge (Node-RED do G2/G5 conecta nela)
//                              + servidor do G4 (gateway.cjs) + servidor do G3 (server.mjs)
//   npm run bancada -- --tela → também sobe a SPA local em :9000 (se a bancada estiver sem internet)
//
// A SPA publicada (https://smart40-planta.vercel.app) se conecta nessa gateway, no mesmo PC.
//
// Token do /edge: fica em packages/gateway/.env (NÃO vai para o GitHub, está no .gitignore).
// Se não existir, é gerado na primeira vez. Passe-o só no privado para o G2 e o G5.
// Comandos para a planta ficam DESLIGADOS (NODERED_FORWARD_COMMANDS=false), a não ser que o
// .env diga true — o que só deve acontecer com autorização do professor.
import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { networkInterfaces } from "node:os";
import { join } from "node:path";

const raiz = process.cwd();
const envPath = join(raiz, "packages", "gateway", ".env");
const comTela = process.argv.includes("--tela");

// ---- .env da gateway (só KEY=VALUE simples) ----
function lerEnv(path) {
  if (!existsSync(path)) return {};
  const out = {};
  for (const linha of readFileSync(path, "utf8").split(/\r?\n/)) {
    const m = linha.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return out;
}

const arquivoEnv = lerEnv(envPath);
let token = arquivoEnv.EDGE_TOKEN;
if (!token) {
  token = randomBytes(18).toString("base64url");
  const antes = existsSync(envPath) ? readFileSync(envPath, "utf8").replace(/^\s*EDGE_TOKEN\s*=.*$/m, "").trimEnd() : "# .env da API Gateway (bancada). NÃO comitar.";
  writeFileSync(envPath, `${antes}\nEDGE_TOKEN=${token}\n`);
  console.log(`\x1b[33mToken do /edge gerado e salvo em packages/gateway/.env\x1b[0m`);
}

const gatewayEnv = {
  ...arquivoEnv,
  SMART40_SOURCE: "nodered",
  NODERED_MODE: "edge",
  EDGE_TOKEN: token,
  NODERED_FORWARD_COMMANDS: arquivoEnv.NODERED_FORWARD_COMMANDS === "true" ? "true" : "false",
};

// ---- processos ----
const win = process.platform === "win32";
const procs = [["gateway", "\x1b[36m", "npm", ["run", "gateway"], raiz, gatewayEnv]];

const g4 = join(raiz, "grupos", "g4-estoque");
if (existsSync(join(g4, "gateway.cjs"))) procs.push(["G4     ", "\x1b[33m", "node", ["gateway.cjs"], g4, {}]);
else console.log("⚠️  G4: grupos/g4-estoque/gateway.cjs não encontrado (faça git pull).");

const g3 = join(raiz, "grupos", "g3-robo");
if (!existsSync(join(g3, "server.mjs"))) console.log("⚠️  G3: grupos/g3-robo/server.mjs não encontrado (faça git pull).");
else if (!existsSync(join(g3, "node_modules"))) {
  console.log("⚠️  G3: falta instalar. Rode uma vez:  cd grupos\\g3-robo  e  npm.cmd install  (depois rode de novo o npm run bancada).");
} else procs.push(["G3     ", "\x1b[32m", "node", ["server.mjs"], g3, {}]);

if (comTela) procs.push(["shell  ", "\x1b[35m", "npm", ["run", "dev"], raiz, {}]);

const children = procs.map(([name, color, cmd, args, cwd, extraEnv]) => {
  const env = { ...process.env, ...extraEnv };
  const p = win
    ? spawn(`${cmd} ${args.join(" ")}`, { cwd, stdio: ["ignore", "pipe", "pipe"], shell: true, env })
    : spawn(cmd, args, { cwd, stdio: ["ignore", "pipe", "pipe"], env });
  const out = (buf) =>
    buf.toString().split(/\r?\n/).filter(Boolean).forEach((l) => console.log(`${color}[${name}]\x1b[0m ${l}`));
  p.stdout.on("data", out);
  p.stderr.on("data", out);
  p.on("exit", (code) => console.log(`${color}[${name}]\x1b[0m encerrado (${code})`));
  return p;
});

// ---- o que passar para os grupos ----
const ips = Object.values(networkInterfaces())
  .flat()
  .filter((i) => i && i.family === "IPv4" && !i.internal)
  .map((i) => i.address);
const porta = arquivoEnv.PORT || "8090";
console.log("\n\x1b[1m===== BANCADA · G1 =====\x1b[0m");
console.log(`SPA:  https://smart40-planta.vercel.app${comTela ? "   (ou http://localhost:9000)" : ""}`);
console.log("Node-RED do G2 e do G5 → nó WebSocket (listen/connect to) em:");
for (const ip of ips.length ? ips : ["<IP deste PC>"]) console.log(`   ws://${ip}:${porta}/edge?token=${token}`);
console.log("(use o IP do Wi-Fi Smart 4.0 · passe o token só no privado)");
console.log(`Comandos para a planta: ${gatewayEnv.NODERED_FORWARD_COMMANDS === "true" ? "\x1b[31mLIGADOS\x1b[0m" : "desligados (só simulação)"}`);
console.log("Ctrl+C encerra tudo.\n");

const stop = () => {
  children.forEach((p) => p.kill("SIGINT"));
  setTimeout(() => process.exit(0), 500);
};
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
