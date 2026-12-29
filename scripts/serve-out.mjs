import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

const root = resolve("out");
const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

function safePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0] ?? "/");
  const relative = normalize(decoded).replace(/^(\.\.(\/|\\|$))+/, "");
  return join(root, relative);
}

function resolveFile(urlPath) {
  const direct = safePath(urlPath);
  if (existsSync(direct) && statSync(direct).isFile()) return direct;
  if (existsSync(`${direct}.html`) && statSync(`${direct}.html`).isFile()) return `${direct}.html`;
  const index = join(direct, "index.html");
  if (existsSync(index) && statSync(index).isFile()) return index;
  return null;
}

createServer((request, response) => {
  const file = resolveFile(request.url ?? "/");
  if (!file || !file.startsWith(root)) {
    const missing = join(root, "404.html");
    if (existsSync(missing)) {
      response.writeHead(404, { "content-type": "text/html; charset=utf-8" });
      createReadStream(missing).pipe(response);
      return;
    }
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }
  response.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(response);
}).listen(3000, "127.0.0.1");
