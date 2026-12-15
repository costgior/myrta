// Preview the GitHub Pages build locally: `npm run preview:pages` → http://localhost:4000/myrta/
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const root = join(process.cwd(), "out");
const base = process.env.BASE_PATH ?? "/myrta";
const port = Number(process.env.PORT ?? 4000);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".ico": "image/x-icon" };

async function resolve(path) {
  const file = join(root, normalize(path));
  if (!file.startsWith(root)) return null;
  for (const candidate of [file, join(file, "index.html"), `${file}.html`]) {
    try {
      if ((await stat(candidate)).isFile()) return candidate;
    } catch {}
  }
  return null;
}

createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  if (!url.pathname.startsWith(base)) {
    res.writeHead(302, { Location: `${base}/` }).end();
    return;
  }
  const file = await resolve(decodeURIComponent(url.pathname.slice(base.length)) || "/");
  const target = file ?? join(root, "404.html");
  res.writeHead(file ? 200 : 404, { "Content-Type": types[extname(target)] ?? "application/octet-stream" });
  res.end(await readFile(target));
}).listen(port, () => console.log(`GitHub Pages preview: http://localhost:${port}${base}/`));
