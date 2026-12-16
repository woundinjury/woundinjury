#!/usr/bin/env node
'use strict';

/**
 * hello-world.js
 * woundinjury, feito por w.
 *
 * Mostra um breve relatório do ambiente em que o programa executa.
 * Foi escrito para Node.js no Android / Termux, mas funciona em qualquer
 * ambiente com Node.js 18 ou superior. Não usa dependências.
 *
 * Uso:
 *   node hello-world.js           relatório legível
 *   node hello-world.js --json    dados em JSON
 *   node hello-world.js --help    mostrar ajuda
 *
 * Códigos: 0 sucesso, 1 erro inesperado, 2 uso inválido.
 */

const os = require('node:os');
const path = require('node:path');

const IDENTITY = Object.freeze({
  name: 'woundinjury',
  signature: 'feito por w.',
});

const HELP = [
  'uso: node hello-world.js [opções]',
  '',
  'opções:',
  '  --json      imprime o relatório em JSON',
  '  -h, --help  mostra esta ajuda',
].join('\n');

class UsageError extends Error {}

/**
 * Executa uma leitura e retorna um valor padrão se ela falhar ou não retornar nada.
 * Algumas chamadas do sistema falham no Android, portanto todas passam por aqui.
 */
function safe(read, fallback = null) {
  try {
    const value = read();
    return value === undefined ? fallback : value;
  } catch {
    return fallback;
  }
}

function isTermux(env = process.env) {
  return Boolean(env.TERMUX_VERSION) || String(env.PREFIX || '').includes('com.termux');
}

function shellName(env = process.env) {
  return env.SHELL ? path.basename(env.SHELL) : null;
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return 'desconhecido';
  const units = ['B', 'KiB', 'MiB', 'GiB', 'TiB'];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${unit === 0 ? value : value.toFixed(1)} ${units[unit]}`;
}

function formatDuration(totalSeconds) {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return 'desconhecido';
  const seconds = Math.floor(totalSeconds);
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const parts = [];
  if (days) parts.push(`${days}d`);
  if (days || hours) parts.push(`${hours}h`);
  parts.push(`${minutes}m`);
  return parts.join(' ');
}

function cpuCount(osModule) {
  const count = safe(() =>
    typeof osModule.availableParallelism === 'function'
      ? osModule.availableParallelism()
      : osModule.cpus().length
  );
  return Number.isInteger(count) && count > 0 ? count : null;
}

function collectInfo({ osModule = os, env = process.env, proc = process } = {}) {
  return {
    node: proc.version,
    platform: proc.platform,
    arch: proc.arch,
    termux: isTermux(env),
    shell: shellName(env),
    cpus: cpuCount(osModule),
    memoryBytes: safe(() => osModule.totalmem()),
    uptimeSeconds: safe(() => osModule.uptime()),
  };
}

function toRows(info) {
  return [
    ['node', info.node],
    ['plataforma', `${info.platform} (${info.arch})`],
    ['termux', info.termux ? 'sim' : 'não'],
    ['shell', info.shell ?? 'desconhecido'],
    ['cpus', info.cpus === null ? 'desconhecido' : String(info.cpus)],
    ['memória', formatBytes(info.memoryBytes)],
    ['atividade', formatDuration(info.uptimeSeconds)],
  ];
}

function render(info) {
  const rows = toRows(info);
  const labelWidth = Math.max(...rows.map(([label]) => label.length)) + 2;
  return [
    'olá, mundo.',
    `${IDENTITY.name} \u2014 ${IDENTITY.signature}`,
    '',
    ...rows.map(([label, value]) => `  ${label.padEnd(labelWidth)}${value}`),
  ].join('\n');
}

function parseArgs(argv) {
  const options = { json: false, help: false };
  for (const arg of argv) {
    if (arg === '--json') options.json = true;
    else if (arg === '--help' || arg === '-h') options.help = true;
    else throw new UsageError(`opção desconhecida: ${arg}`);
  }
  return options;
}

function main(argv = process.argv.slice(2), io = {}) {
  const { stdout = process.stdout, stderr = process.stderr, ...deps } = io;

  let options;
  try {
    options = parseArgs(argv);
  } catch (error) {
    if (error instanceof UsageError) {
      stderr.write(`erro: ${error.message}\n\n${HELP}\n`);
      return 2;
    }
    throw error;
  }

  if (options.help) {
    stdout.write(`${HELP}\n`);
    return 0;
  }

  const info = collectInfo(deps);
  stdout.write(options.json ? `${JSON.stringify(info, null, 2)}\n` : `${render(info)}\n`);
  return 0;
}

if (require.main === module) {
  try {
    process.exitCode = main();
  } catch (error) {
    console.error(`erro inesperado: ${error.message}`);
    process.exitCode = 1;
  }
}

module.exports = {
  UsageError,
  collectInfo,
  formatBytes,
  formatDuration,
  isTermux,
  main,
  parseArgs,
  render,
  shellName,
  toRows,
};
