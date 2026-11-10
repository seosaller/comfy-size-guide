import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

await build();

// Keep the temporary bundle beside node_modules so Node can resolve SSR dependencies.
const temporaryDirectory = await mkdtemp(resolve(".prerender-"));
try {
  await build({
    build: {
      ssr: "src/prerender.tsx",
      outDir: temporaryDirectory,
      copyPublicDir: false,
    },
  });

  const { paths, render } = await import(pathToFileURL(join(temporaryDirectory, "prerender.js")).href);
  const shell = await readFile("dist/index.html", "utf8");
  if (!shell.includes('<div id="root"></div>') || !/<title>[^<]*<\/title>/.test(shell)) {
    throw new Error("The HTML template is missing its root or title.");
  }
  await writeFile("dist/app-shell.html", shell);

  for (const [path, file] of [
    ...paths.map((path) => [path, path === "/" ? "index.html" : `${path.slice(1)}.html`]),
    ["/missing-page", "404.html"],
  ]) {
    const { body, head } = render(path);
    const html = shell
      .replace(/<title>[^<]*<\/title>/, () => head)
      .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
    const outputPath = join("dist", file);
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html);
  }

  const base = "https://www.kingsizebeddimensions.com";
  const entries = paths.map((path) => `  <url><loc>${base}${path}</loc></url>`).join("\n");
  await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`);
} finally {
  await rm(temporaryDirectory, { recursive: true, force: true });
}
