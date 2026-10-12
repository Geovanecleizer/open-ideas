import { createFileRoute } from "@tanstack/react-router";
import { InformationPage } from "./$page";
export const Route = createFileRoute("/na-rua")({
  component: () => <InformationPage page="na-rua" />,
});
