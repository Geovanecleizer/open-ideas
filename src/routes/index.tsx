import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { featuredProduct, products, shop } from "../data/store";
import { Footer, Header, ProductCard, QuickPurchase, ScrollCue } from "../components/storefront";
import { MotionMedia } from "../components/motion-media";
import { CampaignMarquee } from "../components/campaign";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [audience, setAudience] = useState<"todos" | "homem" | "mulher">("todos");
  const [look, setLook] = useState(0);
  const [featuredMedia, setFeaturedMedia] = useState({
    image: featuredProduct.images[0].src,
    video: featuredProduct.video,
  });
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
        <CampaignMarquee />

        <section className="intro section-shell">
          <div className="intro-heading">
            <span className="eyebrow">A ESSÊNCIA RUVOR</span>
            <h2>
              Menos ruído. <em>Mais presença.</em>
            </h2>
          </div>
          <p>
            Uma nova visão de streetwear começa pelo essencial: camiseta com atitude, caimento e
            espaço para você ser quem é.
          </p>
        </section>

        <div className="drop-signature" aria-label="Drop 001, edição inaugural RUVOR">
          <span className="drop-signature__number" aria-hidden="true">001.</span>
          <div className="drop-signature__copy">
            <strong>Uma nova forma de ocupar a rua.</strong>
            <span>EDIÇÃO INAUGURAL / BELO HORIZONTE / 2026</span>
          </div>
        </div>

        <section
          className="category-section section-shell"
          id="categorias"
          aria-labelledby="category-heading"
        >
          <div className="section-title-row">
            <div>
              <span className="eyebrow">DOIS OLHARES. A MESMA ESSÊNCIA.</span>
              <h2 id="category-heading">Descubra a coleção</h2>
            </div>
            <span className="section-note">RUVOR / DROP 001</span>
          </div>
          <div className="category-grid">
            <Link to="/homem" className="category-card">
              <img
                src="/media/collection-man-editorial.webp"
                alt="Coleção Homem: camiseta preta em composição urbana"
                loading="lazy"
              />
              <div className="category-card-shade" />
              <div className="category-card-copy">
                <span className="eyebrow">CAIMENTO AMPLO. ATITUDE LIVRE.</span>
                <h3>Homem</h3>
                <span className="category-cta">
                  Explorar coleção <ArrowUpRight size={19} />
                </span>
              </div>
            </Link>
            <Link to="/mulher" className="category-card">
              <img
                src="/media/collection-woman-editorial.webp"
                alt="Coleção Mulher: camiseta off-white em composição urbana"
                loading="lazy"
              />
              <div className="category-card-shade" />
              <div className="category-card-copy">
                <span className="eyebrow">ESSENCIAL, À SUA MANEIRA.</span>
                <h3>Mulher</h3>
                <span className="category-cta">
                  Explorar coleção <ArrowUpRight size={19} />
                </span>
              </div>
            </Link>
          </div>
        </section>

        <section
          className="collection section-shell"
          id="colecao"
          aria-labelledby="collection-heading"
        >
          <div className="section-title-row">
            <div>
              <span className="eyebrow">A PRIMEIRA SELEÇÃO</span>
              <h2 id="collection-heading">Essenciais do dia a dia</h2>
            </div>
            <span className="section-note">01—04 / CAMISETAS</span>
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
              src="/media/product-core-sand.mp4"
              poster="/media/catalog-sand-man.webp"
              alt="Camiseta areia em movimento"
            />
            <span>FORMAS PARA O DIA A DIA · 01</span>
          </div>
          <div className="editorial-copy">
            <span className="eyebrow">03 / A PROPOSTA</span>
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
              <span className="eyebrow">04 / SHOP THE LOOK</span>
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

        <section className="featured">
          <div className="featured-media">
            <MotionMedia
              key={featuredMedia.video}
              src={featuredMedia.video}
              poster={featuredMedia.image}
              alt="Camiseta em destaque"
            />
            <span>05 / PEÇA EM FOCO</span>
          </div>
          <div className="featured-purchase">
            <QuickPurchase
              product={featuredProduct}
              onColorChange={(image, video) => setFeaturedMedia({ image, video })}
            />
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
            <span className="eyebrow light">06 / NA RUA</span>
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
        <section className="social-preview section-shell">
          <div className="section-title-row">
            <div>
              <span className="eyebrow">07 / EDITORIAL + COMUNIDADE</span>
              <h2>
                Vista. Viva. <em>Compartilhe.</em>
              </h2>
            </div>
            <Link className="arrow-link" to="/na-rua">
              Entre nesse espaço <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="social-grid">
            <article className="social-card">
              <div className="social-card-image">
                <img
                  src="/media/catalog-bone-woman.webp"
                  alt="Editorial de camiseta off-white"
                  loading="lazy"
                />
              </div>
              <div className="social-card-caption">
                <span>RUVOR / EDITORIAL 01</span>
                <ArrowUpRight size={18} />
              </div>
            </article>
            <article className="social-card">
              <div className="social-card-image">
                <img
                  src="/media/catalog-charcoal-man.webp"
                  alt="Editorial de camiseta preta"
                  loading="lazy"
                />
              </div>
              <div className="social-card-caption">
                <span>RUVOR / EDITORIAL 02</span>
                <ArrowUpRight size={18} />
              </div>
            </article>
            <div className="social-future">
              <span>PRÓXIMO CAPÍTULO</span>
              <div>
                <strong>
                  Seu look
                  <br />
                  <em>aqui.</em>
                </strong>
                <p>Fotos de clientes, com autorização, depois do lançamento.</p>
              </div>
              <ArrowUpRight size={25} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
