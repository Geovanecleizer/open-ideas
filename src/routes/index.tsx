import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { products, shop } from "../data/store";
import { Footer, Header, ProductCard, ScrollCue } from "../components/storefront";
import { MotionMedia } from "../components/motion-media";
import { SocialShopSection } from "../components/social-shop";
import { LookPointSection } from "../components/look-point";
import { StreetLookbook } from "../components/street-lookbook";
import { BrandRibbon, VideoCampaignBanner } from "../components/home-editorial";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [audience, setAudience] = useState<"todos" | "homem" | "mulher">("todos");
  // Three representative products keep the Home editorial rather than repetitive.
  // All products and conceptual colour studies remain available through the collection pages.
  const homeSelection = products.filter((product) =>
    ["rv-001", "rv-002", "rv-003"].includes(product.id),
  );
  const shown = homeSelection.filter(
    (product) =>
      audience === "todos" ||
      product.audience === "unissex" ||
      product.audience === audience,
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

        <VideoCampaignBanner />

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
                  ["homem", "Homem"],
                  ["mulher", "Mulher"],
                  ["todos", "Todos"],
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
          <div className="collection-more">
            <p>Três referências da coleção. Explore as demais versões em Homem e Mulher.</p>
            <div>
              <Link to="/homem">Explorar Homem <ArrowUpRight size={15} /></Link>
              <Link to="/mulher">Explorar Mulher <ArrowUpRight size={15} /></Link>
            </div>
          </div>
        </section>

        <BrandRibbon
          tone="ink"
          phrases={["RUVOR EM MOVIMENTO", "SEM UNIFORME", "A RUA É O PONTO DE PARTIDA"]}
        />

        <SocialShopSection />

        <LookPointSection />

        <BrandRibbon
          tone="sage"
          phrases={["DENTRO DA RUA", "VOLUME & ATITUDE", "SEU RITMO, SUA HISTÓRIA"]}
        />

        <StreetLookbook />
      </main>
      <Footer />
    </>
  );
}
