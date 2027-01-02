import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { toast } from "sonner";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useLocaleStore } from "~/stores/locale-store";
import { getActiveSounds } from "~/test/helpers";

import { Home } from "./index";

const spyOnPlay = () => vi.spyOn(HTMLMediaElement.prototype, "play");

/** Renders the page at a URL, with every sound loaded. */
async function renderHome(search = "") {
  window.history.replaceState(null, "", `/${search}`);

  const router = createRouter({
    history: createMemoryHistory(),
    routeTree: createRootRoute({ component: Home }),
  });

  const { container } = render(<RouterProvider router={router} />);

  await waitFor(() => {
    expect(container.querySelector("audio")).not.toBeNull();
  });

  for (const audio of container.querySelectorAll("audio")) {
    fireEvent.canPlay(audio);
  }

  return userEvent.setup();
}

describe(Home, () => {
  afterEach(() => {
    toast.dismiss();
  });

  it("turns a sound on and puts it in the URL", async () => {
    const user = await renderHome();

    const rain = screen.getByRole("button", { name: "Rain" });
    await user.click(rain);

    expect(rain.getAttribute("aria-pressed")).toBe("true");
    expect(window.location.search).toBe("?sounds=rain%2C1");
    expect(spyOnPlay()).toHaveBeenCalledOnce();
  });

  it("asks before playing a shared combo", async () => {
    const user = await renderHome("?sounds=rain,0.4;wind,0.7");

    expect(screen.getByText("New combo detected!")).toBeDefined();
    expect(spyOnPlay()).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "Play" }));

    expect(getActiveSounds()).toStrictEqual(["rain:0.4", "wind:0.7"]);
    expect(spyOnPlay()).toHaveBeenCalledTimes(2);
  });

  it("turns the shared sounds off when it's cancelled", async () => {
    const user = await renderHome("?sounds=rain,0.4");

    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(getActiveSounds()).toStrictEqual([]);
    expect(spyOnPlay()).not.toHaveBeenCalled();
  });

  it("restores the theme of a shared link", async () => {
    await renderHome("?theme=train-theme");

    expect(document.documentElement.dataset.theme).toBe("train-theme");
  });

  it("copies a link to the current combo", async () => {
    const user = await renderHome();
    await user.click(screen.getByRole("button", { name: "Rain" }));

    const writeText = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue();

    await user.click(screen.getAllByRole("button", { name: "share" })[0]);

    expect(writeText).toHaveBeenCalledExactlyOnceWith(
      `${window.location.origin}/?sounds=rain%2C1`
    );
  });

  it("speaks the language picked in the settings", async () => {
    useLocaleStore.getState().setLocale("pt-BR");
    await renderHome();

    expect(screen.getByRole("button", { name: "Chuva" })).toBeDefined();
  });
});
