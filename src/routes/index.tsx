import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { products, shop, type Product } from "../data/store";
import { Footer, Header, ProductCard, ScrollCue } from "../components/storefront";
import { SocialShopSection } from "../components/social-shop";
import { LookPointSection } from "../components/look-point";
import { StreetLookbook } from "../components/street-lookbook";

export const Route = createFileRoute("/")({ component: Home });

// Editorial looks curated from the existing preview assortment. The same unisex
// silhouettes can appear in both categories; no extra stock is implied.
type PreviewLook = { product: Product; color: string };
const menLooks: PreviewLook[] = [
  { product: products[0]!, color: "Preto washed" },
  { product: products[1]!, color: "Areia" },
  { product: products[2]!, color: "Off-white" },
  { product: products[3]!, color: "Chumbo" },
  { product: products[5]!, color: "Preto washed" },
];
const womenLooks: PreviewLook[] = [
  { product: products[4]!, color: "Off-white" },
  { product: products[5]!, color: "Preto washed" },
  { product: products[2]!, color: "Off-white" },
  { product: products[3]!, color: "Chumbo" },
  { product: products[1]!, color: "Areia" },
];

function CollectionShelf({
  title,
  audience,
  subtitle,
  items,
}: {
  title: string;
  audience: "homem" | "mulher";
  subtitle: string;
  items: PreviewLook[];
}) {
  return (
    <section
      className={`home-collection-shelf home-collection-shelf--${audience} section-shell`}
      aria-labelledby={`home-${audience}-heading`}
    >
      <div className="home-shelf-top">
        <div>
          <span className="eyebrow">RUVOR / COLEÇÃO EM DESTAQUE</span>
          <h3 id={`home-${audience}-heading`}>{title}<em>.</em></h3>
        </div>
        <div className="home-shelf-aside">
          <p>{subtitle}</p>
          <Link to={audience === "homem" ? "/homem" : "/mulher"}>
            Ver coleção {audience === "homem" ? "masculina" : "feminina"}
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
      <div className="home-shelf-grid" aria-label={`Cinco looks da seleção ${title}`}>
        {items.map(({ product, color }, index) => (
          <ProductCard
            key={`${audience}-${product.slug}-${color}`}
            product={product}
            initialColor={color}
            index={index}
          />
        ))}
      </div>
      <p className="home-shelf-caption">
        Cinco referências visuais da coleção demonstrativa. Cores e imagens não representam estoque confirmado.
      </p>
    </section>
  );
}

function CollectionInterlude() {
  return (
    <section className="home-collection-interlude" aria-label="Manifesto visual da coleção">
      <div className="home-collection-interlude-copy">
        <span className="eyebrow">RUVOR / DUAS PERSPECTIVAS</span>
        <p>O mesmo ritmo.<br /><em>Infinitas formas.</em></p>
        <span className="home-interlude-detail">CRIADA PARA QUEM VESTE A PRÓPRIA HISTÓRIA.</span>
      </div>
      <div className="home-collection-interlude-image">
        <img
          src="/media/look-city.webp"
          loading="lazy"
          alt="Editorial RUVOR em cenário urbano com duas pessoas"
          width={1100}
          height={1200}
        />
        <span>RUVOR / BELO HORIZONTE</span>
      </div>
    </section>
  );
}

function CollaborationBand() {
  return (
    <aside className="ruvor-collaboration-band" aria-label="Faixa institucional da RUVOR">
      <div className="ruvor-collaboration-inner section-shell">
        <span className="ruvor-collaboration-brand">RUVOR<span>.</span></span>
        <span>MODA AUTORAL</span>
        <span>BELO HORIZONTE</span>
        <span>CULTURA DE RUA</span>
        <Link to="/sobre">COLABORAÇÕES ABERTAS <ArrowUpRight size={15} /></Link>
      </div>
    </aside>
  );
}

function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero" aria-label="Campanha RUVOR em vídeo">
          <div className="hero-visual hero-cinema">
            <img
              src={shop.heroPoster}
              className="hero-cinema-poster"
              alt="Campanha RUVOR em Belo Horizonte"
              fetchPriority="high"
            />
            <video
              className="hero-cinema-video"
              src={shop.heroVideoDesktop}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={shop.heroPoster}
              aria-hidden="true"
              tabIndex={-1}
            />
          </div>
          <div className="hero-shade" />
          <div className="hero-content">
            <span className="eyebrow light">RUVOR / BELO HORIZONTE</span>
            <h1>
              Seu estilo.
              <br />
              <em>Seu movimento.</em>
            </h1>
            <p>Camisetas essenciais para vestir do seu jeito.</p>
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
        </section>

        <div className="home-collections" id="colecao">
          <div className="home-collection-heading section-shell">
            <div>
              <span className="eyebrow">ESCOLHA A SUA DIREÇÃO</span>
              <h2>Explore a <em>coleção.</em></h2>
            </div>
            <p>Uma prévia de looks para encontrar seu caimento. Os detalhes estão em cada peça.</p>
          </div>

          <CollectionShelf
            title="Homem"
            audience="homem"
            subtitle="Essenciais em tons neutros, caimento livre e atitude urbana."
            items={menLooks}
          />
          <CollectionInterlude />
          <CollectionShelf
            title="Mulher"
            audience="mulher"
            subtitle="Formas amplas e versáteis para vestir do seu jeito."
            items={womenLooks}
          />
        </div>

        <CollaborationBand />

        <SocialShopSection />

        <LookPointSection />

        <StreetLookbook />
      </main>
      <Footer />
    </>
  );
}
