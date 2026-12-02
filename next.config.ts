import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // The dev-only route indicator sat on top of the mobile menu's Contact
  // button. It never ships to production; errors still surface in dev.
  devIndicators: false,
};

export default config;
