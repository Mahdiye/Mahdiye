import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { renderPages } from "../.vite-prerender/entry-prerender.js";

const template = await readFile("dist/index.html", "utf8");
const placeholders = ["<!--portfolio-head-->", '<div id="root"></div>'];
if (!placeholders.every((marker) => template.includes(marker))) {
  throw new Error("Missing portfolio prerender placeholders");
}

const pages = renderPages(process.env.PAGES_ORIGIN || "http://localhost:4173");
for (const { path, head, body } of pages) {
  const file = join("dist", path === "/404.html" ? path : `${path}index.html`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, template
    .replace(placeholders[0], () => head)
    .replace(placeholders[1], () => `<div id="root">${body}</div>`));
}
console.log(`Prerendered ${pages.length} portfolio pages.`);
