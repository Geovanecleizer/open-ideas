import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { shop, products, formatPrice } from "../data/store";
import { MotionMedia } from "./motion-media";

/*
 * This is a complete Home v2 built around the six regions of the approved
 * editorial mockup. Visual source files are the actual repo media, never
 * non-existing mockup crops, customer endorsements or promised stock.
 */
const launchColours = [
  {
    slug: "camiseta-core-offwhite",
    label: "OFF-WHITE",
    image: "/media/packshot-relaxed-offwhite.webp",
    hover: "/media/core-conceito-offwhite-no-corpo.svg",
    preview: true,
  },
  {
    slug: "camiseta-core-preto",
    label: "PRETO WASHED",
    image: "/media/packshot-core-black.webp",
    hover: "/media/catalog-charcoal-man.webp",
    preview: false,
  },
  {
    slug: "camiseta-core-oliva",
    label: "VERDE OLIVA",
    image: "/media/core-conceito-oliva-frente.svg",
    hover: "/media/core-conceito-oliva-no-corpo.svg",
    preview: true,
  },
  {
    slug: "camiseta-core-chumbo",
    label: "CHUMBO",
    image: "/media/core-conceito-chumbo-frente.svg",
    hover: "/media/core-conceito-chumbo-no-corpo.svg",
    preview: true,
  },
  {
    slug: "camiseta-core-marrom",
    label: "MARROM",
    image: "/media/core-conceito-marrom-frente.svg",
    hover: "/media/core-conceito-marrom-no-corpo.svg",
    preview: true,
  },
  {
    slug: "camiseta-core-areia",
    label: "AREIA",
    image: "/media/packshot-core-sand.webp",
    hover: "/media/catalog-sand-man.webp",
    preview: false,
  },
] as const;

export function CinematicHero() {
  const [loaded, setLoaded] = useState(false);
  const [videoSrc, setVideoSrc] = useState<string>(shop.heroVideoDesktop);
  const handleVideoError = () => {
    setLoaded(false);
    // A versão comprimida ficará disponível assim que o arquivo for enviado ao
    // GitHub. Enquanto isso, preserve o vídeo da Hero que já existe no projeto.
    if (videoSrc === shop.heroVideoDesktop) {
      setVideoSrc(shop.heroVideoFallback);
    }
  };
  return (
    <section className="rv2-hero" aria-label="Coleção de estreia RUVOR">
      <img
        className="rv2-hero-poster"
        src="/media/catalog-charcoal-man.webp"
        alt="Modelo masculino usando camiseta preta em ambiente urbano"
        fetchPriority="high"
      />
      <video
        className={`rv2-hero-video${loaded ? " rv2-hero-video--ready" : ""}`}
        src={videoSrc}
        autoPlay muted loop playsInline preload="auto"
        poster="/media/catalog-charcoal-man.webp"
        onLoadedData={() => setLoaded(true)}
        onError={handleVideoError}
        aria-hidden="true"
        tabIndex={-1}
        disablePictureInPicture
      />
      <div className="rv2-hero-shade" aria-hidden="true"/>
      <div className="rv2-hero-content">
        <span className="rv2-eyebrow">RUVOR / NOVOS COMEÇOS</span>
        <h1>Seu estilo.<br/>Seu movimento.</h1>
        <p>Camisetas feitas para o seu ritmo, do plano ao improviso.</p>
        <div className="rv2-actions">
          <a className="rv2-button rv2-button--light" href="#colecao">Ver camisetas <ArrowRight size={16}/></a>
          <Link className="rv2-text-link rv2-text-link--light" to="/sobre">Conheça a RUVOR</Link>
        </div>
      </div>
    </section>
  );
}

export function EditorialMosaic() {
  return (
    <section className="rv2-mosaic" aria-label="Editorial da coleção masculina">
      <div className="rv2-mosaic-top">
        <article className="rv2-mosaic-tile">
          <MotionMedia
            src="/media/product-core-sand.mp4"
            poster="/media/catalog-sand-man.webp"
            className="rv2-mosaic-video"
            alt="Camiseta preta RUVOR em movimento"
          />
          <div className="rv2-mosaic-copy">
            <span className="rv2-eyebrow">RUVOR / CORES</span>
            <h2>Cores da estreia</h2>
            <p>Tons essenciais para todos os momentos.</p>
            <a href="#colecao" className="rv2-button rv2-button--light">Explorar cores <ArrowRight size={16}/></a>
          </div>
        </article>
        <article className="rv2-mosaic-tile rv2-mosaic-tile--detail">
          <img
            src="/media/detail-collar.webp"
            alt="Fotografia aproximada de gola, costura e textura do tecido da camiseta"
            loading="lazy"
          />
          <div className="rv2-mosaic-copy">
            <span className="rv2-eyebrow">RUVOR / ACABAMENTO</span>
            <h2>Caimento e detalhes</h2>
            <p>Qualidade nos detalhes que fazem a diferença.</p>
            <Link to="/produto/$slug" params={{ slug: "camiseta-core-preto" }} className="rv2-button rv2-button--light">
              Ver detalhes <ArrowRight size={16}/>
            </Link>
          </div>
        </article>
      </div>
      <article className="rv2-feature">
        <div className="rv2-feature-cloud" aria-hidden="true"/>
        <div className="rv2-feature-content">
          <span className="rv2-eyebrow">RUVOR / NOSSA COLEÇÃO</span>
          <h2>Peça de estreia</h2>
          <p>A camiseta essencial da RUVOR.<br/>Feita para o agora e para o que vem depois.</p>
          <Link className="rv2-button rv2-button--light" to="/produto/$slug" params={{slug:"camiseta-relaxed-offwhite"}}>
            Conhecer a coleção <ArrowRight size={16}/>
          </Link>
        </div>
        <img
          src="/media/packshot-relaxed-offwhite.webp"
          alt="Fotografia isolada da camiseta RUVOR off-white"
          loading="lazy"
        />
        <small>IMAGEM DE PRÉVIA / COLEÇÃO DEMONSTRATIVA</small>
      </article>
    </section>
  );
}

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

/* The title remains on the screen for a portion of each tall image.
 * A passive scroll listener updates the CSS --rv2-progress only once per frame,
 * making the text subtly move down relative to the image as the wheel scrolls.
 */
export function StickyColours() {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = container.getBoundingClientRect();
      const progress = clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height));
      container.style.setProperty("--rv2-progress", progress.toFixed(4));
    };
    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="rv2-direction" aria-label="Conheça o preto washed e o off-white" ref={containerRef}>
      <div className="rv2-direction-kicker">
        <span>ESCOLHA A SUA DIREÇÃO</span>
        <span>DUAS ESSÊNCIAS, O MESMO MOVIMENTO <ArrowRight size={15}/></span>
      </div>
      <div className="rv2-direction-grid">
        <article className="rv2-direction-panel">
          <img
            src="/media/catalog-charcoal-man.webp"
            alt="Modelo RUVOR vestindo camiseta preto washed"
            loading="lazy"
          />
          <div className="rv2-direction-caption">
            <span>01 / COR DE ESTREIA</span>
            <h2>PRETO<br/>WASHED</h2>
            <Link to="/produto/$slug" params={{slug:"camiseta-core-preto"}}>
              Ver camiseta <ArrowUpRight size={17}/>
            </Link>
          </div>
        </article>
        <article className="rv2-direction-panel rv2-direction-panel--white">
          <img
            src="/media/packshot-relaxed-offwhite.webp"
            alt="Fotografia de camiseta off-white da coleção demonstrativa RUVOR"
            loading="lazy"
          />
          <div className="rv2-direction-caption">
            <span>02 / COR DE ESTREIA</span>
            <h2>OFF-<br/>WHITE</h2>
            <Link to="/produto/$slug" params={{slug:"camiseta-relaxed-offwhite"}}>
              Ver camiseta <ArrowUpRight size={17}/>
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}

export function DebutCollection() {
  return (
    <section className="rv2-collection" id="colecao" aria-labelledby="rv2-collection-title">
      <div className="rv2-section-heading">
        <div>
          <span className="rv2-eyebrow">RUVOR / EDIÇÃO 001</span>
          <h2 id="rv2-collection-title">Coleção de estreia</h2>
        </div>
        <Link to="/homem">Ver todas <ArrowUpRight size={15}/></Link>
      </div>
      <div className="rv2-products">
        {launchColours.map((item) => {
          const product = products.find((p) => p.slug === item.slug);
          return (
            <article className="rv2-product" key={item.slug}>
              <Link to="/produto/$slug" params={{slug:item.slug}} className="rv2-product-image" aria-label={`Ver ${item.label}`}>
                <img className="rv2-product-front" src={item.image} alt={`Camiseta RUVOR ${item.label}`} loading="lazy"/>
                <img className="rv2-product-hover" src={item.hover} alt="" loading="lazy" aria-hidden="true"/>
                {item.preview && <span className="rv2-product-flag">CONCEITO</span>}
              </Link>
              <div className="rv2-product-info">
                <strong>Camiseta Core</strong>
                <span>{item.label}</span>
                <small>{product ? formatPrice(product.price) : "Preço a definir"}</small>
              </div>
            </article>
          );
        })}
      </div>
      <p className="rv2-product-note">
        Catálogo ilustrativo: algumas cores são estudos digitais, sem estoque confirmado. As fotos finais serão substituídas pela coleção produzida.
      </p>
    </section>
  );
}

const streetFrames = [
  { src: "/media/catalog-charcoal-man.webp", alt: "Modelo masculino RUVOR usando camiseta preta" },
  { src: "/media/catalog-sand-man.webp", alt: "Modelo masculino RUVOR usando camiseta areia" },
  { src: "/media/collection-man-editorial.webp", alt: "Fotografia editorial masculina da coleção" },
  { src: "/media/detail-collar.webp", alt: "Detalhe do acabamento de camiseta RUVOR" },
  { src: "/media/packshot-core-black.webp", alt: "Camiseta RUVOR preta isolada" },
] as const;

export function StreetTeaser() {
  return (
    <section className="rv2-street" aria-labelledby="rv2-street-title">
      <div className="rv2-street-label">
        <h2 id="rv2-street-title">Na rua</h2>
        <p>RUVOR em movimento.<br/>Você faz parte disso.</p>
        <Link to="/na-rua">Ver mais <ArrowUpRight size={15}/></Link>
      </div>
      <div className="rv2-street-gallery">
        {streetFrames.map((item) => (
          <Link to="/na-rua" className="rv2-street-item" key={item.src}>
            <img src={item.src} alt={item.alt} loading="lazy"/>
          </Link>
        ))}
      </div>
      <small>Imagens editoriais de prévia; publicações reais de clientes dependem de autorização.</small>
    </section>
  );
}
