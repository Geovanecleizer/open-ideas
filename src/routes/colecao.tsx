import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "../components/collection-page";

// Endereço neutro da coleção, mantendo /homem funcional para links existentes.
export const Route = createFileRoute("/colecao")({
  component: () => <CollectionPage audience="homem" />,
  head: () => ({
    meta: [
      { title: "Coleção Masculina | DRAUX" },
      { name: "description", content: "Conheça o Chapter 001 da DRAUX: Essential 001 e Signature 002. Dois conceitos de camisetas masculinas, ainda em desenvolvimento." },
    ],
  }),
});
