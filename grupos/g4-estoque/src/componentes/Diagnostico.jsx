import { useState } from 'react';

function hora(iso) {
  return iso ? new Date(iso).toLocaleTimeString('pt-BR') : '—';
}

// Mostra, para cada fonte, o endereço usado e o último erro — para ajustar o config.json rápido na aula.
export function Diagnostico({ diagnostico, gateway }) {
  const [aberto, setAberto] = useState(false);
  const fontes = diagnostico?.fontes ?? [];
  const problemas = gateway !== 'conectado' ? 1 : fontes.filter((f) => !f.conectado).length;

  return (
    <section className="smart-card estoque-card" aria-labelledby="titulo-diagnostico">
      <div className="smart-card-header">
        <h2 id="titulo-diagnostico" className="smart-card-title">Diagnóstico das conexões</h2>
        <button type="button" className="smart-btn estoque-btn-secundario estoque-btn-pequeno" onClick={() => setAberto((a) => !a)} aria-expanded={aberto}>
          {aberto ? 'Ocultar' : problemas ? `Ver (${problemas} problema${problemas > 1 ? 's' : ''})` : 'Ver'}
        </button>
      </div>
      {aberto && (
        <ul className="estoque-diagnostico">
          <li className={gateway === 'conectado' ? 'is-ok' : 'is-off'}>
            <strong>Gateway</strong>
            <span className="estoque-mono">simulador no navegador</span>
            {gateway !== 'conectado' && (
              <small>O programa do gateway está aberto neste PC? Ele mostra "gateway no ar" no terminal.</small>
            )}
          </li>
          {fontes.map((f) => (
            <li key={f.nome} className={f.conectado ? 'is-ok' : 'is-off'}>
              <strong>{f.nome}</strong>
              <span className="estoque-mono">{f.endereco}</span>
              {f.conectado ? (
                <small>Respondendo · última resposta {hora(f.ultimoSucesso)}</small>
              ) : (
                <small>{f.mensagemErro ?? 'Ainda sem resposta'}{f.ultimoErro ? ` · ${hora(f.ultimoErro)}` : ''}</small>
              )}
            </li>
          ))}
          {diagnostico && (
            <li>
              <strong>Magazine</strong>
              <span>{diagnostico.fonteMagazine === 'gestor' ? 'Gestor de Estoque' : diagnostico.fonteMagazine === 'manual' ? 'Conferência manual' : 'Sem fonte'}</span>
              <small className="estoque-mono">{diagnostico.arquivoConferencia}</small>
            </li>
          )}
        </ul>
      )}
      {aberto && <p className="estoque-nota">Versão de demonstração: as conexões são simuladas no navegador.</p>}
    </section>
  );
}
