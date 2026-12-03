/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "assets.coingecko.com" }],
  },
  // Optimizaciones para bajo consumo de RAM
  experimental: {
    optimizePackageImports: ["react", "react-dom"],
  },
};
module.exports = nextConfig;
