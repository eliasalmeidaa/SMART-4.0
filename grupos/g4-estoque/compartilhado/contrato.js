// =============================================================================
// CONTRATO DE DADOS — Estação Estoque (Smart 4.0)
// Código compartilhado entre a TELA (src/) e o GATEWAY (gateway/).
// Espelha o documento "Contrato de Dados — Estação Estoque (Smart 4.0)".
// Se o contrato mudar, mude aqui primeiro: o resto do projeto usa só estas definições.
// =============================================================================

export const TOTAL_POSICOES = 28;
export const COMPONENT_ID_ESTOQUE = 1;

/** Estações da planta, com o mesmo número (componentId) usado pelo MES e pelo Node-RED. */
export const ESTACOES = {
  1: 'Estoque',
  2: 'Processo',
  3: 'Montagem',
  4: 'Expedição',
};

/**
 * Cores dos blocos (campo `cor`). 0 = posição vazia.
 * Códigos confirmados no Gestor de Estoque (enum BlockColor do GestorEstoque.dll) e na Loja.
 * A estação Estoque só usa preto e vermelho; o azul existe no sistema e é exibido se aparecer.
 */
export const CORES_BLOCO = {
  1: { nome: 'Preto', hex: '#18181b', escura: true },
  2: { nome: 'Vermelho', hex: '#dc2626' },
};
const CORES_FORA_DA_ESTACAO = {
  3: { nome: 'Azul (fora da estação)', hex: '#2563eb', foraDaEstacao: true },
};

/** Informação de exibição de um código de cor de bloco, inclusive códigos fora da tabela. */
export function infoCorBloco(codigo) {
  if (!codigo) return null;
  return (
    CORES_BLOCO[codigo] ??
    CORES_FORA_DA_ESTACAO[codigo] ?? { nome: `Cor ${codigo} (desconhecida)`, hex: '#64748b', desconhecida: true }
  );
}

/** Cores das lâminas — códigos dos menus da Loja (Loja/wwwroot/index.html). 0 = sem lâmina. */
export const CORES_LAMINA = {
  1: { nome: 'Vermelho', hex: '#dc2626' },
  2: { nome: 'Azul', hex: '#2563eb' },
  3: { nome: 'Amarelo', hex: '#facc15' },
  4: { nome: 'Verde', hex: '#16a34a' },
  5: { nome: 'Preto', hex: '#111827' },
  6: { nome: 'Branco', hex: '#f8fafc' },
};

/**
 * Padrões gravados nas lâminas — códigos dos menus da Loja. 0 = nenhum.
 * A Loja também tem o padrão 4 ("Texto"), que exige um texto livre; ele não é oferecido aqui.
 */
export const PADROES_LAMINA = {
  1: 'Casa',
  2: 'Barco',
  3: 'Estrela',
};

/** productionOrderStatusId do MES. */
export const STATUS_PEDIDO = { 1: 'Pendente', 2: 'Em produção', 3: 'Finalizado' };

/** Eventos que o gateway publica (seção 5.2 do contrato). */
export const EVENTOS = {
  BLOCO_ADICIONADO: 'Bloco guardado no magazine',
  BLOCO_REMOVIDO: 'Bloco retirado do magazine',
  POSICAO_SOLICITADA: 'Estação pediu posição livre',
  OP_INICIADA: 'OP iniciada',
  OP_FINALIZADA: 'OP finalizada',
  OP_CANCELADA: 'OP cancelada',
  ESTOQUE_CHEIO: 'Estoque cheio',
  EMERGENCIA_ATIVADA: 'Emergência ativada',
  EMERGENCIA_LIBERADA: 'Emergência liberada',
  PEDIDO_CRIADO: 'Pedido criado no MES',
  MAGAZINE_CONFERIDO: 'Magazine conferido',
  FONTE_CONECTADA: 'Fonte conectada',
  FONTE_DESCONECTADA: 'Fonte desconectada',
};

/** Fontes de onde o magazine pode vir. */
export const FONTES_MAGAZINE = {
  gestor: 'Gestor de Estoque',
  manual: 'Conferência manual',
};

export function magazineVazio() {
  return Array.from({ length: TOTAL_POSICOES }, (_, i) => ({ posicao: i + 1, cor: 0, reservadoPara: null }));
}

/** Estado inicial, antes da primeira mensagem do gateway. */
export function estadoVazio() {
  return {
    estacao: 'estoque',
    componentId: COMPONENT_ID_ESTOQUE,
    timestamp: null,
    origem: 'medido',
    conexao: { clp: false, gestor: false, mes: false },
    status: {
      ocupado: false,
      aguardando: false,
      manual: false,
      emergencia: false,
      emergenciaAtivada: false,
      comutadorAutomatico: false,
      condicaoIniciar: false,
    },
    eixos: { homeVertical: false, homeGiro: false, servoVertical: false, servoGiro: false },
    ordem: { numeroOP: 0, startOP: false, finishOP: false, cancelOP: false },
    guardar: {
      pedirPosicao: false,
      posicaoEstoque: 0,
      adicionarEstoque: false,
      removerEstoque: false,
      retornoEstoqueCheio: false,
      corGuardarEstoque: 0,
    },
    pedidoNoClp: { numeroPedido: 0, andares: 0, iniciarPedido: false, posicoes: [0, 0, 0], cores: [0, 0, 0] },
    magazine: { fonte: null, atualizadoEm: null, posicoes: magazineVazio() },
  };
}

/** Garante que o magazine tenha sempre as 28 posições em ordem. */
export function normalizarPosicoes(lista) {
  const resultado = magazineVazio();
  for (const item of Array.isArray(lista) ? lista : []) {
    const posicao = Number(item?.posicao);
    if (Number.isInteger(posicao) && posicao >= 1 && posicao <= TOTAL_POSICOES) {
      resultado[posicao - 1] = { posicao, cor: Number(item.cor) || 0, reservadoPara: item.reservadoPara ?? null };
    }
  }
  return resultado;
}

export function normalizarMagazine(bruto) {
  return {
    fonte: bruto?.fonte === 'gestor' || bruto?.fonte === 'manual' ? bruto.fonte : null,
    atualizadoEm: bruto?.atualizadoEm ?? null,
    posicoes: normalizarPosicoes(bruto?.posicoes),
  };
}

/** Valida e completa um EstadoEstoque vindo do gateway. Campos ausentes recebem o padrão. */
export function normalizarEstado(bruto) {
  const base = estadoVazio();
  if (!bruto || typeof bruto !== 'object') return base;
  return {
    ...base,
    timestamp: bruto.timestamp ?? null,
    conexao: { ...base.conexao, ...bruto.conexao },
    status: { ...base.status, ...bruto.status },
    eixos: { ...base.eixos, ...bruto.eixos },
    ordem: { ...base.ordem, ...bruto.ordem },
    guardar: { ...base.guardar, ...bruto.guardar },
    pedidoNoClp: { ...base.pedidoNoClp, ...bruto.pedidoNoClp },
    magazine: normalizarMagazine(bruto.magazine),
  };
}

/** Resume o status da estação numa frase e num nível de sinalização. */
export function resumoStatus(status, clpConectado = true) {
  if (!clpConectado) return { texto: 'CLP sem conexão', nivel: 'off' };
  if (status.emergenciaAtivada || status.emergencia) return { texto: 'Emergência', nivel: 'danger' };
  if (status.manual || !status.comutadorAutomatico) return { texto: 'Modo manual', nivel: 'warning' };
  if (status.ocupado) return { texto: 'Em operação', nivel: 'running' };
  if (status.aguardando) return { texto: 'Aguardando pedido', nivel: 'idle' };
  return { texto: 'Sem informação', nivel: 'off' };
}

// -----------------------------------------------------------------------------
// PEDIDOS — formato do MES
// O Node-RED da planta lê os parâmetros do pedido pela POSIÇÃO na lista, não pelo nome
// (função "Atribui valores para info pedido"). Para N andares (BLOCO1/2/3):
//   [0..N-1] posição no estoque · [N..2N-1] cor do bloco · 3N lâminas (por andar)
//   · 3N padrões (por andar) · andares · posição na expedição
// -----------------------------------------------------------------------------

/** Traduz um pedido do MES para o pedido simplificado (seção 5.3 do contrato). */
export function pedidoDoMES(op) {
  const params = (op?.parameters ?? []).map((p) => Number(p?.value) || 0);
  const n = Number(String(op?.productCode ?? '').replace(/\D/g, '')) || 1;
  const laminas = 2 * n;
  const padroes = 5 * n;

  const andares = [];
  for (let a = 0; a < n; a++) {
    andares.push({
      andar: a + 1,
      posicaoEstoque: params[a] ?? 0,
      corBloco: params[n + a] ?? 0,
      laminas: [0, 1, 2].map((l) => params[laminas + 3 * a + l] ?? 0),
      padroes: [0, 1, 2].map((l) => params[padroes + 3 * a + l] ?? 0),
    });
  }
  const codigo = op?.code ?? '';
  return {
    id: op?.id ?? null,
    codigo,
    numero: numeroDoCodigo(codigo),
    produto: op?.productCode ?? '',
    status: Number(op?.productionOrderStatusId) || 0,
    andares,
    posicaoExpedicao: params[8 * n + 1] ?? 0,
    inicio: op?.startTime ?? null,
    fim: op?.finishTime ?? null,
  };
}

/**
 * Monta a lista de parâmetros do MES a partir dos andares — o inverso de pedidoDoMES.
 * Os nomes seguem a Loja ("Posicao estoque 1", "Cor bloco 1", "Lamina 1"...);
 * o que importa para o Node-RED é a ORDEM.
 */
export function montarParametrosPedido(andares, posicaoExpedicao = 0) {
  const n = andares.length;
  const params = [];
  andares.forEach((a, i) => params.push({ key: `Posicao estoque ${i + 1}`, value: String(a.posicaoEstoque) }));
  andares.forEach((a, i) => params.push({ key: `Cor bloco ${i + 1}`, value: String(a.corBloco) }));
  andares.forEach((a, i) => a.laminas.forEach((l, j) => params.push({ key: `Lamina ${3 * i + j + 1}`, value: String(l) })));
  andares.forEach((a, i) =>
    a.padroes.forEach((p, j) => params.push({ key: `Padrao Lamina ${3 * i + j + 1}`, value: String(p) })),
  );
  params.push({ key: 'Andares', value: String(n) });
  params.push({ key: 'Posicao expedicao', value: String(posicaoExpedicao) });
  return params;
}

export function numeroDoCodigo(codigo) {
  const m = /^OP(\d+)$/i.exec(String(codigo ?? '').trim());
  return m ? Number(m[1]) : 0;
}

/**
 * Valida o pedido que a tela quer criar: 1 a 3 andares, cada um com cor de bloco da estação
 * e 3 lâminas/padrões válidos. Devolve a lista de erros (vazia = ok).
 */
export function validarEntradaPedido(entrada) {
  const erros = [];
  const andares = entrada?.andares;
  if (!Array.isArray(andares) || andares.length < 1 || andares.length > 3) {
    erros.push('O pedido precisa ter de 1 a 3 andares.');
    return erros;
  }
  andares.forEach((a, i) => {
    const nome = `Andar ${i + 1}`;
    if (!CORES_BLOCO[a?.corBloco]) erros.push(`${nome}: escolha a cor do bloco (preto ou vermelho).`);
    for (const campo of ['laminas', 'padroes']) {
      if (!Array.isArray(a?.[campo]) || a[campo].length !== 3) erros.push(`${nome}: informe as 3 ${campo === 'laminas' ? 'lâminas' : 'padrões'}.`);
    }
    (a?.laminas ?? []).forEach((l, j) => {
      if (l !== 0 && !CORES_LAMINA[l]) erros.push(`${nome}, lâmina ${j + 1}: cor inválida.`);
    });
    (a?.padroes ?? []).forEach((p, j) => {
      if (p !== 0 && !PADROES_LAMINA[p]) erros.push(`${nome}, lâmina ${j + 1}: padrão inválido.`);
      if (p !== 0 && !a.laminas?.[j]) erros.push(`${nome}, lâmina ${j + 1}: padrão sem lâmina.`);
    });
  });
  return erros;
}
