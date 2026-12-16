// ================================================================
// SMART VIRUSES — 4 new types
// ================================================================

let activeSmartVirus = null;

function trigSmartVirus() {
  if (G.gameOver || activeSmartVirus) return;
  const types = ['mirror', 'fakeui', 'lag', 'corrupt'];
  const type = types[Math.floor(Math.random() * types.length)];
  activeSmartVirus = type;
  switch(type) {
    case 'mirror':    virusMirror();   break;
    case 'fakeui':    virusFakeUI();   break;
    case 'lag':       virusLag();      break;
    case 'corrupt':   virusCorrupt();  break;
  }
}

function clearSmartVirus() {
  activeSmartVirus = null;
  // Remove fake purge if present
  const fp = document.getElementById('fake-purge');
  if (fp) fp.remove();
  // Remove lag overlay
  G._lagActive = false;
  // Restore dossier if corrupted
  if (G._corruptedDossier) {
    G._corruptedDossier = false;
    if (openWins['dossier']) renderDossier('dossier');
  }
  // Remove mirror windows
  document.querySelectorAll('.mirror-win').forEach(w => w.remove());
}

// 🪟 MIRROR — duplicates open windows with glitchy titles
function virusMirror() {
  showNotif('🪟 VIRUS MIRROR', 'Duplication des fenêtres détectée !', 'err');
  AUD.glitch(); trigGlitch(3);
  const openIds = Object.keys(openWins).filter(id => openWins[id]);
  if (openIds.length === 0) { activeSmartVirus = null; return; }
  openIds.slice(0,2).forEach(id => {
    const orig = document.getElementById('win-' + id);
    if (!orig) return;
    const clone = orig.cloneNode(true);
    clone.id = 'mirror-' + id + '-' + Date.now();
    clone.classList.add('mirror-win');
    clone.style.left = (parseInt(orig.style.left)||100) + 40 + 'px';
    clone.style.top  = (parseInt(orig.style.top)||60)  + 30 + 'px';
    clone.style.filter = 'hue-rotate(120deg) brightness(0.7)';
    clone.style.pointerEvents = 'none';
    clone.style.opacity = '0.7';
    // Glitch title
    const title = clone.querySelector('.win-title');
    if (title) title.textContent = '▓▒░ ' + title.textContent + ' ░▒▓';
    document.getElementById('wins-c').appendChild(clone);
  });
  addT(2);
  // Auto-clear after 30s or on scan
  CLOCK.after(30000, () => { if (activeSmartVirus === 'mirror') clearSmartVirus(); });
}

// 🧠 FAKE UI — replaces purge button with a trap
function virusFakeUI() {
  showNotif('🧠 VIRUS FAKE UI', 'Interface compromise — méfiez-vous des boutons !', 'err');
  AUD.glitch(); trigGlitch(2);
  const realPurge = document.getElementById('purge-w');
  if (!realPurge) { activeSmartVirus = null; return; }
  realPurge.style.display = 'none';
  const fake = document.createElement('div');
  fake.id = 'fake-purge';
  fake.style.cssText = realPurge.style.cssText;
  fake.className = realPurge.className;
  fake.innerHTML = '🧹 PURGE <span style="color:var(--g)">✓</span>';
  fake.style.cssText = 'display:flex;align-items:center;gap:3px;padding:2px 8px;border-radius:2px;border:1px solid var(--gd);font-size:10px;cursor:pointer;';
  fake.onclick = () => {
    // Trap! Increases tracking instead of reducing
    trigGlitch(3);
    addT(4.0);
    AUD.virusAlert();
    showNotif('☠️ PIÈGE !', 'Faux bouton purge — votre traçage augmente !', 'err');
    fake.remove();
    if (realPurge) realPurge.style.display = '';
    clearSmartVirus();
  };
  realPurge.parentNode.insertBefore(fake, realPurge.nextSibling);
  addT(1);
  // Real purge hidden, auto-restore after 45s
  CLOCK.after(45000, () => {
    if (activeSmartVirus === 'fakeui') {
      fake.remove();
      if (realPurge) realPurge.style.display = '';
      clearSmartVirus();
    }
  });
}

// 🐌 LAG — delays all actions by 800ms
function virusLag() {
  showNotif('🐌 VIRUS LAG', 'Processeur compromis — latence élevée !', 'err');
  AUD.glitch(); trigGlitch(2);
  G._lagActive = true;
  addT(1.5);
  // Apply CSS blur + lag indicator in taskbar
  document.body.style.transition = 'filter 0.5s';
  document.body.style.filter = 'blur(0.3px)';
  // Auto-clear after 40s or scan
  let lagSecs = 40;
  const lagIv = setInterval(() => {
    if (G.paused) return;
    lagSecs--;
    if (lagSecs <= 0 || !G._lagActive) {
      clearInterval(lagIv);
      document.body.style.filter = '';
      G._lagActive = false;
      if (activeSmartVirus === 'lag') clearSmartVirus();
    }
  }, 1000);
}

// Patch click handler for lag effect
const _origDocClick = document.onclick;
// Each click is delayed once; the replayed click must pass through
// (before, it was caught again and delayed forever while the virus was active).
let _lagReplay = false;
document.addEventListener('click', (e) => {
  if (_lagReplay) return;
  if (G._lagActive && G.running && !G.gameOver && !G.paused) {
    e.stopImmediatePropagation();
    e.preventDefault();
    const target = e.target;
    setTimeout(() => { _lagReplay = true; try { target.click?.(); } finally { _lagReplay = false; } }, 800);
  }
}, true);

// 🧾 CORRUPT DOSSIER — shuffles/garbles proof display
function virusCorrupt() {
  showNotif('🧾 VIRUS CORRUPT', 'Données du dossier corrompues !', 'err');
  AUD.glitch(); trigGlitch(3);
  G._corruptedDossier = true;
  addT(2);
  if (openWins['dossier']) renderDossier('dossier');
  // Auto-clear after 35s
  CLOCK.after(35000, () => {
    if (activeSmartVirus === 'corrupt') {
      G._corruptedDossier = false;
      clearSmartVirus();
      if (openWins['dossier']) renderDossier('dossier');
      showNotif('✅ Dossier restauré', 'Les données ont été récupérées.', 'lic');
    }
  });
}

