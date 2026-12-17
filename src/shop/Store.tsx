import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  Search,
  Menu,
  UserRound,
  ShoppingBag,
  X,
  Minus,
  Plus,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Play,
  Trash2,
} from "lucide-react";
import { catalog, findProduct } from "./lookbook";
import "./shop.css";

export type Product = (typeof catalog.products)[number];
const { products, banners, rows, more } = catalog;
const portable = import.meta.env["VITE_DRAUX_PORTABLE"] === "true";
const route = (path: string) => (portable ? "#" + path : path);
const productUrl = (slug: string) => route("/produto/" + slug);

const bySlug = (slug: string) => findProduct(slug)!;
const shop = catalog.shop.map(bySlug);
const files: Record<string, string> = catalog.urls;
function asset(name: string, width?: number) {
  if (portable)
    return (
      (window as Window & { drauxPhotos?: Record<string, string> }).drauxPhotos?.[name] ??
      "./images/" + name
    );
  if (import.meta.env["VITE_DRAUX_LOCAL"] === "true") return "/lookbook/" + name;
  return files[name] + (width ? "&width=" + width : "");
}
const labels = [
  "Shop now",
  "Bestsellers",
  "Matching sets",
  "Hoodies & Zips",
  "Winter Selection",
  "Bottoms",
];
type Item = { slug: string; size: string; qty: number };
type Drawer =
  | "Busca"
  | "Menu"
  | "Favoritos"
  | "Sacola"
  | "Draux"
  | "Resumo"
  | "Coleções"
  | "Guia de tamanhos"
  | "Filtros"
  | "Prévia"
  | "Seleção";
function useStorage<T>(name: string, initial: T) {
  const [value, set] = useState(initial);
  const [ready, init] = useState(false);
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(name) || "null");
      if (Array.isArray(s)) {
        const valid = s.filter((entry) =>
          typeof entry === "string"
            ? name.includes("wishlist") && findProduct(entry)
            : name.includes("bag") &&
              entry &&
              findProduct(entry.slug)?.sizes.includes(entry.size) &&
              Number.isSafeInteger(entry.qty) &&
              entry.qty > 0,
        );
        set(valid as T);
      }
    } catch {
      /* private mode */
    }
    init(true);
  }, [name]);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem(name, JSON.stringify(value));
      } catch {
        /* storage unavailable */
      }
  }, [value, ready, name]);
  return [value, set] as const;
}
function Modal({
  title,
  close,
  children,
  full = false,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
  full?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      el.close();
      document.body.style.overflow = prev;
    };
  }, []);
  return (
    <dialog
      className={full ? "dx-dialog dx-full" : "dx-dialog"}
      ref={ref}
      onCancel={close}
      aria-label={title}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="dx-panel">
        <div className="dx-between dx-cap">
          <b>{title}</b>
          <button aria-label="Fechar" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
function Mark({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M3.5 3.5h17v17l-8.5-6-8.5 6z"
        strokeWidth="1"
        stroke="currentColor"
        fill={active ? "currentColor" : "none"}
      />
    </svg>
  );
}
function Guide({ p }: { p: Product }) {
  const [inch, set] = useState(false);
  return (
    <div className="dx-guide">
      <h2>{p.name}</h2>
      {p.guide && <img alt="Como medir a peça" src={asset(p.guide, 600)} />}
      <div className="dx-sizes">
        {["CM", "INCHES"].map((s, i) => (
          <button key={s} aria-pressed={inch === !!i} onClick={() => set(!!i)}>
            {s}
          </button>
        ))}
      </div>
      <table>
        <tbody>
          {p.measure?.map((row, r) => (
            <tr key={r}>
              {row.map((v, c) => (
                <td key={c}>
                  {r && c && inch ? (Number(v.replace(",", ".")) / 2.54).toFixed(1) : v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p>Medidas da peça aberta sobre uma superfície plana. Pode haver variação de até 2 cm.</p>
      {p.slug === "basic-wide-jogger-17" && <p>O cós elástico pode esticar até 12 cm.</p>}
      <p>{p.model}</p>
    </div>
  );
}
function Video({ p }: { p: Product }) {
  const [demo, set] = useState("");
  const [error, fail] = useState(false);
  useEffect(
    () => () => {
      if (demo) URL.revokeObjectURL(demo);
    },
    [demo],
  );
  const source = portable
    ? (window as Window & { drauxVideos?: Record<string, string> }).drauxVideos?.[p.slug]
    : p.video;
  const url = demo || source;
  return (
    <div className="dx-video">
      {url && !error ? (
        <video
          key={url}
          controls
          playsInline
          preload="metadata"
          src={url}
          onError={() => fail(true)}
        />
      ) : (
        <>
          <Play size={26} />
          <b>Vídeo da peça</b>
        </>
      )}
      {error && <p role="alert">Formato incompatível. Experimente um MP4 com H.264.</p>}
      <label>
        {url ? "Trocar vídeo" : "Testar vídeo"}
        <input
          type="file"
          accept="video/*"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) {
              fail(false);
              set(URL.createObjectURL(f));
            }
          }}
        />
      </label>
      {demo && (
        <button
          onClick={() => {
            set("");
            fail(false);
          }}
        >
          Remover prévia
        </button>
      )}
      {!source && <small>Prévia local. O arquivo fica apenas nesta página.</small>}
    </div>
  );
}
function Photos({ p }: { p: Product }) {
  const [zoom, select] = useState<number | null>(null);
  const [index, set] = useState(0);
  const [large, enlarge] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const count = p.images.length;
  const step = useCallback(
    (d: number) => {
      select((i) => ((i ?? 0) + d + count) % count);
      enlarge(false);
    },
    [count],
  );
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    }
    if (zoom !== null) window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [zoom, step]);
  return (
    <div className="dx-photos">
      <div
        className="dx-track"
        ref={rail}
        onScroll={(e) => set(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {p.images.map((f, i) => (
          <button
            aria-label={"Ampliar foto " + (i + 1)}
            key={f}
            onClick={() => {
              enlarge(false);
              select(i);
            }}
          >
            <img
              src={asset(f, 1066)}
              loading={i < 2 ? "eager" : "lazy"}
              alt={p.name + " · " + p.color + " · " + (i + 1)}
            />
          </button>
        ))}
        <Video p={p} />
      </div>
      <div className="dx-dots">
        {[...p.images, "video"].map((f, i) => (
          <button
            key={f}
            aria-label={i === count ? "Ver vídeo" : "Foto " + (i + 1)}
            aria-current={i === index}
            onClick={() => rail.current?.scrollTo({ left: i * rail.current.clientWidth })}
          >
            {i === count ? <Play size={11} /> : <span />}
          </button>
        ))}
      </div>
      <div className="dx-caption" hidden={index === count}>
        {p.model}
      </div>
      {zoom !== null && (
        <Modal title={p.name + " · " + (zoom + 1) + " / " + count} close={() => select(null)} full>
          <button onClick={() => step(-1)} className="dx-prev" aria-label="Anterior">
            <ChevronLeft />
          </button>
          <button
            className={"dx-zoom" + (large ? " is-large" : "")}
            aria-label="Alternar zoom"
            onClick={() => enlarge(!large)}
          >
            <img src={asset(p.images[zoom]!)} alt={p.name} />
          </button>
          <button onClick={() => step(1)} className="dx-next" aria-label="Próxima">
            <ChevronRight />
          </button>
        </Modal>
      )}
    </div>
  );
}
type Page = { page: "home" | "shop" } | { page: "item"; product: Product };
export function Store(props: Page) {
  const home = props.page === "home",
    p = props.page === "item" ? props.product : undefined;
  const [drawer, open] = useState<Drawer | null>(null);
  const [query, search] = useState("");
  const [preview, show] = useState("");
  const [saved, save] = useStorage<string[]>("draux-wishlist-v2", []);
  const [cart, update] = useStorage<Item[]>("draux-preview-bag-eur-v2", []);
  const [size, choose] = useState(p?.sizes.length === 1 ? p.sizes[0] : "");
  const [error, warn] = useState(false);
  const [scrolled, scroll] = useState(false);
  const [group, groupBy] = useState("All products");
  const [sorted, sort] = useState("");
  const [filter, filterBy] = useState("");
  const [color, tint] = useState("");
  const [model, toggle] = useState(true);
  const [selection, select] = useState(products);
  const [section, sectionTitle] = useState("");
  const close = () => open(null);
  useEffect(() => {
    const handle = () => scroll(window.scrollY > 45);
    handle();
    window.addEventListener("scroll", handle);
    return () => window.removeEventListener("scroll", handle);
  }, []);
  const count = cart.reduce((sum, v) => sum + v.qty, 0);
  const subtotal = cart.reduce((sum, v) => sum + v.qty * bySlug(v.slug).price, 0);
  function change(i: number, n: number) {
    update((old) => old.map((v, j) => (i === j ? { ...v, qty: n } : v)).filter((v) => v.qty > 0));
  }
  function add(product: Product) {
    if (!size) {
      warn(true);
      return;
    }
    const i = cart.findIndex((v) => v.slug === product.slug && v.size === size);
    if (i < 0) update([...cart, { slug: product.slug, size, qty: 1 }]);
    else change(i, cart[i]!.qty + 1);
    open("Sacola");
  }
  function bookmark(item: Product) {
    const has = saved.includes(item.slug);
    return (
      <button
        className="dx-save"
        aria-label={"Favoritar " + item.name}
        aria-pressed={has}
        onClick={() => save(has ? saved.filter((x) => x !== item.slug) : [...saved, item.slug])}
      >
        <Mark active={has} />
      </button>
    );
  }
  function card(item: Product, grid = false) {
    const j = grid && model && item.images.length > 2 ? 2 : 0;
    return (
      <article className="dx-card" key={item.slug}>
        <a href={productUrl(item.slug)}>
          <div className="dx-photo">
            <img
              loading="lazy"
              src={asset(item.images[j]!, 720)}
              alt={item.name + " · " + item.color}
            />
            <img loading="lazy" src={asset(item.images[j === 0 ? 1 : 0]!, 720)} alt="" />
          </div>
          <div className="dx-meta">
            <b>{item.name}</b>
            <span>€{item.price}</span>
            {grid && (
              <div className="dx-chips">
                {item.swatches?.slice(0, 5).map((v) => (
                  <img key={v.slug} src={asset(v.picture, 120)} alt="" />
                ))}
                {(item.swatches?.length ?? 0) > 5 && (
                  <small> +{item.swatches!.length - 5} cores</small>
                )}
              </div>
            )}
          </div>
        </a>
        {bookmark(item)}
      </article>
    );
  }
  function browse(title: string, set: Product[]) {
    sectionTitle(title);
    select(set);
    open("Seleção");
  }
  function collection(i: number) {
    browse(
      labels[i]!,
      i === 5 ? products.filter((v) => v.category === "Pants & Denims") : rows[i]!.map(bySlug),
    );
  }
  const menu = (
    <>
      <a href={route("/colecao")}>New in</a>
      <button onClick={() => browse("See all", products)}>See all</button>
      <button onClick={() => collection(1)}>Highlights</button>
      <button
        onClick={() =>
          browse(
            "Basics",
            products.filter((v) => v.name.startsWith("Basic")),
          )
        }
      >
        Basics
      </button>
      <button onClick={() => open("Coleções")}>Collections</button>
      <button onClick={() => collection(5)}>Bottoms</button>
      <button onClick={() => open("Draux")}>Brand</button>
    </>
  );
  const visible = shop
    .filter(
      (v) =>
        (group === "All products" || v.category === group) &&
        (!filter || v.sizes.includes(filter)) &&
        (!color || v.color === color),
    )
    .sort((a, b) =>
      sorted === "asc" ? a.price - b.price : sorted === "desc" ? b.price - a.price : 0,
    );
  const reset = () => {
    groupBy("All products");
    sort("");
    filterBy("");
    tint("");
  };
  const results =
    drawer === "Busca"
      ? products.filter((v) =>
          (v.name + " " + v.color + " " + v.category)
            .toLowerCase()
            .includes(query.trim().toLowerCase()),
        )
      : drawer === "Favoritos"
        ? products.filter((v) => saved.includes(v.slug))
        : selection;
  return (
    <div className={"dx" + (home ? " dx-home" : "")}>
      <div className="dx-announce">
        <span>DRAUX — COLLECTION PREVIEW</span>
        <span>STREETWEAR</span>
        <span>NEW ARRIVALS</span>
      </div>
      <header className={"dx-header" + (home && !scrolled ? " dx-clear" : "")}>
        <nav>{menu}</nav>
        <div className="dx-left">
          <button aria-label="Menu" onClick={() => open("Menu")}>
            <Menu />
          </button>
          <button aria-label="Buscar" onClick={() => open("Busca")}>
            <Search />
          </button>
        </div>
        <a className="dx-logo" href={route("/")}>
          <img alt="DRAUX" src={(portable ? "./" : "/") + "brand/draux-wordmark-dark.svg"} />
        </a>
        <div className="dx-icons">
          <button aria-label="Pesquisar" onClick={() => open("Busca")}>
            <Search />
          </button>
          <button aria-label="Minha seleção" onClick={() => open("Draux")}>
            <UserRound />
          </button>
          <button aria-label="Favoritos" onClick={() => open("Favoritos")}>
            <Mark active={saved.length > 0} />
          </button>
          <button aria-label={"Sacola, " + count} onClick={() => open("Sacola")}>
            <ShoppingBag />
            {count > 0 && <small>{count}</small>}
          </button>
        </div>
      </header>
      {home && (
        <main>
          {banners.map(([wide, mob], i) => {
            const picture = (
              <>
                <picture>
                  <source media="(max-width:767px)" srcSet={asset(mob!)} />
                  <img
                    src={asset(wide!)}
                    alt=""
                    loading={i ? "lazy" : "eager"}
                    fetchPriority={i ? "auto" : "high"}
                  />
                </picture>
                <span>{labels[i]}</span>
              </>
            );
            return (
              <section key={wide}>
                {i === 0 ? (
                  <a className="dx-banner" href={route("/colecao")}>
                    {picture}
                  </a>
                ) : (
                  <button className="dx-banner" onClick={() => collection(i)}>
                    {picture}
                  </button>
                )}
                {i < 5 ? (
                  <div className="dx-row">{rows[i]!.map((s) => card(bySlug(s)))}</div>
                ) : (
                  <div className="dx-more">
                    {more.map(([name, img]) => (
                      <button
                        key={name}
                        onClick={() => {
                          show(img!);
                          open("Prévia");
                        }}
                      >
                        <img loading="lazy" src={asset(img!, 900)} alt="" />
                        <b>{name}</b>
                      </button>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
          <h2 className="dx-latest">Latest</h2>
        </main>
      )}
      {props.page === "shop" && (
        <main className="dx-list">
          <h1>All Products</h1>
          <div className="dx-tabs">
            {["All products", ...new Set(shop.map((v) => v.category))].map((c) => (
              <button key={c} aria-pressed={group === c} onClick={() => groupBy(c)}>
                {c}
              </button>
            ))}
          </div>
          <div className="dx-filters">
            {["Filter", color || "Cor", filter || "Tamanho", "Ordenar"].map((s, i) => (
              <button key={i} onClick={() => open("Filtros")}>
                {i === 0 && <SlidersHorizontal size={16} />}
                {s}
              </button>
            ))}
          </div>
          <div className="dx-between dx-count">
            {visible.length} {visible.length === 1 ? "produto" : "produtos"}
            <button aria-pressed={model} onClick={() => toggle(!model)}>
              <span>{model ? "Model" : "Peça"}</span>
            </button>
          </div>
          <div className="dx-grid">{visible.map((v) => card(v, true))}</div>
          {visible.length === 0 && (
            <button className="dx-action" onClick={reset}>
              Limpar filtros
            </button>
          )}
        </main>
      )}
      {p && (
        <main>
          <div className="dx-item">
            <Photos p={p} />
            <article className="dx-info">
              <div className="dx-heading">
                <h1>{p.name}</h1>
                <div>
                  €{p.price} <small>INCL. VAT</small>
                </div>
              </div>
              <section>
                Cor: {p.color}
                <div className="dx-colors">
                  {(p.swatches ?? [{ slug: p.slug, picture: p.images[0]! }]).map((v, i) => {
                    const img = (
                      <img alt={p.name + " · opção " + (i + 1)} src={asset(v.picture, 240)} />
                    );
                    return findProduct(v.slug) ? (
                      <a key={v.slug} aria-current={v.slug === p.slug} href={productUrl(v.slug)}>
                        {img}
                      </a>
                    ) : (
                      <button
                        key={v.slug}
                        onClick={() => {
                          show(v.picture);
                          open("Prévia");
                        }}
                      >
                        {img}
                      </button>
                    );
                  })}
                </div>
              </section>
              <div className="dx-between">
                Select a size
                {p.measure && (
                  <button className="dx-under" onClick={() => open("Guia de tamanhos")}>
                    Size Guide
                  </button>
                )}
              </div>
              <div className="dx-sizes">
                {p.sizes.map((s) => (
                  <button
                    aria-pressed={size === s}
                    key={s}
                    onClick={() => {
                      choose(s);
                      warn(false);
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {error && <p role="alert">Selecione o tamanho para continuar.</p>}
              <small className="dx-model">{p.model}</small>
              <div className="dx-buy">
                <button className="dx-action" onClick={() => add(p)}>
                  Add to bag
                </button>
                {bookmark(p)}
              </div>
              <div className="dx-notice">Prévia da coleção · Sem venda ou envio</div>
              <details open>
                <summary>Description</summary>
                <ul>
                  {p.details.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                  <li>{p.sku}</li>
                </ul>
                <p>Cuidados com a peça</p>
                <p>{p.care}</p>
              </details>
              <details>
                <summary>Shipping & returns</summary>
                <p>
                  A DRAUX ainda não recebe pedidos. Frete, prazos e condições de troca serão
                  informados na abertura da loja.
                </p>
              </details>
              <details>
                <summary>Support</summary>
                <p>
                  Consulte o guia de tamanhos para conferir as medidas. Os preços e imagens desta
                  prévia são referências da LFDY.
                </p>
              </details>
              <details>
                <summary>Vídeo da peça</summary>
                <button
                  className="dx-under"
                  onClick={() => {
                    const el = document.querySelector<HTMLElement>(".dx-video");
                    el?.scrollIntoView({ block: "center", inline: "center" });
                  }}
                >
                  Ir para o vídeo na galeria
                </button>
              </details>
            </article>
          </div>
          <h2 className="dx-related">You may also like</h2>
          <div className="dx-grid">
            {shop
              .filter((v) => v.slug !== p.slug)
              .slice(0, 4)
              .map((v) => card(v))}
          </div>
        </main>
      )}
      {drawer && (
        <Modal key={drawer} title={drawer === "Seleção" ? section : drawer} close={close}>
          {drawer === "Menu" && <div className="dx-menu">{menu}</div>}
          {drawer === "Coleções" && (
            <div className="dx-menu">
              {labels.map((s, i) => (
                <button key={s} onClick={() => collection(i)}>
                  {s}
                </button>
              ))}
            </div>
          )}
          {drawer === "Draux" && (
            <div className="dx-menu">
              <p>
                DRAUX é uma marca brasileira de streetwear em desenvolvimento. Esta prévia usa fotos
                e preços da LFDY como referência. A sacola e os favoritos ficam neste navegador.
              </p>
              <button onClick={() => open("Favoritos")}>Favoritos ({saved.length})</button>
              <button onClick={() => open("Sacola")}>Sacola ({count})</button>
            </div>
          )}
          {drawer === "Guia de tamanhos" && p && <Guide p={p} />}
          {drawer === "Prévia" && (
            <>
              <img alt="Detalhe da coleção" src={asset(preview, 900)} />
              <p>Foto de referência. Esta opção não faz parte da seleção da loja.</p>
              <a className="dx-action" href={route("/colecao")}>
                Shop now
              </a>
            </>
          )}
          {drawer === "Busca" && (
            <input
              type="search"
              autoFocus
              placeholder="Buscar peças ou cores"
              aria-label="Buscar peças"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
          )}
          {["Busca", "Favoritos", "Seleção"].includes(drawer) && (
            <>
              <div className="dx-grid">{results.map((v) => card(v))}</div>
              {!results.length && (
                <p>
                  {drawer === "Busca"
                    ? "Nenhum resultado. Tente outro nome."
                    : "Marque uma peça para encontrá-la aqui."}
                </p>
              )}
            </>
          )}
          {drawer === "Filtros" && (
            <div className="dx-filter-form">
              <label>
                Cor
                <select value={color} onChange={(e) => tint(e.target.value)}>
                  <option value="">Todas</option>
                  {shop.map((v) => (
                    <option key={v.slug}>{v.color}</option>
                  ))}
                </select>
              </label>
              <label>
                Tamanho
                <select value={filter} onChange={(e) => filterBy(e.target.value)}>
                  <option value="">Todos</option>
                  {[...new Set(shop.flatMap((v) => v.sizes))].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label>
                Ordenar por
                <select value={sorted} onChange={(e) => sort(e.target.value)}>
                  <option value="">Destaques</option>
                  <option value="asc">Menor preço</option>
                  <option value="desc">Maior preço</option>
                </select>
              </label>
              <button className="dx-action" onClick={close}>
                Ver resultados ({visible.length})
              </button>
              <button onClick={reset}>Limpar filtros</button>
            </div>
          )}
          {(drawer === "Sacola" || drawer === "Resumo") && (
            <>
              {cart.map(({ slug, qty, size: s }, i) => {
                const v = bySlug(slug);
                return (
                  <div className="dx-line" key={slug + s}>
                    <a href={productUrl(slug)}>
                      <img src={asset(v.images[0]!, 240)} alt={v.name} />
                    </a>
                    <div>
                      <b>{v.name}</b>
                      <p>
                        {v.color} · {s} × {qty}
                      </p>
                      {drawer === "Sacola" && (
                        <div>
                          <button
                            aria-label="Diminuir"
                            disabled={qty === 1}
                            onClick={() => change(i, qty - 1)}
                          >
                            <Minus />
                          </button>
                          <button aria-label="Aumentar" onClick={() => change(i, qty + 1)}>
                            <Plus />
                          </button>
                          <button aria-label="Remover" onClick={() => change(i, 0)}>
                            <Trash2 />
                          </button>
                        </div>
                      )}
                    </div>
                    <span>€{qty * v.price}</span>
                  </div>
                );
              })}
              {count > 0 ? (
                <>
                  <div className="dx-between">
                    <b>Subtotal</b>€{subtotal}
                  </div>
                  <p>Simulação. Nenhuma cobrança ou pedido será realizado.</p>
                  {drawer === "Sacola" && (
                    <button className="dx-action" onClick={() => open("Resumo")}>
                      Revisar sacola
                    </button>
                  )}
                </>
              ) : (
                <p>Sua sacola está vazia.</p>
              )}
              <button className="dx-under" onClick={close}>
                Continuar navegando
              </button>
            </>
          )}
        </Modal>
      )}
    </div>
  );
}
