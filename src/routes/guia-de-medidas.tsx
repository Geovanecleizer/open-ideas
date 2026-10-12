import { createFileRoute } from "@tanstack/react-router";
import { InformationPage } from "./$page";
export const Route = createFileRoute("/guia-de-medidas")({
  component: () => <InformationPage page="guia-de-medidas" />,
});
