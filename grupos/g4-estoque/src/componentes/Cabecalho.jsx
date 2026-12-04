import { resumoStatus } from '../../compartilhado/contrato.js';

const TEXTO_GATEWAY = {
  conectando: 'Conectando ao gateway…',
  conectado: 'Simulador',
  reconectando: 'Gateway sem resposta',
};

function hora(iso) {
  return iso ? new Date(iso).toLocaleTimeString('pt-BR') : '—';
}

export function Cabecalho({ estado, gateway }) {
  const online = gateway === 'conectado';
  const resumo = online ? resumoStatus(estado.status, estado.conexao.clp) : { texto: 'Sem conexão', nivel: 'off' };
  const fontes = [
    ['CLP', estado.conexao.clp],
    ['MES', estado.conexao.mes],
    ['Gestor', estado.conexao.gestor],
  ];

  return (
    <header className="estoque-cabecalho">
      <div className="estoque-titulo">
        <span className="estoque-numero">01</span>
        <div>
          <h1>Estação Estoque</h1>
          <p>Smart 4.0 · Planta N2 · Grupo 4</p>
        </div>
      </div>

      <div className="estoque-cabecalho-status">
        <span className={`smart-status-pill estoque-pill--${resumo.nivel}`} role="status">
          <span className="estoque-led" aria-hidden="true" />
          {resumo.texto}
        </span>
        {online && estado.conexao.clp && (
          <span className="estoque-origem estoque-origem--simulado" title="Versão de demonstração: dados gerados no navegador">
            Dados simulados
          </span>
        )}
      </div>

      <div className="estoque-conexoes">
        <span className={`estoque-fonte ${online ? 'is-ok' : 'is-off'}`}>
          <span className="estoque-ponto" aria-hidden="true" />
          {TEXTO_GATEWAY[gateway] ?? gateway}
        </span>
        {fontes.map(([nome, ok]) => (
          <span key={nome} className={`estoque-fonte ${online && ok ? 'is-ok' : 'is-off'}`} title={online && ok ? `${nome} respondendo` : `${nome} sem resposta`}>
            <span className="estoque-ponto" aria-hidden="true" />
            {nome}
          </span>
        ))}
        <span className="estoque-atualizado">Atualizado {hora(online ? estado.timestamp : null)}</span>
      </div>
    </header>
  );
}
