// ================================================================
// PROGRESSION — difficulté, score de fin de partie, sauvegarde
// ================================================================

// ---------------- DIFFICULTÉ ----------------
// Chaque niveau ne change que des valeurs de CONFIG ; « normal » = valeurs de base.
const CONFIG_BASE = { ...CONFIG };
const DIFFICULTIES = {
  easy: { label: 'INFILTRÉ', mult: 0.8,
    desc: 'Pour découvrir l\'histoire. Plus de temps, moins de pièges.',
    cfg: { EVID_NEED: 12, GAME_REAL_MIN: 35, TRACK_MULT: 0.8, INTRUSION_CHANCE: 0.25, FAKE_RATIO: 0.2,
           MAX_FAKES: 3, LIC_DUR_MS: 4.5*60*1000, MISSION_TTL_MS: 5*60*1000, PURGE_AMOUNT: 5 } },
  normal: { label: 'OPÉRATEUR', mult: 1,
    desc: 'L\'expérience prévue : chaque décision compte.', cfg: {} },
  hard: { label: 'FANTÔME', mult: 1.4,
    desc: 'Traçage rapide, plus de fausses preuves, une seule erreur tolérée.',
    cfg: { EVID_NEED: 18, TRACK_MULT: 1.2, INTRUSION_CHANCE: 0.45, FAKE_RATIO: 0.3, MAX_FAKES: 1,
           LIC_DUR_MS: 3*60*1000, MISSION_TTL_MS: 3*60*1000, PURGE_AMOUNT: 3 } },
};
const DIFF_KEY = 'ghostos.difficulty', SAVE_KEY = 'ghostos.save.v1', BEST_KEY = 'ghostos.best';
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} },
};

function applyDifficulty(key) {
  if (!DIFFICULTIES[key]) key = 'normal';
  Object.assign(CONFIG, CONFIG_BASE, DIFFICULTIES[key].cfg);
  G.difficulty = key;
  G.EVID_NEED = CONFIG.EVID_NEED;
  G.PURGE_AMOUNT = CONFIG.PURGE_AMOUNT;
  G.PURGE_DELAY = G.software.purgeTurbo ? CONFIG.PURGE_TURBO_MS : CONFIG.PURGE_DELAY_MS;
  recalcTrackMult();
}
function pickDifficulty(key) {
  applyDifficulty(key);
  store.set(DIFF_KEY, key);
  const db = document.getElementById('debrief'), y = db?.scrollTop;
  fillRuleTexts();            // les textes du briefing suivent la difficulté
  if (db) db.scrollTop = y;
  AUD.click?.();
}

// Panneau de lancement du briefing : reprise de partie + choix de difficulté
function renderLaunchPanel() {
  const d = document.getElementById('db-diff');
  if (d) d.innerHTML = `<div class="db-section-title">DIFFICULTÉ</div><div class="diff-grid">${
    Object.entries(DIFFICULTIES).map(([k, v]) => {
      const c = { ...CONFIG_BASE, ...v.cfg }, best = store.get(BEST_KEY)?.[k];
      return `<button class="diff-card ${G.difficulty === k ? 'on' : ''}" onclick="pickDifficulty('${k}')">
        <span class="diff-name">${v.label}</span><span class="diff-desc">${v.desc}</span>
        <span class="diff-facts">${c.EVID_NEED} preuves · ${c.GAME_REAL_MIN} min · ${c.MAX_FAKES ? `${c.MAX_FAKES} fausse${c.MAX_FAKES > 1 ? 's' : ''} tolérée${c.MAX_FAKES > 1 ? 's' : ''}` : 'aucune fausse tolérée'}</span>
        ${best ? `<span class="diff-best">Record : ${best.score} pts · rang ${best.rank}</span>` : ''}</button>`;
    }).join('')}</div>`;
  const r = document.getElementById('db-resume'), s = store.get(SAVE_KEY);
  if (r) r.innerHTML = s ? `<div class="resume-card">
      <div><div class="resume-title">${ico('refresh')} PARTIE EN COURS</div>
      <div class="resume-info">${DIFFICULTIES[s.difficulty]?.label || ''} · ${s.G.evidence.length}/${s.G.EVID_NEED} preuves · traçage ${Math.round(s.G.tracking)} % · ${Math.floor(s.elapsed/60000)} min jouées · sauvegardée ${agoText(s.savedAt)}</div></div>
      <div class="resume-btns"><button class="resume-go" onclick="resumeGame_()">${ico('play')} REPRENDRE</button><button class="resume-del" onclick="if(confirm('Effacer la partie sauvegardée ?')){clearSave();renderLaunchPanel();}">Effacer</button></div>
    </div>` : '';
}
function agoText(t) {
  const m = Math.round((Date.now() - t) / 60000);
  return m < 1 ? 'à l\'instant' : m < 60 ? `il y a ${m} min` : m < 1440 ? `il y a ${Math.round(m/60)} h` : `il y a ${Math.round(m/1440)} j`;
}

// ---------------- SCORE ET ÉCRAN DE FIN ----------------
const RANKS = [['S', 3000], ['A', 2300], ['B', 1600], ['C', 900], ['D', 0]];
function computeScore(won, ending) {
  const st = G.stats;
  const real = G.evidence.filter(e => !G.fakeEvIds.has(e.id)).length;
  const fakes = G.evidence.length - real;
  const played = (CLOCK.now() - G.startMs) / 1000;
  const leftMin = Math.max(0, CONFIG.GAME_REAL_MIN - played / 60);
  let pts = real * (won ? 60 : 40) + G.proxies.size * 25 + st.missionsOk * 80 + st.intrusionsOk * 40;
  if (won) {
    pts += 1000 + Math.round(leftMin * 30) - Math.round(st.maxTrack * 4) - fakes * 150;
    if (ending === 'true') pts += 600;
    if (ending === 'bitter') pts -= 200;
  }
  pts = Math.max(0, Math.round(pts * (DIFFICULTIES[G.difficulty]?.mult || 1)));
  let rank = RANKS.find(([, min]) => pts >= min)[0];
  if (!won && ['S', 'A', 'B'].includes(rank)) rank = 'C';   // une défaite ne dépasse jamais C
  return { pts, rank, real, fakes, played };
}
function renderEndStats(won, ending) {
  clearSave();
  const sc = computeScore(won, ending), st = G.stats;
  const best = store.get(BEST_KEY) || {};
  const prev = best[G.difficulty];
  const record = won && (!prev || sc.pts > prev.score);
  if (record) { best[G.difficulty] = { score: sc.pts, rank: sc.rank }; store.set(BEST_KEY, best); }
  const t = `${Math.floor(sc.played/60)} min ${String(Math.floor(sc.played%60)).padStart(2,'0')}`;
  const tile = (label, val, tone = '') => `<div class="end-tile ${tone}"><span>${label}</span><b>${val}</b></div>`;
  document.getElementById('ov-st').innerHTML = `
    <div class="end-score"><div class="end-rank r-${sc.rank}">${sc.rank}</div>
      <div><div class="end-pts">${sc.pts.toLocaleString('fr-FR')} pts</div>
      <div class="end-diff">${DIFFICULTIES[G.difficulty]?.label || ''}${record ? ' · <span class="end-record">nouveau record</span>' : prev ? ` · record ${prev.score} pts` : ''}</div></div></div>
    <div class="end-grid">
      ${tile('Temps', t)}
      ${tile('Preuves authentiques', `${sc.real}/${G.EVID_NEED}`, 'y')}
      ${tile('Fausses dans le dossier', sc.fakes, sc.fakes ? 'r' : '')}
      ${tile('Nœuds proxy', `${G.proxies.size}/${G.PROXY_TOTAL}`, 'c')}
      ${tile('Missions', `${st.missionsOk} ✓ · ${st.missionsFail} ✗`)}
      ${tile('Intrusions repoussées', `${st.intrusionsOk}/${st.intrusionsOk + st.intrusionsLost}`)}
      ${tile('Traçage max', Math.round(st.maxTrack) + ' %', st.maxTrack >= 90 ? 'r' : '')}
      ${tile('Crédits gagnés', st.earned, 'y')}
    </div>`;
  document.getElementById('ov-st').classList.add('end');
}

// ---------------- SAUVEGARDE ----------------
// Une sauvegarde n'est prise qu'à un moment « calme » : pas de virus, de mini-jeu,
// d'extraction ou d'attaque en cours. Les échéances sont stockées en relatif.
const SAVE_FIELDS = ['coins','tracking','software','evidence','EVID_NEED','verifierUses','chains','netStatus','offlineMirrors',
  'secondaryObj','licPin','licActive','silentVirus','silentVirusMult','mails','mailRead','licCount','evMap','inspMap','dlMap',
  'missionCount','strikes','omegaFound','omegaExpired','EV_TOTAL','_clogTrapped','stats','_fakePin'];
const SAVE_SETS = ['fakeEvIds','verifiedEvIds','proxies','downloads','inspectedPages','unlockedPages'];
const SAVE_TIMES = ['licExpiry','purgeCooldown','cloakCooldown','firstLicSentMs','omegaDeadline'];

function canSave() {
  return G.running && !G.gameOver && !G.virusActive && !isMinigameOpen() && !G._collecting.size
    && !activeSmartVirus && !G._corruptedDossier && !G._lagActive && !G.cloakActive && !G._omegaGrabbing
    && document.getElementById('screamer')?.style.display !== 'flex' && !document.getElementById('fake-crash');
}
function saveGame() {
  if (!canSave()) return false;
  const now = CLOCK.now(), g = {};
  SAVE_FIELDS.forEach(k => g[k] = k === 'evidence' ? G.evidence.map(e => e.id) : G[k]);
  SAVE_SETS.forEach(k => g[k] = [...(G[k] || [])]);
  SAVE_TIMES.forEach(k => g[k] = G[k] ? G[k] - now : 0);
  g.pendingLics = G.pendingLics.map(l => ({ pin: l.pin, validUntil: l.validUntil - now }));
  store.set(SAVE_KEY, {
    v: 1, savedAt: Date.now(), difficulty: G.difficulty, elapsed: now - G.startMs, G: g,
    lockedPages: [...LOCKED_PAGES], twistTriggered, screamerFired, corpAttackCount,
    hadMission: !!G.activeMission,
  });
  return true;
}
function clearSave() { store.del(SAVE_KEY); }

// Bouton « Reprendre » du briefing
function resumeGame_() {
  const s = store.get(SAVE_KEY);
  if (!s || s.v !== 1) { clearSave(); renderLaunchPanel(); return; }
  applyDifficulty(s.difficulty);
  G._resumeData = s;
  bootGame();
}
// Appelé par la séquence de démarrage à la place de la génération d'une nouvelle partie
function restoreGame(s) {
  const now = CLOCK.now(), g = s.G;
  SAVE_FIELDS.forEach(k => { if (k in g) G[k] = g[k]; });
  G.evidence = (g.evidence || []).map(id => EV[id]).filter(Boolean);
  SAVE_SETS.forEach(k => G[k] = new Set(g[k] || []));
  SAVE_TIMES.forEach(k => G[k] = g[k] ? now + g[k] : 0);
  G.pendingLics = (g.pendingLics || []).map(l => ({ pin: l.pin, validUntil: now + l.validUntil }));
  // Pages cachées dont les identifiants ont déjà été extraits
  G.evidence.forEach(e => { const c = LOGIN_CREDENTIALS[e.id]; if (c) PAGES[c.page] = HIDDEN_PAGES[c.page]; });
  LOCKED_PAGES.clear(); (s.lockedPages || []).forEach(p => LOCKED_PAGES.add(p));
  twistTriggered = !!s.twistTriggered; screamerFired = s.screamerFired || 0; corpAttackCount = s.corpAttackCount || 0;
  recalcTrackMult();
  if (G.software.purgeTurbo) G.PURGE_DELAY = CONFIG.PURGE_TURBO_MS;
  return true;
}
// Une fois le chrono démarré : remet l'horloge, l'interface et les menaces en route
function afterRestore(s) {
  const now = CLOCK.now();
  G.startMs = now - s.elapsed;
  ['evid-cnt', 'proxy-cnt', 'evid-total'].forEach((id, i) => { const e = document.getElementById(id); if (e) e.textContent = [G.evidence.length, G.proxies.size, G.EV_TOTAL][i]; });
  updateCoins(); updateTrackUI(); updateAVW(); updateStrikeWidget(); updatePurgeUI(); updateCloakWidget();
  if (G.silentVirus) updateSVWidget?.();
  // Prochain code PIN
  if (G.licActive) schedLic(Math.max(0, G.licExpiry - now - 30000));
  else if (G.licCount === 0) schedLic(Math.max(5000, CONFIG.LIC_FIRST_MS - s.elapsed));
  else schedLic(10000);
  // PROTOCOL_OMEGA
  if (twistTriggered && G.omegaDeadline) {
    const dl = G.omegaDeadline; G.omegaDeadline = 0; startOmega(); G.omegaDeadline = dl;
    if (G.omegaExpired) { const w = document.getElementById('omega-w'); if (w) { w.textContent = 'Ω EFFACÉ'; w.style.animation = ''; w.style.opacity = '.6'; } }
    updateOmegaWidget();
  }
}
// Sauvegarde automatique : toutes les 20 s, à chaque preuve, et en quittant la page
setInterval(() => { if (G.running && !G.gameOver) saveGame(); }, 20000);
window.addEventListener('beforeunload', () => { if (G.running && !G.gameOver) saveGame(); });

// État initial du briefing
window.__progReady = true;
applyDifficulty(store.get(DIFF_KEY) || 'normal');
fillRuleTexts();
