import { createFileRoute } from "@tanstack/react-router";
import { Footer, Header } from "../components/storefront";
import { CommunityGallery } from "../components/street-lookbook";

export const Route = createFileRoute("/na-rua")({ component: CommunityPage });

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
