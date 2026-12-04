/**
 * Visão geral → "Telas dos grupos (ao vivo)".
 *
 * Pedido do professor: mostrar na tela principal uma parte da tela de CADA grupo, sem refazer nada.
 * Cada quadro é a própria aba do grupo (/operacao, /robo, /estoque, /expedicao) aberta em modo
 * "embed" (Shell sem cabeçalho/menu) dentro de uma janela isolada (iframe), reduzida em escala.
 * Assim é literalmente a tela que o grupo entregou, com os mesmos dados, e o CSS/JS de um grupo
 * não interfere no outro nem no Shell. A miniatura é só de visualização: o clique abre a aba.
 */
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { navigateToUrl } from "single-spa";
import { MODULE_ROUTES } from "../config/routes";

/** Largura "de desktop" em que a tela do grupo é desenhada antes de reduzir. */
const LARGURA_TELA = 1280;
/** Altura visível da miniatura (mostra o topo da tela do grupo). */
const ALTURA_JANELA = 300;

export function embedUrl(path: string): string {
  return `${path}?embed=1`;
}

function Miniatura({ path, titulo }: { path: string; titulo: string }) {
  const janela = useRef<HTMLDivElement>(null);
  const [escala, setEscala] = useState(0.45);

  useEffect(() => {
    const el = janela.current;
    if (!el) return;
    const medir = () => setEscala(Math.min(1, el.clientWidth / LARGURA_TELA));
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={janela} className="gp-janela" style={{ height: ALTURA_JANELA }}>
      <iframe
        src={embedUrl(path)}
        title={`Tela ao vivo — ${titulo}`}
        tabIndex={-1}
        loading="lazy"
        style={{
          width: LARGURA_TELA,
          height: ALTURA_JANELA / escala,
          transform: `scale(${escala})`,
        }}
      />
    </div>
  );
}

function abrir(e: MouseEvent<HTMLAnchorElement>) {
  e.preventDefault();
  navigateToUrl(e.currentTarget.href);
}

export function GroupPreviews() {
  return (
    <section className="gp" aria-labelledby="gp-titulo">
      <div className="gp__head">
        <h2 id="gp-titulo">Telas dos grupos · ao vivo</h2>
        <p>Trecho da tela original de cada grupo, sem alteração. Clique para abrir a tela completa.</p>
      </div>
      <div className="gp__grid">
        {MODULE_ROUTES.map((r) => (
          <article key={r.path} className="gp-card" data-smart40-preview={`g${r.group}`}>
            <header className="gp-card__head">
              <span className="gp-card__group">G{r.group}</span>
              <span className="gp-card__title">{r.title}</span>
              <span className="gp-card__live" aria-label="ao vivo"><i />ao vivo</span>
            </header>
            <a href={r.path} onClick={abrir} className="gp-card__link" aria-label={`Abrir a tela completa: ${r.title}`}>
              <Miniatura path={r.path} titulo={r.title} />
              <span className="gp-card__cta">Abrir tela completa →</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
