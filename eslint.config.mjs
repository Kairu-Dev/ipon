import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import reactYouMightNotNeedAnEffect from "eslint-plugin-react-you-might-not-need-an-effect";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    ...reactYouMightNotNeedAnEffect.configs.strict,
    files: ["src/app/**/*.{ts,tsx}", "src/components/**/*.{ts,tsx}", "src/hooks/**/*.{ts,tsx}"],
    ignores: ["**/*.test.{ts,tsx}"],
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["**/*.test.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "CallExpression[callee.property.name='slice'] > MemberExpression[object.callee.property.name='toISOString']",
          message:
            "Avoid toISOString().slice() for calendar dates (UTC off-by-one). Format local YYYY-MM-DD with pad().",
        },
        {
          selector:
            "CallExpression[callee.property.name='split'] > MemberExpression[object.callee.property.name='toISOString']",
          message:
            "Avoid toISOString().split('T') for calendar dates (UTC off-by-one). Format local YYYY-MM-DD with pad().",
        },
      ],
    },
  },
  {
    files: [
      "src/app/layout.tsx",
      "src/app/dashboard/layout.tsx",
      "src/components/dashboard/dashboard-shell.tsx",
    ],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "pdfjs-dist",
              message: "Lazy-load pdfjs-dist at route/feature level, never in shared layouts/shells.",
            },
            {
              name: "tesseract.js",
              message: "Lazy-load tesseract.js at route/feature level, never in shared layouts/shells.",
            },
            {
              name: "recharts",
              message: "Keep recharts inside chart routes/widgets, never in shared layouts/shells.",
            },
            {
              name: "gsap",
              message: "Keep gsap inside leaf motion components, never in shared layouts/shells.",
            },
          ],
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "convex/_generated/**",
  ]),
]);

export default eslintConfig;
