import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { products, shop, type Product } from "../data/store";
import { Footer, Header, ProductCard, ScrollCue } from "../components/storefront";
import { SocialShopSection } from "../components/social-shop";
import { LookPointSection } from "../components/look-point";
import { StreetLookbook } from "../components/street-lookbook";

export const Route = createFileRoute("/")({ component: Home });

// Quatro referências editoriais do catálogo masculino demonstrativo.
// Nenhuma peça ou quantidade em estoque é presumida.
type PreviewLook = { product: Product; color: string };
const menLooks: PreviewLook[] = [
  { product: products[0]!, color: "Preto washed" },
  { product: products[1]!, color: "Areia" },
  { product: products[2]!, color: "Off-white" },
  { product: products[3]!, color: "Chumbo" },
];

function CollectionShelf({
  title,
  audience,
  subtitle,
  items,
}: {
  title: string;
  audience: "homem";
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
          <span className="eyebrow">DRAUX / COLEÇÃO EM DESTAQUE</span>
          <h3 id={`home-${audience}-heading`}>{title}<em>.</em></h3>
        </div>
        <div className="home-shelf-aside">
          <p>{subtitle}</p>
          <Link to="/homem">
            Explorar camisetas
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
      <div className="home-shelf-grid" aria-label={`Quatro referências da seleção ${title}`}>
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
        Referências visuais da coleção em desenvolvimento. Imagens, preços e disponibilidade são ilustrativos.
      </p>
    </section>
  );
}

function CollectionInterlude() {
  return (
    <section className="home-collection-interlude" aria-label="Manifesto visual da coleção">
      <div className="home-collection-interlude-copy">
        <span className="eyebrow">DRAUX / NOSSA VISÃO</span>
        <p>A forma define<br /><em>a presença.</em></p>
        <span className="home-interlude-detail">PROPORÇÃO. TEXTURA. IDENTIDADE.</span>
      </div>
      <div className="home-collection-interlude-image">
        <img
          src="/media/collection-man-editorial.webp"
          loading="lazy"
          alt="Editorial masculino DRAUX em cenário urbano"
          width={1100}
          height={1200}
        />
        <span>DRAUX / ESSENTIAL 001</span>
      </div>
    </section>
  );
}

function CollaborationBand() {
  return (
    <aside className="draux-collaboration-band" aria-label="Faixa institucional da DRAUX">
      <div className="draux-collaboration-inner section-shell">
        <span className="draux-collaboration-brand">
          <img src="/brand/draux-wordmark-light.svg" alt="DRAUX" width={742} height={160} loading="lazy" />
        </span>
        <span>DESIGN AUTORAL</span>
        <span>BRASIL</span>
        <span>STREETWEAR CONTEMPORÂNEO</span>
        <Link to="/sobre">CONHEÇA A MARCA <ArrowUpRight size={15} /></Link>
      </div>
    </aside>
  );
}

function Home() {
  const [videoSrc, setVideoSrc] = useState<string>(shop.heroVideoDesktop);

  // Progressive enhancement: without motion support, all content stays visible.
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sections = document.querySelectorAll<HTMLElement>(
      ".home-collection-heading, .home-collection-shelf, .home-collection-interlude, .draux-collaboration-band",
    );
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove("draux-reveal-pending");
        entry.target.classList.add("draux-reveal-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      section.classList.add("draux-reveal-pending");
      observer.observe(section);
    });
    return () => {
      observer.disconnect();
      sections.forEach((section) => section.classList.remove("draux-reveal-pending", "draux-reveal-visible"));
    };
  }, []);

  return (
    <>
      <Header />
      <main>
        <section className="hero" aria-label="Campanha DRAUX em vídeo">
          <div className="hero-visual hero-cinema">
            <img
              src={shop.heroPoster}
              className="hero-cinema-poster"
              alt="Prévia editorial da coleção"
              fetchPriority="high"
            />
            <video
              className="hero-cinema-video"
              src={videoSrc}
              onError={() => { if (videoSrc !== "/media/hero-motion.mp4") setVideoSrc("/media/hero-motion.mp4"); }}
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
            <span className="eyebrow light">DRAUX / ESSENTIAL 001</span>
            <h1>
              Presença.
              <br />
              <em>Sem excesso.</em>
            </h1>
            <p>Streetwear contemporâneo. Silhuetas amplas, tons essenciais e identidade própria.</p>
            <div className="hero-links">
              <a href="#colecao" className="button button-light">
                Explorar coleção <ArrowUpRight size={17} />
              </a>
              <Link to="/sobre" className="hero-secondary-link">
                A marca <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <ScrollCue />
        </section>

        <div className="home-collections" id="colecao">
          <div className="home-collection-heading section-shell">
            <div>
              <span className="eyebrow">ESSENTIAL 001</span>
              <h2>O essencial, <em>com presença.</em></h2>
            </div>
            <p>Conheça as primeiras peças e os detalhes que definem a direção DRAUX.</p>
          </div>

          <CollectionShelf
            title="Essentials"
            audience="homem"
            subtitle="Camisetas oversized, proporções amplas e uma paleta de tons essenciais."
            items={menLooks}
          />
          <CollectionInterlude />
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
