import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "../components/collection-page";
export const Route = createFileRoute("/homem")({
  component: () => <CollectionPage audience="homem" />,
  head: () => ({
    meta: [
      { title: "Camisetas Masculinas | DRAUX" },
      { name: "description", content: "Explore a seleção masculina DRAUX: camisetas oversized, cores essenciais e design contemporâneo. Prévia ilustrativa." },
    ],
  }),
});
