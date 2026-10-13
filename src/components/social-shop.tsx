import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Heart,
  Instagram,
  MessageCircle,
  Send,
  Share2,
} from "lucide-react";
import { useState } from "react";
import { formatPrice, products } from "../data/store";
import { MotionMedia } from "./motion-media";

// Editorial previews built with the RUVOR media already in the repository.
// They are NOT published Instagram content, paid advertisements or partnerships.
const looks = [
  {
    product: products[2]!,
    video: "/media/product-relaxed-offwhite.mp4",
    videoPoster: "/media/catalog-bone-woman.webp",
    pictures: [
      { src: "/media/packshot-relaxed-offwhite.webp", alt: "Camiseta Relaxed off-white RUVOR" },
      { src: "/media/catalog-bone-woman.webp", alt: "Camiseta off-white no corpo" },
      { src: "/media/look-city.webp", alt: "Campanha de rua RUVOR" },
    ],
  },
  {
    product: products[0]!,
    video: "/media/product-core-black.mp4",
    videoPoster: "/media/catalog-charcoal-man.webp",
    pictures: [
      { src: "/media/packshot-core-black.webp", alt: "Camiseta Core preto washed RUVOR" },
      { src: "/media/catalog-charcoal-man.webp", alt: "Camiseta preta no corpo" },
      { src: "/media/detail-collar.webp", alt: "Detalhe da camiseta preta" },
    ],
  },
] as const;

export function SocialShopSection() {
  const [lookIndex, setLookIndex] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [notice, setNotice] = useState("");

  const selected = looks[lookIndex] ?? looks[0];
  const product = selected.product;
  const photo = selected.pictures[photoIndex] ?? selected.pictures[0];

  function changeLook(direction: -1 | 1) {
    setLookIndex((index) => (index + direction + looks.length) % looks.length);
    setPhotoIndex(0);
    setLiked(false);
    setSaved(false);
    setNotice("");
  }

  function changePhoto(direction: -1 | 1) {
    setPhotoIndex((index) => (index + direction + selected.pictures.length) % selected.pictures.length);
  }

  async function share() {
    const url = new URL(`/produto/${product.slug}`, window.location.origin).href;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: `${product.name} — RUVOR`, url });
        setNotice("Link enviado para compartilhamento.");
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
        setNotice("Abra a peça para copiar o endereço.");
      }
      return;
    }
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(url);
        setNotice("Link da peça copiado.");
      } catch {
        setNotice("Abra a peça para copiar o endereço.");
      }
    } else {
      setNotice("Abra a peça para copiar o endereço.");
    }
  }

  return (
    <section className="social-shop social-shop--revamp" aria-labelledby="social-shop-heading">
      <div className="social-shop-heading section-shell">
        <div>
          <span className="eyebrow">RUVOR / DO FEED AO SITE</span>
          <h2 id="social-shop-heading">Viu no feed? <em>Encontre aqui.</em></h2>
        </div>
        <p>Inspiração no vídeo. Detalhes no site.</p>
      </div>

      <div className="social-revamp-grid section-shell">
        <div className="social-revamp-film" aria-label="Vídeo editorial da RUVOR">
          <MotionMedia
            key={selected.video}
            src={selected.video}
            poster={selected.videoPoster}
            alt={`Campanha em movimento da ${product.name}`}
            className="social-revamp-film-media"
          />
          <span className="social-revamp-film-tag">RUVOR / EM MOVIMENTO</span>
        </div>

        <article className="social-revamp-post" aria-label="Modelo de publicação de produto RUVOR">
          <header className="social-revamp-post-header">
            <div className="social-revamp-avatar" aria-hidden="true">R.</div>
            <div className="social-revamp-profile">
              <strong>ruvor</strong>
              <span>Preview editorial · Belo Horizonte</span>
            </div>
            <Instagram size={20} aria-hidden="true" />
          </header>

          <div className="social-revamp-post-visual">
            <img
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              width={900}
              height={1200}
            />
            <span className="social-revamp-image-count">{photoIndex + 1}/{selected.pictures.length}</span>
            <div className="social-revamp-image-nav">
              <button type="button" aria-label="Imagem anterior" onClick={() => changePhoto(-1)}><ChevronLeft size={18} /></button>
              <button type="button" aria-label="Próxima imagem" onClick={() => changePhoto(1)}><ChevronRight size={18} /></button>
            </div>
          </div>

          <div className="social-revamp-actions">
            <div className="social-revamp-actions-left">
              <button type="button" aria-label="Curtir prévia local" aria-pressed={liked} onClick={() => setLiked((value) => !value)}>
                <Heart size={21} fill={liked ? "currentColor" : "none"} />
              </button>
              <button type="button" aria-label="Informações sobre comentários" onClick={() => setNotice("Comentários ficam disponíveis somente em publicações oficiais.")}>
                <MessageCircle size={21} />
              </button>
              <button type="button" aria-label="Compartilhar link da peça" onClick={share}><Send size={21} /></button>
            </div>
            <div className="social-revamp-indicators" role="group" aria-label="Navegar pelas imagens">
              {selected.pictures.map((item, index) => (
                <button type="button" key={item.src} className={index === photoIndex ? "selected" : ""} aria-label={`Ver imagem ${index + 1}`} aria-pressed={index === photoIndex} onClick={() => setPhotoIndex(index)} />
              ))}
            </div>
            <button type="button" aria-label="Salvar prévia local" aria-pressed={saved} onClick={() => setSaved((value) => !value)}>
              <Bookmark size={21} fill={saved ? "currentColor" : "none"} />
            </button>
          </div>
          <div className="social-revamp-post-details">
            <strong>ruvor <span>• {product.name}</span></strong>
            <small>Simulação visual para apresentação do site.</small>
          </div>
          <Link to="/produto/$slug" params={{ slug: product.slug }} className="social-revamp-post-cta">
            Ver no site <ArrowUpRight size={17} />
          </Link>
        </article>

        <article className="social-revamp-catalog" aria-label="Modelo editorial de anúncio de catálogo RUVOR">
          <header className="social-revamp-catalog-header">
            <div className="social-revamp-avatar" aria-hidden="true">R.</div>
            <div>
              <strong>RUVOR</strong>
              <span>CATÁLOGO / PRÉVIA VISUAL</span>
            </div>
            <Share2 size={19} aria-hidden="true" />
          </header>
          <Link
            to="/produto/$slug"
            params={{ slug: product.slug }}
            className="social-revamp-catalog-visual"
            aria-label={`Ver detalhes de ${product.name}`}
          >
            <img src={product.packshot} alt={product.name} loading="lazy" width={900} height={1200} />
          </Link>
          <div className="social-revamp-catalog-info">
            <div>
              <h3>{product.name}</h3>
              <span>{formatPrice(product.price)} · preço ilustrativo</span>
            </div>
            <Link to="/produto/$slug" params={{ slug: product.slug }}>
              Comprar agora <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="social-revamp-catalog-footer">
            <span>SELEÇÃO 0{lookIndex + 1} / 0{looks.length}</span>
            <div role="group" aria-label="Selecionar outra peça">
              <button type="button" aria-label="Look anterior" onClick={() => changeLook(-1)}><ChevronLeft size={18} /></button>
              <button type="button" aria-label="Próximo look" onClick={() => changeLook(1)}><ChevronRight size={18} /></button>
            </div>
          </div>
        </article>
      </div>

      <div className="social-revamp-bottom section-shell">
        <span>Esta composição é uma prévia do site, não uma publicação nem um anúncio ativo no Instagram.</span>
        <span role="status" aria-live="polite">{notice}</span>
        <Link to="/na-rua">Conheça Na Rua <ArrowUpRight size={15} /></Link>
      </div>
    </section>
  );
}
