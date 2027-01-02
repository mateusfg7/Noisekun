import { defineConfig } from "oxlint";
import antiSlop from "ultracite/oxlint/anti-slop";
import core from "ultracite/oxlint/core";
import { jsPluginSettings, selectJsPlugins } from "ultracite/oxlint/js-plugins";
import next from "ultracite/oxlint/next";
import nextJsPlugins from "ultracite/oxlint/next/js-plugins";
import react from "ultracite/oxlint/react";
import shadcn from "ultracite/oxlint/shadcn";
import tanstack from "ultracite/oxlint/tanstack";
import vitest from "ultracite/oxlint/vitest";

const jsPlugins = selectJsPlugins([
  "github",
  "tsdoc",
  "react-doctor",
  "sonarjs",
]);

export default defineConfig({
  env: core.env,
  extends: [
    core,
    react,
    next,
    tanstack,
    vitest,
    jsPlugins,
    nextJsPlugins,
    shadcn,
    antiSlop,
  ],
  ignorePatterns: [
    ...core.ignorePatterns,
    ".github/**",
    ".claude/**",
    ".gemini/**",
    ".agents/**",
    // shadcn components are vendored from the registry: update them with
    // `shadcn add --diff` rather than hand-editing them to satisfy lint.
    "packages/ui/src/components/**",
    "**/routeTree.gen.ts",
  ],
  // Re-declared on the root so dependency analyzers see the plugin packages.
  jsPlugins: [...jsPlugins.jsPlugins, ...shadcn.jsPlugins],
  overrides: [
    {
      files: ["apps/start/**"],
      // Not a Next.js app: its root route renders the whole document.
      plugins: ["nextjs"],
      rules: { "nextjs/no-head-element": "off" },
    },
  ],
  // Lets the rules that need type information run, through oxlint-tsgolint.
  options: { typeAware: true },
  // oxlint does not merge `settings` from extended configs.
  settings: jsPluginSettings,
  rules: {
    // Carried over from the previous Biome config.
    "react/exhaustive-deps": "warn",
    "typescript/consistent-type-definitions": ["error", "type"],

    // Style rules the codebase was never written against under Biome.
    // Off rather than mass-rewriting every component in this migration.
    "eslint/func-style": "off",
    "eslint/no-inline-comments": "off",
    "react/function-component-definition": "off",
  },
});
