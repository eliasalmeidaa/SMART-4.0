import { describe, expect, it } from "vitest";
import { makeEvent, publishSmart40, type Smart40Event } from "@smart40/contracts";
import { criarConexaoComandosG2 } from "./index";

describe("conexão de comandos entregue à tela do G2", () => {
  it("traduz o comando do G2 para command.requested e só abre com o Shell CONNECTED", () => {
    const con = criarConexaoComandosG2();
    expect(con.readyState).toBe(3);
    publishSmart40(makeEvent("connection.state", { status: "CONNECTED", lastTelemetryAt: null, latencyMs: null, reconnectAttempt: 0 }, "shell"));
    expect(con.readyState).toBe(1);

    const got: Smart40Event<"command.requested">[] = [];
    const l = (e: Event) => got.push((e as CustomEvent).detail);
    window.addEventListener("smart40:command.requested", l);
    con.send(JSON.stringify({ tipo: "comando", comando: { origem: "unidade1-grupo2", acao: "emergencia", timestamp: new Date().toISOString() } }));
    window.removeEventListener("smart40:command.requested", l);
    expect(got[0].data).toMatchObject({ target: "MACHINE", action: "EMERGENCY_STOP", originModule: "ihm", simulation: true });

    expect(() => con.send(JSON.stringify({ tipo: "comando", comando: { acao: "abrir-porta" } }))).toThrow();
    con.dispose();
  });
});
