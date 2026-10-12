import { createFileRoute } from "@tanstack/react-router";
import { InformationPage } from "./$page";
export const Route = createFileRoute("/privacidade")({
  component: () => <InformationPage page="privacidade" />,
});
