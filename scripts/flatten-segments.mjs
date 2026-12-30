// Runs automatically after `npm run build` (see "postbuild" in package.json).
//
// Next.js 16 writes its link-prefetch files into nested folders, e.g.
//   out/about/__next.about/__PAGE__.txt
// but the browser requests them by a flat name:
//   out/about/__next.about.__PAGE__.txt
// Static hosts such as GitHub Pages then answer 404. This copies each file to
// the flat name as well, so prefetching works and the console stays clean.
import { readdir, copyFile, stat } from "node:fs/promises";
import { join } from "node:path";

const root = join(process.cwd(), "out");
let copied = 0;

async function walk(dir) {
  for (const name of await readdir(dir)) {
    const p = join(dir, name);
    if (!(await stat(p)).isDirectory()) continue;
    if (name.startsWith("__next.")) await flatten(dir, p, name);
    else await walk(p);
  }
}

async function flatten(base, dir, prefix) {
  for (const name of await readdir(dir)) {
    const p = join(dir, name);
    if ((await stat(p)).isDirectory()) await flatten(base, p, `${prefix}.${name}`);
    else {
      await copyFile(p, join(base, `${prefix}.${name}`));
      copied++;
    }
  }
}

await walk(root);
console.log(`flatten-segments: ${copied} prefetch file(s) copied`);
