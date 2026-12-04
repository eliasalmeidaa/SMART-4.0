import { useState } from 'react';
import { CORES_BLOCO, TOTAL_POSICOES, infoCorBloco } from '../../compartilhado/contrato.js';
import { cliente } from '../api/cliente.js';

// Ordem do clique na conferência: vazia → preto → vermelho → vazia
const CICLO = [0, ...Object.keys(CORES_BLOCO).map(Number)];
const proximaCor = (cor) => CICLO[(CICLO.indexOf(cor) + 1) % CICLO.length];

const TEXTO_FONTE = {
  gestor: { texto: 'Gestor de Estoque', classe: 'ok', dica: 'Registro oficial da planta, atualizado pelo Node-RED a cada bloco que entra ou sai.' },
  manual: { texto: 'Conferência manual', classe: 'warning', dica: 'O Gestor está fora do ar. As posições vêm da última conferência feita nesta tela e são atualizadas pelos eventos do CLP.' },
};

function hora(iso) {
  return iso ? new Date(iso).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) : '';
}

// Magazine de 28 posições. Não há sensor por posição: o que aparece aqui é o registro (Gestor ou conferência).
export function Magazine({ estado, online, destaque = [] }) {
  const { magazine, status, guardar } = estado;
  const [conferindo, setConferindo] = useState(null); // cópia editável das posições
  const [salvando, setSalvando] = useState(false);
  const [mensagem, setMensagem] = useState(null);

  const posicoes = conferindo ?? magazine.posicoes;
  const ocupadas = posicoes.filter((m) => m.cor > 0).length;
  const emOperacao = status.ocupado && guardar.posicaoEstoque > 0 ? guardar.posicaoEstoque : null;
  const fonte = TEXTO_FONTE[magazine.fonte];
  const semFonte = online && !magazine.fonte;
  const bloqueio = !online ? 'Sem conexão com o gateway.' : status.ocupado ? 'A estação está executando um pedido. Confira quando ela parar.' : null;

  const iniciar = () => {
    setMensagem(null);
    setConferindo(magazine.posicoes.map((p) => ({ posicao: p.posicao, cor: p.cor })));
  };
  const alternar = (posicao) =>
    setConferindo((lista) => lista.map((p) => (p.posicao === posicao ? { ...p, cor: proximaCor(p.cor) } : p)));

  const salvar = async () => {
    setSalvando(true);
    try {
      const r = await cliente.conferirMagazine(conferindo.map(({ posicao, cor }) => ({ posicao, cor })));
      setConferindo(null);
      setMensagem(
        r.falhas?.length
          ? { tipo: 'erro', texto: `Conferência salva, mas ${r.falhas.length} alteração(ões) não foram para o Gestor: ${r.falhas.join('; ')}` }
          : { tipo: 'ok', texto: r.fonte === 'gestor' ? `Conferência salva e aplicada no Gestor (${r.aplicadas} alteração(ões)).` : 'Conferência salva. O magazine agora usa estas posições.' },
      );
    } catch (e) {
      setMensagem({ tipo: 'erro', texto: e.message });
    } finally {
      setSalvando(false);
    }
  };

  return (
    <section className="smart-card estoque-card" aria-labelledby="titulo-magazine">
      <div className="smart-card-header">
        <h2 id="titulo-magazine" className="smart-card-title">Magazine de estoque</h2>
        {fonte && !conferindo && (
          <span className={`estoque-selo estoque-selo--${fonte.classe}`} title={fonte.dica}>
            Fonte: {fonte.texto} {magazine.atualizadoEm && `· ${hora(magazine.atualizadoEm)}`}
          </span>
        )}
        {conferindo && <span className="estoque-selo estoque-selo--edicao">Conferindo — clique nas posições</span>}
        <span className="estoque-contagem">
          <strong>{ocupadas}</strong>/{TOTAL_POSICOES} ocupadas
        </span>
      </div>

      {!online ? (
        <div className="estoque-bloqueado">Sem conexão com o gateway. O magazine não é exibido sem dados reais.</div>
      ) : semFonte && !conferindo ? (
        <div className="estoque-bloqueado">
          <strong>Magazine sem fonte.</strong> O Gestor de Estoque não respondeu e ainda não há conferência manual.
          <br />
          Olhe o magazine físico e marque, posição por posição, onde há bloco e de que cor.
          <div>
            <button type="button" className="smart-btn smart-btn--primary" onClick={iniciar} disabled={!!bloqueio}>
              Conferir magazine agora
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className={`estoque-grade ${conferindo ? 'is-editando' : ''}`} role="grid" aria-label="Posições do magazine">
            {posicoes.map((m) => {
              const info = infoCorBloco(m.cor);
              const classes = [
                'estoque-slot',
                m.cor > 0 ? 'is-cheio' : 'is-vazio',
                info?.escura ? 'is-escuro' : '',
                info?.desconhecida ? 'is-desconhecida' : '',
                emOperacao === m.posicao ? 'is-operando' : '',
                destaque.includes(m.posicao) ? 'is-selecionada' : '',
              ].join(' ');
              return (
                <button
                  key={m.posicao}
                  type="button"
                  role="gridcell"
                  className={classes}
                  disabled={!conferindo}
                  onClick={() => conferindo && alternar(m.posicao)}
                  aria-label={`Posição ${m.posicao}: ${info ? `bloco ${info.nome}` : 'vazia'}${m.reservadoPara ? `, reservada para ${m.reservadoPara}` : ''}`}
                >
                  <span className="estoque-slot-num">{String(m.posicao).padStart(2, '0')}</span>
                  <span className="estoque-bloco" style={info ? { '--cor-bloco': info.hex } : undefined} aria-hidden="true">
                    {info?.desconhecida ? '?' : null}
                  </span>
                  {!conferindo && m.reservadoPara && <span className="estoque-reserva">{m.reservadoPara}</span>}
                </button>
              );
            })}
          </div>

          <div className="estoque-legenda">
            {Object.entries(CORES_BLOCO).map(([codigo, c]) => (
              <span key={codigo}>
                <span className={`estoque-amostra ${c.escura ? 'is-escura' : ''}`} style={{ '--cor-bloco': c.hex }} aria-hidden="true" />
                {c.nome} <code>{codigo}</code>
              </span>
            ))}
            <span>
              <span className="estoque-amostra is-vazia" aria-hidden="true" /> Vazia <code>0</code>
            </span>
            <span className="estoque-legenda-nota">OPxx = bloco reservado para um pedido</span>
          </div>

          <div className="estoque-acoes" aria-live="polite">
            {conferindo ? (
              <div className="estoque-acoes-linha">
                <span className="estoque-acoes-texto">Cada clique troca: vazia → preto → vermelho. Deixe igual ao magazine físico.</span>
                <button type="button" className="smart-btn smart-btn--primary" onClick={salvar} disabled={salvando || !!bloqueio}>
                  {salvando ? 'Salvando…' : 'Salvar conferência'}
                </button>
                <button type="button" className="smart-btn estoque-btn-secundario" onClick={() => setConferindo(null)} disabled={salvando}>
                  Cancelar
                </button>
              </div>
            ) : (
              <div className="estoque-acoes-linha">
                <span className="estoque-acoes-texto">A planta não tem sensor por posição. Se o físico estiver diferente da tela, confira o magazine.</span>
                <button type="button" className="smart-btn estoque-btn-secundario" onClick={iniciar} disabled={!!bloqueio}>
                  Conferir magazine
                </button>
              </div>
            )}
            {bloqueio && conferindo && <p className="estoque-bloqueio">{bloqueio}</p>}
            {mensagem && <p className={`estoque-msg estoque-msg--${mensagem.tipo}`}>{mensagem.texto}</p>}
            {conferindo && magazine.fonte === 'gestor' && (
              <p className="estoque-nota">Com o Gestor no ar, a conferência também corrige o Gestor (remove e registra os blocos que mudaram).</p>
            )}
          </div>
        </>
      )}
    </section>
  );
}
