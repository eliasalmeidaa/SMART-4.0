// Atualiza na SPA a tela do Grupo 2 (IHM Siemens), já compilada pelo próprio G2.
//
//   npm run g2:sync
//
// 1. Roda o build de integração do G2 (grupos/g2-ihm → `npm run integracao` → dist-integracao/).
// 2. Copia painel-ihm.js e painel-ihm.css para apps/shell/public/g2/ihm/, que vai no build da SPA.
//
// O código do G2 não é alterado. O módulo traz o React 19 do G2, isolado do React 18 do Shell.
import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const g2 = join(root, "grupos", "g2-ihm");
const out = join(g2, "dist-integracao");
const dest = join(root, "apps", "shell", "public", "g2", "ihm");
const run = (cmd, cwd) => execSync(cmd, { cwd, stdio: "inherit", shell: true });
const npm = process.platform === "win32" ? "npm.cmd" : "npm";

if (!process.argv.includes("--skip-build")) {
  if (!existsSync(join(g2, "node_modules"))) run(`${npm} ci`, g2);
  run(`${npm} run integracao`, g2);
}

for (const f of ["painel-ihm.js", "painel-ihm.css"]) {
  if (!existsSync(join(out, f))) {
    console.error(`✗ grupos/g2-ihm/dist-integracao/${f} não existe. Rode sem --skip-build.`);
    process.exit(1);
  }
}

rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });
cpSync(join(out, "painel-ihm.js"), join(dest, "painel-ihm.js"));
cpSync(join(out, "painel-ihm.css"), join(dest, "painel-ihm.css"));

let origem = "desconhecida";
try {
  origem = readFileSync(join(g2, "ORIGEM-G1.txt"), "utf8").split("\n").find((l) => l.startsWith("Commit")) ?? origem;
} catch {}
writeFileSync(
  join(dest, "VERSAO.txt"),
  `Tela do Grupo 2 (gerada por npm run g2:sync a partir de grupos/g2-ihm)\n${origem}\ngerado em: ${new Date().toISOString()}\n`,
);
console.log("✓ Tela do G2 copiada para apps/shell/public/g2/ihm (painel-ihm.js + painel-ihm.css).");
