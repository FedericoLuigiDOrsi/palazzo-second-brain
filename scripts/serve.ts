import { createServer } from 'node:http';
import { readFileSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const ROOT = 'showcase/dist';
const PORT = Number(process.env.PORT ?? 4173);
const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript',
  '.json': 'application/json',
};

createServer((req, res) => {
  const urlPath = (req.url ?? '/').split('?')[0];
  let filePath = join(ROOT, urlPath === '/' ? '/index.html' : urlPath);
  if (existsSync(filePath) && statSync(filePath).isDirectory()) filePath = join(filePath, 'index.html');
  if (!existsSync(filePath)) { res.writeHead(404); res.end('Not found'); return; }
  res.writeHead(200, { 'Content-Type': MIME[extname(filePath)] ?? 'application/octet-stream' });
  res.end(readFileSync(filePath));
}).listen(PORT, () => console.log(`Showcase: http://localhost:${PORT}`));
