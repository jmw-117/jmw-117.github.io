const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../dist');
const types = {'.js':'text/javascript; charset=utf-8','.mp4':'video/mp4','.html':'text/html; charset=utf-8','.pdf':'application/pdf','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.xml':'application/xml','.txt':'text/plain; charset=utf-8'};
http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400).end(); return; }
  const relative = pathname.endsWith('/') ? pathname + 'index.html' : pathname;
  const filename = path.resolve(root, '.' + relative);
  if (!filename.startsWith(root + path.sep) || !fs.statSync(filename, {throwIfNoEntry:false})?.isFile()) {
    res.writeHead(404).end('Not found'); return;
  }
  res.writeHead(200, {'Content-Type': types[path.extname(filename)] || 'application/octet-stream', 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff'});
  fs.createReadStream(filename).pipe(res);
}).listen(4180, '127.0.0.1', () => console.log('Local: http://127.0.0.1:4180'));
