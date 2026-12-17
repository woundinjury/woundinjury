// Interface. woundinjury / made by w.
'use strict';
const T = {
  pt: { overview: 'Visão geral', arcade: 'Arcade', auto: 'Automações', ach: 'Conquistas', activity: 'Atividade', settings: 'Ajustes',
    level: 'Nível', total: 'Pontuação total', games: 'Partidas', unlocked: 'Conquistas', missions: 'Missões', high: 'Recorde',
    score: 'Pontos', lives: 'Vidas', pause: 'Pausar / continuar', restart: 'Reiniciar', ready: 'Toque ou espaço', paused: 'Pausado', over: 'Fim de jogo',
    empty: 'Nada ainda.', run: 'Verificar repositório', running: 'Verificando…', fail: 'Sem resposta do servidor.', on: 'Ativo', off: 'Desativado', last: 'Última execução',
    export: 'Exportar backup', import: 'Importar backup', reset: 'Apagar progresso', sure: 'Substituir o progresso atual?', bad: 'Arquivo inválido.', saveFail: 'Não foi possível salvar.',
    session: 'Sessões: registra o resultado e o XP ao fim da partida', achievement: 'Conquistas: desbloqueia e premia uma única vez', mission: 'Missões: atualiza objetivos e recompensas',
    record: 'Recordes: salva a maior pontuação', health: 'Saúde do repositório: roda scripts/check-repo.js quando você pede',
    first: 'Primeiro contato: conclua uma partida', breaker: 'Demolidor: destrua 100 blocos', survivor: 'Sobrevivente: chegue ao nível 5', voltage: 'Alta voltagem: faça 1000 pontos', operator: 'Operador: execute uma automação', keeper: 'Guardião do sistema: passe na verificação',
    m_blocks: 'Destrua 20 blocos', m_session: 'Conclua uma partida', m_score: 'Faça 500 pontos', m_levels: 'Complete 2 níveis', m_unlock: 'Desbloqueie uma conquista' },
  en: { overview: 'Overview', arcade: 'Arcade', auto: 'Automations', ach: 'Achievements', activity: 'Activity', settings: 'Settings',
    level: 'Level', total: 'Total score', games: 'Games played', unlocked: 'Achievements', missions: 'Missions', high: 'High score',
    score: 'Score', lives: 'Lives', pause: 'Pause / resume', restart: 'Restart', ready: 'Tap or press space', paused: 'Paused', over: 'Game over',
    empty: 'Nothing yet.', run: 'Check repository', running: 'Checking…', fail: 'No response from the server.', on: 'Enabled', off: 'Disabled', last: 'Last run',
    export: 'Export backup', import: 'Import backup', reset: 'Reset progress', sure: 'Replace your current progress?', bad: 'Invalid file.', saveFail: 'Could not save.',
    session: 'Sessions: records the result and XP when a game ends', achievement: 'Achievements: unlocks and rewards once', mission: 'Missions: updates goals and rewards',
    record: 'Records: saves your high score', health: 'Repository health: runs scripts/check-repo.js when you ask',
    first: 'First Contact: finish a game', breaker: 'Breaker: destroy 100 blocks', survivor: 'Survivor: reach level 5', voltage: 'High Voltage: score 1000', operator: 'Operator: run an automation', keeper: 'System Keeper: pass the repository check',
    m_blocks: 'Destroy 20 blocks', m_session: 'Finish one game', m_score: 'Score 500 points', m_levels: 'Complete 2 levels', m_unlock: 'Unlock one achievement' },
};
const KEY = 'terminal-guardian';
const $ = (id) => document.getElementById(id);
let data = fresh(), lang = 'pt', tab = 'overview', game = newGame(), output = '', notice = '', last = 0, acc = 0;
const keys = {};
try {
  lang = localStorage.getItem(KEY + ':lang') === 'en' ? 'en' : 'pt';
  const saved = JSON.parse(localStorage.getItem(KEY));
  if (valid(saved)) data = saved;
  else if (saved) localStorage.setItem(KEY + ':invalid', JSON.stringify(saved));
} catch { /* sem dados legíveis */ }

const t = (k) => T[lang][k] || k;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const card = (html) => `<div class="card">${html}</div>`;
const time = (ms) => (ms ? new Date(ms).toLocaleString(lang === 'pt' ? 'pt-BR' : 'en') : '—');
const entry = ([at, code]) => `<div class="log">[${time(at)}] ${esc(code)}</div>`;
const entries = (list) => list.map(entry).join('') || t('empty');

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { notice = t('saveFail'); }
}
function fire(type, info) {
  const added = emit(data, type, info);
  if (added.length) notice = added.map((e) => e[1]).join(' · ');
  save();
  render();
}
function goals(list) {
  return list.map(([id, stat, goal, xp]) => card(`${data.done[id] ? '✓' : '○'} ${t(id)} <small>+${xp} XP</small>
    <progress max="${goal}" value="${data.done[id] ? goal : Math.min(data[stat], goal)}"></progress>`)).join('');
}
function view() {
  const lv = levelFor(data.xp);
  if (tab === 'overview') {
    const stats = [['XP', data.xp], [t('level'), lv], [t('total'), data.total], [t('high'), data.high], [t('games'), data.games],
      [t('unlocked'), data.unlocked], [t('missions'), MISSIONS.filter(([id]) => data.done[id]).length]];
    return `<div class="grid">${stats.map(([k, v]) => card(`<small>${k}</small><h2>${v}</h2>`)).join('')}</div>
      ${card(`${data.xp} / ${threshold(lv + 1)} XP<progress max="${threshold(lv + 1) - threshold(lv)}" value="${data.xp - threshold(lv)}"></progress>`)}
      ${card(entries(data.log.slice(0, 5)))}`;
  }
  if (tab === 'auto') {
    return WORKFLOWS.map((w) => card(`<p>${t(w)}</p><button data-toggle="${w}">${t(data.off[w] ? 'off' : 'on')}</button>
      ${w === 'health' ? `<button data-act="check" ${data.off[w] ? 'disabled' : ''}>${t('run')}</button><pre>${esc(output)}</pre>` : ''}
      <details><summary>${t('last')}: ${time(data.log.find((e) => e[2] === w)?.[0])}</summary>${entries(data.log.filter((e) => e[2] === w))}</details>`)).join('');
  }
  if (tab === 'ach') return goals(ACHIEVEMENTS) + `<h2>${t('missions')}</h2>` + goals(MISSIONS);
  if (tab === 'activity') return card(entries(data.log));
  if (tab === 'settings') {
    return card(`<button data-act="lang">PT-BR / EN</button> <button data-act="export">${t('export')}</button>
      <label class="file">${t('import')} <input id="file" type="file" accept=".json"></label> <button data-act="reset">${t('reset')}</button>`);
  }
  return '';
}
function render() {
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  $('nav').innerHTML = ['overview', 'arcade', 'auto', 'ach', 'activity', 'settings']
    .map((k) => `<button data-tab="${k}" ${k === tab ? 'aria-current="page"' : ''}>${t(k)}</button>`).join('');
  $('arcade').hidden = tab !== 'arcade';
  $('pause').textContent = t('pause');
  $('restart').textContent = t('restart');
  $('view').innerHTML = (notice ? card(esc(notice)) : '') + view();
}

async function check() {
  output = t('running');
  fire('requested');
  try {
    const res = await fetch('/api/check', { method: 'POST', headers: { 'x-guardian': 'check' } });
    if (!res.ok) throw new Error(res.status);
    const result = await res.json();
    output = result.output;
    fire('health', result);
  } catch {
    output = t('fail');
    render();
  }
}
const acts = {
  check,
  lang() { lang = lang === 'pt' ? 'en' : 'pt'; try { localStorage.setItem(KEY + ':lang', lang); } catch { /* opcional */ } },
  export() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }));
    a.download = 'terminal-guardian-backup.json';
    a.click();
  },
  reset() { if (confirm(t('sure'))) { data = fresh(); save(); } },
};
document.addEventListener('click', (e) => {
  const { tab: next, toggle, act } = e.target.dataset;
  if (next) { tab = next; notice = ''; if (game.status === 'play') game.status = 'paused'; }
  if (toggle) { data.off[toggle] = !data.off[toggle]; save(); }
  if (act) acts[act]();
  if (next || toggle || act) render();
});
document.addEventListener('change', async (e) => {
  if (e.target.id !== 'file' || !e.target.files[0]) return;
  const file = e.target.files[0];
  let loaded = null;
  try { if (file.size < 100000) loaded = JSON.parse(await file.text()); } catch { /* tratado abaixo */ }
  if (!valid(loaded)) notice = t('bad');
  else if (confirm(t('sure'))) { data = loaded; save(); }
  render();
});

function toggle() {
  if (game.status === 'ready') launch(game);
  else if (game.status === 'over') game = newGame();
  else game.status = game.status === 'play' ? 'paused' : 'play';
}
$('pause').onclick = (e) => { toggle(); e.target.blur(); };
$('restart').onclick = () => { game = newGame(); };
addEventListener('keydown', (e) => {
  keys[e.key.toLowerCase()] = true;
  if (tab === 'arcade' && e.key === ' ') { e.preventDefault(); if (!e.repeat) toggle(); }
});
addEventListener('keyup', (e) => { keys[e.key.toLowerCase()] = false; });
document.addEventListener('visibilitychange', () => { if (document.hidden && game.status === 'play') game.status = 'paused'; });
const canvas = $('c'), ctx = canvas.getContext('2d');
const drag = (e) => { const r = canvas.getBoundingClientRect(); move(game, (e.clientX - r.left) * W / r.width); };
canvas.addEventListener('pointermove', drag);
canvas.addEventListener('pointerdown', (e) => { drag(e); if (game.status !== 'play') toggle(); });

function box(color, x, y, w, h) { ctx.fillStyle = color; ctx.fillRect(x, y, w, h); }
function frame(now) {
  acc += Math.min((now - last) / 1000, 0.05);
  last = now;
  for (; acc >= 1 / 120; acc -= 1 / 120) {
    const dir = (keys.arrowright || keys.d ? 1 : 0) - (keys.arrowleft || keys.a ? 1 : 0);
    if (dir) move(game, game.paddle.x + dir * 3);
    const { broken, level, status } = game;
    step(game, 1 / 120);
    if (game.broken > broken) fire('blocks', { n: game.broken - broken });
    if (game.level > level) fire('level', { level: game.level, score: game.score });
    if (status !== 'over' && game.status === 'over') fire('session', { score: game.score });
  }
  ctx.clearRect(0, 0, W, H);
  for (const k of game.bricks) box(k.power ? '#8F1D2C' : '#85858D', k.x, k.y, k.w, k.h);
  box('#8F1D2C', W / 2 - 6, H - 14, 12, 12);
  box('#E8E8EA', game.paddle.x - game.paddle.w / 2, PY, game.paddle.w, 8);
  box('#E8E8EA', game.ball.x - R, game.ball.y - R, R * 2, R * 2);
  ctx.fillStyle = '#E8E8EA';
  ctx.textAlign = 'center';
  ctx.font = '14px monospace';
  for (const d of game.drops) ctx.fillText(d.type === 'life' ? '+1' : '↔', d.x, d.y);
  if (game.status !== 'play') ctx.fillText(t(game.status), W / 2, 300);
  $('hud').textContent = `${t('score')} ${game.score} · ${t('lives')} ${game.lives} · ${t('level')} ${game.level}`;
  $('status').textContent = `● ${new Date().toLocaleString(lang === 'pt' ? 'pt-BR' : 'en')}`;
  requestAnimationFrame(frame);
}
render();
requestAnimationFrame((now) => { last = now; frame(now); });
