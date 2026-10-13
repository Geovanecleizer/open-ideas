import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { MotionMedia } from "./motion-media";
import { featuredCoreColors, featuredProduct, formatPrice, productGallery, resolveProductColor } from "../data/store";
import { useCart } from "../lib/cart";

/** Mini PDP na Home. Todas as imagens criadas para ângulos inexistentes são conceituais. */
export function FeaturedCoreSection() {
  const [selectedColor, setSelectedColor] = useState<(typeof featuredCoreColors)[number]>("Preto washed");
  const [mediaIndex, setMediaIndex] = useState(0);
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const { addItem } = useCart();
  const { resolved: activeProduct } = resolveProductColor(featuredProduct, selectedColor);
  const media = productGallery(featuredProduct, selectedColor).filter((slide) => slide.id !== "duo");
  const currentMedia = media[mediaIndex] ?? media[0];
  const conceptColor = selectedColor !== "Preto washed";
  const isConceptMedia =
    conceptColor || currentMedia?.id === "concept-back" || currentMedia?.id === "concept-side";
  const selectedEntry = featuredProduct.colors.find((option) => option.name === selectedColor);

  function move(direction: -1 | 1) {
    setMediaIndex((value) => (value + direction + media.length) % media.length);
  }

  function chooseColor(color: (typeof featuredCoreColors)[number]) {
    setSelectedColor(color);
    setMediaIndex(0);
    setError("");
  }

  function addToBag() {
    if (!size) {
      setError("Escolha um tamanho antes de adicionar à sacola.");
      return;
    }
    // Todo o site é uma demonstração com pagamento desativado.
    addItem(activeProduct.id, selectedColor, size, quantity);
    setError("");
  }

  return (
    <section className="core-featured" aria-labelledby="core-featured-heading">
      <div className="core-featured-header section-shell">
        <div>
          <span className="eyebrow">RUVOR / A PEÇA EM FOCO</span>
          <h2 id="core-featured-heading">Essencial, <em>de perto.</em></h2>
        </div>
        <p>Uma camiseta. Três caminhos de cor. Explore o corte, os detalhes e as possibilidades.</p>
      </div>

      <div className="core-featured-layout section-shell">
        <div className="core-featured-gallery">
          <div className="core-featured-thumbs" role="group" aria-label="Vistas da camiseta selecionada">
            {media.map((view, index) => (
              <button
                type="button"
                key={view.id}
                className={index === mediaIndex ? "active" : ""}
                aria-pressed={index === mediaIndex}
                aria-label={`Ver ${view.label.toLowerCase()}`}
                title={view.label}
                onClick={() => setMediaIndex(index)}
              >
                <img
                  src={view.kind === "video" ? view.poster : view.kind === "duo" ? view.front : view.src}
                  alt=""
                  loading="lazy"
                />
                <span>{view.label}</span>
              </button>
            ))}
          </div>
          <div
            className="core-featured-stage"
            tabIndex={0}
            role="group"
            aria-label={`Galeria: ${activeProduct.name}, ${selectedColor}`}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault();
                move(event.key === "ArrowRight" ? 1 : -1);
              }
            }}
          >
            {currentMedia?.kind === "video" ? (
              <MotionMedia
                key={`${selectedColor}-${currentMedia.id}`}
                src={currentMedia.src}
                poster={currentMedia.poster}
                alt={currentMedia.alt}
                className="core-featured-video"
              />
            ) : currentMedia?.kind === "image" ? (
              <img
                key={`${selectedColor}-${currentMedia.id}`}
                src={currentMedia.src}
                alt={currentMedia.alt}
                className="core-featured-photo"
                loading="eager"
              />
            ) : null}
            <span className="core-featured-counter" aria-live="polite">
              {String(mediaIndex + 1).padStart(2, "0")} / {String(media.length).padStart(2, "0")} — {currentMedia?.label}
            </span>
            {isConceptMedia && <span className="core-featured-concept">VISUALIZAÇÃO CONCEITUAL</span>}
            <div className="core-featured-arrows">
              <button type="button" aria-label="Vista anterior" onClick={() => move(-1)}>
                <ChevronLeft size={19} />
              </button>
              <button type="button" aria-label="Próxima vista" onClick={() => move(1)}>
                <ChevronRight size={19} />
              </button>
            </div>
          </div>
        </div>

        <div className="core-featured-info">
          <span className="eyebrow">CAMISETA CORE / MODELAGEM OVERSIZED</span>
          <h3>{activeProduct.name}</h3>
          <p className="core-featured-variant-description">{activeProduct.subtitle}</p>
          <p className="core-featured-price">{formatPrice(activeProduct.price)}</p>
          <p className="core-featured-summary">
            Proporção ampla, gola redonda e uma proposta limpa para combinar do seu jeito.
            Explore as vistas antes de escolher.
          </p>
          <div className="core-featured-divider" />
          <div className="core-featured-options">
            <span>CORES EM FOCO — <strong>{selectedColor}</strong></span>
            <div className="core-featured-color-grid">
              {featuredCoreColors.map((color) => {
                const variant = featuredProduct.colors.find((item) => item.name === color);
                const swatchPreview = resolveProductColor(featuredProduct, color).resolved.packshot;
                return (
                  <button
                    type="button"
                    className={selectedColor === color ? "active" : ""}
                    key={color}
                    aria-label={`Selecionar cor ${color}`}
                    aria-pressed={selectedColor === color}
                    onClick={() => chooseColor(color)}
                  >
                    <span className="core-featured-swatch-photo">
                      <img src={swatchPreview} alt="" loading="lazy" />
                    </span>
                    <span className="core-featured-swatch-name">{color}</span>
                    <span className="core-featured-swatch-color" style={{ background: variant?.hex ?? selectedEntry?.hex }} />
                  </button>
                );
              })}
            </div>
          </div>
          <div className="core-featured-options">
            <div className="core-featured-options-head">
              <span>TAMANHO {size ? `— ${size}` : ""}</span>
              <Link to="/guia-de-medidas">Guia de medidas <ArrowRight size={13} /></Link>
            </div>
            <div className="core-featured-sizes" role="group" aria-label="Selecionar tamanho">
              {activeProduct.sizes.map((value) => (
                <button
                  type="button"
                  key={value}
                  aria-pressed={size === value}
                  className={size === value ? "active" : ""}
                  onClick={() => {
                    setSize(value);
                    setError("");
                  }}
                >{value}</button>
              ))}
            </div>
            {error && <p className="core-featured-error" role="alert">{error}</p>}
          </div>
          <div className="core-featured-buy">
            <div className="core-featured-quantity" role="group" aria-label="Quantidade">
              <button type="button" aria-label="Diminuir quantidade" onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Minus size={15} /></button>
              <output aria-label="Quantidade escolhida">{quantity}</output>
              <button type="button" aria-label="Aumentar quantidade" onClick={() => setQuantity((value) => Math.min(20, value + 1))}><Plus size={15} /></button>
            </div>
            <button type="button" className="button button-dark core-featured-add" onClick={addToBag}>
              Adicionar à sacola <ArrowRight size={17} />
            </button>
          </div>
          <Link className="core-featured-details" to="/produto/$slug" params={{ slug: activeProduct.slug }}>
            Ver todos os detalhes <ArrowRight size={17} />
          </Link>
          <p className="core-featured-honest">
            {conceptColor
              ? "Off-white e chumbo são estudos de cor. As imagens são ilustrações digitais, não fotos de peças produzidas. Valor ilustrativo; sem estoque confirmado."
              : "As vistas de costas e lateral são simulações digitais de caimento; não substituem fotografias reais."}
            {" "}A sacola é demonstrativa e não processa pagamentos.
          </p>
        </div>
      </div>
    </section>
  );
}
