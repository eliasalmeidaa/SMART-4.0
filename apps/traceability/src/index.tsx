/**
 * Grupo 4 — Estação Estoque (VERSÃO PLANTA): aba /estoque da SPA.
 *
 * Só código do G1 (a "tomada" da aba). O G4 entregou uma página já compilada que conversa com o
 * gateway próprio delas (grupos/g4-estoque/gateway.cjs → CLP, MES, Gestor), pelo mesmo endereço
 * em que abre. Por isso a aba mostra a página do G4 inteira, servida pela porta do G4 na
 * API Gateway do G1 (:8094), que repassa ao gateway do G4 e audita as escritas.
 *
 * Nada do G4 é alterado. Endereço configurável: VITE_G4_URL (ex.: https://gateway.exemplo/g4/).
 */

/** Endereço da própria máquina ou da rede local (PC da bancada, colega na mesma rede). */
export function enderecoLocal(host: string): boolean {
  return /^(localhost|127\.\d+\.\d+\.\d+|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+|\[::1\])$/.test(host);
}

/**
 * - Aberto local (localhost:9000 ou IP da rede): porta 8094 desse mesmo endereço.
 * - Aberto pelo site publicado (Vercel): a gateway do G1 roda no PC de quem abre → localhost:8094.
 */
export function g4Url(): string {
  const custom = import.meta.env.VITE_G4_URL as string | undefined;
  if (custom) return custom;
  const { protocol, hostname } = window.location;
  return enderecoLocal(hostname) ? `${protocol}//${hostname}:8094/` : "http://localhost:8094/";
}

let frame: HTMLIFrameElement | null = null;

export async function bootstrap(): Promise<void> {}

export async function mount(props: { domElement?: HTMLElement | null }): Promise<void> {
  frame = document.createElement("iframe");
  frame.src = g4Url();
  frame.title = "Grupo 4 — Estação Estoque";
  frame.dataset.smart40Module = "traceability";
  frame.dataset.smart40Group = "g4";
  // ocupa a área da aba abaixo do cabeçalho do Shell
  frame.style.cssText = "display:block;width:100%;height:calc(100vh - 140px);min-height:600px;border:0;background:#0f172a";
  (props.domElement ?? document.body).appendChild(frame);
}

export async function unmount(): Promise<void> {
  frame?.remove();
  frame = null;
}
