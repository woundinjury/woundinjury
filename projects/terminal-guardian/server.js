// Terminal Guardian, servidor local. woundinjury / made by w.
'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { execFile } = require('node:child_process');

const PORT = 8080;
const REPO = path.resolve(__dirname, '../..');
const FILES = {
  '/': 'index.html',
  '/logic.js': 'logic.js',
  '/core.js': 'core.js',
  '/app.js': 'app.js',
  '/menu.css': 'menu.css',
  '/game.css': 'game.css'
};

function send(res, code, body = '', type = 'text/plain') {
  res.writeHead(code, { 'Content-Type': `${type}; charset=utf-8`, 'X-Content-Type-Options': 'nosniff' });
  res.end(body);
}

http.createServer((req, res) => {
  // Só o próprio aparelho: barra DNS rebinding.
  if (![`localhost:${PORT}`, `127.0.0.1:${PORT}`].includes(req.headers.host)) return send(res, 403);
  if (req.method === 'POST' && req.url === '/api/check') {
    // O cabeçalho próprio impede que outro site dispare a rotina.
    if (req.headers['x-guardian'] !== 'check') return send(res, 403);
    if (Number(req.headers['content-length'] || 0) > 0) return send(res, 413);
    const script = path.join(REPO, 'scripts', 'check-repo.js');
    return execFile(process.execPath, [script], { cwd: REPO, timeout: 60000 }, (error, out, err) => {
      send(res, 200, JSON.stringify({ ok: !error, output: (out + err).slice(0, 8000) }), 'application/json');
    });
  }
  if (req.method !== 'GET') return send(res, 405);
  if (!Object.hasOwn(FILES, req.url)) return send(res, 404);
  const file = FILES[req.url];
  fs.readFile(path.join(__dirname, 'public', file), (error, data) => {
    if (error) return send(res, 500);
    const type = file.endsWith('.js') ? 'text/javascript' : file.endsWith('.css') ? 'text/css' : 'text/html';
    send(res, 200, data, type);
  });
}).listen(PORT, '127.0.0.1', () => console.log(`http://localhost:${PORT}`));
