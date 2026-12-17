'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const g = require('../public/logic.js');

const playing = () => { const s = g.newGame(); g.launch(s); return s; };

test('bloco atingido soma pontos', () => {
  const s = playing();
  const k = s.bricks[0];
  Object.assign(s.ball, { x: k.x + 20, y: k.y + 7 });
  g.step(s, 0);
  assert.equal(s.score, 10);
});

test('bola perdida tira vida e encerra na última', () => {
  const s = playing();
  s.ball.y = g.H + 20;
  g.step(s, 0);
  assert.equal(s.lives, 2);
  s.lives = 1;
  g.launch(s);
  s.ball.y = g.H + 20;
  g.step(s, 0);
  assert.equal(s.status, 'over');
});

test('sem blocos, avança de nível', () => {
  const s = playing();
  s.bricks = [];
  g.step(s, 0);
  assert.equal(s.level, 2);
  assert.equal(s.status, 'ready');
});
