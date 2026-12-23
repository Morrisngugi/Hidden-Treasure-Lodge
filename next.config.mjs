const isGitHubPages = process.env.GITHUB_PAGES === "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    loaderFile: "./lib/imageLoader.ts",
  },
  ...(isGitHubPages
    ? {
        output: "export",
        basePath: "/Hidden-Treasure-Lodge",
        assetPrefix: "/Hidden-Treasure-Lodge",
      }
    : {}),
};

export default nextConfig;
