const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const ROOT = path.resolve(__dirname, '..');
const PORT = process.env.PORT || 3000;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml'
};

function getLocalIps() {
  const nets = os.networkInterfaces();
  const ips = [];
  for (const list of Object.values(nets)) {
    for (const net of list || []) {
      if (net.family === 'IPv4' && !net.internal) {
        ips.push(net.address);
      }
    }
  }
  return ips;
}

const server = http.createServer((req, res) => {
  const reqUrl = decodeURIComponent((req.url || '/').split('?')[0]);
  const safePath = reqUrl === '/' ? '/mobile.html' : reqUrl;
  const fullPath = path.resolve(ROOT, '.' + safePath);

  if (!fullPath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(fullPath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(data);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`\nSunnyside Farm Mobile rodando!`);
  console.log(`  PC:      http://localhost:${PORT}/mobile.html`);
  for (const ip of getLocalIps()) {
    console.log(`  Celular: http://${ip}:${PORT}/mobile.html`);
  }
  console.log('\nAbra o link "Celular" no navegador do seu telefone (mesmo Wi-Fi) e toque em "Adicionar a tela inicial"!\n');
});
