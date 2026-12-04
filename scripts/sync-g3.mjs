// Atualiza na SPA a tela do Grupo 3 (Robô UR), compilada pelo build do próprio G3.
//
//   npm run g3:sync
//
// 1. Roda o build do G3 (grupos/g3-robo → `npm run build` → dist/smart40-robo-ur.js + .css).
// 2. Copia para apps/shell/public/g3/robo/, que vai no build da SPA.
//
// O código do G3 não é alterado. O módulo traz o Vue 3 do G3.
// Obs.: o package-lock do G3 está desatualizado (falta nodes7), então usamos `npm install --no-package-lock`.
import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const g3 = join(root, "grupos", "g3-robo");
const out = join(g3, "dist");
const dest = join(root, "apps", "shell", "public", "g3", "robo");
const run = (cmd, cwd) => execSync(cmd, { cwd, stdio: "inherit", shell: true });
const npm = process.platform === "win32" ? "npm.cmd" : "npm";

if (!process.argv.includes("--skip-build")) {
  if (!existsSync(join(g3, "node_modules"))) run(`${npm} install --no-package-lock --no-audit --no-fund`, g3);
  run(`${npm} run build`, g3);
}

for (const f of ["smart40-robo-ur.js", "smart40-robo-ur.css"]) {
  if (!existsSync(join(out, f))) {
    console.error(`✗ grupos/g3-robo/dist/${f} não existe. Rode sem --skip-build.`);
    process.exit(1);
  }
}

rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });
cpSync(join(out, "smart40-robo-ur.js"), join(dest, "smart40-robo-ur.js"));
cpSync(join(out, "smart40-robo-ur.css"), join(dest, "smart40-robo-ur.css"));
writeFileSync(join(dest, "VERSAO.txt"), `Tela do Grupo 3 (gerada por npm run g3:sync a partir de grupos/g3-robo)\ngerado em: ${new Date().toISOString()}\n`);
console.log("✓ Tela do G3 copiada para apps/shell/public/g3/robo (smart40-robo-ur.js + .css).");
