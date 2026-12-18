import nextConfig from "eslint-config-next";

const config = [
  ...nextConfig,
  {
    ignores: ["playwright-report/**", "test-results/**", "coverage/**"],
  },
];

export default config;
