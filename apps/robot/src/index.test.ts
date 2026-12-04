import { describe, expect, it } from "vitest";
import { g3ApiBase } from "./index";

describe("G3 na SPA: para onde vão as chamadas /api", () => {
  it("local (localhost ou rede da bancada) usa o proxy do próprio endereço", () => {
    expect(g3ApiBase("localhost")).toBeNull();
    expect(g3ApiBase("192.168.0.10")).toBeNull();
  });
  it("site publicado (Vercel) vai para a gateway do G1 no PC de quem abre", () => {
    expect(g3ApiBase("smart40-planta.vercel.app")).toBe("http://localhost:8093");
  });
});
