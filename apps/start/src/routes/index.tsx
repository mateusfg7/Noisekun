import { createFileRoute } from "@tanstack/react-router";

import { Home } from "~/components/home";

export const Route = createFileRoute("/")({
  component: Home,
  // The page depends on the shared-combo query string and on what is saved in
  // the browser, and the prerendered HTML knows neither.
  ssr: false,
});
