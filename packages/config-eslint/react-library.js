import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

/** Shared ESLint config for React packages such as packages/ui. */
export const reactLibraryConfig = defineConfig([
  ...tseslint.configs.recommended,
  globalIgnores(["dist/**"]),
]);

export default reactLibraryConfig;
