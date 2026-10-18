import { createFileRoute } from "@tanstack/react-router";
import { Footer, Header } from "../components/storefront";
import { CommunityGallery } from "../components/street-lookbook";

export const Route = createFileRoute("/na-rua")({
  component: CommunityPage,
  head: () => ({
    meta: [
      { title: "Na Rua — Comunidade DRAUX" },
      { name: "description", content: "Conheça o espaço Na Rua da DRAUX, com uma prévia da galeria de looks e futuras marcações de clientes autorizadas." },
    ],
  }),
});

function CommunityPage() {
  return (
    <>
      <Header />
      <main>
        <CommunityGallery mode="page" />
      </main>
      <Footer />
    </>
  );
}
