const resolve = require("@rollup/plugin-node-resolve").default;
const commonjs = require("@rollup/plugin-commonjs");
const typescript = require("@rollup/plugin-typescript");
const dts = require("rollup-plugin-dts").default;
const terser = require("@rollup/plugin-terser").default;

const packageJson = require("./package.json");

module.exports = [
  {
    input: "src/index.ts",
    output: {
      file: packageJson.main, 
      format: "cjs",
      sourcemap: true,
    },
    external: ["react", "react/jsx-runtime"],
    plugins: [
      resolve(),
      commonjs(),
      typescript({
        tsconfig: "./tsconfig.json",
        // Explicitly ensure no types are generated here
        declaration: false,
        declarationMap: false,
      }),
      terser(),
    ],
  },
  {
    input: "src/index.ts",
    output: {
      file: packageJson.module,
      format: "esm",
      sourcemap: true,
    },
    external: ["react", "react/jsx-runtime"],
    plugins: [
      resolve(),
      commonjs(),
      typescript({
        tsconfig: "./tsconfig.json",
        // Generate types ONLY during the ESM step
        declaration: true,
        declarationDir: "dist/esm/types",
        rootDir: "src",
      }),
      terser(),
    ],
  },
  {
    input: "dist/esm/types/index.d.ts",
    output: [{ file: packageJson.types, format: "esm" }],
    plugins: [dts()],
  },
];