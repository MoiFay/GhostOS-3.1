// ================================================================
// BOOT FLOW — debrief → startup → game
// ================================================================
function bootGame() {
  const db = document.getElementById('debrief');
  db.style.opacity = '0';
  db.style.transition = 'opacity .5s';
  // Hide desktop immediately so it's not visible under startup screen
  const desktop = document.getElementById('desktop');
  const taskbar = document.getElementById('taskbar');
  if (desktop) desktop.style.visibility = 'hidden';
  if (taskbar) taskbar.style.visibility = 'hidden';
  setTimeout(() => {
    db.remove();
    const startup = document.getElementById('startup');
    startup.style.display = 'flex';
    startup.style.opacity = '0';
    setTimeout(() => {
      startup.style.opacity = '1';
      startup.style.transition = 'opacity .15s';
      startupSeq();
    }, 80);
  }, 500);
}


// Fill the {{RULE}} placeholders of the debrief from CONFIG
function fillRuleTexts(){
  const V = {
    EVID_NEED: CONFIG.EVID_NEED, EV_TOTAL: Object.keys(EV).length, GAME_MIN: CONFIG.GAME_REAL_MIN,
    FAKE_PCT: Math.round(CONFIG.FAKE_RATIO*100), MAX_FAKES: CONFIG.MAX_FAKES,
    FAKES_RULE: CONFIG.MAX_FAKES ? `Soumettre plus de ${CONFIG.MAX_FAKES} fausse${CONFIG.MAX_FAKES>1?'s':''} preuve${CONFIG.MAX_FAKES>1?'s':''}` : 'Soumettre une seule fausse preuve',
    VERIFIER_PRICE: CONFIG.VERIFIER_PRICE, VERIFIER_USES: CONFIG.VERIFIER_USES, CRACK_PRICE: CONFIG.CRACK_PRICE,
    NET_MON: CONFIG.NET_MONITORED_MULT, NET_SEC: CONFIG.NET_SECURE_MULT,
    MISSION_TTL: fmtMin(CONFIG.MISSION_TTL_MS), MISSION_EVERY: fmtMin(CONFIG.MISSION_INTERVAL_MS), MAX_STRIKES: CONFIG.MAX_STRIKES,
    LIC_DUR: fmtMin(CONFIG.LIC_DUR_MS), PIN_RESEND: fmtMin(CONFIG.PIN_RESEND_MS),
    PURGE_AMOUNT: CONFIG.PURGE_AMOUNT, PURGE_CD: fmtMin(CONFIG.PURGE_DELAY_MS),
    PROXY_TOTAL: Object.keys(PROXY_LOCATIONS).length, PROXY_RED: CONFIG.PROXY_REDUCTION,
    CLOAK_DUR: CONFIG.CLOAK_DUR_MS/1000, CLOAK_CD: fmtMin(CONFIG.CLOAK_CD_MS),
  };
  const db = document.getElementById('debrief');
  // The original template is kept so the texts can be refilled when the difficulty changes
  if (db) { db._tpl = db._tpl || db.innerHTML; db.innerHTML = db._tpl.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in V ? V[k] : m)); }
  if (window.__progReady) renderLaunchPanel();   // défini dans 30-progression.js
  G.PROXY_TOTAL = V.PROXY_TOTAL;
  const pt = document.getElementById('proxy-total'); if (pt) pt.textContent = V.PROXY_TOTAL;
}
fillRuleTexts();

function confirmRestart() {
  document.getElementById('ctx').classList.remove('on');
  const m = document.getElementById('restart-modal');
  if (m) m.style.display = 'flex';
}

window.addEventListener('load', () => {
  // Debrief shown on load — bootGame() triggers startupSeq()
});

function toggleVolPanel() {
  const p = document.getElementById('vol-panel');
  if (!p) return;
  p.style.display = p.style.display === 'none' ? 'block' : 'none';
}

// Close vol panel on outside click
document.addEventListener('mousedown', e => {
  const panel = document.getElementById('vol-panel');
  const btn   = document.getElementById('vol-btn');
  if (panel && !panel.contains(e.target) && !btn.contains(e.target)) {
    panel.style.display = 'none';
  }
});

// Sync vol% label when slider moves
document.addEventListener('input', e => {
  if (e.target.id === 'vol-slider') {
    const pctEl = document.getElementById('vol-pct');
    if (pctEl) pctEl.textContent = e.target.value + '%';
    const icon = document.getElementById('vol-icon');
    if (icon) icon.innerHTML = volIco(e.target.value / 100);
  }
});

// Wire UI click sounds on all interactive elements
document.addEventListener('mousedown', e => {
  if (!G.running) return;
  const t = e.target;
  if (t.matches('.pl, .pbtn, .sbuy, .brbtn, .br-go, .wbtn, .dicon, .tb-btn, #start-btn, .ci, .ev-collect-btn, .pin-copy, .av-pinbtn, .av-scanbtn, .dos-sub, .db-boot-btn, .dec-btn, .dl-btn')) {
    AUD.click();
  }
});


