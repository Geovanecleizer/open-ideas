import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "../components/collection-page";

// Endereço neutro da coleção, mantendo /homem funcional para links existentes.
export const Route = createFileRoute("/colecao")({
  component: () => <CollectionPage audience="homem" />,
  head: () => ({
    meta: [
      { title: "Coleção Masculina | DRAUX" },
      { name: "description", content: "Explore a coleção masculina de camisetas oversized DRAUX e escolha sua visualização editorial ou compacta." },
    ],
  }),
});
