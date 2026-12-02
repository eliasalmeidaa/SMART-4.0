// Atualiza na SPA o painel da Sprint 3 do Grupo 5 (módulo ESM compilado).
//
//   npm run g5:sync
//
// 1. Gera a distribuição do G5 (grupos/g5-expedicao → release/), como o guia do G5 pede.
// 2. Copia o módulo e os chunks dele para apps/shell/public/g5/sprint3/, que vai junto no build da SPA.
//
// Por que compilado: o G5 usa React 19 e o Shell usa React 18. O módulo ESM traz o React dele
// e o próprio CSS, então as duas versões não se misturam.
import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const g5 = join(root, "grupos", "g5-expedicao");
const assets = join(g5, "release", "assets");
const dest = join(root, "apps", "shell", "public", "g5", "sprint3");
const run = (cmd, cwd) => execSync(cmd, { cwd, stdio: "inherit", shell: true });
const npm = process.platform === "win32" ? "npm.cmd" : "npm";

if (!process.argv.includes("--skip-build")) {
  if (!existsSync(join(g5, "node_modules"))) run(`${npm} ci --ignore-scripts`, g5);
  if (!existsSync(join(g5, "FrontEnd", "node_modules"))) run(`${npm} --prefix FrontEnd ci`, g5);
  run(`${npm} run build:release`, g5);
}

if (!existsSync(join(assets, "sprint3-module.js"))) {
  console.error("✗ grupos/g5-expedicao/release/assets/sprint3-module.js não existe. Rode sem --skip-build.");
  process.exit(1);
}

rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });
// só o módulo e os chunks dele; main-*.js/css são da página standalone do G5
const files = readdirSync(assets).filter((f) => f.endsWith(".js") && !f.startsWith("main-"));
for (const f of files) cpSync(join(assets, f), join(dest, f));

let commit = "desconhecido";
for (const ref of ["origin/g5-oee-expedicao", "HEAD"]) {
  try {
    commit = `${execSync(`git log -1 --format=%h ${ref} -- grupos/g5-expedicao`, { cwd: root, stdio: ["ignore", "pipe", "ignore"] }).toString().trim()} (${ref})`;
    break;
  } catch {}
}
writeFileSync(
  join(dest, "VERSAO.txt"),
  `Painel Sprint 3 do Grupo 5 (gerado por npm run g5:sync)\ncommit do G5: ${commit}\ngerado em: ${new Date().toISOString()}\narquivos: ${files.join(", ")}\n`,
);
console.log(`✓ Painel do G5 copiado para apps/shell/public/g5/sprint3 (${files.length} arquivos).`);
