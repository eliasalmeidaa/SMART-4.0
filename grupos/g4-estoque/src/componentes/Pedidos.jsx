import { CORES_LAMINA, STATUS_PEDIDO, infoCorBloco } from '../../compartilhado/contrato.js';

function Lamina({ codigo }) {
  const c = CORES_LAMINA[codigo];
  if (!c) return <span className="estoque-lamina is-vazia" title="Sem lâmina" />;
  return <span className="estoque-lamina" style={{ '--cor-bloco': c.hex }} title={`Lâmina ${c.nome} (${codigo})`} />;
}

// Fila do MES na ordem em que o Node-RED vai executar (o mais antigo primeiro).
export function Pedidos({ fila, online, mesOnline }) {
  return (
    <section className="smart-card estoque-card" aria-labelledby="titulo-pedidos">
      <div className="smart-card-header">
        <h2 id="titulo-pedidos" className="smart-card-title">Fila do MES</h2>
        <span className="estoque-contagem">{fila.length} pendente(s) ou em produção</span>
      </div>
      {!online || !mesOnline ? (
        <p className="estoque-vazio">Sem conexão com o MES.</p>
      ) : fila.length === 0 ? (
        <p className="estoque-vazio">Nenhum pedido aguardando produção.</p>
      ) : (
        <div className="estoque-tabela">
          <table className="smart-table">
            <thead>
              <tr>
                <th>#</th>
                <th>OP</th>
                <th>Situação</th>
                <th>Retirar de</th>
                <th>Lâminas</th>
              </tr>
            </thead>
            <tbody>
              {fila.map((p, i) => (
                <tr key={p.codigo}>
                  <td className="estoque-mono">{i + 1}º</td>
                  <td className="estoque-mono">{p.codigo}</td>
                  <td>{STATUS_PEDIDO[p.status] ?? p.status}</td>
                  <td>
                    {p.andares.map((a) => (
                      <span key={a.andar} className="estoque-chip" title={`Andar ${a.andar}`}>
                        <span
                          className={`estoque-amostra ${infoCorBloco(a.corBloco)?.escura ? 'is-escura' : ''}`}
                          style={{ '--cor-bloco': infoCorBloco(a.corBloco)?.hex ?? 'transparent' }}
                          aria-hidden="true"
                        />
                        Pos. {String(a.posicaoEstoque).padStart(2, '0')}
                      </span>
                    ))}
                  </td>
                  <td>
                    {p.andares.map((a) => (
                      <span key={a.andar} className="estoque-laminas">
                        {a.laminas.map((l, k) => (
                          <Lamina key={k} codigo={l} />
                        ))}
                      </span>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="estoque-nota">O Node-RED da planta sempre executa o pedido pendente mais antigo primeiro.</p>
    </section>
  );
}
