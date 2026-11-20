// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");
const prettierConfig = require("eslint-config-prettier/flat");
const reactNative = require("eslint-plugin-react-native");

module.exports = defineConfig([
  expoConfig,
  prettierConfig,
  {
    plugins: { "react-native": reactNative },
    rules: {
      // Colors live in src/style/theme.ts only (see CONVENTIONS.md).
      "react-native/no-color-literals": "error",
      "react-native/no-unused-styles": "warn",
      "react-native/no-inline-styles": "warn",
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["../*"],
              message: "Use a path alias (@Components/…, @Hooks/…) instead.",
            },
          ],
        },
      ],
    },
  },
  {
    // The theme is the single place where raw colors are allowed.
    files: ["src/style/**"],
    rules: { "react-native/no-color-literals": "off" },
  },
  {
    ignores: ["dist/*", ".expo/*", "node_modules/*"],
  },
]);
