import type { NextConfig } from "next";

/**
 * STATIC EXPORT CONFIGURATION
 * ---------------------------
 * `npm run build` produces a plain static website in the `out/` folder.
 * That folder can be hosted anywhere (Netlify, GitHub Pages, etc.) — no server needed.
 *
 * GitHub Pages note: project sites live at https://USERNAME.github.io/REPO-NAME/,
 * so the site needs a "base path" of "/REPO-NAME". The included GitHub workflow
 * sets NEXT_PUBLIC_BASE_PATH automatically. On Netlify or a custom domain you do
 * not need to set anything.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
