import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Camera,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Heart,
  Instagram,
  MessageCircle,
  MoreHorizontal,
  Send,
  Share2,
} from "lucide-react";
import { useState } from "react";
import { MotionMedia } from "./motion-media";
import { formatPrice, products } from "../data/store";

// These are RUVOR-owned example creatives, not embedded Instagram posts or published ads.
// Existing packshots remain central instead of introducing photos of unrelated shirts.
const socialLooks = [
  {
    product: products[2]!,
    headline: "O essencial em off-white.",
    video: "/media/product-relaxed-offwhite.mp4",
    videoPoster: "/media/catalog-bone-woman.webp",
    pictures: [
      { src: "/media/packshot-relaxed-offwhite.webp", alt: "Camiseta Relaxed RUVOR off-white isolada" },
      { src: "/media/catalog-bone-woman.webp", alt: "Camiseta Relaxed RUVOR off-white no corpo" },
      { src: "/media/look-city.webp", alt: "Camiseta RUVOR em composição de rua" },
    ],
  },
  {
    product: products[0]!,
    headline: "Essencial em preto washed.",
    video: "/media/product-core-black.mp4",
    videoPoster: "/media/catalog-charcoal-man.webp",
    pictures: [
      { src: "/media/packshot-core-black.webp", alt: "Camiseta Core RUVOR preto washed isolada" },
      { src: "/media/catalog-charcoal-man.webp", alt: "Camiseta Core RUVOR preta no corpo" },
      { src: "/media/detail-collar.webp", alt: "Detalhe ilustrativo da gola da camiseta" },
    ],
  },
] as const;

export function SocialShopSection() {
  const [lookIndex, setLookIndex] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [shareMessage, setShareMessage] = useState("");
  const [demoMessage, setDemoMessage] = useState("");

  const look = socialLooks[lookIndex] ?? socialLooks[0];
  const product = look.product;
  const photo = look.pictures[photoIndex] ?? look.pictures[0];

  function chooseLook(step: -1 | 1) {
    setLookIndex((current) => (current + step + socialLooks.length) % socialLooks.length);
    setPhotoIndex(0);
    setLiked(false);
    setSaved(false);
    setShareMessage("");
    setDemoMessage("");
  }

  function choosePicture(step: -1 | 1) {
    setPhotoIndex((current) => (current + step + look.pictures.length) % look.pictures.length);
  }

  async function shareProduct() {
    const url = new URL(`/produto/${product.slug}`, window.location.origin).href;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: `${product.name} | RUVOR`, url });
        setShareMessage("Link enviado para compartilhamento.");
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
        setShareMessage("Não foi possível compartilhar. Use Ver no site.");
      }
      return;
    }
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(url);
        setShareMessage("Link da peça copiado.");
      } catch {
        setShareMessage("Abra a peça e copie o endereço pelo navegador.");
      }
    } else {
      setShareMessage("Abra a peça e copie o endereço pelo navegador.");
    }
  }

  function explainDemo() {
    setDemoMessage(
      "Este é um modelo visual da campanha. Comentários reais só estarão disponíveis em uma publicação oficial.",
    );
  }

  return (
    <section className="social-shop" aria-labelledby="social-shop-heading">
      <div className="social-shop-head section-shell">
        <div>
          <span className="eyebrow">RUVOR / SOCIAL COMMERCE</span>
          <h2 id="social-shop-heading">Viu no feed? <em>Encontre aqui.</em></h2>
        </div>
        <span className="social-shop-head-note">RUVOR / CAMPANHA DIGITAL 001</span>
      </div>

      <div className="social-ig-layout section-shell" data-look={lookIndex}>
        <div className="social-ig-film" aria-label="Vídeo editorial RUVOR">
          <MotionMedia
            key={look.video}
            src={look.video}
            poster={look.videoPoster}
            alt={`Campanha em vídeo para ${product.name}`}
            className="social-ig-film-media"
          />
          <div className="social-ig-film-caption">
            <span>RUVOR / SOCIAL CAMPAIGN</span>
            <strong>Do vídeo ao <em>seu estilo.</em></strong>
            <span>VISUALIZAÇÃO EDITORIAL</span>
          </div>
        </div>
        <article className="social-ig-post" aria-label="Prévia de publicação vertical inspirada no Instagram">
          <div className="social-ig-appbar" aria-hidden="true">
            <Camera size={19} strokeWidth={1.7} />
            <span>Instagram</span>
            <div><Clapperboard size={19} strokeWidth={1.7} /><Send size={19} strokeWidth={1.7} /></div>
          </div>
          <div className="social-ig-profile">
            <span className="social-ig-avatar">R.</span>
            <span className="social-ig-profile-copy">
              <strong>RUVOR</strong>
              <small>PRÉVIA DE CAMPANHA</small>
            </span>
            <MoreHorizontal size={22} aria-hidden="true" />
          </div>
          <div className="social-ig-post-image">
            <img key={photo.src} src={photo.src} alt={photo.alt} loading="lazy" width={800} height={1000} />
            <span className="social-ig-count">{photoIndex + 1}/{look.pictures.length}</span>
            <div className="social-ig-photo-arrows">
              <button type="button" onClick={() => choosePicture(-1)} aria-label="Imagem anterior">
                <ChevronLeft size={20} />
              </button>
              <button type="button" onClick={() => choosePicture(1)} aria-label="Próxima imagem">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          <div className="social-ig-actions">
            <div>
              <button
                type="button"
                aria-label="Curtir prévia"
                aria-pressed={liked}
                onClick={() => setLiked((current) => !current)}
              >
                <Heart size={23} fill={liked ? "currentColor" : "none"} />
              </button>
              <button type="button" aria-label="Sobre comentários" onClick={explainDemo}>
                <MessageCircle size={23} />
              </button>
              <button type="button" aria-label="Compartilhar link da peça" onClick={shareProduct}>
                <Send size={23} />
              </button>
            </div>
            <div className="social-ig-dots" role="group" aria-label="Escolher imagem da publicação">
              {look.pictures.map((picture, index) => (
                <button
                  type="button"
                  key={picture.src}
                  className={index === photoIndex ? "active" : ""}
                  onClick={() => setPhotoIndex(index)}
                  aria-label={`Ver imagem ${index + 1}`}
                  aria-pressed={index === photoIndex}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Salvar nesta prévia"
              aria-pressed={saved}
              onClick={() => setSaved((current) => !current)}
            >
              <Bookmark size={22} fill={saved ? "currentColor" : "none"} />
            </button>
          </div>
          <div className="social-ig-post-copy">
            <p><strong>RUVOR</strong> {look.headline}</p>
            <p className="social-ig-price">{product.name} · {formatPrice(product.price)}</p>
            <p className="social-ig-disclosure">Modelo visual no site; não é um post publicado no Instagram.</p>
          </div>
          <Link
            className="social-ig-post-cta"
            to="/produto/$slug"
            params={{ slug: product.slug }}
          >
            Ver no site <ArrowUpRight size={16} />
          </Link>
        </article>

        <article className="social-ig-ad" aria-label="Prévia de anúncio de catálogo inspirada no Instagram">
          <div className="social-ig-ad-header">
            <span className="social-ig-avatar">R.</span>
            <div>
              <strong>RUVOR</strong>
              <small>PRÉVIA DE ANÚNCIO · NÃO PUBLICADO</small>
            </div>
            <Instagram size={23} aria-hidden="true" />
          </div>
          <Link
            className="social-ig-ad-visual"
            to="/produto/$slug"
            params={{ slug: product.slug }}
            aria-label={`Ver camiseta ${product.name} no catálogo RUVOR`}
          >
            <img src={product.packshot} alt={`Camiseta RUVOR: ${product.name}`} loading="lazy" width={1000} height={1150} />
          </Link>
          <div className="social-ig-ad-product">
            <div>
              <h3>{product.name}</h3>
              <p>RUVOR · {formatPrice(product.price)}</p>
            </div>
            <Link className="social-ig-ad-cta" to="/produto/$slug" params={{ slug: product.slug }}>
              Comprar agora <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="social-ig-ad-actionbar">
            <button type="button" onClick={() => setLiked((current) => !current)} aria-pressed={liked}>
              <Heart size={18} fill={liked ? "currentColor" : "none"} /> Curtir
            </button>
            <button type="button" onClick={explainDemo}>
              <MessageCircle size={18} /> Comentar
            </button>
            <button type="button" onClick={shareProduct}>
              <Share2 size={18} /> Compartilhar
            </button>
          </div>
          <div className="social-ig-look-switch">
            <span>EXEMPLOS DE CRIATIVOS RUVOR</span>
            <div role="group" aria-label="Escolher outra camiseta">
              <button type="button" onClick={() => chooseLook(-1)} aria-label="Look anterior">
                <ChevronLeft size={20} />
              </button>
              <span>{lookIndex + 1} / {socialLooks.length}</span>
              <button type="button" onClick={() => chooseLook(1)} aria-label="Próximo look">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </article>
      </div>

      {(shareMessage || demoMessage) && (
        <p className="social-ig-feedback section-shell" role="status">
          {shareMessage || demoMessage}
        </p>
      )}
      <div className="social-shop-footer section-shell">
        <span>Prévia ilustrativa para a RUVOR. Não há publicação, anúncio pago ou selo de verificação associados a esses cards.</span>
        <Link to="/na-rua">Conheça a comunidade <ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}
