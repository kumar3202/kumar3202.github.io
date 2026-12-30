import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // GitHub Pages serves files, not a Node server, so build to static HTML.
    output: "export",
    // The image optimizer needs a server; without it, images are served as authored.
    images: { unoptimized: true },
    // Pages are written as directories with an index.html, which is how Pages resolves them.
    trailingSlash: true,
};

export default nextConfig;
