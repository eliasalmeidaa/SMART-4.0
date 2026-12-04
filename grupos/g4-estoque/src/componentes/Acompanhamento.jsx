// Andamento dos pedidos (demonstração): da criação no MES até sair do Estoque para a esteira.

function hora(iso) {
  return iso ? new Date(iso).toLocaleTimeString('pt-BR') : null;
}

function etapas(ac) {
  const e = ac.etapas;
  const total = ac.andares?.length || 0;
  return [
    { rotulo: 'Criado no MES', quando: e.criadoNoMes, feito: !!e.criadoNoMes || !ac.criadoPelaTela },
    { rotulo: 'Carregado no CLP (Node-RED)', quando: e.carregadoNoClp, feito: !!e.carregadoNoClp || !!e.iniciadoNoEstoque },
    { rotulo: 'OP iniciada no Estoque', quando: e.iniciadoNoEstoque, feito: !!e.iniciadoNoEstoque },
    {
      rotulo: `Blocos retirados${total ? ` (${e.blocosRetirados.length}/${total})` : ''}${e.blocosRetirados.length ? ` · pos. ${e.blocosRetirados.join(', ')}` : ''}`,
      quando: e.ultimoBlocoRetirado,
      feito: total ? e.blocosRetirados.length >= total : e.blocosRetirados.length > 0,
    },
    { rotulo: 'Saiu do Estoque → esteira', quando: e.finalizadoNoEstoque, feito: !!e.finalizadoNoEstoque },
  ];
}

export function Acompanhamento({ lista }) {
  return (
    <section className="smart-card estoque-card" aria-labelledby="titulo-acompanhamento">
      <div className="smart-card-header">
        <h2 id="titulo-acompanhamento" className="smart-card-title">Acompanhamento</h2>
        <span className="estoque-contagem">pedidos desta sessão e os que a estação executar</span>
      </div>
      {lista.length === 0 ? (
        <p className="estoque-vazio">Nenhum pedido acompanhado ainda.</p>
      ) : (
        <div className="estoque-acompanhamentos">
          {lista.map((ac) => {
            const passos = etapas(ac);
            const proximo = passos.findIndex((p) => !p.feito);
            return (
              <div key={ac.codigo} className="estoque-acompanhamento">
                <div className="estoque-acompanhamento-titulo">
                  <strong className="estoque-mono">{ac.codigo}</strong>
                  {ac.etapas.cancelado ? (
                    <span className="estoque-tag estoque-tag--danger">Cancelado</span>
                  ) : ac.etapas.finalizadoNoEstoque ? (
                    <span className="estoque-tag estoque-tag--ok">Foi para a esteira</span>
                  ) : (
                    <span className="estoque-tag">Em andamento</span>
                  )}
                  {!ac.criadoPelaTela && <span className="estoque-tag estoque-tag--neutra">criado fora desta tela</span>}
                </div>
                <ol className="estoque-linha-tempo">
                  {passos.map((p, i) => (
                    <li key={i} className={p.feito ? 'is-feito' : i === proximo && !ac.etapas.cancelado ? 'is-atual' : ''}>
                      <span className="estoque-passo" aria-hidden="true" />
                      <span>{p.rotulo}</span>
                      {hora(p.quando) && <small className="estoque-mono">{hora(p.quando)}</small>}
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
