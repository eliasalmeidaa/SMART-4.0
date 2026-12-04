/**
 * Portas de grupos com servidor próprio na API Gateway do G1:
 *   G4 (Estação Estoque) :8094 → gateway.cjs do G4 (:3000)
 *   G3 (Robô UR)         :8093 → server.mjs do G3 (:3001)
 *
 * Porta do G4 na API Gateway do G1 (padrão :8094).
 *
 * O G4 entregou a "versão planta" da Estação Estoque: uma página compilada + o gateway próprio
 * delas (grupos/g4-estoque/gateway.cjs, :3000), que fala com o CLP (S7, leitura), o MES e o Gestor.
 * A página chama a API pelo MESMO endereço em que abre (/api/... e /ws), então a gateway do G1
 * serve essa porta e repassa tudo, sem alterar, para o gateway do G4:
 *
 *   SPA (aba G4) ──► :8094 (gateway G1: auditoria) ──► :3000 (gateway G4) ──► CLP / MES / Gestor
 *
 * O G1 não muda nada do G4: só fica no meio, registra no log cada escrita (pedido na planta,
 * correção do magazine) e mostra uma página clara quando o gateway do G4 não está rodando.
 */
import { createServer, request, type IncomingMessage, type Server } from "node:http";
import { connect } from "node:net";

export interface G4ProxyOptions {
  port: number;
  /** Endereço do servidor do grupo (http://host:porta). */
  upstream: string;
  audit: (msg: string) => void;
  /**
   * Origens de outro endereço (ex.: o site da Vercel) que podem chamar esta porta pelo navegador.
   * localhost/127.0.0.1 sempre podem. Sem isso, o navegador bloqueia (CORS).
   */
  allowedOrigins?: string[];
}

/** Porta genérica de um grupo que tem servidor próprio (G3, G4): repassa HTTP/WS e audita escritas. */
export interface GroupProxyOptions extends G4ProxyOptions {
  /** Ex.: "G3", "G4" (aparece no log). */
  label: string;
  /** Título da página exibida quando o servidor do grupo não responde. */
  titulo: string;
  /** Instrução de como ligar o servidor do grupo (HTML simples). */
  comoIniciar: string;
  /** Escritas que mexem na planta: texto para o log, ou null. */
  descreverEscrita?: (req: IncomingMessage) => string | null;
}

const PAGINA_FORA = (o: Pick<GroupProxyOptions, "upstream" | "titulo" | "comoIniciar">) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<title>${o.titulo} — sem conexão</title>
<style>body{margin:0;font-family:Roboto,system-ui,sans-serif;background:#0f172a;color:#f8fafc;display:grid;place-items:center;min-height:100vh}
main{max-width:560px;padding:24px;border:1px solid #334155;border-radius:8px;background:#1e293b}h1{font-size:18px;margin:0 0 12px}
p{color:#94a3b8;line-height:1.5}code{color:#22d3ee}</style></head><body><main>
<h1>Servidor do ${o.titulo} não está rodando</h1>
<p>A API Gateway do G1 tentou repassar para <code>${o.upstream}</code> e não obteve resposta.</p>
<p>${o.comoIniciar} Esta página tenta de novo sozinha a cada 5 s.</p>
</main><script>setTimeout(()=>location.reload(),5000)</script></body></html>`;

/** G4 — escritas que mexem na planta ou no Gestor: vão para o log de auditoria do G1. */
function descreverEscritaG4(req: IncomingMessage): string | null {
  const path = (req.url ?? "").split("?")[0];
  if (req.method === "POST" && path === "/api/pedidos") return "PEDIDO enviado ao MES (a planta executa)";
  if (req.method === "PUT" && path === "/api/estoque/magazine") return "CONFERÊNCIA do magazine (corrige o Gestor)";
  if (req.method !== "GET" && req.method !== "HEAD" && req.method !== "OPTIONS" && path.startsWith("/api/")) return `${req.method} ${path}`;
  return null;
}

/** Qualquer método que não seja leitura em /api/ é escrita. */
function escritaGenerica(req: IncomingMessage): string | null {
  const path = (req.url ?? "").split("?")[0];
  if (req.method !== "GET" && req.method !== "HEAD" && req.method !== "OPTIONS" && path.startsWith("/api/")) return `${req.method} ${req.url}`;
  return null;
}

export function createG4Proxy(opts: G4ProxyOptions) {
  return createGroupProxy({
    ...opts,
    label: "G4",
    titulo: "G4 (Estação Estoque)",
    comoIniciar:
      'No PC da bancada, abra <code>grupos/g4-estoque/iniciar.bat</code> (ou <code>node gateway.cjs</code> nessa pasta), ligado ao Wi-Fi <b>Smart 4.0</b>.',
    descreverEscrita: descreverEscritaG4,
  });
}

export function createGroupProxy(opts: GroupProxyOptions): { server: Server; listen(): Promise<number>; close(): Promise<void> } {
  const descreverEscrita = opts.descreverEscrita ?? escritaGenerica;
  const up = new URL(opts.upstream);
  const upPort = Number(up.port || 80);

  const origemOk = (o: string | undefined): o is string =>
    !!o && ((opts.allowedOrigins ?? []).includes(o) || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o));

  const server = createServer((req, res) => {
    // Site publicado (Vercel) chamando o servidor do grupo neste PC: libera só as origens conhecidas.
    const origin = req.headers.origin;
    const cors: Record<string, string> = origemOk(origin)
      ? { "Access-Control-Allow-Origin": origin, Vary: "Origin", "Access-Control-Allow-Private-Network": "true" }
      : {};
    if (req.method === "OPTIONS" && req.headers["access-control-request-method"]) {
      if (!origemOk(origin)) return void res.writeHead(403).end();
      res.writeHead(204, {
        ...cors,
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": String(req.headers["access-control-request-headers"] ?? "content-type"),
        "Access-Control-Max-Age": "600",
      });
      return void res.end();
    }
    const escrita = descreverEscrita(req);
    const proxied = request(
      { host: up.hostname, port: upPort, method: req.method, path: req.url, headers: { ...req.headers, host: up.host } },
      (pres) => {
        if (escrita) opts.audit(`${opts.label} ${escrita} → HTTP ${pres.statusCode}`);
        const headers = { ...pres.headers };
        // origem liberada: o CORS do G1 substitui o do grupo (dois Allow-Origin = navegador bloqueia)
        if (cors["Access-Control-Allow-Origin"]) {
          for (const k of Object.keys(headers)) if (k.toLowerCase().startsWith("access-control-")) delete headers[k];
        }
        res.writeHead(pres.statusCode ?? 502, { ...headers, ...cors });
        pres.pipe(res);
      },
    );
    proxied.on("error", () => {
      if (escrita) opts.audit(`${opts.label} ${escrita} → FALHOU (servidor do ${opts.label} fora do ar)`);
      if (res.headersSent) return void res.destroy();
      const accept = String(req.headers.accept ?? "");
      if ((req.url ?? "").startsWith("/api/") || !accept.includes("text/html")) {
        res.writeHead(502, { "Content-Type": "application/json; charset=utf-8", ...cors });
        res.end(JSON.stringify({ erro: `${opts.label}_FORA_DO_AR`, mensagem: `Servidor do ${opts.label} sem resposta em ${opts.upstream}` }));
      } else {
        res.writeHead(502, { "Content-Type": "text/html; charset=utf-8" });
        res.end(PAGINA_FORA(opts));
      }
    });
    req.pipe(proxied);
  });

  // WebSocket (/ws do G4): repassa o handshake e depois os bytes, sem interpretar
  server.on("upgrade", (req, socket, head) => {
    const conn = connect(upPort, up.hostname, () => {
      const headers = Object.entries({ ...req.headers, host: up.host })
        .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
        .join("\r\n");
      conn.write(`${req.method} ${req.url} HTTP/1.1\r\n${headers}\r\n\r\n`);
      if (head?.length) conn.write(head);
      socket.pipe(conn).pipe(socket);
    });
    conn.on("error", () => socket.destroy());
    socket.on("error", () => conn.destroy());
  });

  return {
    server,
    listen: () =>
      new Promise((resolve) => server.listen(opts.port, () => resolve((server.address() as { port: number }).port))),
    close: () => new Promise((resolve) => server.close(() => resolve())),
  };
}
