/**
 * Grupo 2 — IHM Siemens: TELA DO G2 dentro da SPA única.
 *
 * Este arquivo é só código do G1 (a "tomada" da aba /operacao). A tela é a do G2, sem alteração,
 * compilada pelo build de integração deles (`npm run g2:sync` → apps/shell/public/g2/ihm/).
 *
 * O que o G2 espera do App Shell (está no código deles, src/comandos/shellLocal.ts):
 *  1. dados: o evento global `smart40:telemetria` com o JSON do Node-RED
 *     (estacoes.<nome>.status = AGUARDANDO | OPERANDO | EMERGENCIA) → o Shell já publica (repasse da gateway);
 *  2. comandos: uma "conexão" entregue no mount (`socket`), onde o G2 envia
 *     { tipo: "comando", comando: { origem: "unidade1-grupo2", acao: "start"|"stop"|"reset"|"emergencia" } }.
 *     Aqui essa conexão NÃO é um WebSocket: ela converte o comando para `requestCommand` do barramento,
 *     e a API Gateway valida, audita e (só com autorização) repassa ao Node-RED.
 */
import { onSmart40, requestCommand, type CommandAction } from "@smart40/contracts";

/** Subconjunto de WebSocket que o G2 usa (ConexaoComandos, em src/comandos/comandos.ts do G2). */
export interface ConexaoComandosG2 {
  readonly readyState: number;
  send(dados: string): void;
}

const ACAO_G2: Record<string, CommandAction> = {
  start: "START",
  stop: "STOP",
  reset: "RESET",
  emergencia: "EMERGENCY_STOP",
};

/**
 * Conexão de comandos entregue ao G2. readyState = 1 (aberta) só com o Shell CONNECTED,
 * para a tela do G2 bloquear os botões quando não há conexão.
 */
export function criarConexaoComandosG2(target: Window = window): ConexaoComandosG2 & { dispose(): void } {
  const inicial = target.smart40?.getLast("connection.state")?.data.status;
  let conectado = inicial === "CONNECTED";
  const off = onSmart40("connection.state", (ev) => (conectado = ev.data.status === "CONNECTED"), target);
  return {
    get readyState() {
      return conectado ? 1 : 3;
    },
    send(dados: string) {
      let msg: { tipo?: unknown; comando?: { acao?: unknown } };
      try {
        msg = JSON.parse(dados);
      } catch {
        throw new Error("comando do G2 não é JSON");
      }
      const action = typeof msg.comando?.acao === "string" ? ACAO_G2[msg.comando.acao] : undefined;
      if (msg.tipo !== "comando" || !action) throw new Error("comando do G2 desconhecido");
      requestCommand({ target: "MACHINE", action, originModule: "ihm" }, target);
    },
    dispose: off,
  };
}

interface G2Module {
  bootstrap(): Promise<void>;
  mount(props: { domElement: HTMLElement; socket?: ConexaoComandosG2 }): Promise<void>;
  unmount(props: { domElement: HTMLElement }): Promise<void>;
}

const base = () => `${import.meta.env.BASE_URL}g2/ihm/`;
export function g2ModuleUrl(): string {
  const custom = import.meta.env.VITE_G2_MODULE_URL as string | undefined;
  return custom ?? new URL(`${base()}painel-ihm.js`, window.location.origin).href;
}

let modulePromise: Promise<G2Module> | null = null;
function load(): Promise<G2Module> {
  modulePromise ??= import(/* @vite-ignore */ g2ModuleUrl()).then((m: Partial<G2Module>) => {
    if (typeof m.bootstrap !== "function" || typeof m.mount !== "function" || typeof m.unmount !== "function") {
      throw new Error("Módulo do G2 não exporta bootstrap/mount/unmount");
    }
    return m as G2Module;
  });
  modulePromise.catch(() => (modulePromise = null));
  return modulePromise;
}

let booted = false;
let host: HTMLElement | null = null;
let css: HTMLLinkElement | null = null;
let conexao: ReturnType<typeof criarConexaoComandosG2> | null = null;
let current: G2Module | null = null;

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

  // CSS do G2 (limitado às classes .ihm-*; o :root é o mesmo tema do professor usado pelo Shell)
  css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = new URL(`${base()}painel-ihm.css`, window.location.origin).href;
  css.dataset.smart40Group = "g2";
  document.head.appendChild(css);

  // elemento próprio: o G2 cria a raiz React direto no domElement que recebe
  host = document.createElement("div");
  host.dataset.smart40Module = "ihm";
  host.dataset.smart40Group = "g2";
  (props.domElement ?? document.body).appendChild(host);

  conexao = criarConexaoComandosG2();
  await m.mount({ domElement: host, socket: conexao });
  current = m;
}

export async function unmount(): Promise<void> {
  if (current && host) await current.unmount({ domElement: host });
  conexao?.dispose();
  host?.remove();
  css?.remove();
  current = null;
  host = null;
  css = null;
  conexao = null;
}
