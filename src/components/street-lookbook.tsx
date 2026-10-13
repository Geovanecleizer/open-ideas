import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

// Fotos enviadas para a curadoria editorial: não representam produtos nem clientes RUVOR.
const references = [
  {
    image: "/media/street-style-denim.webp",
    alt: "Look urbano com jeans amplo, blusa de poá e bolsa preta junto a uma fachada de pedra",
    name: "Denim sem regras",
    category: "01 / DENIM",
  },
  {
    image: "/media/street-style-leather.webp",
    alt: "Look de rua com jaqueta preta de couro e calça camuflada diante de porta industrial",
    name: "Contrastes na rua",
    category: "02 / CAMADAS",
  },
  {
    image: "/media/street-style-textures.webp",
    alt: "Look masculino com jaqueta marrom de couro e jeans amplo em ambiente arquitetônico",
    name: "Volume e textura",
    category: "03 / TEXTURAS",
  },
] as const;

export function StreetLookbook() {
  return (
    <section className="street-lookbook" aria-labelledby="street-lookbook-heading">
      <div className="street-lookbook-head section-shell">
        <div>
          <span className="eyebrow">RUVOR / REFERÊNCIAS DE RUA</span>
          <h2 id="street-lookbook-heading" className="street-lookbook-title">
            A rua tem <em>estilo próprio.</em>
          </h2>
        </div>
        <p className="street-lookbook-intro">
          Um recorte de silhuetas, combinações e atitudes que inspiram novas formas de vestir.
        </p>
      </div>

      <div className="street-lookbook-grid" aria-label="Galeria editorial de estilos de rua">
        {references.map((reference) => (
          <figure className="street-lookbook-card" key={reference.image}>
            <img src={reference.image} alt={reference.alt} loading="lazy" width={480} height={640} />
            <figcaption>
              <span>{reference.name}</span>
              <small>{reference.category}</small>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="street-lookbook-foot section-shell">
        <p>
          Referências visuais de streetwear. As roupas fotografadas não são produtos da RUVOR.
        </p>
        <Link className="arrow-link" to="/na-rua">
          Conheça o espaço Na Rua <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
