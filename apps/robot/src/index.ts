/**
 * Grupo 3 — Robô UR (V5 controle supervisionado): TELA DO G3 na aba /robo da SPA.
 *
 * Só código do G1 (a "tomada" da aba). A tela é a do G3, sem alteração, compilada pelo build
 * deles (`npm run g3:sync` → apps/shell/public/g3/robo/smart40-robo-ur.js + .css). Ela já
 * exporta bootstrap/mount/unmount (Vue 3).
 *
 * - Montada dentro de um Shadow DOM: o CSS do G3 tem regras globais (body, *) que mudariam o
 *   visual do Shell inteiro; dentro da sombra elas valem só para a tela do G3.
 * - Os dados vêm do servidor do G3 (server.mjs: CLP da Montagem + painel do UR) pelos caminhos
 *   /api/status, /api/montagem/..., /api/robo/comando, que o Shell encaminha para a porta do G3
 *   na API Gateway do G1 (:8093). Comandos ao robô continuam decididos pelo servidor do G3.
 */

interface G3Module {
  bootstrap(): Promise<void>;
  mount(props: { domElement?: Element }): Promise<void>;
  unmount(): Promise<void>;
}

const base = () => `${import.meta.env.BASE_URL}g3/robo/`;
export function g3ModuleUrl(): string {
  const custom = import.meta.env.VITE_G3_MODULE_URL as string | undefined;
  return custom ?? new URL(`${base()}smart40-robo-ur.js`, window.location.origin).href;
}

/**
 * O build "biblioteca" do G3 (vite lib) mantém referências a process.env.NODE_ENV, que só existe no
 * Node. Para o módulo rodar no navegador sem mexer no código do G3, o Shell define o mínimo antes
 * de importar (só se ainda não existir).
 */
function compatibilidadeProcess(): void {
  const g = globalThis as { process?: { env?: Record<string, string> } };
  g.process ??= { env: {} };
  g.process.env ??= {};
  g.process.env.NODE_ENV ??= "production";
}

let modulePromise: Promise<G3Module> | null = null;
function load(): Promise<G3Module> {
  compatibilidadeProcess();
  modulePromise ??= import(/* @vite-ignore */ g3ModuleUrl()).then((m: Partial<G3Module>) => {
    if (typeof m.bootstrap !== "function" || typeof m.mount !== "function" || typeof m.unmount !== "function") {
      throw new Error("Módulo do G3 não exporta bootstrap/mount/unmount");
    }
    return m as G3Module;
  });
  modulePromise.catch(() => (modulePromise = null));
  return modulePromise;
}

let booted = false;
let host: HTMLElement | null = null;
let current: G3Module | null = null;

export async function bootstrap(): Promise<void> {
  const m = await load();
  if (!booted) {
    await m.bootstrap();
    booted = true;
  }
}

export async function mount(props: { domElement?: HTMLElement | null }): Promise<void> {
  const m = await load();
  if (!booted) await bootstrap();

  host = document.createElement("div");
  host.dataset.smart40Module = "robot";
  host.dataset.smart40Group = "g3";
  (props.domElement ?? document.body).appendChild(host);

  const shadow = host.attachShadow({ mode: "open" });
  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = new URL(`${base()}smart40-robo-ur.css`, window.location.origin).href;
  shadow.appendChild(css);
  // O CSS do G3 define fonte/cor/fundo no `body`, que não alcança o Shadow DOM.
  // Reaplica os mesmos valores deles na raiz, para o texto não herdar a cor clara do Shell.
  const corpoG3 = document.createElement("style");
  corpoG3.textContent =
    ".smart40-g3-raiz{background:#e9edf3;font:14px Arial,Helvetica,sans-serif;color:#262b32;text-align:left}";
  shadow.appendChild(corpoG3);
  const alvo = document.createElement("div");
  alvo.className = "smart40-g3-raiz";
  shadow.appendChild(alvo);

  await m.mount({ domElement: alvo });
  current = m;
}

export async function unmount(): Promise<void> {
  await current?.unmount();
  host?.remove();
  current = null;
  host = null;
}
