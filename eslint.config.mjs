import { defineConfig, globalIgnores } from "eslint/config";
import config from "eslint-config-webpack";
import configs from "eslint-config-webpack/configs.js";

export default defineConfig([
  {
    extends: [config, configs["stylistic/prettier"]],
    rules: {
      "import/no-extraneous-dependencies": "off",
      "no-alert": "off",
      "no-console": "off",
      "func-names": "off",
    },
  },
  globalIgnores(["node_modules", "**/CHANGELOG.md"]),
]);
