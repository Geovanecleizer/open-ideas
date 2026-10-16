import { createFileRoute } from "@tanstack/react-router";
import { Footer, Header } from "../components/storefront";
import { CommunityGallery } from "../components/street-lookbook";
import { LookPointSection } from "../components/look-point";
import { CompactSocialPreview } from "../components/launch-editorial";

export const Route = createFileRoute("/na-rua")({
  component: CommunityPage,
  head: () => ({
    meta: [
      { title: "Na Rua — Comunidade RUVOR" },
      { name: "description", content: "Conheça o espaço Na Rua da RUVOR, com uma prévia da galeria de looks e futuras marcações de clientes autorizadas." },
    ],
  }),
});

function CommunityPage() {
  return (
    <>
      <Header />
      <main>
        <CommunityGallery mode="page" />
        <LookPointSection />
        <CompactSocialPreview />
      </main>
      <Footer />
    </>
  );
}
