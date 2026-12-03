# Node-RED ↔ API Gateway — passo a passo (Grupo 1)

Baseado no material **"Fluxo Node-RED completo — material de apoio para o Grupo 1"**.
O "broker na nuvem" do material é a **API Gateway** deste repositório (`packages/gateway`).

```text
CLPs S7 (192.168.150.10/.20/.30/.40) + Elipse (HTTP)
        │
   Node-RED (bancada) — publica a telemetria consolidada a cada 500 ms
        │  WebSocket
   API Gateway  (SMART40_SOURCE=nodered)  ← traduz para o contrato Smart40Event
        │  WebSocket + JWT
   SPA (Shell G1 + módulos G2–G5) — nada muda para os grupos
```

> ⚠️ **Segurança (runbook seção 8):** a gateway **não** repassa comandos ao Node-RED por padrão,
> porque o Trilho 3 do fluxo escreve no CLP (`s7 out`). O comando é validado e responde
> `SIMULATED — NÃO enviado à bancada`. Só ligue `NODERED_FORWARD_COMMANDS=true` com autorização do instrutor/OT.

---

## Etapa 1 — Testar sem nada instalado (simulador)

```powershell
npm.cmd run dev:nodered
```

Sobe o **simulador do Node-RED** (`mock/nodered_sim.js`, :1880), a gateway com `SMART40_SOURCE=nodered` (:8090) e a SPA (:9000).
O simulador publica exatamente o JSON do nó `consolidar`. Como não tem CLP, aqui os comandos são repassados.

Abra http://localhost:9000 → G2 → **EMERGÊNCIA**: o banner vermelho aparece e o **RESET** volta ao normal.
Os dados das estações e do Elipse ficam em `GET /api/plant/stations`.

## Etapa 2 — Testar com Node-RED de verdade (ainda sem bancada)

1. Instale e abra o Node-RED:
   ```powershell
   npm.cmd install -g --unsafe-perm node-red
   node-red
   ```
   Abra http://localhost:1880.
2. **Menu (☰) → Import → select a file to import** → `docs/nodered/fluxo-teste-modo-client.json` → **Import** → **Deploy**.
   É o fluxo do material com os `s7 in`, `s7 out` e o `http request` do Elipse trocados por funções de teste.
3. Em outro terminal, na pasta do projeto, suba a gateway apontando para o Node-RED e a SPA:
   ```powershell
   $env:SMART40_SOURCE="nodered"; $env:NODERED_FORWARD_COMMANDS="true"; npm.cmd run gateway
   ```
   ```powershell
   npm.cmd run dev
   ```
4. Abra http://localhost:9000. Na aba **Debug** do Node-RED aparecem os comandos recebidos (EMERGENCY_STOP, RESET…).

## Etapa 3 — Na bancada (Node-RED real + CLPs)

Use o fluxo do professor, **com estas correções** (encontradas testando o fluxo num Node-RED 4):

| # | Problema no fluxo do material | Correção |
|---|---|---|
| 1 | O `websocket in` entrega `msg.payload` como **texto**, então o `validarComando` nunca encontra `acao` e descarta todo comando | Colocar um nó **json** entre `websocket in` e `validarComando` |
| 2 | No JSON do material, os nós websocket têm `"path": "/ws"` direto no nó, mas no Node-RED o caminho fica num nó de configuração | Abrir cada nó websocket → **Type: Listen on** → **Path: `/ws`** (o mesmo listener para o in e o out) |
| 3 | O `s7 in` em "All variables" não define `msg.topic = "CLP_Estoque"`, e o `montarTelemetria` depende disso | Depois de cada `s7 in`, um nó **change**: `Set msg.topic` = `CLP_Estoque` / `CLP_Processo` / `CLP_Montagem` / `CLP_Expedicao` |
| 4 | O JSON importável só liga o CLP de Estoque | Criar os outros 3 `s7 in` (.20, .30, .40) com os endpoints e variáveis deles |
| 5 | `esteira.pecaAtual` nunca é preenchido, e o G4 fica sem peças | Definir com o G4/instrutor de onde vem a leitura do QR (variável do CLP ou evento do Elipse) e preencher `pecaAtual` com `{ id, qrCode, lot, qualidade }` |
| 6 | Os `s7 out` **escrevem no CLP** | Deixar **desconectados** até a autorização OT (e a gateway com `NODERED_FORWARD_COMMANDS` desligado) |
| 7 | O endpoint do Elipse `/api/Events/order/current` não está documentado no manual | Confirmar com o instrutor (o próprio material avisa) |

Ligar a gateway no notebook da bancada (mesma rede do Node-RED):

```powershell
$env:SMART40_SOURCE="nodered"; $env:NODERED_WS_URL="ws://<IP-DO-NODE-RED>:1880/ws"; npm.cmd run gateway
```

Checklist do material antes de ligar: PUT/GET habilitado nos CLPs, `ping 192.168.150.10`, `node-red-contrib-s7` instalado, `/ws` exclusivo deste fluxo.

## Etapa 4 — Gateway na nuvem (Render) — modo edge

A nuvem **não alcança** a rede 192.168.150.x. Então é o Node-RED que conecta na gateway:

1. Na gateway (variáveis de ambiente do Render):
   ```text
   SMART40_SOURCE=nodered
   NODERED_MODE=edge
   EDGE_TOKEN=<um segredo longo>
   SMART40_JWT_SECRET=<outro segredo longo>
   ```
2. No Node-RED, importe `docs/nodered/fluxo-teste-modo-edge.json` (ou altere o seu fluxo): os nós websocket ficam em
   **Type: Connect to** → **URL: `wss://<sua-gateway>.onrender.com/edge?token=<EDGE_TOKEN>`**.
3. A SPA na Vercel aponta para a gateway: `VITE_SMART40_API_URL=https://<sua-gateway>.onrender.com`.

O `EDGE_TOKEN` fica **só** no Node-RED e no servidor da gateway, nunca no repositório nem no bundle.

---

## Variáveis da gateway (fonte Node-RED)

| Variável | Padrão | Uso |
|---|---|---|
| `SMART40_SOURCE` | `mock` | `nodered` para usar o Node-RED |
| `NODERED_MODE` | `client` | `client` (gateway conecta no Node-RED) ou `edge` (Node-RED conecta em `/edge`) |
| `NODERED_WS_URL` | `ws://localhost:1880/ws` | endereço do Node-RED no modo client |
| `EDGE_TOKEN` | — | obrigatório no modo edge |
| `NODERED_UNIT_PREFIX` | `unidade1` | origem enviada: `unidade1-grupo2`… (aceita pelo `validarComando`) |
| `NODERED_FORWARD_COMMANDS` | desligado | `true` repassa START/STOP/RESET/EMERGENCY_STOP ao Node-RED |

## Como o JSON do Node-RED vira o contrato

| Node-RED (`consolidar`) | Evento / rota | Observação |
|---|---|---|
| `estacoes.*.status` | `machine.telemetry.status` | alguma `EMERGENCIA` → EMERGENCY · alguma `OPERANDO` → RUNNING · todas `AGUARDANDO` → READY |
| estações em `EMERGENCIA` | `machine.telemetry.alarms` | "EMERGÊNCIA na estação X" |
| `roboUR.posicaoCartesiana`, `garraFechada` | `robot.telemetry.tcp`, `gripper` | rx/ry/rz, velocidade e temperatura não são lidos → `null`/0 |
| `roboUR.posicaoJuntas` | `robot.telemetry.jointsDeg` | o fluxo ainda envia `[0,0,0,0,0,0]` fixo (não lê as juntas) |
| `esteira.pecaAtual` | `traceability.piece-scanned` | uma vez por peça; aprovada se qualidade ≥ 80% |
| peças lidas | `expedition.metrics` | totais **calculados pela gateway** (`isMock: true`) |
| `pedidoAtual` (Elipse) | `GET /api/expedition/orders` → `currentOrder` | — |
| estações, esteira, pedido | `GET /api/plant/stations` | dados que ainda não cabem no contrato v0.1 |
| comando da SPA | `{ acao, origem: "unidade1-grupoN", commandId, timestamp }` | só com `NODERED_FORWARD_COMMANDS=true` |

---

## Grupo 5 — bloco `estacoes.expedicao` (repasse sem alteração)

O G5 lê a expedição na bancada e monta um bloco no formato **próprio** dele (`estacoes.expedicao`, `schemaVersion: "1.0"`),
que a tela da Sprint 3 do G5 já entende. A gateway **não traduz** esse bloco: só transporta.

```text
Node-RED (G5) ──► /edge?token=EDGE_TOKEN ──► API Gateway ──► Shell ──► smart40:telemetria ──► tela do G5
                                            (repassa igual)
```

**Endereço para o G5 configurar no Node-RED** (nó websocket out em **Connect to**):

| Onde a gateway roda | URL |
|---|---|
| notebook na rede da bancada | `ws://<IP-do-notebook>:8090/edge?token=<EDGE_TOKEN>` |
| nuvem | `wss://<gateway>/edge?token=<EDGE_TOKEN>` |

O G5 envia a cada ~500 ms um JSON como:

```json
{ "origin": "medido", "timestamp": "2026-12-02T23:00:00.000Z",
  "estacoes": { "expedicao": { "schemaVersion": "1.0", "unitId": "...", "assetId": "...", "...": "..." } } }
```

(formato completo no guia do G5: `grupos/g5-expedicao/docs/estabilizacao-sprint3/03-INTEGRACAO-GRUPO1.md`).

**Ligar a gateway nesse modo:**

```powershell
$env:SMART40_SOURCE="nodered"; $env:NODERED_MODE="edge"; $env:EDGE_TOKEN="uma-senha-longa"; npm.cmd run gateway
```

**Testar sem a bancada** (envia o exemplo sintético do guia do G5 pela `/edge`; a aba Expedição deve mostrar OEE 70%):

```powershell
$env:EDGE_URL="ws://localhost:8090/edge?token=uma-senha-longa"; node mock/g5_edge_replay.js
```

> Os números desse exemplo são fictícios (unitId `FIXTURE-N2`). Servem só para provar o transporte.

---

## Grupo 2 — IHM Siemens (tela na aba `/operacao`)

A tela é a da branch `Sprint3` do repositório do G2 (`grupos/g2-ihm`, sem alteração; ver `ORIGEM-G1.txt`).
`npm run g2:sync` roda o build de integração do G2 e copia `painel-ihm.js`/`.css` para a SPA.

O que o Shell entrega ao G2 (como o código do G2 pede em `src/comandos/shellLocal.ts`):

| O G2 espera | Como o G1 entrega |
|---|---|
| evento `smart40:telemetria` com o JSON do nó `consolidar` (`estacoes.<nome>.status`) | a gateway repassa o JSON do Node-RED inteiro, sem alterar |
| uma conexão (`socket`) no `mount` para enviar `{ tipo: "comando", comando: { origem: "unidade1-grupo2", acao } }` | `apps/ihm/src/index.ts` converte para `command.requested` (START/STOP/RESET/EMERGENCY_STOP) → gateway valida → Node-RED recebe `{ acao, origem: "unidade1-grupo2" }` |

**Testar sem a bancada:** `npm.cmd run dev:nodered` → aba **G2 · IHM Siemens** → botão **Sprint 3 · Comandos**.
STOP/START/EMERGÊNCIA/RESET aparecem como **CONFIRMADO** na trilha de auditoria do G2.

**Na bancada**, com `NODERED_FORWARD_COMMANDS` desligado (padrão), o comando é validado e registrado, mas não chega ao CLP:
a tela do G2 marca *tempo esgotado*, porque a máquina não mudou. Ligar só com autorização OT.
