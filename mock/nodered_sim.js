/**
 * SIMULADOR DO NODE-RED DA BANCADA (para testar sem CLP, sem Elipse e sem Node-RED instalado).
 *
 * Publica a cada 500 ms EXATAMENTE o JSON que o nó "consolidar" do material
 * "Grupo1-SPA-Nodered" publica, e responde a comandos como o nó "validarComando".
 *
 * Execução:
 *   node mock/nodered_sim.js                   → servidor ws://localhost:1880/ws (gateway em NODERED_MODE=client)
 *   NODERED_EDGE_URL="ws://localhost:8090/edge?token=XYZ" node mock/nodered_sim.js
 *                                              → conecta NA gateway (NODERED_MODE=edge)
 *
 * Nada aqui fala com CLP. As peças em esteira.pecaAtual são uma SUPOSIÇÃO de formato
 * (o fluxo do professor ainda publica pecaAtual: null) — validar com o G4/instrutor.
 */
const http = require('http');
const { WebSocketServer, WebSocket } = require('ws');

const PORT = Number(process.env.NODERED_SIM_PORT || 1880);
const EDGE_URL = process.env.NODERED_EDGE_URL || '';
const ORIGENS_PERMITIDAS = ['unidade1-grupo1', 'unidade1-grupo2', 'unidade1-grupo3', 'unidade1-grupo4', 'unidade1-grupo5'];

// mesmo objeto inicial do nó montarTelemetria
const telemetria = {
  timestamp: new Date().toISOString(),
  roboUR: { posicaoCartesiana: { x: 0, y: 0, z: 0 }, posicaoJuntas: [0, 0, 0, 0, 0, 0], garraFechada: false },
  esteira: { motorLigado: false, pecaAtual: null },
  estacoes: {
    estoque: { status: 'AGUARDANDO', magazine: 0 },
    processo: { status: 'AGUARDANDO', magazine: 0 },
    montagem: { status: 'AGUARDANDO', magazine: 0 },
    expedicao: { status: 'AGUARDANDO', magazine: 0 },
  },
  pedidoAtual: null,
};

let rodando = true;
let emergencia = false;
let t = 0;
let seqPeca = 1000;

function traduzirStatus(ok, emerg) {
  if (emerg) return 'EMERGENCIA';
  if (ok) return 'OPERANDO';
  return 'AGUARDANDO';
}

// Trilho 1 (simulado): leitura dos 4 CLPs a cada 500 ms
function lerCLPs() {
  t += 0.1;
  const ok = rodando && !emergencia;
  for (const [i, k] of ['estoque', 'processo', 'montagem', 'expedicao'].entries()) {
    telemetria.estacoes[k] = {
      status: traduzirStatus(ok, emergencia),
      magazine: ok ? (Math.floor(t * 2 + i) % 8) : telemetria.estacoes[k].magazine,
    };
  }
  telemetria.esteira.motorLigado = ok;
  if (ok) {
    telemetria.roboUR.garraFechada = Math.sin(t * 2) > 0;
    telemetria.roboUR.posicaoCartesiana = {
      x: Number((350 + Math.sin(t) * 40).toFixed(1)),
      y: Number((-120 + Math.cos(t) * 25).toFixed(1)),
      z: Number((215 + Math.sin(t * 2) * 10).toFixed(1)),
    };
    // a cada ~5 s passa uma peça nova pelo leitor
    if (Math.round(t * 10) % 10 === 0) {
      seqPeca++;
      const qualidade = Number((Math.random() > 0.1 ? 85 + Math.random() * 15 : 60 + Math.random() * 15).toFixed(1));
      telemetria.esteira.pecaAtual = { id: `PECA-${seqPeca}`, qrCode: `PECA-${seqPeca}|LOTE-N2-2026`, lot: 'LOTE-N2-2026', qualidade };
    }
  }
}

// Trilho 2 (simulado): Elipse a cada 2 s
function lerElipse() {
  telemetria.pedidoAtual = rodando
    ? { trackingCode: `TRK-${2026000 + Math.floor(seqPeca / 3)}`, componentId: 7, status: emergencia ? 'PARADO' : 'EM_PRODUCAO' }
    : telemetria.pedidoAtual;
}

// Trilho 3: comandos (mesma regra do validarComando — mas aqui NÃO há s7 out)
function tratarComando(raw) {
  let p;
  try { p = JSON.parse(raw); } catch { return; }
  if (p && p.roboUR) return;            // eco
  if (!p || !p.acao) return;            // sem ação
  if (p.acao !== 'EMERGENCY_STOP' && !ORIGENS_PERMITIDAS.includes(p.origem)) {
    console.warn(`[nodered-sim] ⚠️ comando rejeitado de origem: ${p.origem}`);
    return;
  }
  console.log(`[nodered-sim] 📩 ${p.acao} de ${p.origem} (simulado — sem escrita em CLP)`);
  if (p.acao === 'EMERGENCY_STOP') { emergencia = true; rodando = false; }
  if (p.acao === 'RESET') { emergencia = false; }
  if (p.acao === 'START' && !emergencia) rodando = true;
  if (p.acao === 'STOP') rodando = false;
}

// Trilho 4: consolidar + websocket out a cada 500 ms
const clientes = new Set();
function publicar() {
  telemetria.timestamp = new Date().toISOString();
  const msg = JSON.stringify(telemetria);
  for (const ws of clientes) if (ws.readyState === WebSocket.OPEN) ws.send(msg);
}

setInterval(lerCLPs, 500);
setInterval(lerElipse, 2000);
setInterval(publicar, 500);
lerElipse();

if (EDGE_URL) {
  // modo edge: o "Node-RED" conecta na gateway (websocket out/in em "Connect to")
  const conectar = () => {
    const ws = new WebSocket(EDGE_URL);
    ws.on('open', () => { clientes.add(ws); console.log(`[nodered-sim] conectado na gateway: ${EDGE_URL.replace(/token=[^&]+/, 'token=***')}`); });
    ws.on('message', (b) => tratarComando(b.toString()));
    ws.on('close', () => { clientes.delete(ws); console.warn('[nodered-sim] desconectado; tentando de novo em 2 s'); setTimeout(conectar, 2000); });
    ws.on('error', (e) => console.warn(`[nodered-sim] ${e.message}`));
  };
  conectar();
} else {
  // modo client da gateway: o "Node-RED" expõe /ws (websocket in/out em "Listen on")
  const server = http.createServer((req, res) => { res.writeHead(200); res.end('Simulador Node-RED SMART 4.0 — use ws://.../ws\n'); });
  const wss = new WebSocketServer({ server, path: '/ws' });
  wss.on('connection', (ws) => {
    clientes.add(ws);
    console.log(`[nodered-sim] cliente conectado (${clientes.size})`);
    ws.on('message', (b) => tratarComando(b.toString()));
    ws.on('close', () => clientes.delete(ws));
  });
  server.listen(PORT, () => console.log(`
================================================================
🏭 SIMULADOR NODE-RED (bancada N2) — ws://localhost:${PORT}/ws
Publica o JSON do nó "consolidar" a cada 500 ms. Sem CLP real.
================================================================`));
}
