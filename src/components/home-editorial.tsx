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
      aria-label={`Mensagem DRAUX: ${phrases.join(" · ")}`}
    >
      <div className="brand-ribbon-track" aria-hidden="true">
        <div className="brand-ribbon-group">{words}{words}</div>
        <div className="brand-ribbon-group">{words}{words}</div>
      </div>
    </div>
  );
}

/** Full-width cinematic video directly below the Hero; muted/looping with poster fallback. */
export function VideoCampaignBanner() {
  return (
    <section className="video-campaign-banner" aria-label="Campanha DRAUX em vídeo">
      <MotionMedia
        src={shop.editorialVideo}
        poster={shop.editorialPoster}
        alt="Vídeo da campanha editorial da DRAUX com camiseta em movimento"
        className="video-campaign-banner-media"
      />
      <div className="video-campaign-banner-overlay" aria-hidden="true">
        <span>DRAUX / 001</span>
        <span>ESSENCIAIS EM MOVIMENTO</span>
      </div>
    </section>
  );
}
