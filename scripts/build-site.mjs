// Builds the static portfolio website into dist/ (no dependencies; Node 20+).
//   node scripts/build-site.mjs          build
//   node scripts/build-site.mjs --serve  build and serve on http://localhost:4173
import {cp, mkdir, readFile, rm, writeFile, readdir} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
await rm(dist, {recursive: true, force: true});
await mkdir(dist, {recursive: true});
await cp(path.join(root, 'site'), dist, {recursive: true});

// Image paths point at the WebP copies made by build-site-images.py.
const toWeb = value => typeof value === 'string' && /^assets\/.+\.(png|jpe?g)$/.test(value)
  ? 'img/' + path.basename(value).replace(/\.(png|jpe?g)$/, '.webp') : value;
const remap = node => Array.isArray(node) ? node.map(remap)
  : node && typeof node === 'object' ? Object.fromEntries(Object.entries(node).map(([k, v]) => [k, remap(v)])) : toWeb(node);
const data = remap(JSON.parse(await readFile(path.join(root, 'data', 'career.json'), 'utf8')));
const missing = [];
JSON.stringify(data, (k, v) => { if (typeof v === 'string' && v.startsWith('img/') && !existsSync(path.join(dist, v))) missing.push(v); return v; });
if (missing.length) throw new Error('Missing site images (run python scripts/build-site-images.py): ' + [...new Set(missing)].join(', '));
await writeFile(path.join(dist, 'data.json'), JSON.stringify(data));

await mkdir(path.join(dist, 'pdf'), {recursive: true});
for (const doc of data.documents) await cp(path.join(root, doc.file), path.join(dist, doc.file));
console.log(`Built dist/ · ${(await readdir(path.join(dist, 'img'))).length} images · ${data.documents.length} PDFs`);

if (process.argv.includes('--serve')) {
  const types = {'.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.pdf': 'application/pdf', '.png': 'image/png', '.ico': 'image/x-icon'};
  http.createServer(async (req, res) => {
    let file = path.join(dist, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!file.startsWith(dist)) return res.writeHead(403).end();
    if (file.endsWith(path.sep)) file += 'index.html';
    try { res.writeHead(200, {'Content-Type': types[path.extname(file)] || 'application/octet-stream'}).end(await readFile(file)); }
    catch { res.writeHead(404).end('Not found'); }
  }).listen(4173, '127.0.0.1', () => console.log('Serving http://localhost:4173'));
}
