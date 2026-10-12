import { createFileRoute } from "@tanstack/react-router";
import { InformationPage } from "./$page";
export const Route = createFileRoute("/conta")({
  component: () => <InformationPage page="conta" />,
});
