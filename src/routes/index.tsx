import { createFileRoute } from "@tanstack/react-router";
import { Footer, Header } from "../components/storefront";
import {
  CinematicHero,
  EditorialMosaic,
  StickyColours,
  DebutCollection,
  StreetTeaser,
} from "../components/home-v2";
import "../styles/home-v2.css";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "RUVOR — Seu estilo. Seu movimento." },
      { name: "description", content: "Conheça a primeira edição RUVOR: camisetas masculinas, cores essenciais e uma identidade feita para a rua." },
    ],
  }),
});

function Home() {
  return (
    <>
      <Header />
      <main className="rv2-home">
        <CinematicHero />
        <EditorialMosaic />
        <StickyColours />
        <DebutCollection />
        <StreetTeaser />
      </main>
      <Footer />
    </>
  );
}
