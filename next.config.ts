import type { NextConfig } from "next";

const config: NextConfig = {
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1536, 1920, 2048, 2560, 3840],
    qualities: [75, 88],
  },
};

export default config;
