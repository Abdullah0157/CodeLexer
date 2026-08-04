import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,

  // React-Three-Fiber code drives the scene imperatively inside
  // useFrame callbacks and generates particle buffers once in useMemo
  // (Math.random). The React Compiler purity/mutation rules can't model
  // useFrame and mis-flag these correct-at-runtime patterns.
  {
    files: ["components/three/**/*.{ts,tsx}"],
    rules: {
      "react-hooks/purity": "off",
      "react-hooks/refs": "off",
      "react-hooks/immutability": "off",
      "react-hooks/set-state-in-effect": "off",
    },
  },

  // Client-only initialization (theme, motion capability, first-load
  // loader, scroll state) legitimately reads browser APIs on mount and
  // syncs them into state — the standard SSR-safe hydration pattern.
  {
    files: [
      "components/motion/**/*.{ts,tsx}",
      "components/nav/**/*.{ts,tsx}",
      "components/layout/Nav.tsx",
      "components/ui/ThemeToggle.tsx",
      "components/ui/Reveal.tsx",
    ],
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/refs": "warn",
    },
  },

  // Override default ignores of eslint-config-next.
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
