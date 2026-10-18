import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, X } from "lucide-react";

type MenuLink = { label: string; to: "/homem" | "/sobre" | "/na-rua" };
const images = [
  "/media/collection-man-editorial.webp",
  "/media/detail-collar.webp",
  "/media/street-style-denim.webp",
] as const;

export function EditorialMenu({ items, onClose }: { items: readonly MenuLink[]; onClose: () => void }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLButtonElement>(".editorial-menu-close")?.focus();

    const trapFocus = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeRef.current();
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const controls = Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
      const first = controls[0], last = controls[controls.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", trapFocus);
    return () => {
      document.removeEventListener("keydown", trapFocus);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  return (
    <div className="editorial-menu-overlay" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <div id="draux-editorial-menu" className="editorial-menu" role="dialog" aria-modal="true" aria-label="Menu DRAUX" ref={dialogRef}>
        <div className="editorial-menu-media" aria-hidden="true">
          {images.map((src, index) => (
            <img key={src} src={src} alt="" className={activeIndex === index ? "is-active" : ""} />
          ))}
          <div className="editorial-menu-scrim" />
        </div>
        <div className="editorial-menu-top">
          <img src="/brand/draux-wordmark-light.svg" alt="DRAUX" width={742} height={160} />
          <button type="button" className="editorial-menu-close" aria-label="Fechar menu" onClick={onClose}>
            <X size={23} strokeWidth={1.5} />
          </button>
        </div>
        <nav className="editorial-menu-nav" aria-label="Navegação editorial">
          {items.map((item, index) => (
            <Link key={item.to} to={item.to} onClick={onClose}
              onMouseEnter={() => setActiveIndex(index)} onFocus={() => setActiveIndex(index)}>
              <span className="editorial-menu-index">{String(index + 1).padStart(2, "0")}</span>
              <span className="editorial-menu-label">{item.label}</span>
              <ArrowUpRight size={22} strokeWidth={1.3} aria-hidden="true" />
            </Link>
          ))}
        </nav>
        <div className="editorial-menu-bottom">
          <span>DRAUX / ESSENTIAL 001</span>
          <span>PRESENÇA SEM EXCESSO.</span>
        </div>
      </div>
    </div>
  );
}
