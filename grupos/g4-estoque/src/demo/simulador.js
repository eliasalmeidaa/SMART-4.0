// SIMULADOR DA PLANTA — roda inteiro no navegador.
// Esta versão é só para demonstração (Vercel): não existe gateway, CLP, MES nem Gestor de verdade.
// O simulador imita o que o gateway real envia para a tela, no mesmo formato do contrato,
// para que a tela funcione exatamente como na versão oficial.

import { estadoVazio, magazineVazio, montarParametrosPedido, pedidoDoMES } from '../../compartilhado/contrato.js';
import { ErroPedido, montarPrevia, reservasDosPedidos } from './pedidos.js';

const agora = () => new Date().toISOString();
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

// Tempos da simulação (próximos do teste real na bancada)
const TEMPO = { carregarNoClp: 2000, iniciarOp: 2500, porBloco: 4000, sairDaEstacao: 3000 };

// Magazine inicial: 12 blocos (1 = preto, 2 = vermelho)
const MAGAZINE_INICIAL = { 1: 2, 2: 1, 3: 1, 4: 2, 5: 1, 6: 2, 7: 1, 8: 1, 9: 2, 10: 2, 11: 1, 12: 2 };

export function criarSimulador() {
  const ouvintes = new Set();
  const emitir = (tipo, dados) => ouvintes.forEach((fn) => fn(tipo, dados));

  const posicoes = magazineVazio().map((p) => ({ ...p, cor: MAGAZINE_INICIAL[p.posicao] ?? 0 }));
  let magazineAtualizadoEm = agora();
  // Pedidos no formato do MES: { id, code, productCode, productionOrderStatusId, parameters }.
  // Começa com uma OP antiga já concluída, para a numeração seguir a partir dela (OP1301, OP1302...).
  const pedidosMES = [
    {
      id: 1300,
      code: 'OP1300',
      productCode: 'BLOCO1',
      productionOrderStatusId: 3,
      parameters: montarParametrosPedido([{ posicaoEstoque: 13, corBloco: 1, laminas: [0, 0, 0], padroes: [0, 0, 0] }], 0),
    },
  ];
  const acompanhamento = new Map();
  const eventos = [];
  let ultimoNumero = 1300;
  let executando = false;

  const base = estadoVazio();
  const estado = {
    ...base,
    origem: 'simulado',
    conexao: { clp: true, mes: true, gestor: true },
    status: { ...base.status, aguardando: true, comutadorAutomatico: true, condicaoIniciar: true },
    eixos: { homeVertical: true, homeGiro: true, servoVertical: true, servoGiro: true },
    ordem: { ...base.ordem, numeroOP: ultimoNumero },
  };

  const magazine = () => {
    const reservas = reservasDosPedidos(pedidosMES.map(pedidoDoMES));
    return {
      fonte: 'gestor',
      atualizadoEm: magazineAtualizadoEm,
      posicoes: posicoes.map((p) => ({ posicao: p.posicao, cor: p.cor, reservadoPara: (p.cor > 0 && reservas.get(p.posicao)) || null })),
    };
  };
  const estadoAtual = () => ({ ...estado, timestamp: agora(), magazine: magazine() });
  const fila = () => pedidosMES.map(pedidoDoMES).filter((p) => p.status === 1 || p.status === 2);
  const diagnostico = () => ({
    iniciadoEm: agora(),
    pedidosHabilitados: true,
    fonteMagazine: 'gestor',
    arquivoConferencia: 'simulado no navegador',
    fontes: ['CLP', 'MES', 'Gestor'].map((nome) => ({
      nome,
      endereco: 'simulado no navegador (versão de demonstração)',
      conectado: true,
      ultimoSucesso: agora(),
    })),
  });

  const publicar = () => {
    emitir('estado', estadoAtual());
    emitir('fila', fila());
  };
  const evento = (ev) => {
    const e = { timestamp: agora(), ...ev };
    eventos.unshift(e);
    eventos.length = Math.min(eventos.length, 50);
    emitir('evento', e);
  };
  const atualizarPedido = (ac) => {
    ac.atualizadoEm = agora();
    emitir('pedido', structuredClone(ac));
  };

  // Executa os pedidos pendentes um por vez, o mais antigo primeiro (como o Node-RED da planta)
  async function executarFila() {
    if (executando) return;
    executando = true;
    try {
      for (;;) {
        const op = pedidosMES.find((p) => p.productionOrderStatusId === 1);
        if (!op) break;
        const pedido = pedidoDoMES(op);
        const ac = acompanhamento.get(op.code);

        await esperar(TEMPO.carregarNoClp);
        estado.pedidoNoClp = {
          numeroPedido: pedido.numero,
          andares: pedido.andares.length,
          iniciarPedido: true,
          posicoes: [0, 1, 2].map((i) => pedido.andares[i]?.posicaoEstoque ?? 0),
          cores: [0, 1, 2].map((i) => pedido.andares[i]?.corBloco ?? 0),
        };
        ac.etapas.carregadoNoClp = agora();
        atualizarPedido(ac);
        publicar();

        await esperar(TEMPO.iniciarOp);
        op.productionOrderStatusId = 2;
        estado.status = { ...estado.status, ocupado: true, aguardando: false };
        estado.ordem = { ...estado.ordem, numeroOP: pedido.numero };
        estado.pedidoNoClp = { ...estado.pedidoNoClp, iniciarPedido: false };
        ac.etapas.iniciadoNoEstoque = agora();
        evento({ evento: 'OP_INICIADA', numeroOP: pedido.numero });
        atualizarPedido(ac);
        publicar();

        for (const andar of pedido.andares) {
          await esperar(TEMPO.porBloco);
          const p = posicoes[andar.posicaoEstoque - 1];
          if (p) p.cor = 0;
          magazineAtualizadoEm = agora();
          estado.guardar = { ...estado.guardar, posicaoEstoque: andar.posicaoEstoque };
          ac.etapas.blocosRetirados.push(andar.posicaoEstoque);
          ac.etapas.ultimoBlocoRetirado = agora();
          evento({ evento: 'BLOCO_REMOVIDO', numeroOP: pedido.numero, posicao: andar.posicaoEstoque });
          atualizarPedido(ac);
          publicar();
        }

        await esperar(TEMPO.sairDaEstacao);
        op.productionOrderStatusId = 3; // saiu da estação: deixa a fila desta demonstração
        estado.status = { ...estado.status, ocupado: false, aguardando: true };
        estado.guardar = { ...estado.guardar, posicaoEstoque: 0 };
        ac.etapas.finalizadoNoEstoque = agora();
        ac.estacaoAtual = 'Esteira';
        evento({ evento: 'OP_FINALIZADA', numeroOP: pedido.numero });
        atualizarPedido(ac);
        publicar();
      }
    } finally {
      executando = false;
    }
  }

  const conexaoOk = { clp: true, mes: true, gestor: true };

  return {
    assinar(fn) {
      ouvintes.add(fn);
      fn('estado', estadoAtual());
      fn('diagnostico', diagnostico());
      fn('fila', fila());
      fn('eventos', [...eventos]);
      for (const ac of acompanhamento.values()) fn('pedido', structuredClone(ac));
      return () => ouvintes.delete(fn);
    },

    previa(entrada) {
      return montarPrevia({ entrada, magazine: magazine(), pedidosMES, estado: estadoAtual(), conexao: conexaoOk });
    },

    criarPedido(entrada, confirmacao) {
      const previa = this.previa(entrada);
      const mesmas =
        confirmacao?.codigo === previa.codigo &&
        JSON.stringify(confirmacao?.posicoes ?? []) === JSON.stringify(previa.andares.map((a) => a.posicaoEstoque));
      if (!mesmas) {
        const e = new ErroPedido('PREVIA_DESATUALIZADA', 'O magazine ou a fila mudou desde a prévia. Confira a nova prévia e confirme de novo.', 409);
        e.previa = previa;
        throw e;
      }
      if (confirmacao?.conferido !== true) throw new ErroPedido('SEM_CONFIRMACAO', 'Confirme que conferiu as posições no magazine físico.', 409);

      ultimoNumero = previa.numero;
      pedidosMES.push({
        id: previa.numero,
        code: previa.codigo,
        productCode: previa.produto,
        productionOrderStatusId: 1,
        parameters: montarParametrosPedido(previa.andares, 0),
      });
      const ac = {
        codigo: previa.codigo,
        numero: previa.numero,
        criadoPelaTela: true,
        criadoEm: agora(),
        andares: previa.andares,
        etapas: {
          criadoNoMes: agora(),
          carregadoNoClp: null,
          iniciadoNoEstoque: null,
          blocosRetirados: [],
          ultimoBlocoRetirado: null,
          finalizadoNoEstoque: null,
          cancelado: null,
          concluido: null,
        },
        estacaoAtual: null,
      };
      acompanhamento.set(previa.codigo, ac);
      evento({ evento: 'PEDIDO_CRIADO', numeroOP: previa.numero, detalhe: previa.andares.map((a) => `pos. ${a.posicaoEstoque}`).join(', ') });
      atualizarPedido(ac);
      publicar();
      executarFila();
      return { ...previa, acompanhamento: structuredClone(ac) };
    },

    conferirMagazine(lista) {
      if (estado.status.ocupado)
        throw new ErroPedido('ESTACAO_OCUPADA', 'A estação está executando um pedido. Confira o magazine quando ela parar.', 409);
      for (const p of posicoes) p.cor = 0;
      for (const item of lista) {
        const p = posicoes[Number(item.posicao) - 1];
        if (p) p.cor = Number(item.cor) || 0;
      }
      magazineAtualizadoEm = agora();
      evento({ evento: 'MAGAZINE_CONFERIDO', detalhe: 'conferência salva' });
      publicar();
      return { fonte: 'gestor', aplicadas: lista.length, falhas: [], magazine: magazine() };
    },
  };
}
