/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      { source: "/old-trails", destination: "/trails", permanent: true },
    ];
  },
  devIndicators: { position: "bottom-right" },
  images: {
    remotePatterns: [
      // Only this server may be optimized
      { protocol: "http", hostname: "localhost", port: "4001" },
    ],
    // Local servers are blocked by default
    dangerouslyAllowLocalIP: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        // Leave CSS Modules to Next
        condition: { not: { path: /\.module\.css$/ } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
