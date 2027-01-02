import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useQueryState } from "./use-query-state";

const setSearch = (search: string) => {
  window.history.replaceState({ key: "router" }, "", `/${search}`);
};

describe(useQueryState, () => {
  it("starts from the URL", () => {
    setSearch("?sounds=rain%2C0.4%3Bwind%2C1");

    const { result } = renderHook(() => useQueryState("sounds"));

    expect(result.current[0]).toBe("rain,0.4;wind,1");
  });

  it("uses the default value when the key is missing", () => {
    const { result } = renderHook(() => useQueryState("sounds", "none"));

    expect(result.current[0]).toBe("none");
  });

  it("keeps the other keys when it writes", () => {
    setSearch("?theme=dark-theme");

    const { result } = renderHook(() => useQueryState("sounds"));

    act(() => {
      result.current[1]("rain,1");
    });

    expect(window.location.search).toBe("?theme=dark-theme&sounds=rain%2C1");
  });

  it("keeps updates made close together", () => {
    const { result } = renderHook(() => ({
      sounds: useQueryState("sounds"),
      theme: useQueryState("theme"),
    }));

    act(() => {
      result.current.sounds[1]("rain,1");
      result.current.theme[1]("dark-theme");
    });

    expect(window.location.search).toBe("?sounds=rain%2C1&theme=dark-theme");
  });

  it("removes the key when the value is empty", () => {
    setSearch("?sounds=rain%2C1&theme=dark-theme");

    const { result } = renderHook(() => useQueryState("sounds"));

    act(() => {
      result.current[1]("");
    });

    expect(window.location.search).toBe("?theme=dark-theme");
  });

  it("keeps the router's history state", () => {
    setSearch("");

    const { result } = renderHook(() => useQueryState("sounds"));

    act(() => {
      result.current[1]("rain,1");
    });

    expect(window.history.state).toStrictEqual({ key: "router" });
  });
});
