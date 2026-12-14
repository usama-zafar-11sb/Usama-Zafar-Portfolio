import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";

/**
 * Flat ESLint config for the frontend and its Vite tooling.
 *
 * Scope is deliberately narrow: recommended correctness rules only. No
 * stylistic or formatting rules are enabled, so existing code style is left
 * exactly as written and the linter never argues with the author about layout.
 *
 * Type-aware linting (`recommendedTypeChecked`) is intentionally not used — it
 * requires a TypeScript program per run, which is slow, and its rules are noisy
 * on a codebase that was not written against them.
 */
export default tseslint.config(
  {
    ignores: [
      "**/dist/**",
      "**/build/**",
      "**/node_modules/**",
      "client/tests/**",
    ],
  },

  // ---- Client: React + TypeScript, browser environment ---------------------
  {
    files: ["client/**/*.{ts,tsx}"],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: globals.browser,
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,

      // Off by deliberate choice, not oversight.
      //
      // This codebase types API payloads as `any` throughout. Enforcing the
      // rule would require retyping large parts of the app — a refactor well
      // beyond a lint pass, and one that risks changing behaviour in code that
      // currently works. `react-hooks` rules below are kept precisely because
      // they catch real bugs; this one would only generate noise.
      "@typescript-eslint/no-explicit-any": "off",

      // shadcn/ui components legitimately export a component alongside its
      // `cva` variants from one file. That is the library's own convention, so
      // the warning fires on correct code rather than on a mistake.
      "react-refresh/only-export-components": "off",

      // `_`-prefixed parameters are an established convention in this codebase
      // for deliberately unused callback arguments.
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },

  // ---- Config files at the repository root ---------------------------------
  {
    files: ["*.{js,ts}", "client/*.{js,ts}"],
    extends: [js.configs.recommended],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: { ...globals.node, ...globals.browser },
    },
  },
);
