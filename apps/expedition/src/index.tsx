/**
 * Grupo 5 — Expedição & OEE: PAINEL DA SPRINT 3 dentro da SPA única.
 *
 * Este arquivo é só o adaptador de ciclo de vida que o guia do G5 recomenda
 * (grupos/g5-expedicao/docs/estabilizacao-sprint3/03-INTEGRACAO-GRUPO1.md):
 * importa o módulo ESM compilado do G5 e repassa bootstrap/mount/unmount.
 *
 * - O módulo é gerado por `npm run g5:sync` e fica em apps/shell/public/g5/sprint3/,
 *   ou seja, vai no MESMO build e no MESMO deploy da SPA.
 * - Ele traz o React 19 e o CSS do G5 isolados; não interfere no Shell (React 18).
 * - Ele NÃO abre WebSocket nem envia comandos: só escuta o barramento
 *   (smart40:telemetria, smart40:expedition:telemetry, smart40:connection.state).
 * - Para testar outra versão sem rebuild: VITE_G5_MODULE_URL=http://127.0.0.1:4173/assets/sprint3-module.js
 */

export interface G5ResetEntry {
  at: string;
  [k: string]: unknown;
}

interface G5Module {
  bootstrap(): Promise<void>;
  mount(props: { domElement: HTMLElement; onReset?: (entry: G5ResetEntry) => void }): Promise<void>;
  unmount(): Promise<void>;
}

/** URL do módulo do G5. Padrão: cópia servida pela própria SPA. */
export function g5ModuleUrl(): string {
  const custom = import.meta.env.VITE_G5_MODULE_URL as string | undefined;
  if (custom) return custom;
  return new URL(`${import.meta.env.BASE_URL}g5/sprint3/sprint3-module.js`, window.location.origin).href;
}

let modulePromise: Promise<G5Module> | null = null;
let current: G5Module | null = null;

function load(): Promise<G5Module> {
  modulePromise ??= import(/* @vite-ignore */ g5ModuleUrl()).then((m: Partial<G5Module>) => {
    if (typeof m.bootstrap !== "function" || typeof m.mount !== "function" || typeof m.unmount !== "function") {
      throw new Error("Módulo do G5 não exporta bootstrap/mount/unmount");
    }
    return m as G5Module;
  });
  modulePromise.catch(() => (modulePromise = null)); // permite tentar de novo
  return modulePromise;
}

let booted = false;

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
  const host = props.domElement ?? document.body;
  await m.mount({
    domElement: host,
    onReset(entry) {
      // Reset LOCAL do painel (já auditado pelo G5). Não manda nada para a planta.
      console.info("[smart40/G5] reset local dos indicadores em", entry.at);
      window.dispatchEvent(new CustomEvent("smart40:expedition:reset-local", { detail: entry }));
    },
  });
  current = m;
}

export async function unmount(): Promise<void> {
  await current?.unmount();
  current = null;
}
