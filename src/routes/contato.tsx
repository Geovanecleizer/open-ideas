import { createFileRoute } from "@tanstack/react-router";
import { InformationPage } from "./$page";
export const Route = createFileRoute("/contato")({
  component: () => <InformationPage page="contato" />,
});
