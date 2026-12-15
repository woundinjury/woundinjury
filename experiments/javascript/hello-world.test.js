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

test('formatBytes uses binary units', () => {
  assert.equal(formatBytes(0), '0 B');
  assert.equal(formatBytes(1536), '1.5 KiB');
  assert.equal(formatBytes(8 * 1024 ** 3), '8.0 GiB');
  assert.equal(formatBytes(null), 'unknown');
  assert.equal(formatBytes(-1), 'unknown');
});

test('formatDuration drops units that do not apply', () => {
  assert.equal(formatDuration(0), '0m');
  assert.equal(formatDuration(59), '0m');
  assert.equal(formatDuration(3725), '1h 2m');
  assert.equal(formatDuration(90061), '1d 1h 1m');
  assert.equal(formatDuration(undefined), 'unknown');
});

test('isTermux detects the Termux environment', () => {
  assert.equal(isTermux({ TERMUX_VERSION: '0.118.0' }), true);
  assert.equal(isTermux({ PREFIX: '/data/data/com.termux/files/usr' }), true);
  assert.equal(isTermux({ PREFIX: '/usr/local' }), false);
  assert.equal(isTermux({}), false);
});

test('shellName returns the shell binary name', () => {
  assert.equal(shellName({ SHELL: '/data/data/com.termux/files/usr/bin/bash' }), 'bash');
  assert.equal(shellName({}), null);
});

test('collectInfo survives an os module that throws', () => {
  const broken = {
    availableParallelism() { throw new Error('unsupported'); },
    totalmem() { throw new Error('unsupported'); },
    uptime() { throw new Error('unsupported'); },
  };
  const info = collectInfo({ osModule: broken, env: {}, proc: { version: 'v0.0.0', platform: 'test', arch: 'x' } });
  assert.equal(info.cpus, null);
  assert.equal(info.memoryBytes, null);
  assert.equal(info.uptimeSeconds, null);
  assert.match(render(info), /unknown/);
});

test('render includes the identity and every row', () => {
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
  assert.match(output, /^hello, world\.\nwoundinjury \u2014 made by w\./);
  assert.match(output, /platform\s+android \(arm64\)/);
  assert.match(output, /termux\s+yes/);
  assert.match(output, /memory\s+4\.0 GiB/);
  assert.match(output, /uptime\s+10m/);
});

test('parseArgs accepts known options and rejects unknown ones', () => {
  assert.deepEqual(parseArgs(['--json']), { json: true, help: false });
  assert.deepEqual(parseArgs(['-h']), { json: false, help: true });
  assert.throws(() => parseArgs(['--nope']), UsageError);
});

test('main exits 2 and explains an unknown option', () => {
  const stdout = capture();
  const stderr = capture();
  assert.equal(main(['--nope'], { stdout, stderr }), 2);
  assert.match(stderr.text(), /unknown option: --nope/);
  assert.equal(stdout.text(), '');
});

test('main --json prints valid JSON', () => {
  const stdout = capture();
  assert.equal(main(['--json'], { stdout, stderr: capture() }), 0);
  const data = JSON.parse(stdout.text());
  assert.equal(typeof data.node, 'string');
  assert.equal(typeof data.termux, 'boolean');
});
