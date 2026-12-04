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
});
