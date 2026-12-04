import { EVENTOS } from '../../compartilhado/contrato.js';

const NIVEL = {
  EMERGENCIA_ATIVADA: 'danger',
  FONTE_DESCONECTADA: 'danger',
  PEDIDO_CRIADO: 'ok',
  ESTOQUE_CHEIO: 'warning',
  OP_CANCELADA: 'warning',
  OP_FINALIZADA: 'ok',
};

export function Eventos({ eventos }) {
  return (
    <section className="smart-card estoque-card" aria-labelledby="titulo-eventos">
      <div className="smart-card-header">
        <h2 id="titulo-eventos" className="smart-card-title">Eventos da estação</h2>
        <span className="estoque-contagem">últimos {eventos.length}</span>
      </div>
      {eventos.length === 0 ? (
        <p className="estoque-vazio">Os eventos aparecem aqui conforme a estação trabalha.</p>
      ) : (
        <div className="estoque-tabela">
        <table className="smart-table">
          <thead>
            <tr>
              <th>Hora</th>
              <th>Evento</th>
              <th>Detalhe</th>
            </tr>
          </thead>
          <tbody>
            {eventos.map((e) => (
              <tr key={e.id} className={NIVEL[e.evento] ? `estoque-evento--${NIVEL[e.evento]}` : ''}>
                <td className="estoque-mono">{new Date(e.timestamp).toLocaleTimeString('pt-BR')}</td>
                <td>{EVENTOS[e.evento] ?? e.evento}</td>
                <td className="estoque-mono">
                  {[e.fonte, e.numeroOP ? `OP${e.numeroOP}` : null, e.posicao ? `pos. ${e.posicao}` : null, e.detalhe].filter(Boolean).join(' · ') || '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      )}
    </section>
  );
}
