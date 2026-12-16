// ================================================================
// TUTORIEL — guide les premières minutes, étape par étape
// ================================================================
// Chaque étape se valide toute seule quand le joueur a fait l'action.
// Affiché à la première partie ; rejouable depuis le menu clic droit.
const TUTO_KEY = 'ghostos.tutoDone';
const TUTO_STEPS = [
  { title: 'Lisez le mail urgent', target: '#tb-mail-anchor',
    text: () => `SPECTR3 vous a écrit. Ouvrez <b>Mail</b> (icône du bureau ou touche <kbd>3</kbd>) et lisez son message.`,
    done: () => Object.keys(G.mailRead).length > 0 },
  { title: 'Activez l\'antivirus', target: '#av-w',
    text: () => G.pendingLics.length
      ? `Un code PIN est arrivé par mail. Cliquez <b>Copier dans l'antivirus</b>, puis <b>Activer</b>. Sans licence, un virus peut tout effacer.`
      : `SPECTR3 envoie un code PIN par mail dans moins d'une minute. Gardez un œil sur la boîte de réception.`,
    done: () => G.licActive },
  { title: 'Sécurisez une première preuve', target: '#evid-w',
    text: () => `Dans le <b>Navigateur</b> (touche <kbd>1</kbd>), explorez les sites du darknet. Sur une page avec un document, cliquez <b>Sécuriser la preuve</b>. Chaque collecte fait monter le traçage.`,
    done: () => G.evidence.length > 0 },
  { title: 'Gardez le traçage sous contrôle', target: '#track-w',
    text: () => `À 100 %, vous êtes localisé. Faites-le baisser avec la <b>purge</b> (touche <kbd>P</kbd>) et les <span style="color:var(--cy)">nœuds proxy cyan</span> cachés dans les pages.`,
    done: () => G.tracking < (G._tutoTrack ?? 0) || G.proxies.size > 0, ack: true },
  { title: 'Ouvrez votre dossier', target: '#evid-w',
    text: () => `Le <b>Dossier</b> (touche <kbd>2</kbd>) liste vos preuves. Il en faut ${G.EVID_NEED} pour le transmettre — et attention aux fausses : achetez le <b>Vérificateur</b> en boutique.`,
    done: () => !!openWins['dossier'], ack: true },
];
const TUTO = { i: -1, iv: null };

function startTutorial(force = false) {
  if (!force) { try { if (localStorage.getItem(TUTO_KEY)) return; } catch (e) {} }
  document.getElementById('ctx')?.classList.remove('on');
  TUTO.i = -1; clearInterval(TUTO.iv);
  let card = document.getElementById('tuto');
  if (!card) { card = document.createElement('div'); card.id = 'tuto'; document.body.appendChild(card); }
  nextTutoStep();
  TUTO.iv = setInterval(tickTutorial, 500);
}
function nextTutoStep() {
  document.querySelectorAll('.tuto-target').forEach(e => e.classList.remove('tuto-target'));
  TUTO.i++;
  // Les étapes déjà réalisées sont sautées
  while (TUTO.i < TUTO_STEPS.length && !TUTO_STEPS[TUTO.i].ack && TUTO_STEPS[TUTO.i].done()) TUTO.i++;
  if (TUTO.i >= TUTO_STEPS.length) { endTutorial(true); return; }
  G._tutoTrack = G.tracking;
  renderTutorial();
}
function renderTutorial() {
  const s = TUTO_STEPS[TUTO.i], card = document.getElementById('tuto');
  if (!s || !card) return;
  const n = TUTO_STEPS.length;
  card.innerHTML = `<div class="tuto-top"><span class="tuto-step">TUTORIEL · ${TUTO.i + 1}/${n}</span><span class="tuto-skip" onclick="endTutorial(false)">Passer</span></div>
    <div class="tuto-title">${s.title}</div><div class="tuto-text">${s.text()}</div>
    <div class="tuto-dots">${TUTO_STEPS.map((_, k) => `<i class="${k < TUTO.i ? 'ok' : k === TUTO.i ? 'cur' : ''}"></i>`).join('')}</div>
    ${s.ack ? `<button class="tuto-next" onclick="nextTutoStep()">${TUTO.i === n - 1 ? 'Terminer' : 'Compris'} ${ico('arrow-right')}</button>` : ''}`;
  card._text = s.text();
  card.classList.add('on');
  const tgt = s.target === '#tb-mail-anchor' ? document.querySelector('.dicon[ondblclick*="mail"]') : document.querySelector(s.target);
  tgt?.classList.add('tuto-target');
}
function tickTutorial() {
  if (TUTO.i < 0 || G.gameOver) { if (G.gameOver) endTutorial(false); return; }
  const s = TUTO_STEPS[TUTO.i];
  if (s.done()) { AUD.licenseOk?.(); nextTutoStep(); return; }
  // Texte dynamique (ex. le PIN est arrivé entre-temps)
  if (document.getElementById('tuto')?._text !== s.text()) renderTutorial();
}
function endTutorial(completed) {
  clearInterval(TUTO.iv); TUTO.i = -1;
  try { localStorage.setItem(TUTO_KEY, '1'); } catch (e) {}
  document.querySelectorAll('.tuto-target').forEach(e => e.classList.remove('tuto-target'));
  const card = document.getElementById('tuto');
  if (card) { card.classList.remove('on'); setTimeout(() => card.remove(), 300); }
  if (completed) showNotif('✅ Tutoriel terminé', 'Raccourcis clavier : touche H à tout moment.', 'lic');
}
// Démarre quelques secondes après l'arrivée sur le bureau
const _tutoWait = setInterval(() => {
  if (G.running) { clearInterval(_tutoWait); setTimeout(() => { if (!G.gameOver) startTutorial(); }, 3000); }
}, 500);
