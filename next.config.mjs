const isGitHubPages = process.env.GITHUB_PAGES === "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  ...(isGitHubPages
    ? {
        output: "export",
        basePath: "/Hidden-Treasure-Lodge",
        assetPrefix: "/Hidden-Treasure-Lodge",
        images: {
          unoptimized: true,
        },
      }
    : {}),
};

export default nextConfig;
