// Regras de criação de pedidos (o "comando" da estação Estoque).
// O pedido é criado no MES, no mesmo formato da Loja. O Node-RED da planta pega o primeiro pedido
// pendente do MES, carrega no CLP e a estação retira os blocos e manda para a estação Processo.

import { CORES_BLOCO, montarParametrosPedido, numeroDoCodigo, pedidoDoMES, validarEntradaPedido } from '../../compartilhado/contrato.js';

export class ErroPedido extends Error {
  constructor(codigo, mensagem, status = 409) {
    super(mensagem);
    this.codigo = codigo;
    this.status = status;
  }
}

/** Posições que pedidos pendentes ou em produção no MES vão usar: posição → código da OP. */
export function reservasDosPedidos(pedidosSimplificados) {
  const mapa = new Map();
  for (const p of pedidosSimplificados) {
    if (p.status !== 1 && p.status !== 2) continue;
    for (const a of p.andares) if (a.posicaoEstoque) mapa.set(a.posicaoEstoque, p.codigo);
  }
  return mapa;
}

/** Próximo código de OP: o maior número existente no MES + 1. */
export function proximoCodigo(pedidosMES) {
  const maior = pedidosMES.reduce((m, p) => Math.max(m, numeroDoCodigo(p.code)), 0);
  return `OP${maior + 1}`;
}

/**
 * Escolhe, para cada andar, a posição de menor número com um bloco da cor pedida
 * que não esteja reservada nem já escolhida para outro andar.
 */
export function escolherPosicoes(andares, posicoes) {
  const usadas = new Set();
  return andares.map((andar, i) => {
    const livre = posicoes.find((p) => p.cor === andar.corBloco && !p.reservadoPara && !usadas.has(p.posicao));
    if (!livre) {
      const nome = CORES_BLOCO[andar.corBloco]?.nome ?? `cor ${andar.corBloco}`;
      throw new ErroPedido('SEM_BLOCO', `Andar ${i + 1}: não há bloco ${nome.toLowerCase()} livre no magazine.`);
    }
    usadas.add(livre.posicao);
    return livre.posicao;
  });
}

/**
 * Monta a prévia do pedido: código, posições escolhidas, parâmetros do MES e avisos.
 * Não cria nada — a criação só acontece depois da confirmação do operador.
 */
export function montarPrevia({ entrada, magazine, pedidosMES, estado, conexao }) {
  const erros = validarEntradaPedido(entrada);
  if (erros.length) throw new ErroPedido('PEDIDO_INVALIDO', erros.join(' '), 422);
  if (!conexao.mes) throw new ErroPedido('MES_OFFLINE', 'Sem conexão com o MES: não é possível criar o pedido.', 503);
  if (!conexao.clp) throw new ErroPedido('CLP_OFFLINE', 'Sem conexão com o CLP do Estoque: não é possível acompanhar o pedido.', 503);
  if (!magazine.fonte)
    throw new ErroPedido('MAGAZINE_SEM_FONTE', 'O Gestor de Estoque está fora do ar e o magazine ainda não foi conferido. Use "Conferir magazine" antes.', 409);
  if (estado.status.emergenciaAtivada || estado.status.emergencia)
    throw new ErroPedido('EMERGENCIA', 'A estação está em emergência.', 409);

  const andares = entrada.andares.map((a) => ({
    corBloco: Number(a.corBloco),
    laminas: a.laminas.map(Number),
    padroes: a.padroes.map(Number),
  }));
  const posicoes = escolherPosicoes(andares, magazine.posicoes);
  andares.forEach((a, i) => (a.posicaoEstoque = posicoes[i]));

  const codigo = proximoCodigo(pedidosMES);
  const fila = pedidosMES.map(pedidoDoMES).filter((p) => p.status === 1);
  const avisos = [];
  if (fila.length)
    avisos.push(
      `Há ${fila.length} pedido(s) pendente(s) no MES antes deste (${fila.map((p) => p.codigo).join(', ')}). O Node-RED executa o mais antigo primeiro.`,
    );
  if (!estado.status.comutadorAutomatico || estado.status.manual)
    avisos.push('A estação está em modo manual: o pedido só começa quando a chave voltar para automático.');
  if (estado.status.ocupado) avisos.push('A estação está ocupada: o pedido começa quando ela terminar.');
  if (magazine.fonte === 'manual')
    avisos.push('O magazine vem da conferência manual (Gestor fora do ar). O Gestor não será atualizado depois da retirada.');

  return {
    codigo,
    numero: numeroDoCodigo(codigo),
    produto: `BLOCO${andares.length}`,
    andares: andares.map((a, i) => ({ andar: i + 1, ...a })),
    posicaoExpedicao: 0,
    parametros: montarParametrosPedido(andares, 0),
    fonteMagazine: magazine.fonte,
    avisos,
  };
}
