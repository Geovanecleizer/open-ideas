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
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { formatPrice, products, resolveProductColor, shop, shippingOffer, type Product } from "../data/store";
import { calculateShippingProgress } from "../lib/shipping";
import { useCart } from "../lib/cart";
import { CampaignMarquee, PromotionCountdown } from "./campaign";
import { EditorialMenu } from "./editorial-menu";

const nav = [
  { label: "Coleção", to: "/homem" },
  { label: "A marca", to: "/sobre" },
  { label: "Na Rua", to: "/na-rua" },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count, setIsOpen } = useCart();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 36);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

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
      <CampaignMarquee />
      <PromotionCountdown />
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <button
          className="icon-button mobile-menu-button"
          onClick={() => setMenuOpen(true)}
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          aria-controls="draux-editorial-menu"
        >
          <Menu size={22} strokeWidth={1.7} />
        </button>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "active" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="wordmark" to="/" aria-label="DRAUX, início">
          <img
            className="brand-logo"
            src="/brand/draux-wordmark-dark.svg"
            alt=""
            width={742}
            height={160}
          />
        </Link>
        <div className="header-actions">
          <button
            className="icon-button"
            onClick={() => setSearchOpen(true)}
            aria-label="Buscar produtos"
          >
            <Search size={20} strokeWidth={1.7} />
          </button>
          <button
            className="icon-button bag-button"
            onClick={() => setIsOpen(true)}
            aria-label={`Abrir sacola, ${count} itens`}
          >
            <ShoppingBag size={20} strokeWidth={1.7} />
            {count > 0 && <span key={count} className="bag-count">{count}</span>}
          </button>
        </div>
      </header>
      {menuOpen && <EditorialMenu items={nav} onClose={closeMenu} />}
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
  const shipping = calculateShippingProgress(subtotal, shippingOffer, shop.checkoutEnabled);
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
            {shipping && (
              <div className="cart-shipping" aria-label="Progresso para frete cortesia">
                <p role="status" aria-live="polite">
                  {shipping.remaining > 0
                    ? `Adicione mais ${formatPrice(shipping.remaining)} para frete cortesia.`
                    : "Seu pedido atingiu o valor para frete cortesia."}
                </p>
                <div className="cart-shipping-track" role="progressbar"
                  aria-label="Progresso para frete cortesia" aria-valuemin={0}
                  aria-valuemax={100} aria-valuenow={Math.round(shipping.percent)}>
                  <span style={{ width: `${shipping.percent}%` }} />
                </div>
              </div>
            )}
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
            <p>Conheça a seleção DRAUX.</p>
            <Link
              className="button button-dark"
              to="/"
              hash="colecao"
              onClick={() => setIsOpen(false)}
            >
              Explorar coleção <ArrowRight size={17} />
            </Link>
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
          <Link className="footer-logo" to="/" aria-label="DRAUX, voltar ao início">
            <img
              className="brand-logo"
              src="/brand/draux-wordmark-light.svg"
              alt=""
              width={742}
              height={160}
              loading="lazy"
            />
          </Link>
          <p>
            Presença sem excesso.
            <br />
            Brasil.
          </p>
        </div>
        <div className="footer-links">
          <div>
            <span>EXPLORAR</span>
            <Link to="/homem">Homem</Link>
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
        <span>© {new Date().getFullYear()} DRAUX — marca em desenvolvimento.</span>
        <span>Brasil · BRL R$</span>
      </div>
    </footer>
  );
}

export function ProductCard({
  product,
  index = 0,
  initialColor,
}: {
  product: Product;
  index?: number;
  initialColor?: string | undefined;
}) {
  const [color, setColor] = useState(
    initialColor && product.colors.some((option) => option.name === initialColor)
      ? initialColor
      : product.colors[0].name,
  );
  const [previewColor, setPreviewColor] = useState<string | null>(null);
  const [showEditorial, setShowEditorial] = useState(false);
  const [quickSizesOpen, setQuickSizesOpen] = useState(false);
  const touchOrigin = useRef<{ x: number; y: number } | null>(null);
  const ignoreNavigation = useRef(false);
  const { addItem } = useCart();
  const [quickOpen, setQuickOpen] = useState(false);
  const [quickImage, setQuickImage] = useState(product.packshot);
  const [quickVariant, setQuickVariant] = useState(product);
  const dialog = useRef<HTMLDialogElement>(null);
  const { resolved: active, color: activeColor } = resolveProductColor(product, previewColor ?? color);

  useEffect(() => {
    const element = dialog.current;
    if (!quickOpen || !element) return;
    element.showModal();
    return () => {
      element.close();
    };
  }, [quickOpen]);

  return (
    <article className={`product-card${showEditorial ? " is-editorial" : ""}`}>
      <div className="product-card-media">
        <Link
          to="/produto/$slug"
          params={{ slug: active.slug }}
          className="product-card-image"
          aria-label={`Ver ${active.name}`}
          onTouchStart={(event) => {
            const touch = event.touches[0];
            if (touch) touchOrigin.current = { x: touch.clientX, y: touch.clientY };
          }}
          onTouchEnd={(event) => {
            const touch = event.changedTouches[0];
            const origin = touchOrigin.current;
            touchOrigin.current = null;
            if (!touch || !origin) return;
            const dx = touch.clientX - origin.x;
            const dy = touch.clientY - origin.y;
            if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
              ignoreNavigation.current = true;
              window.setTimeout(() => { ignoreNavigation.current = false; }, 500);
              setShowEditorial((previous) => !previous);
            }
          }}
          onTouchCancel={() => { touchOrigin.current = null; }}
          onClick={(event) => {
            if (ignoreNavigation.current) {
              event.preventDefault();
              ignoreNavigation.current = false;
            }
          }}
        >
          <img
            className="product-card-packshot"
            key={`${active.slug}-${active.packshot}`}
            src={active.packshot}
            alt={`${active.name}, peça isolada`}
            loading={index < 4 ? "eager" : "lazy"}
            width={900}
            height={1200}
          />
          <img
            className="product-card-model"
            key={activeColor.image}
            src={activeColor.image}
            alt=""
            aria-hidden="true"
            loading="lazy"
            width={900}
            height={1200}
          />
          <span className="product-badge">
             {active.packshot.includes("/core-conceito-")
               ? "CONCEITO"
               : "ESSENTIAL"}
           </span>
          <span className="product-motion-hint" aria-hidden="true">
            Veja no corpo <ArrowRight size={13} />
          </span>
        </Link>
        <button
          type="button"
          className="product-card-view-toggle"
          onClick={() => setShowEditorial((value) => !value)}
          aria-pressed={showEditorial}
          aria-label={showEditorial ? "Mostrar peça isolada" : "Ver peça no corpo"}
        >
          {showEditorial ? "PEÇA" : "NO CORPO"}
        </button>
        <button
          type="button"
          className="quick-add-button"
          onClick={() => setQuickSizesOpen((value) => !value)}
          aria-label={`Escolher tamanho de ${active.name}`}
          aria-controls={`quick-sizes-${product.id}-${index}`}
          aria-expanded={quickSizesOpen}
        >
          <Plus size={19} strokeWidth={1.4} />
        </button>
        <div
          className={`card-quick-sizes${quickSizesOpen ? " is-open" : ""}`}
          id={`quick-sizes-${product.id}-${index}`}
          role="group"
          aria-label={`Adicionar ${active.name} à sacola por tamanho`}
        >
          <span className="card-quick-sizes-label">ESCOLHA O TAMANHO</span>
          <div className="card-quick-sizes-options">
            {active.sizes.map((item) => (
              <button
                key={item}
                type="button"
                aria-label={`Adicionar ${active.name}, tamanho ${item}, à sacola`}
                onClick={() => {
                  addItem(active.id, activeColor.name, item, 1);
                  setQuickSizesOpen(false);
                }}
              >
                {item}
              </button>
            ))}
            <button
              type="button"
              className="card-quick-sizes-more"
              aria-label={`Outras opções de ${active.name}`}
              onClick={() => {
                setQuickImage(active.packshot);
                setQuickVariant(active);
                setQuickOpen(true);
                setQuickSizesOpen(false);
              }}
            >
              Mais
            </button>
          </div>
        </div>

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
      <div className="card-swatches" role="group" aria-label={`Cores de ${product.name}`} onPointerLeave={() => setPreviewColor(null)}>
        {product.colors.map((item) => (
          <button
            key={item.name}
            title={item.name}
            aria-label={`Mostrar ${item.name}`}
            aria-pressed={color === item.name}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setPreviewColor(item.name);
            }}
            onClick={() => {
              setColor(item.name);
              setShowEditorial(false);
              setQuickSizesOpen(false);
              setPreviewColor(null);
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
          aria-label={`Compra rápida de ${quickVariant.name}`}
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
            <img className="quick-buy-image" src={quickImage} alt={quickVariant.name} />
            <div className="quick-buy-content">
              <QuickPurchase
                key={active.id}
                product={active}
                compact
                onColorChange={(image, _video, variant) => {
                  setQuickVariant(variant ?? active);
                  setQuickImage(variant?.packshot ?? image);
                }}
                onAdded={() => setQuickOpen(false)}
              />
              <Link
                className="text-link"
                to="/produto/$slug"
                params={{ slug: quickVariant.slug }}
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
  onSizeChange,
  selectedSize,
  onAdded,
}: {
  product: Product;
  compact?: boolean;
  onColorChange?: (image: string, video?: string, variant?: Product) => void;
  onSizeChange?: (size: string) => void;
  selectedSize?: string;
  onAdded?: () => void;
}) {
  const [color, setColor] = useState(product.colors[0].name);
  const [internalSize, setInternalSize] = useState("");
  const size = selectedSize ?? internalSize;
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const { addItem } = useCart();
  const { resolved: selectedProduct } = resolveProductColor(product, color);
  return (
    <div className={`quick-purchase ${compact ? "compact" : ""}`}>
      {compact && <p className="eyebrow">COMPRA RÁPIDA</p>}
      <h3>{selectedProduct.name}</h3>
      <p className="product-subtitle">{selectedProduct.subtitle}</p>
      <p className="purchase-price">{formatPrice(selectedProduct.price)}</p>
      {!compact && <p className="purchase-description">{product.details}</p>}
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
                onColorChange?.(
                  item.image,
                  item.video,
                  resolveProductColor(product, item.name).resolved,
                );
              }}
              type="button"
              aria-pressed={color === item.name}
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
              type="button"
              aria-pressed={size === item}
              onClick={() => {
                setInternalSize(item);
                onSizeChange?.(item);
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
            addItem(selectedProduct.id, color, size, quantity);
            onAdded?.();
          }}
        >
          Adicionar à sacola <ArrowRight size={17} />
        </button>
      </div>
      <p className="demo-note">Prévia demonstrativa: a sacola não realiza pagamentos.</p>
    </div>
  );
}

export function BackLink({ to = "/" }: { to?: "/" | "/homem" }) {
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
