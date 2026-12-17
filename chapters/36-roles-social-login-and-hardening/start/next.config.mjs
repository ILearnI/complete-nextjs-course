import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pages can be .md and .mdx files too
  pageExtensions: ["js", "jsx", "md", "mdx"],
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Our own limit is 2 MB
    serverActions: { bodySizeLimit: "4mb" },
  },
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

// Add the MDX loader around the config
const withMDX = createMDX({});

export default withMDX(nextConfig);
