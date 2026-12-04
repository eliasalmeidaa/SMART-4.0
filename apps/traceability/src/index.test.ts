import { describe, expect, it } from "vitest";
import { enderecoLocal } from "./index";

describe("G4 na SPA: endereço da porta 8094", () => {
  it("reconhece endereços locais e o site publicado", () => {
    expect(enderecoLocal("localhost")).toBe(true);
    expect(enderecoLocal("10.104.2.107")).toBe(true);
    expect(enderecoLocal("172.20.1.5")).toBe(true);
    expect(enderecoLocal("smart40-planta.vercel.app")).toBe(false);
  });
});
