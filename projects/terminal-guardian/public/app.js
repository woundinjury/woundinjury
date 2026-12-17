// Interface. woundinjury / made by w.
'use strict';
const T = {
  pt: {
    menu: 'Menu principal', overview: 'Painel', arcade: 'Arcade', auto: 'Automações', ach: 'Conquistas', stats: 'Estatísticas', activity: 'Atividade', settings: 'Ajustes',
    menuTitle: 'Seu terminal, em um só lugar.', menuLead: 'Escolha uma seção para continuar. Seu progresso fica salvo neste aparelho.',
    start: 'START', startDesc: 'Abra seu painel e acompanhe sua jornada.', arcadeDesc: 'Entre no Core Defense.', autoDesc: 'Gerencie seus fluxos e verificações locais.',
    achDesc: 'Veja conquistas desbloqueadas e objetivos.', statsDesc: 'Consulte seus resultados e sua progressão.', activityDesc: 'Revise o histórico real da aplicação.', settingsDesc: 'Personalize sua experiência.',
    dashboardTitle: 'Painel', dashboardLead: 'Seu progresso atual, salvo localmente.', player: 'JOGADOR', recent: 'Atividade recente',
    level: 'Nível', total: 'Pontuação total', games: 'Partidas', unlocked: 'Conquistas', missions: 'Missões', high: 'Recorde',
    score: 'Pontos', lives: 'Vidas', pause: 'Pausar / continuar', restart: 'Reiniciar', ready: 'Toque ou espaço', paused: 'Pausado', over: 'Fim de jogo',
    empty: 'Nada ainda.', run: 'Verificar repositório', running: 'Verificando…', fail: 'Sem resposta do servidor.', on: 'Ativo', off: 'Desativado', last: 'Última execução',
    export: 'Exportar backup', import: 'Importar backup', reset: 'Apagar progresso', sure: 'Apagar todo o progresso salvo? Esta ação não pode ser desfeita.', importSure: 'Substituir o progresso atual por este backup?', bad: 'Arquivo inválido.', saveFail: 'Não foi possível salvar.',
    session: 'Sessões', achievement: 'Conquistas', mission: 'Missões', record: 'Recordes', health: 'Saúde do repositório',
    first: 'Primeiro contato: conclua uma partida', breaker: 'Demolidor: destrua 100 blocos', survivor: 'Sobrevivente: chegue ao nível 5', voltage: 'Alta voltagem: faça 1000 pontos', operator: 'Operador: execute uma automação', keeper: 'Guardião do sistema: passe na verificação',
    m_blocks: 'Destrua 20 blocos', m_session: 'Conclua uma partida', m_score: 'Faça 500 pontos', m_levels: 'Complete 2 níveis', m_unlock: 'Desbloqueie uma conquista',
    achievementTitle: 'Conquistas e missões', achievementLead: 'Objetivos atualizados conforme seu progresso real.', unlockedLabel: 'DESBLOQUEADA', lockedLabel: 'BLOQUEADA',
    statsTitle: 'Estatísticas', statsLead: 'Resultados registrados neste aparelho.', xp: 'XP atual', totalBlocks: 'Blocos destruídos', levels: 'Níveis concluídos', automationRuns: 'Execuções registradas', checks: 'Verificações aprovadas',
    activityTitle: 'Atividade', activityLead: 'Eventos reais registrados pela aplicação.', autoTitle: 'Automações', autoLead: 'Ative ou pause fluxos locais. Verificações só rodam quando solicitadas.',
    settingsTitle: 'Ajustes', settingsLead: 'Preferências deste aparelho.', language: 'Idioma', languageHelp: 'Idioma da interface', sound: 'Efeitos sonoros', soundHelp: 'Sons discretos ao navegar', animations: 'Animações', animationsHelp: 'Transições da interface', boot: 'Sequência de inicialização', bootHelp: 'Exibir a sequência ASCII ao abrir', reduced: 'Movimento reduzido', reducedHelp: 'Reduz movimento conforme sua preferência', back: 'Voltar ao menu', version: 'VERSÃO', systemLocal: 'SISTEMA LOCAL', online: 'ONLINE', offline: 'OFFLINE',
    firstHint: 'Uma experiência local, feita para jogar e acompanhar seu progresso.'
  },
  en: {
    menu: 'Main menu', overview: 'Dashboard', arcade: 'Arcade', auto: 'Automations', ach: 'Achievements', stats: 'Statistics', activity: 'Activity', settings: 'Settings',
    menuTitle: 'Your terminal, all in one place.', menuLead: 'Choose a section to continue. Your progress stays on this device.',
    start: 'START', startDesc: 'Open your dashboard and follow your progress.', arcadeDesc: 'Enter Core Defense.', autoDesc: 'Manage local workflows and checks.',
    achDesc: 'Explore unlocked achievements and goals.', statsDesc: 'Review your results and progression.', activityDesc: 'Review the application event history.', settingsDesc: 'Personalize your experience.',
    dashboardTitle: 'Dashboard', dashboardLead: 'Your current progress, saved locally.', player: 'PLAYER', recent: 'Recent activity',
    level: 'Level', total: 'Total score', games: 'Games played', unlocked: 'Achievements', missions: 'Missions', high: 'High score',
    score: 'Score', lives: 'Lives', pause: 'Pause / resume', restart: 'Restart', ready: 'Tap or press space', paused: 'Paused', over: 'Game over',
    empty: 'Nothing yet.', run: 'Check repository', running: 'Checking…', fail: 'No response from the server.', on: 'Enabled', off: 'Disabled', last: 'Last run',
    export: 'Export backup', import: 'Import backup', reset: 'Reset progress', sure: 'Delete all saved progress? This cannot be undone.', importSure: 'Replace your current progress with this backup?', bad: 'Invalid file.', saveFail: 'Could not save.',
    session: 'Sessions', achievement: 'Achievements', mission: 'Missions', record: 'Records', health: 'Repository health',
    first: 'First Contact: finish a game', breaker: 'Breaker: destroy 100 blocks', survivor: 'Survivor: reach level 5', voltage: 'High Voltage: score 1000', operator: 'Operator: run an automation', keeper: 'System Keeper: pass the repository check',
    m_blocks: 'Destroy 20 blocks', m_session: 'Finish one game', m_score: 'Score 500 points', m_levels: 'Complete 2 levels', m_unlock: 'Unlock one achievement',
    achievementTitle: 'Achievements & missions', achievementLead: 'Goals update as your real progress changes.', unlockedLabel: 'UNLOCKED', lockedLabel: 'LOCKED',
    statsTitle: 'Statistics', statsLead: 'Results recorded on this device.', xp: 'Current XP', totalBlocks: 'Blocks destroyed', levels: 'Levels completed', automationRuns: 'Recorded runs', checks: 'Checks passed',
    activityTitle: 'Activity', activityLead: 'Real events recorded by the application.', autoTitle: 'Automations', autoLead: 'Enable or pause local workflows. Checks run only when requested.',
    settingsTitle: 'Settings', settingsLead: 'Preferences for this device.', language: 'Language', languageHelp: 'Interface language', sound: 'Sound effects', soundHelp: 'Subtle navigation sounds', animations: 'Animations', animationsHelp: 'Interface transitions', boot: 'Boot sequence', bootHelp: 'Show the ASCII sequence on launch', reduced: 'Reduced motion', reducedHelp: 'Reduce motion to match your preference', back: 'Back to menu', version: 'VERSION', systemLocal: 'LOCAL SYSTEM', online: 'ONLINE', offline: 'OFFLINE',
    firstHint: 'A local experience made for play and progress.'
  }
};
const KEY = 'terminal-guardian';
const PREF_KEY = `${KEY}:preferences`;
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const defaults = { language: 'pt', sound: false, animations: true, boot: true, reducedMotion: motionPreference.matches };
const $ = (id) => document.getElementById(id);
let data = fresh(), prefs = { ...defaults }, tab = 'menu', screen = 'boot', game = newGame(), output = '', notice = '', last = 0, acc = 0;
const keys = {};
let savedLanguage = false;
try {
  let savedPrefs = null;
  try { savedPrefs = JSON.parse(localStorage.getItem(PREF_KEY)); } catch { /* Invalid preferences do not affect saved progress. */ }
  if (savedPrefs && typeof savedPrefs === 'object') {
    for (const key of Object.keys(defaults)) {
      if (key === 'language') {
        if (savedPrefs.language === 'pt' || savedPrefs.language === 'en') {
          prefs.language = savedPrefs.language;
          savedLanguage = true;
        }
      } else if (typeof savedPrefs[key] === 'boolean') prefs[key] = savedPrefs[key];
    }
  }
  if (!savedLanguage && localStorage.getItem(`${KEY}:lang`) === 'en') prefs.language = 'en';
} catch { /* Preferences may be unavailable in private browsing. */ }
try {
  const saved = JSON.parse(localStorage.getItem(KEY));
  if (valid(saved)) data = saved;
  else if (saved) localStorage.setItem(`${KEY}:invalid`, JSON.stringify(saved));
} catch { /* Saved progress may be unavailable or malformed. */ }
screen = prefs.boot ? 'boot' : 'welcome';

const lang = () => prefs.language;
const t = (k) => T[lang()][k] || k;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const card = (html) => `<div class="card">${html}</div>`;
const time = (ms) => (ms ? new Date(ms).toLocaleString(lang() === 'pt' ? 'pt-BR' : 'en') : '—');
const entry = ([at, code]) => `<div class="log">[${time(at)}] ${esc(code)}</div>`;
const entries = (list) => list.map(entry).join('') || `<p class="empty-state">${t('empty')}</p>`;
const pageHeading = (title, lead) => `<h1 class="page-heading">${title}</h1><p class="page-lede">${lead}</p>`;
const navItems = ['menu', 'overview', 'arcade', 'auto', 'ach', 'stats', 'activity', 'settings'];
const navIcons = { menu: '⌂', overview: '◫', arcade: '▸', auto: '⌘', ach: '◇', stats: '↗', activity: '≡', settings: '⚙' };
const menuCards = [
  ['overview', 'start', 'startDesc', '01', true],
  ['arcade', 'arcade', 'arcadeDesc', '02'],
  ['auto', 'auto', 'autoDesc', '03'],
  ['ach', 'ach', 'achDesc', '04'],
  ['stats', 'stats', 'statsDesc', '05'],
  ['activity', 'activity', 'activityDesc', '06'],
  ['settings', 'settings', 'settingsDesc', '07']
];

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { notice = t('saveFail'); }
}
function savePrefs() {
  try {
    localStorage.setItem(PREF_KEY, JSON.stringify(prefs));
    localStorage.setItem(`${KEY}:lang`, prefs.language);
  } catch { notice = t('saveFail'); }
}
function playSound() {
  if (!prefs.sound || !window.AudioContext) return;
  const audio = new AudioContext();
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.value = 520;
  gain.gain.setValueAtTime(.035, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(.001, audio.currentTime + .055);
  oscillator.connect(gain).connect(audio.destination);
  oscillator.start();
  oscillator.stop(audio.currentTime + .055);
  oscillator.onended = () => audio.close();
}
function fire(type, info) {
  const added = emit(data, type, info);
  if (added.length) notice = added.map((e) => e[1]).join(' · ');
  save();
  render();
}
function goals(list) {
  return list.map(([id, stat, goal, xp]) => {
    const unlocked = Boolean(data.done[id]);
    return `<div class="card"><div class="goal-card"><span class="goal-title">${unlocked ? '✓' : '◇'} ${t(id)} <small>+${xp} XP</small></span><span class="goal-state ${unlocked ? 'is-unlocked' : ''}">${unlocked ? t('unlockedLabel') : t('lockedLabel')}</span></div>
      <progress max="${goal}" value="${unlocked ? goal : Math.min(data[stat], goal)}" aria-label="${t(id)}"></progress></div>`;
  }).join('');
}
function menuView() {
  const summary = [[t('level'), levelFor(data.xp)], [t('xp'), data.xp], [t('high'), data.high]];
  return `${pageHeading(t('menuTitle'), t('menuLead'))}<div class="menu-summary" aria-label="${t('player')}">${summary.map(([label, value]) =>
    `<div><small>${label}</small><strong>${value}</strong></div>`).join('')}</div>
    <div class="menu-grid">${menuCards.map(([target, title, description, number, featured]) =>
    `<button class="menu-card${featured ? ' menu-card-featured' : ''}" type="button" data-tab="${target}">
      <span class="menu-card-top"><span>${number} / ${navIcons[target]}</span><span class="menu-card-arrow" aria-hidden="true">↗</span></span>
      <span><span class="menu-card-title">${t(title)}</span><span class="menu-card-description">${t(description)}</span></span>
    </button>`).join('')}</div>`;
}
function dashboardView() {
  const level = levelFor(data.xp);
  const stats = [[t('level'), level], [t('xp'), data.xp], [t('high'), data.high], [t('games'), data.games], [t('total'), data.total], [t('unlocked'), data.unlocked]];
  return `${pageHeading(t('dashboardTitle'), t('dashboardLead'))}<p class="eyebrow">${t('player')} / LOCAL PROFILE</p>
    <div class="stats-grid">${stats.map(([label, value]) => card(`<small>${label}</small><h2>${value}</h2>`)).join('')}</div>
    ${card(`<span class="stat-label">${data.xp} / ${threshold(level + 1)} XP</span><progress max="${threshold(level + 1) - threshold(level)}" value="${data.xp - threshold(level)}" aria-label="${t('xp')}"></progress>`)}
    <h2 class="section-title">${t('recent')}</h2>${card(entries(data.log.slice(0, 5)))}`;
}
function statsView() {
  const level = levelFor(data.xp);
  const stats = [[t('level'), level], [t('xp'), data.xp], [t('high'), data.high], [t('total'), data.total], [t('games'), data.games],
    [t('totalBlocks'), data.blocks], [t('levels'), data.levels], [t('automationRuns'), data.runs], [t('checks'), data.checks],
    [t('unlocked'), data.unlocked], [t('missions'), MISSIONS.filter(([id]) => data.done[id]).length]];
  return `${pageHeading(t('statsTitle'), t('statsLead'))}<div class="stats-grid">${stats.map(([label, value]) => card(`<small>${label}</small><h2>${value}</h2>`)).join('')}</div>`;
}
function settingsView() {
  const row = (key, help, checked) => `<label class="setting-row"><span><span class="setting-label">${t(key)}</span><small class="setting-description">${t(help)}</small></span><input type="checkbox" data-pref="${key}" ${checked ? 'checked' : ''}></label>`;
  return `${pageHeading(t('settingsTitle'), t('settingsLead'))}<div class="settings-list">
    <label class="setting-row"><span><span class="setting-label">${t('language')}</span><small class="setting-description">${t('languageHelp')}</small></span>
      <select id="language" aria-label="${t('language')}"><option value="pt" ${lang() === 'pt' ? 'selected' : ''}>PT-BR</option><option value="en" ${lang() === 'en' ? 'selected' : ''}>EN</option></select></label>
    ${row('sound', 'soundHelp', prefs.sound)}${row('animations', 'animationsHelp', prefs.animations)}${row('boot', 'bootHelp', prefs.boot)}${row('reduced', 'reducedHelp', prefs.reducedMotion)}
    </div><div class="settings-actions"><button type="button" data-act="export">${t('export')}</button><label class="file"><span>${t('import')}</span><input id="file" class="visually-hidden" type="file" accept=".json,application/json"></label><button class="danger-button" type="button" data-act="reset">${t('reset')}</button></div>`;
}
function view() {
  if (tab === 'menu') return menuView();
  if (tab === 'overview') return dashboardView();
  if (tab === 'stats') return statsView();
  if (tab === 'auto') return `${pageHeading(t('autoTitle'), t('autoLead'))}${WORKFLOWS.map((wf) =>
    `<div class="card workflow-card"><p>${t(wf)}</p><div class="workflow-actions"><button type="button" data-toggle="${wf}">${t(data.off[wf] ? 'off' : 'on')}</button>
    ${wf === 'health' ? `<button type="button" data-act="check" ${data.off[wf] ? 'disabled' : ''}>${t('run')}</button>` : ''}</div>
    ${wf === 'health' ? `<pre>${esc(output)}</pre>` : ''}<details><summary>${t('last')}: ${time(data.log.find((e) => e[2] === wf)?.[0])}</summary>${entries(data.log.filter((e) => e[2] === wf))}</details></div>`).join('')}`;
  if (tab === 'ach') return `${pageHeading(t('achievementTitle'), t('achievementLead'))}<h2 class="section-title">${t('ach')}</h2>${goals(ACHIEVEMENTS)}<h2 class="section-title">${t('missions')}</h2>${goals(MISSIONS)}`;
  if (tab === 'activity') return `${pageHeading(t('activityTitle'), t('activityLead'))}${card(entries(data.log))}`;
  if (tab === 'settings') return settingsView();
  return '';
}
function updateSystemStatus() {
  const online = navigator.onLine;
  const status = $('system-status');
  status.dataset.online = String(online);
  status.querySelector('span').textContent = `${t('systemLocal')} · ${t(online ? 'online' : 'offline')}`;
}
function updateBootStatus() {
  $('boot-status').textContent = `${t('systemLocal')}: ${navigator.onLine ? t('online') : t('offline')} · ${t('version')} 0.1.0`;
}
function applyMotion() {
  document.documentElement.classList.toggle('no-motion', !prefs.animations || prefs.reducedMotion || motionPreference.matches);
}
function render() {
  document.documentElement.lang = lang() === 'pt' ? 'pt-BR' : 'en';
  $('boot').hidden = screen !== 'boot';
  $('welcome').hidden = screen !== 'welcome';
  $('app-shell').hidden = screen !== 'app';
  applyMotion();
  updateBootStatus();
  if (screen !== 'app') return;
  $('nav').innerHTML = `<p class="nav-label">${t('menu')}</p>` + navItems.map((key) =>
    `<button class="nav-item" type="button" data-tab="${key}" ${key === tab ? 'aria-current="page"' : ''}>
      <span class="nav-icon" aria-hidden="true">${navIcons[key]}</span><span>${t(key)}</span></button>`).join('');
  $('back').hidden = tab === 'menu';
  $('back-label').textContent = t('back');
  $('notice').textContent = notice;
  $('view').hidden = tab === 'arcade';
  $('view').innerHTML = tab === 'arcade' ? '' : view();
  $('arcade').hidden = tab !== 'arcade';
  $('pause').textContent = t('pause');
  $('restart').textContent = t('restart');
  updateSystemStatus();
}
function navigate(next, addHistory = true) {
  if (!navItems.includes(next)) return;
  tab = next;
  screen = 'app';
  notice = '';
  if (game.status === 'play' && next !== 'arcade') game.status = 'paused';
  if (addHistory) history.pushState({ tab: next }, '', `#${next}`);
  playSound();
  render();
}
function start() { navigate('menu'); }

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
  export() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }));
    a.download = 'terminal-guardian-backup.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },
  reset() {
    if (confirm(t('sure'))) {
      data = fresh();
      save();
      notice = t('empty');
    }
  }
};
document.addEventListener('click', (e) => {
  const control = e.target.closest('[data-tab], [data-start], [data-toggle], [data-act]');
  if (!control) return;
  if (control.matches('[data-start]')) { start(); return; }
  if (control.dataset.tab) {
    e.preventDefault();
    navigate(control.dataset.tab);
    $('nav').querySelector(`[data-tab="${tab}"]`)?.focus();
    return;
  }
  if (control.dataset.toggle) {
    data.off[control.dataset.toggle] = !data.off[control.dataset.toggle];
    save();
    render();
    return;
  }
  if (control.dataset.act) {
    acts[control.dataset.act]();
    render();
  }
});
document.addEventListener('change', async (e) => {
  if (e.target.id === 'language') {
    notice = '';
    prefs.language = e.target.value;
    savePrefs();
    render();
    return;
  }
  if (e.target.dataset.pref) {
    const key = e.target.dataset.pref;
    const prefKey = { sound: 'sound', animations: 'animations', boot: 'boot', reduced: 'reducedMotion' }[key];
    prefs[prefKey] = e.target.checked;
    savePrefs();
    render();
    return;
  }
  if (e.target.id !== 'file' || !e.target.files[0]) return;
  const file = e.target.files[0];
  let loaded = null;
  try { if (file.size < 100000) loaded = JSON.parse(await file.text()); } catch { /* Invalid file is reported below. */ }
  if (!valid(loaded)) notice = t('bad');
  else if (confirm(t('importSure'))) { data = loaded; save(); }
  render();
});
$('nav').addEventListener('keydown', (e) => {
  const buttons = [...$('nav').querySelectorAll('button')];
  const index = buttons.indexOf(document.activeElement);
  if (index < 0) return;
  let next = index;
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (index + 1) % buttons.length;
  else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (index + buttons.length - 1) % buttons.length;
  else if (e.key === 'Home') next = 0;
  else if (e.key === 'End') next = buttons.length - 1;
  else return;
  e.preventDefault();
  buttons[next].focus();
});
addEventListener('popstate', () => {
  const requested = location.hash.slice(1);
  if (navItems.includes(requested)) { tab = requested; screen = 'app'; }
  else screen = 'welcome';
  if (tab !== 'arcade' && game.status === 'play') game.status = 'paused';
  notice = '';
  render();
});
addEventListener('online', updateSystemStatus);
addEventListener('offline', updateSystemStatus);
motionPreference.addEventListener('change', applyMotion);

function toggleGame() {
  if (game.status === 'ready') launch(game);
  else if (game.status === 'over') game = newGame();
  else game.status = game.status === 'play' ? 'paused' : 'play';
}
$('pause').onclick = () => toggleGame();
$('restart').onclick = () => { game = newGame(); };
addEventListener('keydown', (e) => {
  keys[e.key.toLowerCase()] = true;
  if (tab === 'arcade' && e.key === ' ' && !/BUTTON|INPUT|SELECT/.test(e.target.tagName)) {
    e.preventDefault();
    if (!e.repeat) toggleGame();
  }
});
addEventListener('keyup', (e) => { keys[e.key.toLowerCase()] = false; });
document.addEventListener('visibilitychange', () => { if (document.hidden && game.status === 'play') game.status = 'paused'; });
const canvas = $('c'), ctx = canvas.getContext('2d');
const drag = (e) => { const r = canvas.getBoundingClientRect(); move(game, (e.clientX - r.left) * W / r.width); };
canvas.addEventListener('pointermove', drag);
canvas.addEventListener('pointerdown', (e) => { drag(e); if (game.status !== 'play') toggleGame(); });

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
  for (const brick of game.bricks) box(brick.power ? '#8F1D2C' : '#85858D', brick.x, brick.y, brick.w, brick.h);
  box('#8F1D2C', W / 2 - 6, H - 14, 12, 12);
  box('#E8E8EA', game.paddle.x - game.paddle.w / 2, PY, game.paddle.w, 8);
  box('#E8E8EA', game.ball.x - R, game.ball.y - R, R * 2, R * 2);
  ctx.fillStyle = '#E8E8EA';
  ctx.textAlign = 'center';
  ctx.font = '14px monospace';
  for (const drop of game.drops) ctx.fillText(drop.type === 'life' ? '+1' : '↔', drop.x, drop.y);
  if (game.status !== 'play') ctx.fillText(t(game.status), W / 2, 300);
  $('hud').textContent = `${t('score')} ${game.score} · ${t('lives')} ${game.lives} · ${t('level')} ${game.level}`;
  requestAnimationFrame(frame);
}
render();
if (screen === 'boot') setTimeout(() => { screen = 'welcome'; render(); }, 1150);
requestAnimationFrame((now) => { last = now; frame(now); });
