import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.wellspect.healthbuddy",
  appName: "Wellspect Care Companion",
  webDir: "dist/client",
  android: {
    allowMixedContent: false,
    backgroundColor: "#182642",
  },
  server: {
    androidScheme: "https",
  },
  plugins: {
    SystemBars: {
      hidden: true,
      insetsHandling: "disable",
      style: "DARK",
    },
  },
};

export default config;
