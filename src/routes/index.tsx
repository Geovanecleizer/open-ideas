import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { featuredProduct, products, resolveProductColor, shop } from "../data/store";
import { Footer, Header, ProductCard, QuickPurchase, ScrollCue } from "../components/storefront";
import { MotionMedia } from "../components/motion-media";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [audience, setAudience] = useState<"todos" | "homem" | "mulher">("todos");
  const [look, setLook] = useState(0);
  const [spotlightColor, setSpotlightColor] = useState(featuredProduct.colors[0].name);
  const [spotlightView, setSpotlightView] = useState<"studio" | "body">("studio");
  const { resolved: spotlightProduct, color: spotlightVariant } = resolveProductColor(
    featuredProduct,
    spotlightColor,
  );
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
            <span className="eyebrow light">RUVOR / BELO HORIZONTE</span>
            <h1>
              Forma livre.
              <br />
              <em>Presença real.</em>
            </h1>
            <p>O que você veste acompanha o seu movimento.</p>
            <div className="hero-links">
              <a href="#colecao" className="button button-light">
                Explorar coleção <ArrowUpRight size={17} />
              </a>
              <Link to="/sobre" className="hero-secondary-link">
                Nossa essência <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <ScrollCue />
          <span className="hero-counter">RUVOR / ESSENCIAIS PARA VIVER A RUA</span>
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

        <section className="home-spotlight section-shell" aria-labelledby="spotlight-heading">
          <div className="home-spotlight-heading">
            <div>
              <span className="eyebrow">UMA PEÇA, MUITAS FORMAS DE USAR</span>
              <h2 id="spotlight-heading">
                Destaque da <em>coleção.</em>
              </h2>
            </div>
            <span className="section-note">RUVOR / CAMISETA CORE</span>
          </div>
          <div className="home-spotlight-grid">
            <div className="home-spotlight-stage">
              <img
                key={spotlightView === "studio" ? spotlightProduct.packshot : spotlightVariant.image}
                className={spotlightView === "studio" ? "is-studio" : "is-body"}
                src={spotlightView === "studio" ? spotlightProduct.packshot : spotlightVariant.image}
                alt={
                  spotlightView === "studio"
                    ? `Camiseta ${spotlightProduct.name} na cor ${spotlightColor}, vista isolada`
                    : `Camiseta ${spotlightProduct.name} na cor ${spotlightColor} vestida no corpo`
                }
                loading="lazy"
              />
              <span className="home-spotlight-stage-caption">
                {spotlightView === "studio" ? "VISTA DA PEÇA" : "NO CORPO"} / {spotlightColor.toUpperCase()}
              </span>
              <div className="home-spotlight-switch" role="group" aria-label="Visualizar produto em destaque">
                <button
                  type="button"
                  className={spotlightView === "studio" ? "active" : ""}
                  aria-pressed={spotlightView === "studio"}
                  onClick={() => setSpotlightView("studio")}
                >
                  Peça
                </button>
                <button
                  type="button"
                  className={spotlightView === "body" ? "active" : ""}
                  aria-pressed={spotlightView === "body"}
                  onClick={() => setSpotlightView("body")}
                >
                  No corpo
                </button>
              </div>
            </div>
            <div className="home-spotlight-purchase">
              <span className="eyebrow">ENCONTRE SEU CAIMENTO</span>
              <p className="home-spotlight-intro">
                Veja a peça com mais atenção, compare cores e escolha seu tamanho.
              </p>
              <QuickPurchase
                product={featuredProduct}
                onColorChange={(image) => {
                  const chosen = featuredProduct.colors.find((option) => option.image === image);
                  setSpotlightColor(chosen?.name ?? featuredProduct.colors[0].name);
                }}
              />
              <Link
                to="/produto/$slug"
                params={{ slug: spotlightProduct.slug }}
                className="home-spotlight-details-link"
              >
                Ver fotos e detalhes desta peça <ArrowUpRight size={18} />
              </Link>
            </div>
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

        <section className="home-details section-shell" aria-labelledby="home-details-heading">
          <div className="section-title-row">
            <div>
              <span className="eyebrow">PEQUENOS DETALHES, OUTROS OLHARES</span>
              <h2 id="home-details-heading">
                A peça mais <em>de perto.</em>
              </h2>
            </div>
            <Link className="arrow-link" to="/guia-de-medidas">
              Entenda o caimento <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="home-details-grid">
            <article className="home-detail-card">
              <div className="home-detail-image">
                <img src="/media/detail-collar.webp" alt="Imagem editorial aproximada da gola de uma camiseta" loading="lazy" />
              </div>
              <div className="home-detail-caption">
                <span>01 / ACABAMENTO</span>
                <h3>Olhe de perto.</h3>
                <p>Textura, gola e detalhes apresentados em imagens editoriais da prévia.</p>
              </div>
            </article>
            <article className="home-detail-card">
              <div className="home-detail-image">
                <img src="/media/catalog-charcoal-woman.webp" alt="Modelo vestindo camiseta ampla em preto washed" loading="lazy" />
              </div>
              <div className="home-detail-caption">
                <span>02 / SILHUETA</span>
                <h3>Caimento em movimento.</h3>
                <p>Veja como a modelagem ampla aparece em diferentes composições.</p>
              </div>
            </article>
            <article className="home-detail-card">
              <div className="home-detail-image is-packshot">
                <img src="/media/packshot-core-sand.webp" alt="Camiseta Core areia isolada em fundo neutro" loading="lazy" />
              </div>
              <div className="home-detail-caption">
                <span>03 / PALETA</span>
                <h3>Cor que combina.</h3>
                <p>Comece pelas cores essenciais e construa um look do seu jeito.</p>
              </div>
            </article>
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
        <section className="home-service section-shell" aria-labelledby="service-heading">
          <div className="home-service-heading">
            <span className="eyebrow">ANTES DE ESCOLHER</span>
            <h2 id="service-heading">O que você precisa <em>saber.</em></h2>
            <p>Informações para explorar a coleção com clareza. A operação de vendas ainda está em preparação.</p>
          </div>
          <div className="home-service-grid">
            <Link to="/guia-de-medidas" className="home-service-item">
              <span>01 / TAMANHOS</span>
              <h3>Qual é o meu caimento?</h3>
              <p>Como medir sua camiseta e onde consultar orientações de tamanho.</p>
              <ArrowUpRight size={22} />
            </Link>
            <Link to="/entrega-e-trocas" className="home-service-item">
              <span>02 / INFORMAÇÕES DE COMPRA</span>
              <h3>Entrega e trocas.</h3>
              <p>Veja o que já está definido e o que será divulgado antes da abertura.</p>
              <ArrowUpRight size={22} />
            </Link>
            <Link to="/contato" className="home-service-item">
              <span>03 / RUVOR</span>
              <h3>Entre em contato.</h3>
              <p>Acompanhe a preparação dos canais oficiais de atendimento.</p>
              <ArrowUpRight size={22} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
