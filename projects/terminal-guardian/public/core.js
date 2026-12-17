// Progressão e motor de automação. woundinjury / made by w.
'use strict';
// [id, estatística, meta, XP]
const ACHIEVEMENTS = [['first', 'games', 1, 50], ['breaker', 'blocks', 100, 100], ['survivor', 'maxLevel', 5, 150],
  ['voltage', 'high', 1000, 150], ['operator', 'runs', 1, 30], ['keeper', 'checks', 1, 50]];
const MISSIONS = [['m_blocks', 'blocks', 20, 40], ['m_session', 'games', 1, 20], ['m_score', 'high', 500, 60],
  ['m_levels', 'levels', 2, 80], ['m_unlock', 'unlocked', 1, 30]];
const WORKFLOWS = ['session', 'achievement', 'mission', 'record', 'health'];

const fresh = () => ({ v: 1, xp: 0, total: 0, high: 0, games: 0, blocks: 0, levels: 0, maxLevel: 1,
  runs: 0, checks: 0, unlocked: 0, done: {}, off: {}, log: [] });

// Nível n começa em 50·n·(n−1) XP.
const levelFor = (xp) => Math.floor((1 + Math.sqrt(1 + xp / 12.5)) / 2);
const threshold = (n) => 50 * n * (n - 1);

function emit(state, type, data = {}, now = Date.now()) {
  const added = [];
  const log = (code, wf) => added.push([now, code, wf]);
  const on = (wf) => !state.off[wf];
  if (type === 'blocks') {
    state.blocks += data.n;
    state.xp += data.n;
  }
  if (type === 'level') {
    state.levels += 1;
    state.maxLevel = Math.max(state.maxLevel, data.level);
    state.xp += 50;
    log('LEVEL_COMPLETED', 'session');
  }
  if (type === 'session' && on('session')) {
    state.games += 1;
    state.runs += 1;
    state.total += data.score;
    state.xp += 10 + Math.floor(data.score / 100);
    log('GAME_SESSION_COMPLETED', 'session');
  }
  if ((type === 'session' || type === 'level') && on('record') && data.score > state.high) {
    state.high = data.score;
    log('NEW_HIGH_SCORE', 'record');
  }
  if (type === 'health' && on('health')) {
    state.runs += 1;
    if (data.ok) state.checks += 1;
    log(data.ok ? 'REPOSITORY_CHECK_PASSED' : 'REPOSITORY_CHECK_FAILED', 'health');
  }
  for (const [wf, list, code] of [['achievement', ACHIEVEMENTS, 'ACHIEVEMENT_UNLOCKED'], ['mission', MISSIONS, 'MISSION_COMPLETED']]) {
    if (!on(wf)) continue;
    for (const [id, stat, goal, xp] of list) {
      if (state.done[id] || state[stat] < goal) continue;
      state.done[id] = now;
      state.xp += xp;
      if (wf === 'achievement') state.unlocked += 1;
      log(`${code}:${id}`, wf);
    }
  }
  state.log = [...added.slice().reverse(), ...state.log].slice(0, 100);
  return added;
}

function valid(d) {
  if (!d || typeof d !== 'object' || d.v !== 1) return false;
  return Object.entries(fresh()).every(([k, v]) => {
    if (typeof v === 'number') return Number.isFinite(d[k]) && d[k] >= 0;
    if (Array.isArray(v)) {
      return Array.isArray(d[k]) && d[k].every((e) => Array.isArray(e) && Number.isFinite(e[0])
        && /^[\w:]+$/.test(e[1]) && WORKFLOWS.includes(e[2]));
    }
    return d[k] !== null && typeof d[k] === 'object' && Object.values(d[k]).every((x) => Number.isFinite(x) || typeof x === 'boolean');
  });
}

if (typeof module !== 'undefined') module.exports = { fresh, emit, valid, levelFor, threshold };
