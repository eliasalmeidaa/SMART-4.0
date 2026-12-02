// Sobe tudo para desenvolvimento num terminal só (Ctrl+C encerra tudo):
//   npm run dev:all       → mock do professor :8080 → API Gateway :8090 → SPA :9000
//   npm run dev:nodered   → simulador do Node-RED :1880 → API Gateway (fonte nodered) :8090 → SPA :9000
import { spawn } from "node:child_process";

const nodered = process.argv.includes("--nodered");

const procs = nodered
  ? [
      ["nodered", "\x1b[32m", ["run", "nodered:sim"], {}],
      // simulador não tem CLP: pode repassar comandos. Na bancada real, NODERED_FORWARD_COMMANDS fica desligado.
      ["gateway", "\x1b[36m", ["run", "gateway"], { SMART40_SOURCE: "nodered", NODERED_FORWARD_COMMANDS: "true" }],
      ["shell  ", "\x1b[35m", ["run", "dev"], {}],
    ]
  : [
      ["mock   ", "\x1b[33m", ["run", "mock"], {}],
      ["gateway", "\x1b[36m", ["run", "gateway"], {}],
      ["shell  ", "\x1b[35m", ["run", "dev"], {}],
    ];

const win = process.platform === "win32";
const children = procs.map(([name, color, args, extraEnv]) => {
  const p = win
    ? spawn(`npm ${args.join(" ")}`, { stdio: ["ignore", "pipe", "pipe"], shell: true, env: { ...process.env, ...extraEnv } })
    : spawn("npm", args, { stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, ...extraEnv } });
  const out = (buf) =>
    buf.toString().split(/\r?\n/).filter(Boolean).forEach((l) => console.log(`${color}[${name}]\x1b[0m ${l}`));
  p.stdout.on("data", out);
  p.stderr.on("data", out);
  p.on("exit", (code) => console.log(`${color}[${name}]\x1b[0m encerrado (${code})`));
  return p;
});
const stop = () => {
  children.forEach((p) => p.kill("SIGINT"));
  setTimeout(() => process.exit(0), 500);
};
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
