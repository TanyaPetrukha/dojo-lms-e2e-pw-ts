import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import playwright from "eslint-plugin-playwright";
import prettier from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";

export default tseslint.config(
  {
    ignores: [
      "node_modules/**",
      "playwright-report/**",
      "test-results/**",
      ".auth/**",
      ".claude/**",
      "_app/**",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  prettierConfig,
  {
    files: ["**/*.{ts,mts}"],
    plugins: { prettier },
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.node },
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      "prettier/prettier": "warn",
      "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-non-null-assertion": "warn",
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/await-thenable": "error",
    },
  },
  {
    // Playwright fixtures use an empty object pattern when they need no other fixtures
    files: ["tests/fixtures/**/*.ts"],
    rules: { "no-empty-pattern": "off" },
  },
  {
    ...playwright.configs["flat/recommended"],
    files: ["tests/**/*.spec.ts", "tests/**/*.setup.ts"],
    rules: {
      ...playwright.configs["flat/recommended"].rules,
      "playwright/no-focused-test": "error",
      "playwright/no-skipped-test": "warn",
      "playwright/valid-expect": "error",
      "playwright/no-wait-for-timeout": "error",
      "playwright/no-networkidle": "error",
      "playwright/no-conditional-in-test": "error",
      "playwright/no-useless-await": "warn",
      "playwright/prefer-web-first-assertions": "warn",
      "playwright/expect-expect": ["warn", { assertFunctionPatterns: ["^expect"] }],
    },
  },
  {
    // Auth setup only signs in and saves the session, it has nothing to assert
    files: ["tests/setup/auth.setup.ts"],
    rules: { "playwright/expect-expect": "off" },
  },
);
