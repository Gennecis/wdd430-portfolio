import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Project management moved into the dashboard, so old links still work.
  async redirects() {
    return [
      { source: "/projects/create", destination: "/dashboard/projects/new", permanent: true },
      { source: "/projects/:id/edit", destination: "/dashboard/projects/:id/edit", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
