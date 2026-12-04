// @vitest-environment node
import { afterEach, describe, expect, it } from "vitest";
import { createServer, type Server } from "node:http";
import WebSocket, { WebSocketServer } from "ws";
import { createG4Proxy } from "../src/g4-proxy";

describe("porta do G4 na gateway do G1", () => {
  const fechar: (() => Promise<void>)[] = [];
  afterEach(async () => {
    for (const f of fechar.splice(0)) await f();
  });

  it("repassa HTTP e WebSocket ao gateway do G4 sem alterar e audita os pedidos", async () => {
    // gateway do G4 de mentira: mesmas rotas que o gateway.cjs delas
    const g4: Server = createServer((req, res) => {
      let body = "";
      req.on("data", (c) => (body += c));
      req.on("end", () => {
        res.writeHead(req.method === "POST" ? 201 : 200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ rota: `${req.method} ${req.url}`, body: body ? JSON.parse(body) : null }));
      });
    });
    const wss = new WebSocketServer({ noServer: true });
    g4.on("upgrade", (req, s, h) => wss.handleUpgrade(req, s, h, (ws) => ws.send(JSON.stringify({ tipo: "estoque.estado", dados: { ok: true } }))));
    await new Promise<void>((r) => g4.listen(0, r));
    fechar.push(() => new Promise((r) => { wss.close(); g4.close(() => r()); }));

    const logs: string[] = [];
    const proxy = createG4Proxy({ port: 0, upstream: `http://127.0.0.1:${(g4.address() as { port: number }).port}`, audit: (m) => logs.push(m) });
    const port = await proxy.listen();
    fechar.push(proxy.close);

    const est = await (await fetch(`http://127.0.0.1:${port}/api/estoque/estado`)).json();
    expect(est.rota).toBe("GET /api/estoque/estado");

    const ped = await fetch(`http://127.0.0.1:${port}/api/pedidos`, { method: "POST", body: JSON.stringify({ andares: 1 }) });
    expect(ped.status).toBe(201);
    expect((await ped.json()).body).toEqual({ andares: 1 });
    expect(logs.some((l) => l.includes("PEDIDO enviado ao MES") && l.includes("201"))).toBe(true);

    const ws = new WebSocket(`ws://127.0.0.1:${port}/ws?token=aluno-token-grupo4`);
    const msg = await new Promise<string>((r) => ws.on("message", (b) => r(b.toString())));
    expect(JSON.parse(msg).tipo).toBe("estoque.estado");
    ws.close();
  });

  it("gateway do G4 fora do ar: página explicando o que fazer (e 502 na API)", async () => {
    const proxy = createG4Proxy({ port: 0, upstream: "http://127.0.0.1:1", audit: () => {} });
    const port = await proxy.listen();
    fechar.push(proxy.close);
    const page = await fetch(`http://127.0.0.1:${port}/`, { headers: { accept: "text/html" } });
    expect(page.status).toBe(502);
    expect(await page.text()).toMatch(/iniciar\.bat/);
    expect((await fetch(`http://127.0.0.1:${port}/api/estoque/estado`)).status).toBe(502);
  });
});

describe("porta do G3 na gateway do G1", () => {
  it("repassa /api/status e audita o comando do robô sem decidir por ele", async () => {
    const { createGroupProxy } = await import("../src/g4-proxy");
    const g3 = createServer((req, res) => {
      res.writeHead(req.url?.startsWith("/api/robo/comando") ? 403 : 200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ rota: `${req.method} ${req.url}`, origin: req.headers.origin ?? null }));
    });
    await new Promise<void>((r) => g3.listen(0, r));
    const logs: string[] = [];
    const proxy = createGroupProxy({
      port: 0,
      upstream: `http://127.0.0.1:${(g3.address() as { port: number }).port}`,
      label: "G3",
      titulo: "G3 (Robô UR)",
      comoIniciar: "rode node server.mjs",
      audit: (m) => logs.push(m),
    });
    const port = await proxy.listen();
    try {
      expect((await (await fetch(`http://127.0.0.1:${port}/api/status`)).json()).rota).toBe("GET /api/status");
      // a origem do navegador é repassada SEM troca: quem bloqueia comando de outra origem é o G3
      const cmd = await fetch(`http://127.0.0.1:${port}/api/robo/comando?acao=play`, { method: "POST", headers: { origin: "http://localhost:9000" } });
      expect(cmd.status).toBe(403);
      expect((await cmd.json()).origin).toBe("http://localhost:9000");
      expect(logs[0]).toMatch(/G3 POST \/api\/robo\/comando\?acao=play → HTTP 403/);
    } finally {
      await proxy.close();
      await new Promise<void>((r) => g3.close(() => r()));
    }
  });

  it("libera o site publicado (Vercel) por CORS e bloqueia origens desconhecidas", async () => {
    const g3: Server = createServer((req, res) => {
      // como o server.mjs do G3: CORS próprio só para a página local deles
      res.writeHead(200, { "Content-Type": "application/json", "Access-Control-Allow-Origin": "http://localhost:8082" });
      res.end(JSON.stringify({ ok: true, origem: req.headers.origin ?? null }));
    });
    await new Promise<void>((r) => g3.listen(0, r));
    const proxy = createG4Proxy({
      port: 0,
      upstream: `http://127.0.0.1:${(g3.address() as { port: number }).port}`,
      audit: () => {},
      allowedOrigins: ["https://smart40-planta.vercel.app"],
    });
    const port = await proxy.listen();
    try {
    const url = `http://127.0.0.1:${port}/api/status`;

    const pre = await fetch(url, {
      method: "OPTIONS",
      headers: { Origin: "https://smart40-planta.vercel.app", "Access-Control-Request-Method": "POST", "Access-Control-Request-Headers": "content-type" },
    });
    expect(pre.status).toBe(204);
    expect(pre.headers.get("access-control-allow-origin")).toBe("https://smart40-planta.vercel.app");
    expect(pre.headers.get("access-control-allow-private-network")).toBe("true");

    const ok = await fetch(url, { headers: { Origin: "https://smart40-planta.vercel.app" } });
    expect(ok.headers.get("access-control-allow-origin")).toBe("https://smart40-planta.vercel.app");
    expect((await ok.json()).origem).toBe("https://smart40-planta.vercel.app"); // Origin chega ao grupo sem alteração

    const estranho = await fetch(url, { headers: { Origin: "https://site-estranho.com" } });
    expect(estranho.headers.get("access-control-allow-origin")).not.toBe("https://site-estranho.com"); // fica o CORS do próprio grupo
    const preEstranho = await fetch(url, { method: "OPTIONS", headers: { Origin: "https://site-estranho.com", "Access-Control-Request-Method": "POST" } });
    expect(preEstranho.status).toBe(403);
    } finally {
      await proxy.close();
      await new Promise<void>((r) => g3.close(() => r()));
    }
  });
});
