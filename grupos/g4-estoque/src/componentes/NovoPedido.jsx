import { useMemo, useState } from 'react';
import { CORES_BLOCO, CORES_LAMINA, PADROES_LAMINA, infoCorBloco, validarEntradaPedido } from '../../compartilhado/contrato.js';
import { cliente } from '../api/cliente.js';

const andarNovo = () => ({ corBloco: 0, laminas: [0, 0, 0], padroes: [0, 0, 0] });

// Comando da estação: criar um pedido no MES. O Node-RED leva o pedido ao CLP e a estação
// retira os blocos das posições escolhidas e manda para a estação Processo.
export function NovoPedido({ estado, online, onPrevia }) {
  const [andares, setAndares] = useState([andarNovo()]);
  const [previa, setPrevia] = useState(null);
  const [conferido, setConferido] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const [mensagem, setMensagem] = useState(null);

  const { conexao, magazine } = estado;
  const livres = useMemo(() => {
    const conta = {};
    for (const p of magazine.posicoes) if (p.cor > 0 && !p.reservadoPara) conta[p.cor] = (conta[p.cor] ?? 0) + 1;
    return conta;
  }, [magazine]);
  const usadas = (cor, ate) => andares.slice(0, ate).filter((a) => a.corBloco === cor).length;

  const bloqueio = !online
    ? 'Sem conexão com o gateway.'
    : !conexao.clp
      ? 'CLP do Estoque sem conexão.'
      : !conexao.mes
        ? 'MES sem conexão: é nele que o pedido é criado.'
        : !magazine.fonte
          ? 'Magazine sem fonte: confira o magazine antes.'
          : null;
  const erros = validarEntradaPedido({ andares });

  const mudar = (fn) => {
    setAndares((lista) => fn(lista.map((a) => ({ ...a, laminas: [...a.laminas], padroes: [...a.padroes] }))));
    setPrevia(null);
    onPrevia?.([]);
    setConferido(false);
    setMensagem(null);
  };
  const setQuantidade = (n) => mudar((l) => Array.from({ length: n }, (_, i) => l[i] ?? andarNovo()));
  const setCor = (i, cor) => mudar((l) => ((l[i].corBloco = cor), l));
  const setLamina = (i, j, cor) =>
    mudar((l) => {
      l[i].laminas[j] = cor;
      if (!cor) l[i].padroes[j] = 0;
      return l;
    });
  const setPadrao = (i, j, p) => mudar((l) => ((l[i].padroes[j] = p), l));

  const mostrarPrevia = (p) => {
    setPrevia(p);
    onPrevia?.(p.andares.map((a) => a.posicaoEstoque));
  };

  const pedirPrevia = async () => {
    setOcupado(true);
    setMensagem(null);
    try {
      mostrarPrevia(await cliente.previaPedido({ andares }));
    } catch (e) {
      setMensagem({ tipo: 'erro', texto: e.message });
    } finally {
      setOcupado(false);
    }
  };

  const enviar = async () => {
    setOcupado(true);
    setMensagem(null);
    try {
      const r = await cliente.criarPedido(
        { andares },
        { codigo: previa.codigo, posicoes: previa.andares.map((a) => a.posicaoEstoque), conferido },
      );
      setMensagem({ tipo: 'ok', texto: `Pedido ${r.codigo} criado no MES. Acompanhe o andamento abaixo.` });
      setPrevia(null);
      onPrevia?.([]);
      setConferido(false);
      setAndares([andarNovo()]);
    } catch (e) {
      if (e.previa) {
        mostrarPrevia(e.previa);
        setConferido(false);
      }
      setMensagem({ tipo: 'erro', texto: e.message });
    } finally {
      setOcupado(false);
    }
  };

  return (
    <section className="smart-card estoque-card" aria-labelledby="titulo-novo-pedido">
      <div className="smart-card-header">
        <h2 id="titulo-novo-pedido" className="smart-card-title">Novo pedido</h2>
        <span className="estoque-contagem">cria a OP no MES · a planta executa</span>
      </div>

      {bloqueio && <p className="estoque-bloqueio estoque-bloqueio--topo">{bloqueio}</p>}

      <fieldset className="estoque-campo" disabled={!!bloqueio || ocupado}>
        <legend>Andares (blocos empilhados)</legend>
        <div className="estoque-segmentos">
          {[1, 2, 3].map((n) => (
            <button key={n} type="button" className={andares.length === n ? 'is-ativo' : ''} onClick={() => setQuantidade(n)}>
              {n}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="estoque-andares">
        {andares.map((a, i) => (
          <fieldset key={i} className="estoque-andar" disabled={!!bloqueio || ocupado}>
            <legend>Andar {i + 1}{i === 0 ? ' (base)' : ''}</legend>
            <div className="estoque-cores">
              {Object.entries(CORES_BLOCO).map(([codigo, c]) => {
                const cor = Number(codigo);
                const disponiveis = (livres[cor] ?? 0) - usadas(cor, i);
                const esgotado = disponiveis <= 0 && a.corBloco !== cor;
                return (
                  <label key={codigo} className={`${a.corBloco === cor ? 'is-ativa' : ''} ${esgotado ? 'is-esgotada' : ''}`}>
                    <input type="radio" name={`cor-${i}`} checked={a.corBloco === cor} disabled={esgotado} onChange={() => setCor(i, cor)} />
                    <span className={`estoque-amostra ${c.escura ? 'is-escura' : ''}`} style={{ '--cor-bloco': c.hex }} aria-hidden="true" />
                    {c.nome} <small>({Math.max(disponiveis, 0)} livres)</small>
                  </label>
                );
              })}
            </div>
            <div className="estoque-laminas-form">
              {[0, 1, 2].map((j) => (
                <div key={j} className="estoque-lamina-campo">
                  <span>Lâmina {j + 1}</span>
                  <select value={a.laminas[j]} onChange={(e) => setLamina(i, j, Number(e.target.value))} aria-label={`Andar ${i + 1}, cor da lâmina ${j + 1}`}>
                    <option value={0}>Sem lâmina</option>
                    {Object.entries(CORES_LAMINA).map(([codigo, c]) => (
                      <option key={codigo} value={codigo}>{c.nome}</option>
                    ))}
                  </select>
                  <select value={a.padroes[j]} disabled={!a.laminas[j]} onChange={(e) => setPadrao(i, j, Number(e.target.value))} aria-label={`Andar ${i + 1}, padrão da lâmina ${j + 1}`}>
                    <option value={0}>Sem padrão</option>
                    {Object.entries(PADROES_LAMINA).map(([codigo, nome]) => (
                      <option key={codigo} value={codigo}>{nome}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </fieldset>
        ))}
      </div>

      {!previa ? (
        <div className="estoque-acoes-linha estoque-acoes-fim">
          {erros.length > 0 && !bloqueio && <span className="estoque-acoes-texto">{erros[0]}</span>}
          <button type="button" className="smart-btn smart-btn--primary" onClick={pedirPrevia} disabled={!!bloqueio || ocupado || erros.length > 0}>
            {ocupado ? 'Calculando…' : 'Ver prévia'}
          </button>
        </div>
      ) : (
        <div className="estoque-previa">
          <div className="estoque-previa-titulo">
            Prévia do pedido <strong>{previa.codigo}</strong> · {previa.produto}
          </div>
          <ul className="estoque-previa-lista">
            {previa.andares.map((a) => {
              const info = infoCorBloco(a.corBloco);
              return (
                <li key={a.andar}>
                  Andar {a.andar}: retirar bloco{' '}
                  <span className={`estoque-amostra ${info?.escura ? 'is-escura' : ''}`} style={{ '--cor-bloco': info?.hex }} aria-hidden="true" />{' '}
                  <strong>{info?.nome}</strong> da posição <strong className="estoque-mono">{String(a.posicaoEstoque).padStart(2, '0')}</strong>
                </li>
              );
            })}
          </ul>
          {previa.avisos.map((t) => (
            <p key={t} className="estoque-aviso-linha">⚠ {t}</p>
          ))}
          <label className="estoque-confirmar">
            <input type="checkbox" checked={conferido} onChange={(e) => setConferido(e.target.checked)} />
            Conferi no magazine físico: {previa.andares.map((a) => `posição ${a.posicaoEstoque} tem bloco ${infoCorBloco(a.corBloco)?.nome.toLowerCase()}`).join('; ')}.
          </label>
          <div className="estoque-acoes-linha">
            <button type="button" className="smart-btn smart-btn--primary" onClick={enviar} disabled={!conferido || ocupado || !!bloqueio}>
              {ocupado ? 'Enviando…' : 'Enviar pedido para a planta'}
            </button>
            <button type="button" className="smart-btn estoque-btn-secundario" onClick={() => (setPrevia(null), onPrevia?.([]))} disabled={ocupado}>
              Voltar
            </button>
          </div>
        </div>
      )}
      {mensagem && <p className={`estoque-msg estoque-msg--${mensagem.tipo}`}>{mensagem.texto}</p>}
    </section>
  );
}
