import { createRouter } from "@tanstack/react-router";

import { NotFound } from "~/components/not-found";

import { routeTree } from "./routeTree.gen";

export const getRouter = () =>
  createRouter({ defaultNotFoundComponent: NotFound, routeTree });

declare module "@tanstack/react-router" {
  // oxlint-disable-next-line typescript/consistent-type-definitions -- module augmentation needs an interface
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
