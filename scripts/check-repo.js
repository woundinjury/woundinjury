#!/usr/bin/env node
'use strict';

/**
 * check-repo.js
 * woundinjury, feito por w.
 *
 * Verificações básicas de integridade deste repositório. Sem dependências.
 *
 * Uso:
 *   node scripts/check-repo.js                executa todas as verificações
 *   node scripts/check-repo.js syntax links   executa apenas as indicadas
 *
 * Verificações: syntax, structure, links, svg, secrets
 * Códigos de saída: 0 todas passaram, 1 alguma falhou, 2 uso inválido.
 */

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
const SKIP_DIRS = new Set(['.git', 'node_modules']);
const MAX_SVG_BYTES = 50 * 1024;

const REQUIRED_FILES = [
  'README.md',
  'LICENSE',
  'CONTRIBUTING.md',
  'CODE_OF_CONDUCT.md',
  'SECURITY.md',
  'CHANGELOG.md',
  'package.json',
  '.gitignore',
  '.editorconfig',
  '.github/dependabot.yml',
  '.github/workflows/validate.yml',
  '.github/ISSUE_TEMPLATE/bug_report.md',
  '.github/ISSUE_TEMPLATE/feature_request.md',
  'assets/banner.svg',
  'assets/logo.svg',
  'assets/preview.svg',
  'projects/README.md',
  'experiments/README.md',
  'experiments/javascript/hello-world.js',
  'experiments/javascript/hello-world.test.js',
  'scripts/README.md',
  'docs/about.md',
  'docs/roadmap.md',
  'docs/development.md',
];

const SECRET_PATTERNS = [
  ['token do GitHub', /\bgh[pousr]_[A-Za-z0-9]{36,}\b/],
  ['token granular do GitHub', /\bgithub_pat_[A-Za-z0-9_]{22,}\b/],
  ['chave de acesso da AWS', /\bAKIA[0-9A-Z]{16}\b/],
  ['bloco de chave privada', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['credencial fixa no código', /\b(?:api[_-]?key|secret|token|password)\s*[:=]\s*['"][^'"\s]{8,}['"]/i],
];

/** Lista todos os arquivos do repositório como caminhos relativos no formato POSIX. */
function walk(dir = ROOT) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) files.push(...walk(full));
    } else if (entry.isFile()) {
      files.push(path.relative(ROOT, full).split(path.sep).join('/'));
    }
  }
  return files.sort();
}

function read(file) {
  return fs.readFileSync(path.join(ROOT, file), 'utf8');
}

function checkSyntax(files) {
  const problems = [];
  const scripts = files.filter((file) => /\.(?:c|m)?js$/.test(file));
  if (scripts.length === 0) problems.push('nenhum arquivo JavaScript encontrado');
  for (const file of scripts) {
    const result = spawnSync(process.execPath, ['--check', path.join(ROOT, file)], { encoding: 'utf8' });
    if (result.status !== 0) {
      const detail = (result.stderr || 'node --check falhou').trim().split('\n').slice(0, 4).join(' | ');
      problems.push(`${file}: ${detail}`);
    }
  }
  return problems;
}

function checkStructure(files) {
  const problems = [];
  const present = new Set(files);

  for (const required of REQUIRED_FILES) {
    if (!present.has(required)) problems.push(`arquivo obrigatório ausente: ${required}`);
  }

  for (const file of files) {
    const name = path.posix.basename(file);
    const isEnvFile = name === '.env' || (name.startsWith('.env.') && name !== '.env.example');
    if (isEnvFile) problems.push(`arquivo de ambiente não deve ser enviado: ${file}`);
    if (name.endsWith('.log') || name === '.DS_Store') problems.push(`arquivo temporário não deve ser enviado: ${file}`);
  }

  if (present.has('package.json')) {
    try {
      const pkg = JSON.parse(read('package.json'));
      if (pkg.dependencies || pkg.devDependencies) problems.push('package.json declara dependências; este repositório não usa dependências');
    } catch (error) {
      problems.push(`package.json não contém JSON válido: ${error.message}`);
    }
  }

  return problems;
}

function stripCode(markdown) {
  return markdown.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
}

function extractTargets(markdown) {
  const text = stripCode(markdown);
  const targets = [];
  for (const match of text.matchAll(/!?\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)) targets.push(match[1]);
  for (const match of text.matchAll(/\b(?:src|href)="([^"]+)"/g)) targets.push(match[1]);
  return targets;
}

function checkLinks(files) {
  const problems = [];
  for (const file of files.filter((f) => f.endsWith('.md'))) {
    for (const target of extractTargets(read(file))) {
      if (/^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(target)) continue;
      const clean = decodeURIComponent(target.split('#')[0].split('?')[0]);
      if (clean === '') continue;
      const resolved = clean.startsWith('/')
        ? path.join(ROOT, clean)
        : path.resolve(ROOT, path.dirname(file), clean);
      if (resolved !== ROOT && !resolved.startsWith(ROOT + path.sep)) {
        problems.push(`${file}: o link aponta para fora do repositório: ${target}`);
      } else if (!fs.existsSync(resolved)) {
        problems.push(`${file}: link relativo inválido: ${target}`);
      }
    }
  }
  return problems;
}

/** Verifica a estrutura básica: tags balanceadas, um elemento raiz e "e" comercial escapado. */
function xmlProblems(source) {
  const problems = [];
  const text = source
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<\?[\s\S]*?\?>/g, '')
    .replace(/<!DOCTYPE[^>]*>/gi, '');
  const tag = /<(\/?)([A-Za-z_][\w:.-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g;
  const stack = [];
  let root = null;

  for (let match = tag.exec(text); match !== null; match = tag.exec(text)) {
    const [, closing, name, rest] = match;
    if (closing) {
      const open = stack.pop();
      if (open !== name) {
        problems.push(`tag </${name}> incompatível (era esperado </${open ?? 'nenhuma'}>)`);
        return problems;
      }
    } else {
      if (stack.length === 0) {
        if (root !== null) {
          problems.push('há mais de um elemento raiz');
          return problems;
        }
        root = name;
      }
      if (!rest.trimEnd().endsWith('/')) stack.push(name);
    }
  }

  if (stack.length > 0) problems.push(`tag <${stack[stack.length - 1]}> não foi fechada`);
  if (root !== 'svg') problems.push('o elemento raiz não é <svg>');
  if (/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/.test(text)) problems.push('"&" não escapado');
  return problems;
}

function checkSvg(files) {
  const problems = [];
  for (const file of files.filter((f) => f.endsWith('.svg'))) {
    const source = read(file);
    const add = (message) => problems.push(`${file}: ${message}`);

    if (Buffer.byteLength(source) > MAX_SVG_BYTES) add(`maior que ${MAX_SVG_BYTES / 1024} KB`);
    for (const message of xmlProblems(source)) add(message);
    if (!/<svg\b[^>]*\sxmlns="http:\/\/www\.w3\.org\/2000\/svg"/.test(source)) add('declaração xmlns do SVG ausente');
    if (!/<svg\b[^>]*\sviewBox="/.test(source)) add('viewBox ausente');
    if (!/<title\b/.test(source)) add('<title> ausente (acessibilidade)');
    if (/<script\b/i.test(source) || /\son[a-z]+\s*=/i.test(source)) add('contém script ou manipuladores de eventos');
    if (/(?:href|src)\s*=\s*["']https?:/i.test(source) || /url\(\s*["']?https?:/i.test(source)) add('faz referência a um recurso externo');
  }
  return problems;
}

function checkSecrets(files) {
  const problems = [];
  for (const file of files) {
    const source = fs.readFileSync(path.join(ROOT, file), 'utf8');
    if (source.includes('\0')) continue;
    for (const [label, pattern] of SECRET_PATTERNS) {
      if (pattern.test(source)) problems.push(`${file}: possível ${label}`);
    }
  }
  return problems;
}

const CHECKS = {
  syntax: checkSyntax,
  structure: checkStructure,
  links: checkLinks,
  svg: checkSvg,
  secrets: checkSecrets,
};

function main(argv = process.argv.slice(2)) {
  const names = argv.length > 0 ? argv : Object.keys(CHECKS);
  const unknown = names.filter((name) => !Object.hasOwn(CHECKS, name));
  if (unknown.length > 0) {
    console.error(`erro: verificação desconhecida: ${unknown.join(', ')}`);
    console.error(`verificações disponíveis: ${Object.keys(CHECKS).join(', ')}`);
    return 2;
  }

  const files = walk();
  let failed = false;
  for (const name of names) {
    const problems = CHECKS[name](files);
    if (problems.length === 0) {
      console.log(`ok    ${name}`);
    } else {
      failed = true;
      console.log(`falha ${name}`);
      for (const problem of problems) console.log(`        ${problem}`);
    }
  }
  return failed ? 1 : 0;
}

if (require.main === module) {
  try {
    process.exitCode = main();
  } catch (error) {
    console.error(`erro inesperado: ${error.message}`);
    process.exitCode = 1;
  }
}

module.exports = { checkLinks, checkSecrets, checkSvg, checkStructure, checkSyntax, xmlProblems };
