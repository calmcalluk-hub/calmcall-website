/*
 * Prerender: after `react-scripts build`, render every page of the site to
 * static HTML so Google (and anyone without JavaScript) sees the real content,
 * with its own <title>, description and canonical URL. React then takes over
 * in the browser as normal.
 *
 * Writes build/index.html, build/pricing.html, build/blog/<slug>.html ...
 * (vercel.json has cleanUrls on, so /pricing serves pricing.html),
 * plus build/sitemap.xml.
 */
import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const buildDir = join(root, "build");
const tmp = join(root, "node_modules", ".prerender", "app.mjs");

await build({
  entryPoints: [join(root, "src", "App.js")],
  outfile: tmp,
  bundle: true,
  format: "esm",
  platform: "node",
  jsx: "automatic",
  loader: { ".js": "jsx" },
  external: ["react", "react-dom"],
  logLevel: "warning",
});

const React = (await import("react")).default;
const { renderToString } = await import("react-dom/server");
const { default: App, pageMeta, ALL_PATHS } = await import(pathToFileURL(tmp).href);

const SITE = "https://calmcall.co.uk";
const template = readFileSync(join(buildDir, "index.html"), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const path of ALL_PATHS) {
  const meta = pageMeta(path);
  const html = renderToString(React.createElement(App, { initialPath: path }));
  const url = SITE + (path === "/" ? "/" : path);
  const head = [
    `<title>${esc(meta.title)}</title>`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="CalmCall" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE}/calmcall-home-poster.jpg" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join("");
  const page = template
    .replace(/<title>.*?<\/title>/s, head)
    .replace(/<meta name="description" content=".*?"\s*\/?>/s, `<meta name="description" content="${esc(meta.description)}"/>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  const file = path === "/" ? "index.html" : `${path.slice(1)}.html`;
  mkdirSync(dirname(join(buildDir, file)), { recursive: true });
  writeFileSync(join(buildDir, file), page);
}

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(buildDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    ALL_PATHS.map((p) => `  <url><loc>${SITE}${p === "/" ? "/" : p}</loc><lastmod>${today}</lastmod></url>`).join("\n") +
    `\n</urlset>\n`
);
rmSync(dirname(tmp), { recursive: true, force: true });
console.log(`Prerendered ${ALL_PATHS.length} pages + sitemap.xml`);
