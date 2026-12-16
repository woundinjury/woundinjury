'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const SCRIPT = path.join(__dirname, 'backup.sh');

/** Cria uma área temporária com uma pasta de origem e outra de destino. */
function setup(t, folder = 'notas') {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'backup-')));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const source = path.join(root, folder);
  const target = path.join(root, 'destino');
  fs.mkdirSync(source);
  fs.mkdirSync(target);
  fs.writeFileSync(path.join(source, 'a.txt'), 'conteúdo\n');
  return { root, source, target };
}

function run(args, options = {}) {
  return spawnSync('bash', [SCRIPT, ...args], { encoding: 'utf8', ...options });
}

function entries(archive) {
  return spawnSync('tar', ['-tzf', archive], { encoding: 'utf8' }).stdout.trim().split('\n');
}

test('cria um .tar.gz com o conteúdo da pasta', (t) => {
  const { source, target } = setup(t);
  const result = run([source, target]);
  assert.equal(result.status, 0, result.stderr);
  const archive = result.stdout.trim();
  assert.equal(path.dirname(archive), target);
  assert.match(path.basename(archive), /^notas-\d{8}-\d{6}\.tar\.gz$/);
  assert.ok(entries(archive).includes('notas/a.txt'));
  assert.deepEqual(fs.readdirSync(target), [path.basename(archive)]);
});

test('usa o diretório atual como destino padrão', (t) => {
  const { source, target } = setup(t);
  const result = run([source], { cwd: target });
  assert.equal(result.status, 0, result.stderr);
  assert.equal(path.dirname(result.stdout.trim()), target);
});

test('aceita nomes com espaços', (t) => {
  const { source, target } = setup(t, 'minhas notas');
  const result = run([source, target]);
  assert.equal(result.status, 0, result.stderr);
  assert.ok(entries(result.stdout.trim()).includes('minhas notas/a.txt'));
});

test('recusa um destino dentro da própria pasta', (t) => {
  const { source } = setup(t);
  const result = run([source, source]);
  assert.equal(result.status, 2);
  assert.match(result.stderr, /dentro da pasta/);
  assert.deepEqual(fs.readdirSync(source), ['a.txt']);
});

test('retorna 2 para uso inválido', (t) => {
  const { root } = setup(t);
  for (const args of [[], [path.join(root, 'nada')], ['--nope'], ['a', 'b', 'c']]) {
    const result = run(args);
    assert.equal(result.status, 2, args.join(' '));
    assert.match(result.stderr, /^erro: /);
  }
});

test('--help mostra a ajuda', () => {
  const result = run(['--help']);
  assert.equal(result.status, 0);
  assert.match(result.stdout, /^uso: backup\.sh/);
});

test('não deixa arquivo incompleto quando o tar falha', (t) => {
  const { root, source, target } = setup(t);
  const stub = path.join(root, 'stub.sh');
  fs.writeFileSync(stub, 'tar() { return 2; }\n');
  const result = run([source, target], { env: { ...process.env, BASH_ENV: stub } });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /falha ao compactar/);
  assert.deepEqual(fs.readdirSync(target), []);
});
