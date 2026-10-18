import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "../components/collection-page";
export const Route = createFileRoute("/homem")({
  component: () => <CollectionPage audience="homem" />,
  head: () => ({
    meta: [
      { title: "Camisetas Masculinas | DRAUX" },
      { name: "description", content: "Chapter 001 da DRAUX: duas propostas masculinas, Essential 001 preto washed e Signature 002 chumbo washed. Prévia ilustrativa." },
    ],
  }),
});
