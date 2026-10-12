import { createFileRoute } from "@tanstack/react-router";
import { InformationPage } from "./$page";
export const Route = createFileRoute("/entrega-e-trocas")({
  component: () => <InformationPage page="entrega-e-trocas" />,
});
