// ================================================================
// RACCOURCIS CLAVIER — et leur aide (touche H ou ?)
// ================================================================
const SHORTCUTS = [
  ['Espace', 'Pause / reprendre'],
  ['1 … 5', 'Navigateur · Dossier · Mail · Boutique · Antivirus'],
  ['P', 'Purger le cache TOR'],
  ['C', 'Activer GhostCloak (si installé)'],
  ['Échap', 'Fermer la fenêtre active ou le panneau ouvert'],
  ['Alt + ← / →', 'Page précédente / suivante du navigateur'],
  ['H ou ?', 'Afficher cette aide'],
];
const KEY_APPS = { '1':'browser', '2':'dossier', '3':'mail', '4':'shop', '5':'antivirus' };

function toggleShortcutHelp(force) {
  let el = document.getElementById('kb-help');
  if (!el) {
    el = document.createElement('div');
    el.id = 'kb-help';
    el.onclick = e => { if (e.target === el) toggleShortcutHelp(false); };
    el.innerHTML = `<div class="kb-box"><div class="kb-hdr">RACCOURCIS CLAVIER<span class="wbtn" onclick="toggleShortcutHelp(false)">${ico('x')}</span></div>
      ${SHORTCUTS.map(([k, d]) => `<div class="kb-row"><span class="kb-keys">${k.split(' ').map(p => /^[+…\/ou]+$/.test(p) ? `<i>${p}</i>` : `<kbd>${p}</kbd>`).join(' ')}</span><span>${d}</span></div>`).join('')}
      <div class="kb-foot">Les raccourcis sont ignorés pendant la saisie dans un champ.</div></div>`;
    document.body.appendChild(el);
  }
  const on = force ?? !el.classList.contains('on');
  el.classList.toggle('on', on);
}

function isTyping() { return ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName) || document.activeElement?.isContentEditable; }
function anyModalOpen() { return ['m-modal', 'mg-modal'].some(id => document.getElementById(id)?.classList.contains('on')) || document.getElementById('screamer')?.style.display === 'flex'; }

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    // Du plus « léger » au plus « lourd » : aide, panneaux, menu, puis fenêtre active
    const help = document.getElementById('kb-help');
    if (help?.classList.contains('on')) { toggleShortcutHelp(false); return; }
    if (document.getElementById('a11y-modal')?.classList.contains('on')) { toggleA11yPanel(false); return; }
    const ctx = document.getElementById('ctx'); if (ctx?.classList.contains('on')) { ctx.classList.remove('on'); return; }
    const nh = document.getElementById('notif-hist-panel'); if (nh?.classList.contains('on')) { toggleNotifHistory(); return; }
    const vp = document.getElementById('vol-panel'); if (vp && vp.style.display !== 'none') { vp.style.display = 'none'; return; }
    if (document.getElementById('m-modal')?.classList.contains('on')) { closeMissionModal(); return; }
    if (isTyping()) { document.activeElement.blur(); return; }
    if (!G.running || G.paused || anyModalOpen()) return;
    const w = document.querySelector('.window.focused');
    if (w) closeWin(w.id.replace('win-', ''));
    return;
  }
  if (!G.running || G.gameOver || isTyping() || e.ctrlKey || e.metaKey) return;
  if (e.altKey) {
    if (e.key === 'ArrowLeft' && openWins['browser']) { e.preventDefault(); brBack(); }
    if (e.key === 'ArrowRight' && openWins['browser']) { e.preventDefault(); brFwd(); }
    return;
  }
  if (e.key === 'h' || e.key === 'H' || e.key === '?') { toggleShortcutHelp(); return; }
  if (G.paused || anyModalOpen()) return;
  if (KEY_APPS[e.key]) { openWin(KEY_APPS[e.key]); return; }
  if (e.key === 'p' || e.key === 'P') { purgeCache(); return; }
  if ((e.key === 'c' || e.key === 'C') && G.software.ghostCloak) { activateCloak(); return; }
});
