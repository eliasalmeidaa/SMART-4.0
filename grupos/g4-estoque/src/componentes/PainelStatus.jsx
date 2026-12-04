// Sinaleiros: mostram o que acontece no painel físico da estação (somente leitura).

function Sinal({ ligado, cor, rotulo, detalhe }) {
  return (
    <li className={`estoque-sinal ${ligado ? `is-on estoque-sinal--${cor}` : ''}`}>
      <span className="estoque-lampada" aria-hidden="true" />
      <div>
        <strong>{rotulo}</strong>
        <small>{detalhe}</small>
      </div>
    </li>
  );
}

export function PainelStatus({ status, eixos, ordem, clpOnline }) {
  if (!clpOnline)
    return (
      <section className="smart-card estoque-card" aria-labelledby="titulo-status">
        <div className="smart-card-header">
          <h2 id="titulo-status" className="smart-card-title">Painel da estação</h2>
        </div>
        <div className="estoque-bloqueado">Sem conexão com o CLP do Estoque. Nenhum sinal é mostrado sem leitura real.</div>
      </section>
    );

  const emergencia = status.emergenciaAtivada || status.emergencia;
  const automatico = status.comutadorAutomatico && !status.manual;

  return (
    <section className="smart-card estoque-card" aria-labelledby="titulo-status">
      <div className="smart-card-header">
        <h2 id="titulo-status" className="smart-card-title">Painel da estação</h2>
      </div>

      <ul className="estoque-sinais">
        <Sinal ligado={emergencia} cor="danger" rotulo="Emergência" detalhe={emergencia ? 'Botão físico acionado' : 'Normal'} />
        <Sinal
          ligado
          cor={automatico ? 'ok' : 'warning'}
          rotulo={automatico ? 'Automático' : 'Manual'}
          detalhe="Chave do painel"
        />
        <Sinal ligado={status.condicaoIniciar} cor="ok" rotulo="Pronta para iniciar" detalhe={status.condicaoIniciar ? 'Condições atendidas' : 'Condições não atendidas'} />
        <Sinal
          ligado={status.ocupado || status.aguardando}
          cor={status.ocupado ? 'running' : 'idle'}
          rotulo={status.ocupado ? 'Ocupada' : 'Aguardando'}
          detalhe={status.ocupado ? 'Executando pedido' : 'Livre para novo pedido'}
        />
      </ul>

      <div className="estoque-subtitulo">Ordem de produção</div>
      <div className="estoque-op">
        <div className="smart-digital-display" aria-label="Número da OP">
          {ordem.numeroOP ? `OP${String(ordem.numeroOP).padStart(3, '0')}` : '— — —'}
        </div>
        <span className="estoque-op-estado">
          {ordem.cancelOP ? 'Cancelada' : ordem.finishOP ? 'Finalizada' : ordem.startOP ? 'Em execução' : 'Sem OP ativa'}
        </span>
      </div>

      <div className="estoque-subtitulo">Atuadores</div>
      <table className="smart-table estoque-eixos">
        <thead>
          <tr>
            <th>Eixo</th>
            <th>Home</th>
            <th>Servo</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Vertical</td>
            <td>{eixos.homeVertical ? 'OK' : '—'}</td>
            <td>{eixos.servoVertical ? 'Ligado' : 'Desligado'}</td>
          </tr>
          <tr>
            <td>Giro</td>
            <td>{eixos.homeGiro ? 'OK' : '—'}</td>
            <td>{eixos.servoGiro ? 'Ligado' : 'Desligado'}</td>
          </tr>
        </tbody>
      </table>

      <p className="estoque-nota">
        Start, stop, reset e emergência são comandados no painel físico. Esta tela só mostra o estado deles.
      </p>
    </section>
  );
}
