import type { ExpoConfig } from "@expo/config";

const config: ExpoConfig = {
  name: "MinimalFS",
  slug: "minimal-fs",
  scheme: "minimalfs",
  version: "1.0.0",
  orientation: "portrait",
  ios: { supportsTablet: true },
  android: {
    adaptiveIcon: {
      foregroundImage: "./assets/adaptive-icon.png",
      backgroundColor: "#ffffff",
    },
  },
  web: { bundler: "metro", output: "single" },
  plugins: [],
  extra: {
    API_BASE_URL: process.env.API_BASE_URL,
  },
};

export default config;
