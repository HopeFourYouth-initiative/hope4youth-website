// Serves the built site in /out exactly like a static host would.
// Usage:  npm run preview                 -> http://localhost:4173/
//         npm run preview -- /repo-name   -> http://localhost:4173/repo-name/  (test a GitHub Pages sub-path)
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const root = join(process.cwd(), "out");
const base = (process.argv[2] || process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
const port = Number(process.env.PORT || 4173);
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".webmanifest": "application/manifest+json", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml",
  ".ico": "image/x-icon", ".woff2": "font/woff2", ".txt": "text/plain", ".xml": "application/xml",
};

async function file(p) {
  try {
    const s = await stat(p);
    if (s.isDirectory()) return file(join(p, "index.html"));
    return p;
  } catch {
    return null;
  }
}

createServer(async (req, res) => {
  let url = decodeURIComponent((req.url || "/").split("?")[0]);
  if (base && !url.startsWith(base + "/") && url !== base) {
    res.writeHead(404).end("Not under base path " + base);
    return;
  }
  url = url.slice(base.length) || "/";
  const target = await file(normalize(join(root, url)));
  const path = target && target.startsWith(root) ? target : join(root, "404.html");
  const body = await readFile(path);
  res.writeHead(target ? 200 : 404, { "Content-Type": types[extname(path)] || "application/octet-stream" });
  res.end(body);
}).listen(port, () => console.log(`Previewing out/ at http://localhost:${port}${base}/`));
