// ================================================================
// ACCESSIBILITÉ — flashs, screamers, animations, clavier, petits écrans
// ================================================================
const A11Y_KEY = 'ghostos.a11y';
const _prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const A11Y = Object.assign(
  { flash: !_prefersReduced, motion: !_prefersReduced, screamers: _prefersReduced ? 'soft' : 'on' },
  store.get(A11Y_KEY) || {}
);
function applyA11y() {
  document.body.classList.toggle('a11y-noflash', !A11Y.flash);
  document.body.classList.toggle('a11y-nomotion', !A11Y.motion);
}
function setA11y(k, v) {
  A11Y[k] = v;
  store.set(A11Y_KEY, A11Y);
  applyA11y();
  renderA11yPanels();
}

// Écrans de glitch : sans flashs, seul le son et un léger voile restent
const _trigGlitch = trigGlitch;
trigGlitch = function (n = 2) {
  if (A11Y.flash) return _trigGlitch(n);
  AUD.glitch();
  const ov = document.getElementById('glitch-ov');
  ov.classList.add('on'); setTimeout(() => ov.classList.remove('on'), 400);
};

// Screamers : normal, doux (message sans image ni cri) ou désactivés
const _fireScreamer = fireScreamer;
fireScreamer = function () {
  if (A11Y.screamers === 'on') return _fireScreamer();
  if (G.gameOver) return;
  screamerFired++;
  if (A11Y.screamers === 'soft') showNotif('📡 Signal parasite', 'Une transmission inconnue a traversé votre écran… THE CORPORATION vous observe.', 'warn');
};

// ---- Panneau d'options (briefing + menu du bureau) ----
function a11yPanelHtml() {
  const row = (label, hint, ctrl) => `<div class="a11y-row"><div><div class="a11y-lbl">${label}</div><div class="a11y-hint">${hint}</div></div>${ctrl}</div>`;
  const sw = k => `<button class="a11y-sw ${A11Y[k] ? 'on' : ''}" role="switch" aria-checked="${A11Y[k]}" onclick="setA11y('${k}',${!A11Y[k]})"><span></span></button>`;
  const seg = ['on', 'soft', 'off'].map((v, i) => `<button class="${A11Y.screamers === v ? 'on' : ''}" aria-pressed="${A11Y.screamers === v}" onclick="setA11y('screamers','${v}')">${['Normaux', 'Doux', 'Aucun'][i]}</button>`).join('');
  return row('Flashs et glitchs', 'Clignotements d\'écran lors des attaques et des événements.', sw('flash'))
    + row('Animations', 'Tremblements, pulsations et transitions.', sw('motion'))
    + row('Screamers', 'Doux : un simple message, sans image ni cri.', `<div class="a11y-seg">${seg}</div>`);
}
function renderA11yPanels() {
  const d = document.getElementById('db-a11y');
  if (d) d.innerHTML = `<div class="db-section-title">ACCESSIBILITÉ</div>
    <div class="a11y-warn">${ico('alert')} Ce jeu contient des flashs lumineux, des sons forts et des images effrayantes soudaines.</div>
    <div class="a11y-box">${a11yPanelHtml()}</div>`;
  const m = document.getElementById('a11y-body');
  if (m) m.innerHTML = a11yPanelHtml();
}
function toggleA11yPanel(show) {
  document.getElementById('ctx')?.classList.remove('on');
  let el = document.getElementById('a11y-modal');
  if (!el) {
    el = document.createElement('div');
    el.id = 'a11y-modal';
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Accessibilité');
    el.innerHTML = `<div class="kb-box"><div class="kb-hdr"><span>ACCESSIBILITÉ</span><span class="wbtn" title="Fermer" onclick="toggleA11yPanel(false)">${ico('x')}</span></div><div id="a11y-body" class="a11y-box modal"></div></div>`;
    el.addEventListener('mousedown', e => { if (e.target === el) toggleA11yPanel(false); });
    document.body.appendChild(el);
  }
  const on = show ?? !el.classList.contains('on');
  el.classList.toggle('on', on);
  if (on) { renderA11yPanels(); el.querySelector('button')?.focus(); }
}

// ---- Clavier : les éléments cliquables non natifs deviennent des boutons ----
const KB_CLICKABLE = '#taskbar [onclick], #alert-dock [onclick], .ci, .dicon, .wbtn, .ml-item, .proxy-node, .nhdr-clear, #start-btn';
function tagClickables(root = document) {
  root.querySelectorAll(KB_CLICKABLE).forEach(el => {
    if (el.tagName === 'BUTTON' || el.dataset.kb) return;
    el.dataset.kb = '1';
    el.setAttribute('role', el.classList.contains('ci') ? 'menuitem' : 'button');
    el.tabIndex = 0;
    if (!el.getAttribute('aria-label')) {
      const label = el.title || el.textContent.trim();
      if (label) el.setAttribute('aria-label', label);
    }
  });
}
let _tagQueued = false;
new MutationObserver(() => {
  if (_tagQueued) return;
  _tagQueued = true;
  requestAnimationFrame(() => { _tagQueued = false; tagClickables(); });
}).observe(document.body, { childList: true, subtree: true });
// Entrée / Espace activent l'élément (avant le raccourci Espace = pause)
document.addEventListener('keydown', e => {
  const el = document.activeElement;
  if (!el?.dataset?.kb || (e.key !== 'Enter' && e.key !== ' ')) return;
  e.preventDefault(); e.stopImmediatePropagation();
  if (el.classList.contains('dicon')) el.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
  else el.click();
}, true);

// ---- Petits écrans et écrans tactiles ----
const SMALL_SCREEN = () => innerWidth < 900;
const COARSE = matchMedia('(pointer: coarse)').matches;
const _openWin = openWin;
openWin = function (id) {
  const isNew = !openWins[id];
  _openWin(id);
  if (isNew && SMALL_SCREEN() && openWins[id] && !openWins[id].max) maxWin(id);
};
if (COARSE) {
  // Pas de double-clic au doigt : un appui ouvre l'application
  document.addEventListener('click', e => {
    const ic = e.target.closest('.dicon');
    if (ic) ic.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
  });
}
function checkScreenSize() {
  if (sessionStorage.getItem('ghostos.smallOk') || (innerWidth >= 1024 && !COARSE)) return;
  const el = document.createElement('div');
  el.id = 'small-screen';
  el.innerHTML = `<div class="kb-box ss-box">${ico('alert', 'ss-ico')}
    <div class="ss-title">ÉCRAN ${COARSE ? 'TACTILE' : 'ÉTROIT'} DÉTECTÉ</div>
    <p>GhostOS simule un bureau d'ordinateur : il se joue au mieux sur un écran d'au moins 1024 px de large, avec une souris et un clavier.</p>
    <p class="ss-sub">Sur cet appareil, les fenêtres s'ouvriront en plein écran${COARSE ? ' et un appui suffit pour ouvrir une application' : ''}.</p>
    <button class="resume-go" onclick="sessionStorage.setItem('ghostos.smallOk','1');this.closest('#small-screen').remove()">${ico('arrow-right')} CONTINUER QUAND MÊME</button></div>`;
  document.body.appendChild(el);
}

// ---- Annonces aux lecteurs d'écran ----
document.getElementById('notifs')?.setAttribute('aria-live', 'polite');
document.getElementById('notifs')?.setAttribute('role', 'status');

applyA11y();
renderA11yPanels();
tagClickables();
checkScreenSize();
