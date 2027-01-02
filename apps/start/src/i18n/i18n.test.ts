import { describe, expect, it, vi } from "vitest";

import { detectLocale, formatPercent } from "./index";

const setLanguages = (languages: string[]) =>
  vi.spyOn(navigator, "languages", "get").mockReturnValue(languages);

describe(detectLocale, () => {
  it("ignores the region", () => {
    setLanguages(["pt-PT"]);

    expect(detectLocale()).toBe("pt-BR");
  });

  it("uses the first language the app has", () => {
    setLanguages(["fr", "pt", "en"]);

    expect(detectLocale()).toBe("pt-BR");
  });

  it("falls back to English", () => {
    setLanguages(["fr", "de"]);

    expect(detectLocale()).toBe("en");
  });
});

describe(formatPercent, () => {
  it("follows the language", () => {
    expect(formatPercent("en", 0.5)).toBe("50.0%");
    expect(formatPercent("pt-BR", 0.5)).toBe("50,0%");
  });
});
