/**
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
  /** Endereço do gateway do G4 (http://host:porta). */
  upstream: string;
  audit: (msg: string) => void;
}

const PAGINA_FORA = (upstream: string) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<title>G4 · Estoque — sem conexão</title>
<style>body{margin:0;font-family:Roboto,system-ui,sans-serif;background:#0f172a;color:#f8fafc;display:grid;place-items:center;min-height:100vh}
main{max-width:560px;padding:24px;border:1px solid #334155;border-radius:8px;background:#1e293b}h1{font-size:18px;margin:0 0 12px}
p{color:#94a3b8;line-height:1.5}code{color:#22d3ee}</style></head><body><main>
<h1>Gateway do G4 (Estação Estoque) não está rodando</h1>
<p>A API Gateway do G1 tentou repassar para <code>${upstream}</code> e não obteve resposta.</p>
<p>No PC da bancada, abra <code>grupos/g4-estoque/iniciar.bat</code> (ou <code>node gateway.cjs</code> nessa pasta),
ligado ao Wi-Fi <b>Smart 4.0</b>. Esta página tenta de novo sozinha a cada 5 s.</p>
</main><script>setTimeout(()=>location.reload(),5000)</script></body></html>`;

/** Escritas que mexem na planta ou no Gestor: vão para o log de auditoria do G1. */
function descreverEscrita(req: IncomingMessage): string | null {
  const path = (req.url ?? "").split("?")[0];
  if (req.method === "POST" && path === "/api/pedidos") return "PEDIDO enviado ao MES (a planta executa)";
  if (req.method === "PUT" && path === "/api/estoque/magazine") return "CONFERÊNCIA do magazine (corrige o Gestor)";
  if (req.method !== "GET" && req.method !== "HEAD" && req.method !== "OPTIONS" && path.startsWith("/api/")) return `${req.method} ${path}`;
  return null;
}

export function createG4Proxy(opts: G4ProxyOptions): { server: Server; listen(): Promise<number>; close(): Promise<void> } {
  const up = new URL(opts.upstream);
  const upPort = Number(up.port || 80);

  const server = createServer((req, res) => {
    const escrita = descreverEscrita(req);
    const proxied = request(
      { host: up.hostname, port: upPort, method: req.method, path: req.url, headers: { ...req.headers, host: up.host } },
      (pres) => {
        if (escrita) opts.audit(`G4 ${escrita} → HTTP ${pres.statusCode}`);
        res.writeHead(pres.statusCode ?? 502, pres.headers);
        pres.pipe(res);
      },
    );
    proxied.on("error", () => {
      if (escrita) opts.audit(`G4 ${escrita} → FALHOU (gateway do G4 fora do ar)`);
      if (res.headersSent) return void res.destroy();
      const accept = String(req.headers.accept ?? "");
      if ((req.url ?? "").startsWith("/api/") || !accept.includes("text/html")) {
        res.writeHead(502, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ erro: "G4_FORA_DO_AR", mensagem: `Gateway do G4 sem resposta em ${opts.upstream}` }));
      } else {
        res.writeHead(502, { "Content-Type": "text/html; charset=utf-8" });
        res.end(PAGINA_FORA(opts.upstream));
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
