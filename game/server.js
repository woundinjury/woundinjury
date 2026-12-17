// Servidor local do jogo, sem dependências. woundinjury / made by w.
'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const files = { '/': ['index.html', 'text/html'], '/logic.js': ['logic.js', 'text/javascript'] };

http.createServer((req, res) => {
  const hit = Object.hasOwn(files, req.url) && files[req.url];
  if (!hit) return res.writeHead(404).end();
  res.writeHead(200, { 'Content-Type': `${hit[1]}; charset=utf-8` });
  res.end(fs.readFileSync(path.join(__dirname, hit[0])));
}).listen(8080, '127.0.0.1', () => console.log('http://localhost:8080'));
