import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { products, shop } from "../data/store";
import { Footer, Header, ProductCard, ScrollCue } from "../components/storefront";

import {Store} from "../shop/Store";
export const Route = createFileRoute("/")({
 validateSearch: (s: Record<string,unknown>)=>String(s["chapter"])==="001"?{chapter:"001"}:{},
 component: Landing,
 head:()=>({meta:[{title:"DRAUX — Collection preview"},{name:"robots",content:"noindex"}]})
});
function Landing(){const search=Route.useSearch();return search.chapter==="001"?<Home/>:<Store page="home"/>}

function Home() {
  const [videoSrc, setVideoSrc] = useState<string>(shop.heroVideoDesktop);

  useEffect(() => {
    if (!("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sections = document.querySelectorAll<HTMLElement>(
      ".chapter-intro, .chapter-two-piece-grid, .chapter-design-story, .chapter-final",
    );
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove("draux-reveal-pending");
        entry.target.classList.add("draux-reveal-visible");
        observer.unobserve(entry.target);
      }
    }, { threshold: .08, rootMargin: "0px 0px -30px 0px" });
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top < window.innerHeight * .9) return;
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
            <img src={shop.heroPoster} className="hero-cinema-poster"
              alt="Prévia editorial da coleção" fetchPriority="high" />
            <video
              className="hero-cinema-video"
              src={videoSrc}
              onError={() => {
                if (videoSrc !== "/media/hero-motion.mp4") setVideoSrc("/media/hero-motion.mp4");
              }}
              autoPlay muted loop playsInline preload="auto"
              poster={shop.heroPoster} aria-hidden="true" tabIndex={-1}
            />
          </div>
          <div className="hero-shade" />
          <div className="hero-content">
            <span className="eyebrow light">DRAUX / CHAPTER 001</span>
            <h1>Presença.<br /><em>Sem excesso.</em></h1>
            <p>Duas peças. Uma identidade. Streetwear masculino pensado para permanecer.</p>
            <div className="hero-links">
              <a href="#colecao" className="button button-light">
                Conheça as duas peças <ArrowUpRight size={17} />
              </a>
              <Link to="/sobre" className="hero-secondary-link">
                A marca <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <ScrollCue />
        </section>

        <section className="chapter-collection section-shell" id="colecao" aria-labelledby="chapter-heading">
          <div className="chapter-intro">
            <div>
              <span className="eyebrow">CHAPTER 001 / PRIMEIRA COLEÇÃO</span>
              <h2 id="chapter-heading">Duas peças.<br /><em>Uma assinatura.</em></h2>
            </div>
            <p>
              A primeira proposta da DRAUX é intencional: uma camiseta minimalista
              para todos os dias e outra com identidade tipográfica nas costas.
              Duas criações, sem variações desnecessárias.
            </p>
          </div>
          <div className="chapter-two-piece-grid" aria-label="DRAUX — duas camisetas do Chapter 001">
            {products.map((product, index) => (
              <div className="chapter-piece" key={product.id}>
                <div className="chapter-piece-index">
                  <span>0{index + 1} / 02</span>
                  <span>{index === 0 ? "ESSENCIAL" : "ASSINATURA"}</span>
                </div>
                <ProductCard product={product} index={index} />
                <p className="chapter-piece-summary">
                  {index === 0
                    ? "Minimalismo no peito. Monograma na manga. Costas limpas."
                    : "Assinatura discreta na frente. Gráfico DRAUX marcante nas costas."}
                </p>
                <Link to="/produto/$slug" params={{ slug: product.slug }} className="chapter-piece-detail">
                  Conheça o conceito <ArrowUpRight size={16} />
                </Link>
              </div>
            ))}
          </div>
          <p className="chapter-preview-note">
            As peças ainda são propostas de design. Imagens, preços e tamanhos são ilustrativos;
            a DRAUX não confirmou estoque nem habilitou o checkout.
          </p>
        </section>

        <section className="chapter-design-story" aria-labelledby="chapter-story-heading">
          <div className="chapter-design-story-visual">
            <img
              src="/media/draux-signature-002-back-concept.svg"
              alt="Conceito da estampa DRAUX Signature 002 nas costas, em chumbo washed"
              loading="lazy" width={900} height={1200}
            />
            <span>002 / SIGNATURE — CONCEITO</span>
          </div>
          <div className="chapter-design-story-copy">
            <span className="eyebrow">UMA BASE. DUAS ATITUDES.</span>
            <h2 id="chapter-story-heading">Menos opções.<br /><em>Mais identidade.</em></h2>
            <p>
              A Essential 001 aposta no caimento amplo e na assinatura discreta.
              A Signature 002 compartilha essa proposta de modelagem e acrescenta
              uma composição gráfica feita para ser vista.
            </p>
            <p>
              O próximo passo é validar malha, gola, estampa e modelagem em amostras físicas.
              O objetivo não é parecer premium: é construir qualidade de verdade.
            </p>
            <Link to="/colecao" className="arrow-link">
              Explorar o Chapter 001 <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>

        <section className="chapter-final section-shell" aria-labelledby="chapter-final-heading">
          <span className="eyebrow">DRAUX / BRASIL</span>
          <h2 id="chapter-final-heading">Presença não depende<br /><em>de excesso.</em></h2>
          <div>
            <p>Streetwear contemporâneo. Uma primeira coleção com apenas duas peças e direção própria.</p>
            <Link to="/sobre" className="arrow-link">Conheça a marca <ArrowUpRight size={18} /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
