import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MotionMedia } from "./motion-media";
import { products, formatPrice } from "../data/store";

// Editorial examples of the CORE silhouette, not six separate manufactured SKUs.
const colors = [
  {
    name: "PRETO WASHED", short: "Preto washed", slug: "camiseta-core-preto",
    image: "/media/packshot-core-black.webp", model: "/media/catalog-charcoal-man.webp",
    price: products[0]!.price, conceptual: false,
  },
  {
    name: "AREIA", short: "Areia", slug: "camiseta-core-areia",
    image: "/media/packshot-core-sand.webp", model: "/media/catalog-sand-man.webp",
    price: products[1]!.price, conceptual: false,
  },
  {
    name: "OFF-WHITE", short: "Off-white", slug: "camiseta-core-offwhite",
    image: "/media/core-conceito-offwhite-frente.svg", model: "/media/core-conceito-offwhite-no-corpo.svg",
    price: products[2]!.price, conceptual: true,
  },
  {
    name: "CHUMBO", short: "Chumbo", slug: "camiseta-core-chumbo",
    image: "/media/core-conceito-chumbo-frente.svg", model: "/media/core-conceito-chumbo-no-corpo.svg",
    price: products[3]!.price, conceptual: true,
  },
  {
    name: "VERDE OLIVA", short: "Verde oliva", slug: "camiseta-core-oliva",
    image: "/media/core-conceito-oliva-frente.svg", model: "/media/core-conceito-oliva-no-corpo.svg",
    price: 149, conceptual: true,
  },
  {
    name: "MARROM", short: "Marrom", slug: "camiseta-core-marrom",
    image: "/media/core-conceito-marrom-frente.svg", model: "/media/core-conceito-marrom-no-corpo.svg",
    price: 149, conceptual: true,
  },
] as const;

export function LaunchTriptych() {
  return (
    <section className="launch-triptych" aria-label="Cores, detalhes e peça de estreia">
      <div className="launch-triptych-row">
        <article className="launch-tile launch-tile--colors">
          <MotionMedia
            src="/media/product-core-black.mp4"
            poster="/media/catalog-charcoal-man.webp"
            alt="Editorial em movimento da camiseta RUVOR preta"
            className="launch-tile-video"
          />
          <div className="launch-tile-copy">
            <span>RUVOR / CORES</span>
            <h2>Cores da estreia</h2>
            <p>Tons essenciais para todos os momentos.</p>
            <a href="#colecao" className="launch-tile-link">Explorar cores <ArrowUpRight size={16} /></a>
          </div>
        </article>
        <article className="launch-tile launch-tile--details">
          <img
            src="/media/detail-collar.webp"
            alt="Detalhe da gola e da textura do tecido da camiseta preta da prévia RUVOR"
            loading="lazy"
          />
          <div className="launch-tile-copy">
            <span>RUVOR / ESSÊNCIA</span>
            <h2>Caimento e detalhes</h2>
            <p>Um olhar mais atento ao essencial.</p>
            <Link to="/produto/$slug" params={{ slug: "camiseta-core-preto" }} className="launch-tile-link">
              Ver detalhes <ArrowUpRight size={16} />
            </Link>
          </div>
        </article>
      </div>
      <article className="launch-hero-shirt">
        <div className="launch-hero-shirt-copy">
          <span>RUVOR / PRIMEIRA EDIÇÃO</span>
          <h2>Peça de estreia</h2>
          <p>Uma silhueta, vários caminhos. O próximo movimento começa aqui.</p>
          <Link to="/produto/$slug" params={{ slug: "camiseta-core-offwhite" }}>
            Conhecer a peça <ArrowRight size={16} />
          </Link>
        </div>
        <img
          src="/media/core-conceito-offwhite-frente.svg"
          loading="lazy"
          alt="Ilustração conceitual da Camiseta Core off-white RUVOR, ainda não fotografada como peça física"
        />
        <span className="launch-hero-shirt-note">VISUALIZAÇÃO DIGITAL / PEÇA CONCEITUAL</span>
      </article>
    </section>
  );
}

/** Text stays near the bottom while the panels scroll underneath.
 *  No JS scroll listeners; CSS sticky avoids continuously re-rendering React.
 */
export function StickyColorStory() {
  return (
    <section className="sticky-color-story" aria-label="Preto washed e off-white: duas expressões da mesma camiseta">
      <div className="sticky-color-story-head section-shell">
        <span className="eyebrow">ESCOLHA A SUA DIREÇÃO</span>
        <p>DUAS ESSÊNCIAS · O MESMO MOVIMENTO <ArrowRight size={15}/></p>
      </div>
      <div className="sticky-color-story-grid">
        <article className="sticky-color-panel sticky-color-panel--dark">
          <img src="/media/catalog-charcoal-man.webp" loading="lazy" alt="Modelo masculino usando camiseta RUVOR preta em ambiente urbano"/>
          <div className="sticky-color-panel-label">
            <span>01 / A ESSÊNCIA</span>
            <h3>PRETO<br/>WASHED</h3>
            <Link to="/produto/$slug" params={{ slug: "camiseta-core-preto" }}>
              Conhecer a peça <ArrowUpRight size={17}/>
            </Link>
          </div>
        </article>
        <article className="sticky-color-panel sticky-color-panel--light">
          <img src="/media/core-conceito-offwhite-no-corpo.svg" loading="lazy" alt="Ilustração digital de modelo masculino usando camiseta Core off-white"/>
          <div className="sticky-color-panel-label">
            <span>02 / VISUALIZAÇÃO CONCEITUAL</span>
            <h3>OFF-<br/>WHITE</h3>
            <Link to="/produto/$slug" params={{ slug: "camiseta-core-offwhite" }}>
              Conhecer a peça <ArrowUpRight size={17}/>
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}

export function LaunchCollection() {
  return (
    <section className="launch-collection section-shell" id="colecao" aria-labelledby="launch-collection-heading">
      <div className="launch-collection-head">
        <div>
          <span className="eyebrow">RUVOR / PRIMEIRA EDIÇÃO</span>
          <h2 id="launch-collection-heading">Coleção de estreia</h2>
        </div>
        <Link to="/homem" className="launch-collection-all">Ver coleção <ArrowUpRight size={17}/></Link>
      </div>
      <div className="launch-collection-grid">
        {colors.map((item) => (
          <article className="launch-collection-card" key={item.slug}>
            <Link to="/produto/$slug" params={{ slug: item.slug }} className="launch-collection-image" aria-label={`Ver ${item.name}`}>
              <img className="launch-collection-packshot" src={item.image} loading="lazy" alt={`Frente da camiseta ${item.name} RUVOR`}/>
              <img className="launch-collection-onbody" src={item.model} loading="lazy" alt="" aria-hidden="true"/>
              <span className="launch-collection-state">{item.conceptual ? "CONCEITO" : "EDIÇÃO 001"}</span>
            </Link>
            <div className="launch-collection-info">
              <div><h3>CAMISETA CORE</h3><span>{item.name}</span></div>
              <span>{formatPrice(item.price)}</span>
            </div>
          </article>
        ))}
      </div>
      <p className="launch-collection-disclaimer">
        Uma modelagem, seis propostas de cor. Off-white, chumbo, oliva e marrom são estudos digitais; imagens, valores e disponibilidade ainda são demonstrativos.
      </p>
    </section>
  );
}

export function LaunchStreetSection() {
  const frames = [
    { src: "/media/catalog-charcoal-man.webp", alt: "Campanha editorial da camiseta preta no corpo" },
    { src: "/media/catalog-sand-man.webp", alt: "Campanha editorial da camiseta areia no corpo" },
    { src: "/media/campaign-hero.webp", alt: "Campanha de lançamento RUVOR em cenário urbano" },
    { src: "/media/detail-collar.webp", alt: "Textura de gola e acabamento da camiseta" },
    { src: "/media/packshot-core-black.webp", alt: "Camiseta RUVOR preta isolada em fotografia de produto" },
  ] as const;
  return (
    <section className="launch-street section-shell" aria-labelledby="launch-street-title">
      <div className="launch-street-intro">
        <h2 id="launch-street-title">Na rua</h2>
        <p>Uma marca feita para o movimento. <span>Editorial de estreia.</span></p>
        <Link to="/na-rua">Conheça Na Rua <ArrowUpRight size={16}/></Link>
      </div>
      <div className="launch-street-images">
        {frames.map((frame) => (
          <div className="launch-street-photo" key={frame.src}>
            <img src={frame.src} alt={frame.alt} loading="lazy"/>
          </div>
        ))}
      </div>
      <p className="launch-street-notice">Imagens editoriais de prévia, não fotografias de clientes. As marcações reais serão incluídas após autorização.</p>
    </section>
  );
}

export function CompactSocialPreview() {
  return (
    <section className="launch-social section-shell" aria-labelledby="launch-social-heading">
      <div className="launch-social-media">
        <MotionMedia
          src="/media/product-core-sand.mp4"
          poster="/media/catalog-sand-man.webp"
          alt="Vídeo editorial RUVOR da camiseta areia"
          className="launch-social-motion"
        />
      </div>
      <div className="launch-social-copy">
        <span className="eyebrow">RUVOR / DO FEED PARA A RUA</span>
        <h2 id="launch-social-heading">Viu no feed? <em>Encontre aqui.</em></h2>
        <p>Um vídeo de campanha. Uma peça para conhecer de perto. Sem anúncios ou interações simuladas.</p>
        <Link to="/produto/$slug" params={{ slug: "camiseta-core-areia" }}>
          Ver camiseta do vídeo <ArrowUpRight size={19}/>
        </Link>
        <small>Vídeo de prévia com a Camiseta Core Areia. A loja ainda não processa pedidos.</small>
      </div>
    </section>
  );
}
