import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { MotionMedia } from "./motion-media";
import { shop } from "../data/store";

type RibbonTone = "ink" | "sage";

/** Two exact copies of the same group keep the right-to-left motion seamless. */
export function BrandRibbon({
  phrases,
  tone = "sage",
}: {
  phrases: readonly string[];
  tone?: RibbonTone;
}) {
  const words = phrases.map((phrase, index) => (
    <span key={index} className="brand-ribbon-item">
      {phrase}
      <span aria-hidden="true" className="brand-ribbon-star">✳</span>
    </span>
  ));
  return (
    <div
      className={`brand-ribbon brand-ribbon--${tone}`}
      role="region"
      aria-label={`Mensagem RUVOR: ${phrases.join(" · ")}`}
    >
      <div className="brand-ribbon-track" aria-hidden="true">
        <div className="brand-ribbon-group">{words}{words}</div>
        <div className="brand-ribbon-group">{words}{words}</div>
      </div>
    </div>
  );
}

/** Uses only short videos already in public/media; posters remain visible if autoplay is blocked. */
export function MovingEditorial() {
  return (
    <section className="moving-editorial" aria-labelledby="moving-editorial-heading">
      <div className="moving-editorial-header section-shell">
        <div>
          <span className="eyebrow">RUVOR / MOVIMENTO 001</span>
          <h2 id="moving-editorial-heading">
            Fora do feed. <em>Dentro da rua.</em>
          </h2>
        </div>
        <Link to="/na-rua" className="moving-editorial-link">
          Explore Na Rua <ArrowUpRight size={18} />
        </Link>
      </div>
      <div className="moving-editorial-filmstrip">
        <div className="moving-editorial-frame moving-editorial-frame--main">
          <MotionMedia
            src={shop.editorialVideo}
            poster={shop.editorialPoster}
            alt="Camiseta areia em movimento editorial da RUVOR"
            className="moving-editorial-media"
          />
          <span className="moving-editorial-stamp">01 / VOLUME</span>
        </div>
        <div className="moving-editorial-frame moving-editorial-frame--secondary">
          <MotionMedia
            src="/media/product-relaxed-black.mp4"
            poster="/media/catalog-charcoal-woman.webp"
            alt="Camiseta preta RUVOR em movimento editorial"
            className="moving-editorial-media"
          />
          <span className="moving-editorial-stamp">02 / PRESENÇA</span>
        </div>
      </div>
      <div className="moving-editorial-footer section-shell">
        <span>O ESSENCIAL EM MOVIMENTO</span>
        <span>RUVOR — BELO HORIZONTE</span>
      </div>
    </section>
  );
}
