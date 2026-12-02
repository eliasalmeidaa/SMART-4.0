/**
 * TESTE SINTÉTICO do caminho do G5: faz o papel do Node-RED da bancada e envia, pela rota /edge
 * da API Gateway, o exemplo do guia do G5 (03-INTEGRACAO-GRUPO1.md). Resultado esperado na
 * aba Expedição: OEE 70%, D 80%, P 100%, Q 87,5%, vaga 3 divergente.
 *
 *   EDGE_URL="ws://localhost:8090/edge?token=SEU_EDGE_TOKEN" node mock/g5_edge_replay.js
 *
 * ⚠️ Os números (300 peças/h, 90 s, 72 s) são FICTÍCIOS e o unitId é "FIXTURE-N2".
 * Use só para testar o transporte. Nada aqui é medição da bancada.
 */
const { WebSocket } = require('ws');

const EDGE_URL = process.env.EDGE_URL;
if (!EDGE_URL) {
  console.error('Defina EDGE_URL, ex.: ws://localhost:8090/edge?token=SEU_EDGE_TOKEN');
  process.exit(1);
}

const end = Date.now();
const date = (s) => new Date(end - s * 1000).toISOString();
const base = { schemaVersion: '1.0', unitId: 'FIXTURE-N2', assetId: 'EXPEDICAO', origin: 'medido', quality: 'GOOD', streamId: 'fixture-boot-1' };
const start = date(90);
const payload = {
  origin: 'medido',
  timestamp: date(0),
  estacoes: {
    expedicao: {
      schemaVersion: '1.0', unitId: base.unitId, assetId: base.assetId, inicioSessao: start, modoProducao: 'pieces',
      criterios: { nominalPerHour: 300, inspection: 'Inspeção sintética', reference: 'FIXTURE; não representa aprovação do professor' },
      ocupacao: [true, true, false, null, false, true, false, false, null, false, false, false],
      posicaoAtuador: 6,
      estoqueRegistrado: { observedAt: date(0), complete: false, positions: [true, true, true, null, null, true, null, null, null, null, null, null] },
      eventos: [
        ...Array.from({ length: 8 }, (_, i) => ({
          ...base, type: 'piece.processed', seq: i + 1, eventId: `e-${i}`, pieceId: `p-${i}`, productionOrderId: null,
          timestamp: date(75 - i * 8), inspection: i === 2 ? 'REJECTED' : 'APPROVED',
        })),
        { ...base, type: 'analysis.window', seq: 9, eventId: 'window-1', timestamp: date(0), startedAt: start, plannedSeconds: 90, operatingSeconds: 72, idealCycleSeconds: 12 },
      ],
    },
  },
};

function connect() {
  const ws = new WebSocket(EDGE_URL);
  let timer;
  ws.on('open', () => {
    console.log(`[g5-replay] conectado em ${EDGE_URL.replace(/token=[^&]+/, 'token=***')} — enviando o exemplo do G5 a cada 500 ms (mesmo ritmo do Node-RED)`);
    const send = () => {
      payload.timestamp = new Date().toISOString(); // só o horário do envelope muda; os eventos são os mesmos
      ws.send(JSON.stringify(payload));
    };
    send();
    timer = setInterval(send, 500);
  });
  ws.on('close', () => {
    clearInterval(timer);
    console.warn('[g5-replay] desconectado; tentando de novo em 2 s');
    setTimeout(connect, 2000);
  });
  ws.on('error', (e) => console.warn(`[g5-replay] ${e.message}`));
}
connect();
