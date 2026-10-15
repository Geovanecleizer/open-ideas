import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { shop } from "../data/store";
import { Footer, Header, ScrollCue } from "../components/storefront";
import { LaunchTriptych, StickyColorStory, LaunchCollection, CompactSocialPreview } from "../components/launch-editorial";
import { LookPointSection } from "../components/look-point";
import { StreetLookbook } from "../components/street-lookbook";

export const Route = createFileRoute("/")({ component: Home });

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
            <span className="eyebrow light">RUVOR / PRIMEIRA EDIÇÃO</span>
            <h1>Seu estilo.<br /><em>Seu movimento.</em></h1>
            <p>Camisetas de modelagem ampla, pensadas para o seu ritmo.</p>
            <div className="hero-links">
              <a href="#colecao" className="button button-light">
                Ver camisetas <ArrowUpRight size={17}/>
              </a>
              <Link to="/sobre" className="hero-secondary-link">
                Nossa essência <ArrowRight size={16}/>
              </Link>
            </div>
          </div>
          <ScrollCue />
        </section>

        <LaunchTriptych />
        <StickyColorStory />
        <LaunchCollection />
        <LookPointSection />
        <StreetLookbook />
        <CompactSocialPreview />
      </main>
      <Footer />
    </>
  );
}
