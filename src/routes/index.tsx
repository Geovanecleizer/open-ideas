import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { products, shop } from "../data/store";
import { Footer, Header, ProductCard, ScrollCue } from "../components/storefront";
import { MotionMedia } from "../components/motion-media";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [audience, setAudience] = useState<"todos" | "homem" | "mulher">("todos");
  const [look, setLook] = useState(0);
  const activeLookProduct = look === 0 ? products[0] : products[2]!;
  const shown = products.filter(
    (product) =>
      audience === "todos" ||
      product.audience === "unissex" || product.audience === audience,
  );
  return (
    <>
      <Header />
      <main>
        <section className="hero" aria-label="Campanha RUVOR">
          <MotionMedia
            className="hero-visual"
            src={shop.heroVideoDesktop}
            mobileSrc={shop.heroVideoMobile || undefined}
            poster={shop.heroPoster}
            alt="Campanha RUVOR em Belo Horizonte"
            priority
          />
          <div className="hero-shade" />
          <div className="hero-content">
            <span className="eyebrow light">BELO HORIZONTE · EST. 2026</span>
            <h1>
              O essencial.
              <br />
              <em>Em movimento.</em>
            </h1>
            <p>Camisetas amplas. Presença sem esforço.</p>
            <div className="hero-links">
              <Link to="/homem" className="button button-light">
                Homem <ArrowUpRight size={16} />
              </Link>
              <Link to="/mulher" className="button button-glass">
                Mulher <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
          <ScrollCue />
          <span className="hero-counter">CAPÍTULO 001 / O COMEÇO</span>
        </section>

        <section className="intro section-shell">
          <div className="intro-heading">
            <span className="eyebrow">RUVOR / PRIMEIRA EDIÇÃO</span>
            <h2>
              Seu básico, <em>sem regras.</em>
            </h2>
          </div>
          <p>
            Camisetas de modelagem ampla, cores versáteis e espaço para criar seu próprio estilo.
            Descubra as peças e escolha o seu caimento.
          </p>
        </section>

        <section
          className="collection section-shell"
          id="colecao"
          aria-labelledby="collection-heading"
        >
          <div className="section-title-row">
            <div>
              <span className="eyebrow">ESCOLHA SUA PEÇA</span>
              <h2 id="collection-heading">Explore a coleção</h2>
            </div>
            <span className="section-note">CAIMENTO LIVRE / CORES ESSENCIAIS</span>
          </div>
          <div className="collection-toolbar">
            <div className="collection-tabs" role="group" aria-label="Filtrar coleção">
              {(
                [
                  ["todos", "Todos"],
                  ["homem", "Homem"],
                  ["mulher", "Mulher"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  aria-pressed={audience === value}
                  className={audience === value ? "selected" : ""}
                  onClick={() => setAudience(value)}
                >
                  {label}
                </button>
              ))}
            </div>
            <span className="collection-count" aria-live="polite">
              {shown.length} peças
            </span>
          </div>
          <div className="product-grid" data-count={shown.length}>
            {shown.map((product, index) => (
              <ProductCard product={product} index={index} key={product.id} />
            ))}
          </div>
        </section>

        <section className="editorial">
          <div className="editorial-photo">
            <MotionMedia
              src={shop.editorialVideo}
              fallbackSrc={shop.editorialFallbackVideo}
              poster={shop.editorialPoster}
              alt="Camiseta areia em movimento"
            />
            <span>FORMAS PARA O DIA A DIA · 01</span>
          </div>
          <div className="editorial-copy">
            <span className="eyebrow">ALÉM DO BÁSICO</span>
            <h2>
              Feita para
              <br />
              <em>se mover.</em>
            </h2>
            <p>
              O básico tem força quando o corte, a cor e o jeito de usar fazem sentido. Uma coleção
              inicial enxuta para construir muitas combinações.
            </p>
            <Link className="arrow-link" to="/sobre">
              Conheça a RUVOR <ArrowUpRight size={18} />
            </Link>
            <img
              src="/media/detail-collar.webp"
              alt="Detalhe editorial de gola e tecido"
              loading="lazy"
            />
          </div>
        </section>

        <section className="look-section section-shell">
          <div className="section-title-row">
            <div>
              <span className="eyebrow">COMBINE COMO QUISER</span>
              <h2>
                O look em <em>movimento.</em>
              </h2>
            </div>
            <p>Toque nos pontos da foto para descobrir cada peça.</p>
          </div>
          <div className="look-layout">
            <div className="look-image">
              <img
                src="/media/look-city.webp"
                alt="Duas pessoas com camisetas preta e off-white em cenário urbano"
                loading="lazy"
              />
              <button
                className={`hotspot hotspot-one ${look === 0 ? "active" : ""}`}
                onClick={() => setLook(0)}
                aria-label="Selecionar camiseta preta"
              >
                +
              </button>
              <button
                className={`hotspot hotspot-two ${look === 1 ? "active" : ""}`}
                onClick={() => setLook(1)}
                aria-label="Selecionar camiseta off-white"
              >
                +
              </button>
              <span className="image-caption">RUVOR / IN THE CITY</span>
            </div>
            <div className="look-panel">
              <div className="look-panel-top">
                <span>LOOK 0{look + 1} / 02</span>
                <div>
                  <button onClick={() => setLook((look + 1) % 2)} aria-label="Look anterior">
                    <ChevronLeft size={18} />
                  </button>
                  <button onClick={() => setLook((look + 1) % 2)} aria-label="Próximo look">
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
              <img
                src={activeLookProduct.packshot}
                alt={`Foto de produto: ${activeLookProduct.name}`}
                loading="lazy"
              />
              <div className="look-panel-bottom">
                <div>
                  <span>PEÇA DO LOOK</span>
                  <h3>{activeLookProduct.name}</h3>
                </div>
                <Link
                  to="/produto/$slug"
                  params={{ slug: activeLookProduct.slug }}
                  aria-label="Ver peça do look"
                >
                  <ArrowUpRight size={24} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="size-banner section-shell">
          <span className="eyebrow">TUDO NO SEU CAIMENTO</span>
          <h2>
            Vista do <em>seu jeito.</em>
          </h2>
          <p>
            Encontre o tamanho ideal antes de decidir. Modelagem, medidas e transparência fazem
            parte da experiência.
          </p>
          <Link className="button button-outline" to="/guia-de-medidas">
            Ver guia de medidas <ArrowRight size={18} />
          </Link>
        </section>

        <section className="street-section">
          <div className="street-image">
            <img src="/media/look-city.webp" alt="Streetwear em cenário urbano" loading="lazy" />
          </div>
          <div className="street-content">
            <span className="eyebrow light">RUVOR / NA RUA</span>
            <h2>
              A cidade
              <br />é feita de <em>gente.</em>
            </h2>
            <p>
              Um espaço para os looks reais da comunidade RUVOR. Quando a loja estiver no ar, fotos
              autorizadas poderão aparecer aqui.
            </p>
            <Link className="button button-light" to="/na-rua">
              Conheça o espaço <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
