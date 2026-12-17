'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const c = require('../public/core.js');

test('sessão dá XP e não repete conquistas', () => {
  const s = c.fresh();
  c.emit(s, 'session', { score: 200 });
  assert.equal(s.games, 1);
  assert.ok(s.done.first && s.done.operator && s.done.m_session);
  const unlocked = s.unlocked;
  c.emit(s, 'session', { score: 200 });
  assert.equal(s.unlocked, unlocked);
  assert.equal(s.high, 200);
});

test('fluxo desativado não executa', () => {
  const s = c.fresh();
  s.off.session = true;
  c.emit(s, 'session', { score: 900 });
  assert.equal(s.games, 0);
});

test('curva de níveis', () => {
  assert.deepEqual([c.levelFor(0), c.levelFor(99), c.levelFor(100), c.levelFor(300)], [1, 1, 2, 3]);
});

test('backup inválido é recusado', () => {
  assert.ok(c.valid(c.fresh()));
  for (const bad of [null, {}, { ...c.fresh(), xp: -1 }, { ...c.fresh(), log: [[1, '<b>', 'health']] }]) {
    assert.equal(c.valid(bad), false);
  }
});
