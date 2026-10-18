import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram } from "lucide-react";
import { approvedCommunityPosts, communityPosts, communityPreview, type CommunityPost } from "../data/community";
import { shop } from "../data/store";

type GalleryMode = "home" | "page";

function InstagramInvite({ compact = false }: { compact?: boolean }) {
  const configuredHandle = shop.instagramHandle.trim().replace(/^@/, "");
  const handle = configuredHandle ? `@${configuredHandle}` : "o perfil oficial da DRAUX";
  const validLink = shop.instagramUrl.startsWith("https://www.instagram.com/")
    ? shop.instagramUrl
    : "";

  return (
    <div className={compact ? "community-invite community-invite--compact" : "community-invite"}>
      <Instagram size={19} aria-hidden="true" />
      <span>Vista DRAUX, registre seu estilo e marque {handle}.</span>
      {validLink && (
        <a href={validLink} target="_blank" rel="noopener noreferrer">
          Acessar perfil <ArrowUpRight size={15} />
        </a>
      )}
    </div>
  );
}

export function CommunityGallery({
  mode = "home",
  posts = communityPosts,
}: {
  mode?: GalleryMode;
  posts?: readonly CommunityPost[];
}) {
  const verifiedPosts = approvedCommunityPosts(posts);
  const demo = verifiedPosts.length === 0;
  const items = demo
    ? communityPreview
    : mode === "home"
      ? verifiedPosts.slice(0, 4)
      : verifiedPosts;

  return (
    <section
      className={`community-feed community-feed--${mode}`}
      aria-labelledby={mode === "home" ? "community-home-heading" : "community-page-heading"}
    >
      <div className="community-feed-head section-shell">
        <div className="community-feed-heading">
          <span className="eyebrow">
            {demo ? "DRAUX / PRÉVIA DA COMUNIDADE" : "DRAUX / ÚLTIMAS MARCAÇÕES"}
          </span>
          <h2 id={mode === "home" ? "community-home-heading" : "community-page-heading"}>
            {demo ? (
              <>A rua é o <em>próximo capítulo.</em></>
            ) : (
              <>Quem veste, <em>faz a rua.</em></>
            )}
          </h2>
        </div>
        <div className="community-feed-intro">
          <p>
            {demo
              ? "Uma amostra de como as fotos da comunidade vão aparecer. Cada publicação aprovada terá o @ de quem veste a DRAUX."
              : "Pessoas, estilos e histórias de quem escolheu vestir DRAUX. Novas marcações aprovadas aparecem primeiro."}
          </p>
          <InstagramInvite compact />
        </div>
      </div>

      <div
        className="community-feed-grid"
        aria-label={demo ? "Exemplo de galeria de marcações" : "Fotos autorizadas da comunidade DRAUX"}
      >
        {items.map((item) => {
          const sample = demo;
          const user = sample ? "@seu_perfil" : `@${(item as CommunityPost).handle.replace(/^@/, "")}`;
          const original = !sample ? (item as CommunityPost).postUrl : undefined;
          const postUrl = original?.startsWith("https://www.instagram.com/") ? original : "";
          return (
            <figure
              className={`community-feed-card${sample ? " is-preview" : ""}`}
              key={item.id}
            >
              <div className="community-feed-photo">
                {postUrl ? (
                  <a href={postUrl} target="_blank" rel="noopener noreferrer" aria-label={`Abrir publicação de ${user} no Instagram`}>
                    <img src={item.image} alt={item.alt} loading="lazy" width={540} height={720} />
                  </a>
                ) : (
                  <img src={item.image} alt={item.alt} loading="lazy" width={540} height={720} />
                )}
                {sample && <span className="community-feed-preview-label">EXEMPLO VISUAL</span>}
                {!sample && postUrl && <ArrowUpRight className="community-feed-external" size={21} aria-hidden="true" />}
              </div>
              <figcaption>
                <span className="community-feed-profile">{user}</span>
                <span className="community-feed-caption">
                  {sample ? "PRÉVIA DE MARCAÇÃO" : (item as CommunityPost).caption || "DRAUX NA RUA"}
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      <div className="community-feed-foot section-shell">
        {demo ? (
          <p>
            Demonstração visual: as fotos acima não são publicações de clientes usando DRAUX.
            Entradas reais substituem estes exemplos após autorização e curadoria.
          </p>
        ) : (
          <p>Somente fotos autorizadas de pessoas usando peças DRAUX.</p>
        )}
        {mode === "home" && (
          <Link className="arrow-link" to="/na-rua">
            Ver a comunidade <ArrowUpRight size={18} />
          </Link>
        )}
      </div>
      {mode === "page" && (
        <div className="community-participate section-shell">
          <div>
            <span className="eyebrow">FAÇA PARTE / DRAUX NA RUA</span>
            <h3>Vestiu. Fotografou. <em>Marcou.</em></h3>
            <p>
              Publique seu look com uma peça DRAUX e marque o perfil oficial da marca.
              A equipe poderá entrar em contato para pedir autorização de republicação.
              A marcação não garante a publicação automática.
            </p>
          </div>
          <div className="community-participate-steps" aria-label="Como participar">
            <span><b>01</b> Vista sua peça DRAUX</span>
            <span><b>02</b> Compartilhe sua foto e marque a marca</span>
            <span><b>03</b> Autorize a republicação se for selecionado</span>
          </div>
        </div>
      )}
    </section>
  );
}

export function StreetLookbook() {
  return <CommunityGallery mode="home" />;
}
