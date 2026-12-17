// Guardião do Terminal: regras do jogo. woundinjury / made by w.
'use strict';
const W = 360, H = 480, PY = 448, R = 6, PW = 72;

const bricks = (level) => Array.from({ length: 7 * Math.min(2 + level, 7) }, (_, i) => ({
  x: 8 + (i % 7) * 50, y: 48 + Math.floor(i / 7) * 20, w: 44, h: 14,
  power: i % 11 === 5 ? (i % 2 ? 'wide' : 'life') : null,
}));

function reset(s) {
  s.paddle = { x: W / 2, w: PW };
  s.ball = { x: W / 2, y: PY - R, vx: 0, vy: 0 };
  s.drops = [];
  s.status = 'ready';
  return s;
}

const newGame = () => reset({ level: 1, score: 0, lives: 3, broken: 0, badge: '', bricks: bricks(1) });
const speed = (s) => Math.min(200 + 25 * s.level, 400);

function move(s, x) {
  if (s.status === 'paused' || s.status === 'over') return;
  s.paddle.x = Math.max(s.paddle.w / 2, Math.min(W - s.paddle.w / 2, x));
  if (s.status === 'ready') s.ball.x = s.paddle.x;
}

function launch(s) {
  if (s.status !== 'ready') return;
  s.ball.vx = speed(s) * 0.5;
  s.ball.vy = -speed(s) * 0.866;
  s.status = 'play';
}

function step(s, dt) {
  if (s.status !== 'play') return;
  const b = s.ball, p = s.paddle;
  b.x += b.vx * dt;
  b.y += b.vy * dt;
  if (b.x < R) b.vx = Math.abs(b.vx);
  if (b.x > W - R) b.vx = -Math.abs(b.vx);
  if (b.y < R) b.vy = Math.abs(b.vy);
  if (b.vy > 0 && b.y + R >= PY && b.y < PY + 8 && Math.abs(b.x - p.x) <= p.w / 2 + R) {
    const a = Math.max(-1, Math.min(1, (b.x - p.x) / (p.w / 2))) * 1.05;
    b.vx = speed(s) * Math.sin(a);
    b.vy = -speed(s) * Math.cos(a);
  }
  const i = s.bricks.findIndex((k) => b.x + R > k.x && b.x - R < k.x + k.w && b.y + R > k.y && b.y - R < k.y + k.h);
  if (i >= 0) {
    const [k] = s.bricks.splice(i, 1);
    const ox = Math.min(b.x + R - k.x, k.x + k.w - b.x + R);
    const oy = Math.min(b.y + R - k.y, k.y + k.h - b.y + R);
    if (ox < oy) b.vx = -b.vx; else b.vy = -b.vy;
    s.score += 10;
    s.broken += 1;
    if (s.broken === 50) s.badge = '50 blocos / 50 bricks';
    if (k.power) s.drops.push({ x: k.x + k.w / 2, y: k.y, type: k.power });
  }
  s.drops = s.drops.filter((d) => {
    d.y += 120 * dt;
    if (d.y >= PY && d.y < PY + 12 && Math.abs(d.x - p.x) <= p.w / 2) {
      if (d.type === 'life') s.lives += 1; else p.w = 108;
      return false;
    }
    return d.y < H;
  });
  if (!s.bricks.length) {
    s.level += 1;
    s.bricks = bricks(s.level);
    if (s.level === 5) s.badge = 'Sobrevivente / Survivor';
    reset(s);
  } else if (b.y > H + R) {
    s.lives -= 1;
    reset(s);
    if (s.lives === 0) s.status = 'over';
  }
}

if (typeof module !== 'undefined') module.exports = { W, H, PY, R, newGame, move, launch, step };
