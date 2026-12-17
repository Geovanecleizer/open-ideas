import { useEffect, useRef, useState, type ComponentProps } from "react";
import { useCollection } from "./lookbook";

export function Shot({
  src,
  mobile,
  ...rest
}: Omit<ComponentProps<"img">, "src"> & { src: string; mobile?: string }) {
  const collection = useCollection();
  const ref = useRef<HTMLImageElement>(null);
  const [url, set] = useState<string>();
  useEffect(() => {
    const el = ref.current!;
    const media = window.matchMedia("(max-width:767px)");
    let active = true,
      seen = false,
      generation = 0;
    function load() {
      if (!seen) return;
      const id = ++generation;
      const name = media.matches && mobile ? mobile : src;
      const update = (result: string) => {
        if (active && generation === id) set(result);
      };
      collection
        .image(name)
        .then(update)
        .catch(() => {
          if (active && generation === id)
            collection
              .image(name)
              .then(update)
              .catch(() => set(undefined));
        });
    }
    const observer =
      typeof IntersectionObserver === "undefined" || rest.loading !== "lazy"
        ? null
        : new IntersectionObserver(
            (entries) => {
              if (entries.some((x) => x.isIntersecting)) {
                seen = true;
                observer?.disconnect();
                load();
              }
            },
            { rootMargin: "400px" },
          );
    if (observer) observer.observe(el);
    else {
      seen = true;
      load();
    }
    if (mobile) media.addEventListener("change", load);
    return () => {
      active = false;
      observer?.disconnect();
      if (mobile) media.removeEventListener("change", load);
    };
  }, [collection, src, mobile, rest.loading]);
  return <img {...rest} ref={ref} src={url} />;
}
