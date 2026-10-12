import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Instagram,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { formatPrice, products, resolveProductColor, shop, type Product } from "../data/store";
import { useCart } from "../lib/cart";
import { CampaignMarquee, PromotionCountdown } from "./campaign";

const nav = [
  { label: "Home", to: "/" },
  { label: "Homem", to: "/homem" },
  { label: "Mulher", to: "/mulher" },
  { label: "Sobre", to: "/sobre" },
  { label: "Na Rua", to: "/na-rua" },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { count, setIsOpen } = useCart();

  useEffect(() => {
    if (!menuOpen && !searchOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, searchOpen]);

  return (
    <>
      <div className="preview-bar" role="status">
        <span className="preview-bar__dot" aria-hidden="true" />
        <span>RUVOR STUDIO · BELO HORIZONTE</span>
        <span className="preview-bar__divider" aria-hidden="true">✳</span>
        <span>UMA NOVA FORMA DE VESTIR O DIA</span>
      </div>
      <PromotionCountdown />
      <header className="site-header">
        <button
          className="icon-button mobile-menu-button"
          onClick={() => setMenuOpen(true)}
          aria-label="Abrir menu"
        >
          <Menu size={22} strokeWidth={1.7} />
        </button>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "active" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="wordmark" to="/" aria-label="RUVOR, início">
          RUVOR<span className="wordmark-dot">.</span>
        </Link>
        <div className="header-actions">
          <button
            className="icon-button"
            onClick={() => setSearchOpen(true)}
            aria-label="Buscar produtos"
          >
            <Search size={20} strokeWidth={1.7} />
          </button>
          <Link className="icon-button account-button" to="/conta" aria-label="Minha conta">
            <UserRound size={20} strokeWidth={1.7} />
          </Link>
          <button
            className="icon-button bag-button"
            onClick={() => setIsOpen(true)}
            aria-label={`Abrir sacola, ${count} itens`}
          >
            <ShoppingBag size={20} strokeWidth={1.7} />
            {count > 0 && <span>{count}</span>}
          </button>
        </div>
      </header>
      <CampaignMarquee />
      {menuOpen && (
        <div className="overlay" onClick={() => setMenuOpen(false)}>
          <aside
            className="mobile-menu"
            onClick={(event) => event.stopPropagation()}
            aria-label="Menu"
          >
            <div className="drawer-head">
              <strong>RUVOR.</strong>
              <button
                className="icon-button"
                onClick={() => setMenuOpen(false)}
                aria-label="Fechar menu"
              >
                <X size={23} />
              </button>
            </div>
            {nav.map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)}>
                {item.label}
                <ArrowRight size={19} />
              </Link>
            ))}
            <p>Essenciais para viver a rua.</p>
          </aside>
        </div>
      )}
      {searchOpen && <SearchPanel close={() => setSearchOpen(false)} />}
      <CartDrawer />
    </>
  );
}

function SearchPanel({ close }: { close: () => void }) {
  const [term, setTerm] = useState("");
  const query = term.trim().toLocaleLowerCase("pt-BR");
  const matches = query
    ? products.filter((product) =>
        `${product.name} ${product.subtitle} ${product.audience} ${product.colors.map((color) => color.name).join(" ")}`
          .toLocaleLowerCase("pt-BR")
          .includes(query),
      )
    : products;
  return (
    <div className="overlay search-overlay" onClick={close}>
      <section
        className="search-panel"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Buscar produtos"
      >
        <div className="search-heading">
          <span>BUSCA</span>
          <button className="icon-button" onClick={close} aria-label="Fechar busca">
            <X size={23} />
          </button>
        </div>
        <div className="search-input-wrap">
          <Search size={23} strokeWidth={1.5} />
          <input
            autoFocus
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            placeholder="O que você procura?"
            aria-label="Buscar por nome, cor ou coleção"
          />
        </div>
        <p className="search-caption">
          {query
            ? `${matches.length} resultado${matches.length === 1 ? "" : "s"} para “${term}”`
            : "Explore a prévia da coleção"}
        </p>
        <div className="search-results">
          {matches.length ? (
            matches.map((product) => (
              <Link
                key={product.id}
                to="/produto/$slug"
                params={{ slug: product.slug }}
                onClick={close}
              >
                <img src={product.images[0].src} alt={product.images[0].alt} />
                <span>
                  <strong>{product.name}</strong>
                  <small>{product.subtitle}</small>
                </span>
                <b>{formatPrice(product.price)}</b>
                <ArrowRight size={18} />
              </Link>
            ))
          ) : (
            <p>Nenhuma peça encontrada. Tente outra palavra.</p>
          )}
        </div>
      </section>
    </div>
  );
}

export function CartDrawer() {
  const { items, subtotal, isOpen, setIsOpen, updateQuantity, removeItem } = useCart();
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, setIsOpen]);
  if (!isOpen) return null;
  return (
    <div className="overlay cart-overlay" onClick={() => setIsOpen(false)}>
      <aside
        className="cart-drawer"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Sacola"
      >
        <div className="drawer-head">
          <div>
            <span className="eyebrow">SUA SELEÇÃO</span>
            <h2>
              Sacola <em>({items.reduce((n, item) => n + item.quantity, 0)})</em>
            </h2>
          </div>
          <button
            className="icon-button"
            onClick={() => setIsOpen(false)}
            aria-label="Fechar sacola"
          >
            <X size={24} />
          </button>
        </div>
        {items.length ? (
          <>
            <div className="cart-lines">
              {items.map((item) => {
                const product = products.find((entry) => entry.id === item.productId);
                if (!product) return null;
                const color = product.colors.find((entry) => entry.name === item.color);
                return (
                  <div className="cart-line" key={item.key}>
                    <img src={color?.image || product.images[0].src} alt={product.name} />
                    <div className="cart-line-info">
                      <strong>{product.name}</strong>
                      <small>
                        {item.color} / {item.size}
                      </small>
                      <span>{formatPrice(product.price)}</span>
                      <div className="cart-line-controls">
                        <div className="quantity-stepper">
                          <button
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            aria-label="Diminuir quantidade"
                          >
                            <Minus size={14} />
                          </button>
                          <output>{item.quantity}</output>
                          <button
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            aria-label="Aumentar quantidade"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <button className="text-link" onClick={() => removeItem(item.key)}>
                          Remover
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="cart-bottom">
              <div className="cart-total">
                <span>Subtotal ilustrativo</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p>Esta é uma prévia. Pagamentos, estoque e entregas ainda não estão conectados.</p>
              <Link className="button button-dark" to="/finalizar" onClick={() => setIsOpen(false)}>
                Ver próxima etapa <ArrowRight size={17} />
              </Link>
            </div>
          </>
        ) : (
          <div className="empty-cart">
            <ShoppingBag size={42} strokeWidth={1.2} />
            <h3>Sua sacola está vazia.</h3>
            <p>Encontre a peça que vai com você.</p>
            <button
              className="button button-dark"
              onClick={() => {
                setIsOpen(false);
                document.getElementById("colecao")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Explorar coleção <ArrowRight size={17} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <Link className="footer-logo" to="/">
            RUVOR.
          </Link>
          <p>
            Essenciais para viver a rua.
            <br />
            Belo Horizonte, Brasil.
          </p>
        </div>
        <div className="footer-links">
          <div>
            <span>EXPLORAR</span>
            <Link to="/homem">Homem</Link>
            <Link to="/mulher">Mulher</Link>
            <Link to="/na-rua">Na Rua</Link>
          </div>
          <div>
            <span>INFORMAÇÕES</span>
            <Link to="/sobre">Sobre</Link>
            <Link to="/guia-de-medidas">Guia de medidas</Link>
            <Link to="/entrega-e-trocas">Entrega e trocas</Link>
            <Link to="/contato">Contato</Link>
          </div>
          <div>
            <span>LEGAL</span>
            <Link to="/privacidade">Privacidade</Link>
            <Link to="/termos">Termos</Link>
            {shop.instagramUrl && (
              <a href={shop.instagramUrl} target="_blank" rel="noreferrer">
                <Instagram size={17} /> Instagram
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} RUVOR. Marca em desenvolvimento.</span>
        <span>Brasil · BRL R$</span>
      </div>
    </footer>
  );
}

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const [color, setColor] = useState(product.colors[0].name);
  const [videoReady, setVideoReady] = useState(false);
  const [quickOpen, setQuickOpen] = useState(false);
  const [quickImage, setQuickImage] = useState(product.packshot);
  const dialog = useRef<HTMLDialogElement>(null);
  const active =
    products.find((item) => item.audience === product.audience && item.colors[0].name === color) ??
    product;

  useEffect(() => {
    const element = dialog.current;
    if (!quickOpen || !element) return;
    element.showModal();
    return () => {
      element.close();
    };
  }, [quickOpen]);

  return (
    <article className="product-card">
      <div className="product-card-media">
        <Link
          to="/produto/$slug"
          params={{ slug: active.slug }}
          className="product-card-image"
          aria-label={`Ver ${active.name}`}
          onMouseEnter={(event) => {
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            void event.currentTarget
              .querySelector("video")
              ?.play()
              .catch(() => undefined);
          }}
          onMouseLeave={(event) => {
            event.currentTarget.querySelector("video")?.pause();
            setVideoReady(false);
          }}
        >
          <img
            src={active.packshot}
            alt={`${active.name}, peça isolada em fundo cinza`}
            loading={index < 4 ? "eager" : "lazy"}
            width={900}
            height={1200}
          />
          {active.video && (
            <video
              key={active.video}
              className={`product-card-video ${videoReady ? "is-playing" : ""}`}
              src={active.video}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              tabIndex={-1}
              onPlaying={() => setVideoReady(true)}
              onError={() => setVideoReady(false)}
            />
          )}
          <span className="product-badge">{product.audience === "unissex" ? "UNISSEX" : "RELAXED"}</span>
          <span className="product-motion-hint">
            Ver no corpo <ArrowRight size={13} />
          </span>
        </Link>
        <button
          className="quick-add-button"
          onClick={() => {
            setQuickImage(active.packshot);
            setQuickOpen(true);
          }}
          aria-label={`Compra rápida: ${active.name}`}
        >
          <Plus size={19} strokeWidth={1.4} />
        </button>
      </div>
      <div className="product-card-meta">
        <div>
          <Link to="/produto/$slug" params={{ slug: active.slug }}>
            <strong>{active.name}</strong>
          </Link>
          <span>{active.subtitle}</span>
        </div>
        <b>{formatPrice(active.price)}</b>
      </div>
      <div className="card-swatches" role="group" aria-label={`Cores de ${product.name}`}>
        {product.colors.map((item) => (
          <button
            key={item.name}
            title={item.name}
            aria-label={`Mostrar ${item.name}`}
            aria-pressed={color === item.name}
            onClick={() => {
              setColor(item.name);
              setVideoReady(false);
            }}
          >
            <span style={{ backgroundColor: item.hex }} />
          </button>
        ))}
      </div>
      {quickOpen && (
        <dialog
          ref={dialog}
          className="quick-buy-dialog"
          aria-label={`Compra rápida de ${active.name}`}
          onCancel={() => setQuickOpen(false)}
          onClick={(event) => {
            if (event.target === event.currentTarget) setQuickOpen(false);
          }}
        >
          <div className="quick-buy-layout">
            <button
              className="icon-button quick-buy-close"
              onClick={() => setQuickOpen(false)}
              aria-label="Fechar compra rápida"
            >
              <X size={22} />
            </button>
            <img className="quick-buy-image" src={quickImage} alt={active.name} />
            <div className="quick-buy-content">
              <QuickPurchase
                key={active.id}
                product={active}
                compact
                onColorChange={(image) => setQuickImage(image)}
                onAdded={() => setQuickOpen(false)}
              />
              <Link
                className="text-link"
                to="/produto/$slug"
                params={{ slug: active.slug }}
                onClick={() => setQuickOpen(false)}
              >
                Ver todos os detalhes
              </Link>
            </div>
          </div>
        </dialog>
      )}
    </article>
  );
}

export function QuickPurchase({
  product,
  compact = false,
  onColorChange,
  onAdded,
}: {
  product: Product;
  compact?: boolean;
  onColorChange?: (image: string, video?: string) => void;
  onAdded?: () => void;
}) {
  const [color, setColor] = useState(product.colors[0].name);
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const { addItem } = useCart();
  const activeProduct = resolveProductColor(product, color).resolved;
  return (
    <div className={`quick-purchase ${compact ? "compact" : ""}`}>
      <p className="eyebrow">{compact ? "COMPRA RÁPIDA" : "RUVOR / SELECIONE SUA PEÇA"}</p>
      <h3>{activeProduct.name}</h3>
      <p className="product-subtitle">{activeProduct.subtitle}</p>
      <p className="purchase-price">{formatPrice(activeProduct.price)}</p>
      {!compact && <p className="purchase-description">{activeProduct.details}</p>
      <div className="selection-group">
        <div className="selection-label">
          <span>COR — {color}</span>
        </div>
        <div className="swatches">
          {product.colors.map((item) => (
            <button
              key={item.name}
              className={color === item.name ? "selected" : ""}
              onClick={() => {
                setColor(item.name);
                onColorChange?.(item.image, item.video);
              }}
              aria-label={`Cor ${item.name}`}
              title={item.name}
            >
              <span style={{ backgroundColor: item.hex }} />
            </button>
          ))}
        </div>
      </div>
      <div className="selection-group">
        <div className="selection-label">
          <span>TAMANHO</span>
          <Link to="/guia-de-medidas">Guia de medidas</Link>
        </div>
        <div className="size-options">
          {product.sizes.map((item) => (
            <button
              key={item}
              className={size === item ? "selected" : ""}
              onClick={() => {
                setSize(item);
                setError("");
              }}
            >
              {item}
            </button>
          ))}
        </div>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className="purchase-actions">
        <div className="quantity-stepper">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            aria-label="Diminuir quantidade"
          >
            <Minus size={14} />
          </button>
          <output>{quantity}</output>
          <button onClick={() => setQuantity(quantity + 1)} aria-label="Aumentar quantidade">
            <Plus size={14} />
          </button>
        </div>
        <button
          className="button button-dark add-button"
          onClick={() => {
            if (!size) {
              setError("Escolha um tamanho antes de adicionar.");
              return;
            }
            addItem(activeProduct.id, color, size, quantity);
            onAdded?.();
          }}
        >
          Adicionar à sacola <ArrowRight size={17} />
        </button>
      </div>
      <p className="demo-note">Seleção de demonstração. Compra indisponível nesta prévia.</p>
    </div>
  );
}

export function BackLink({ to = "/" }: { to?: "/" | "/homem" | "/mulher" }) {
  return (
    <Link to={to} className="back-link">
      <ArrowLeft size={17} /> Voltar
    </Link>
  );
}

export function ScrollCue() {
  return (
    <a className="scroll-cue" href="#colecao">
      DESCUBRA <ArrowDown size={16} />
    </a>
  );
}
