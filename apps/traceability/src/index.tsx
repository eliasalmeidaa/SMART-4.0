/**
 * Grupo 4 — Estação Estoque: TELA DO G4 dentro da SPA única (aba /estoque).
 *
 * Só código do G1 (a "tomada" da aba). A tela é a do G4, sem alteração, em grupos/g4-estoque
 * (origem: gabrielle-senai/estacao-estoque-simulacao — ver ORIGEM-G1.txt).
 * O G4 usa React 18, igual ao Shell, então o App deles entra direto no build da SPA.
 *
 * ⚠️ É a VERSÃO DE DEMONSTRAÇÃO do G4: o simulador roda no navegador e não fala com a gateway
 * nem com a planta (a faixa "VERSÃO DE DEMONSTRAÇÃO" é do próprio G4).
 */
import { createRoot, type Root } from "react-dom/client";
// O código do G4 é JavaScript (.jsx), sem tipos: o TypeScript só aceita o import, sem checar o código delas.
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import App from "../../../grupos/g4-estoque/src/App.jsx";
import "../../../grupos/g4-estoque/src/estilos/estoque.css"; // o theme.css do professor já vem do Shell

let root: Root | null = null;
let host: HTMLElement | null = null;

export async function bootstrap(): Promise<void> {}

export async function mount(props: { domElement?: HTMLElement | null }): Promise<void> {
  host = document.createElement("div");
  host.dataset.smart40Module = "traceability";
  host.dataset.smart40Group = "g4";
  (props.domElement ?? document.body).appendChild(host);
  root = createRoot(host);
  root.render(<App />);
}

export async function unmount(): Promise<void> {
  root?.unmount();
  host?.remove();
  root = null;
  host = null;
}
