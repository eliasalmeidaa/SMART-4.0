// Cliente da tela — VERSÃO DE DEMONSTRAÇÃO.
// Tem a mesma interface do cliente oficial, mas em vez de falar com o gateway pela rede,
// conversa com o simulador que roda no próprio navegador (src/demo/simulador.js).

import { ErroEstoque } from './erros.js';
import { normalizarEstado, normalizarMagazine } from '../../compartilhado/contrato.js';
import { criarSimulador } from '../demo/simulador.js';

const simulador = criarSimulador();
const atraso = () => new Promise((r) => setTimeout(r, 250)); // imita o tempo de resposta da rede

function executar(fn) {
  return atraso().then(() => {
    try {
      return fn();
    } catch (e) {
      const erro = new ErroEstoque(e.codigo ?? 'ERRO', e.message, e.status ?? 500);
      erro.previa = e.previa;
      throw erro;
    }
  });
}

export const cliente = {
  async conferirMagazine(posicoes) {
    const r = await executar(() => simulador.conferirMagazine(posicoes));
    return { ...r, magazine: normalizarMagazine(r.magazine) };
  },

  previaPedido: (entrada) => executar(() => simulador.previa(entrada)),

  criarPedido: (entrada, confirmacao) => executar(() => simulador.criarPedido(entrada, confirmacao)),

  /** Mesmos callbacks da versão oficial (onEstado, onEvento, onFila, onPedido, ...). */
  conectar(callbacks) {
    callbacks.onConexao?.('conectando');
    let cancelar = () => {};
    const t = setTimeout(() => {
      callbacks.onConexao?.('conectado');
      cancelar = simulador.assinar((tipo, dados) => {
        if (tipo === 'estado') callbacks.onEstado?.(normalizarEstado(dados));
        if (tipo === 'evento') callbacks.onEvento?.(dados);
        if (tipo === 'eventos') callbacks.onEventos?.(dados);
        if (tipo === 'fila') callbacks.onFila?.(dados);
        if (tipo === 'pedido') callbacks.onPedido?.(dados);
        if (tipo === 'diagnostico') callbacks.onDiagnostico?.(dados);
      });
    }, 400);
    return () => {
      clearTimeout(t);
      cancelar();
    };
  },
};
