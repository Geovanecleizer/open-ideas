import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { featuredProduct, products, shop } from "../data/store";
import { Footer, Header, ProductCard, QuickPurchase, ScrollCue } from "../components/storefront";
import { CampaignMarquee } from "../components/campaign";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [audience, setAudience] = useState<"homem" | "mulher">("homem");
  const [look, setLook] = useState(0);
  const activeLookProduct = look === 0 ? products[0] : products[2]!;
  const shown =
    audience === "homem"
      ? products.filter((p) => p.audience === "unissex")
      : products.filter((p) => p.audience === "mulher");
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          {shop.heroVideoDesktop ? (
            <video className="hero-media" autoPlay muted playsInline loop poster={shop.heroPoster}>
              {shop.heroVideoMobile && (
                <source src={shop.heroVideoMobile} media="(max-width: 700px)" />
              )}
              <source src={shop.heroVideoDesktop} />
            </video>
          ) : (
            <img
              className="hero-media"
              src={shop.heroPoster}
              alt="Duas pessoas vestindo camisetas em cenário urbano"
            />
          )}
          <div className="hero-shade" />
          <div className="hero-content">
            <span className="eyebrow light">DROP 001 / BELO HORIZONTE</span>
            <h1>
              Camisetas para
              <br />
              <em>viver a rua.</em>
            </h1>
            <p>Formas amplas. Cores que ficam. Peças para todos os seus caminhos.</p>
            <Link to="/homem" className="button button-light">
              Explorar coleção <ArrowUpRight size={18} />
            </Link>
          </div>
          <ScrollCue />
          <span className="hero-counter">RUVOR / 2026</span>
        </section>
        <CampaignMarquee />

        <section className="intro section-shell">
          <div className="intro-index">01 / O COMEÇO</div>
          <div>
            <h2>
              Menos ruído.
              <br />
              <em>Mais presença.</em>
            </h2>
            <p>
              Uma nova visão de streetwear começa pelo essencial: camiseta com atitude, caimento e
              espaço para você ser quem é.
            </p>
          </div>
          <span className="intro-mark">R.</span>
        </section>

        <section className="collection section-shell" id="colecao">
          <div className="section-title-row">
            <div>
              <span className="eyebrow">02 / NOSSA SELEÇÃO</span>
              <h2>
                Escolha sua <em>forma.</em>
              </h2>
            </div>
            <Link to={audience === "homem" ? "/homem" : "/mulher"} className="arrow-link">
              Ver coleção completa <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="collection-tabs" role="tablist" aria-label="Coleções">
            <button
              role="tab"
              aria-selected={audience === "homem"}
              className={audience === "homem" ? "selected" : ""}
              onClick={() => setAudience("homem")}
            >
              HOMEM <span>01</span>
            </button>
            <button
              role="tab"
              aria-selected={audience === "mulher"}
              className={audience === "mulher" ? "selected" : ""}
              onClick={() => setAudience("mulher")}
            >
              MULHER <span>02</span>
            </button>
          </div>
          <div className="product-grid">
            {shown.map((p, i) => (
              <ProductCard product={p} index={i} key={p.id} />
            ))}
            <Link className="collection-feature" to={audience === "homem" ? "/homem" : "/mulher"}>
              <div className="collection-feature-image">
                <img
                  src={
                    audience === "homem"
                      ? "/media/collection-man-editorial.webp"
                      : "/media/collection-woman-editorial.webp"
                  }
                  alt={
                    audience === "homem"
                      ? "Outro modelo veste camiseta preta da coleção masculina"
                      : "Outra modelo veste camiseta off-white da coleção feminina"
                  }
                  loading="lazy"
                />
                <span>RUVOR / EDITORIAL 03</span>
              </div>
              <div className="collection-feature-caption">
                <strong>Descubra a coleção</strong>
                <ArrowUpRight size={21} />
              </div>
            </Link>
          </div>
        </section>

        <section className="editorial">
          <div className="editorial-photo">
            <img
              src="/media/catalog-sand-man.webp"
              alt="Camiseta areia em visual urbano"
              loading="lazy"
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
                src={activeLookProduct.images[0].src}
                alt={activeLookProduct.images[0].alt}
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
            {featuredProduct.video ? (
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                poster={featuredProduct.images[0].src}
                src={featuredProduct.video}
                aria-label="Prévia animada da camiseta em destaque"
              />
            ) : (
              <img
                src={featuredProduct.images[0].src}
                alt={featuredProduct.images[0].alt}
                loading="lazy"
              />
            )}
            <span>05 / PEÇA EM FOCO</span>
          </div>
          <div className="featured-purchase">
            <QuickPurchase product={featuredProduct} />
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
