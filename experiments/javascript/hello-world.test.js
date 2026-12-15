'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const {
  UsageError,
  collectInfo,
  formatBytes,
  formatDuration,
  isTermux,
  main,
  parseArgs,
  render,
  shellName,
} = require('./hello-world.js');

function capture() {
  const chunks = [];
  return { write: (text) => chunks.push(text), text: () => chunks.join('') };
}

test('formatBytes usa unidades binárias', () => {
  assert.equal(formatBytes(0), '0 B');
  assert.equal(formatBytes(1536), '1.5 KiB');
  assert.equal(formatBytes(8 * 1024 ** 3), '8.0 GiB');
  assert.equal(formatBytes(null), 'desconhecido');
  assert.equal(formatBytes(-1), 'desconhecido');
});

test('formatDuration omite unidades que não se aplicam', () => {
  assert.equal(formatDuration(0), '0min');
  assert.equal(formatDuration(59), '0min');
  assert.equal(formatDuration(3725), '1h 2min');
  assert.equal(formatDuration(90061), '1d 1h 1min');
  assert.equal(formatDuration(undefined), 'desconhecido');
});

test('isTermux detecta o ambiente Termux', () => {
  assert.equal(isTermux({ TERMUX_VERSION: '0.118.0' }), true);
  assert.equal(isTermux({ PREFIX: '/data/data/com.termux/files/usr' }), true);
  assert.equal(isTermux({ PREFIX: '/usr/local' }), false);
  assert.equal(isTermux({}), false);
});

test('shellName retorna o nome do executável do shell', () => {
  assert.equal(shellName({ SHELL: '/data/data/com.termux/files/usr/bin/bash' }), 'bash');
  assert.equal(shellName({}), null);
});

test('collectInfo continua funcionando quando um módulo os lança um erro', () => {
  const broken = {
    availableParallelism() { throw new Error('unsupported'); },
    totalmem() { throw new Error('unsupported'); },
    uptime() { throw new Error('unsupported'); },
  };
  const info = collectInfo({ osModule: broken, env: {}, proc: { version: 'v0.0.0', platform: 'test', arch: 'x' } });
  assert.equal(info.cpus, null);
  assert.equal(info.memoryBytes, null);
  assert.equal(info.uptimeSeconds, null);
  assert.match(render(info), /desconhecido/);
});

test('render inclui a identidade e todas as linhas', () => {
  const output = render({
    node: 'v22.0.0',
    platform: 'android',
    arch: 'arm64',
    termux: true,
    shell: 'bash',
    cpus: 8,
    memoryBytes: 4 * 1024 ** 3,
    uptimeSeconds: 600,
  });
  assert.match(output, /^olá, mundo\.\nwoundinjury \u2014 feito por w\./);
  assert.match(output, /plataforma\s+android \(arm64\)/);
  assert.match(output, /Termux\s+sim/);
  assert.match(output, /memória\s+4\.0 GiB/);
  assert.match(output, /tempo ativo\s+10min/);
});

test('parseArgs aceita opções conhecidas e rejeita opções desconhecidas', () => {
  assert.deepEqual(parseArgs(['--json']), { json: true, help: false });
  assert.deepEqual(parseArgs(['-h']), { json: false, help: true });
  assert.throws(() => parseArgs(['--nope']), UsageError);
});

test('main retorna 2 e explica uma opção desconhecida', () => {
  const stdout = capture();
  const stderr = capture();
  assert.equal(main(['--nope'], { stdout, stderr }), 2);
  assert.match(stderr.text(), /opção desconhecida: --nope/);
  assert.equal(stdout.text(), '');
});

test('main --help exibe a ajuda em português', () => {
  const stdout = capture();
  assert.equal(main(['--help'], { stdout, stderr: capture() }), 0);
  assert.match(stdout.text(), /^uso: node hello-world\.js \[opções\]/);
  assert.match(stdout.text(), /exibe o relatório em JSON/);
});

test('main --json imprime JSON válido', () => {
  const stdout = capture();
  assert.equal(main(['--json'], { stdout, stderr: capture() }), 0);
  const data = JSON.parse(stdout.text());
  assert.equal(typeof data.node, 'string');
  assert.equal(typeof data.termux, 'boolean');
});
