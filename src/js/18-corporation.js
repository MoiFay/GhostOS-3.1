// ================================================================
// THE CORPORATION — ACTIVE ATTACKS
// ================================================================

let corpAttackCount = 0;
const CORP_ATTACKS = ['av_kill','fake_mail','fake_crash'];

function schedCorpAttack() {
  if (G.gameOver) return;
  // First attack after 3-5 min, then every 4-7 min
  const delay = (corpAttackCount === 0 ? 3 : 4) * 60000 + Math.random() * 3 * 60000;
  CLOCK.after(delay, () => {
    if (!G.gameOver) {
      fireCorpAttack();
      schedCorpAttack();
    }
  });
}

function fireCorpAttack() {
  if (G.gameOver) return;
  corpAttackCount++;
  // Weight toward AV kill more often
  const roll = Math.random();
  if (roll < 0.4)      corpKillAV();
  else if (roll < 0.7) corpFakeMail();
  else                 corpFakeCrash();
}

// ── CORP ATTACK 1: Disable AV ───────────────────────────────────
function corpKillAV() {
  if (!G.licActive) return; // Already inactive, pick another
  G.licActive = false;
  G._corpKilledExpiry = G.licExpiry; // Save the expiry time
  updateAVW();
  AUD.licenseExpired();
  trigGlitch(3);
  showNotif('🔴 THE CORPORATION', 'Votre antivirus a été désactivé à distance !', 'err');
  // Add a reactivate button via notif — rendered in updateAVW
  if (openWins['antivirus']) renderAntivirus('antivirus');
}

function reactivateAfterCorpKill() {
  if (!G._corpKilledExpiry) return;
  if (CLOCK.now() > G._corpKilledExpiry) {
    showNotif('❌ Licence expirée', 'Attendez le prochain code PIN de SPECTR3.', 'err');
    G._corpKilledExpiry = null;
    return;
  }
  G.licActive = true;
  G.licExpiry = G._corpKilledExpiry;
  G._corpKilledExpiry = null;
  updateAVW();
  AUD.licenseOk();
  showNotif('✅ Antivirus réactivé', 'Connexion rétablie.', 'lic');
  if (openWins['antivirus']) renderAntivirus('antivirus');
}

// ── CORP ATTACK 2: Fake SPECTR3 mail ───────────────────────────
function corpFakeMail() {
  const fakePin = 'CORP-' + Math.random().toString(36).substring(2,7).toUpperCase();
  const fakeId = 'fake_' + Date.now();
  addMail({
    id: fakeId,
    from: 'sp3ctr3@gh0st.onion', // looks identical
    subject: `[URGENT] Licence AV — Entrez immédiatement`,
    unread: true, urgent: true,
    isFakeMail: true,
    pin: fakePin,
    body: `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nNOUVELLE LICENCE ANTIVIRUS\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nCode PIN :\n\n[ ${fakePin} ]\n\nValidité : immédiate.\n\n⚠ Entrez ce code maintenant.\n\n— SPECTR3`
  });
  showNotif('📧 NOUVEAU CODE AV !', 'PIN reçu — activez l\'antivirus !', 'lic');
  AUD.urgentMail();
  // If player enters this fake pin, it triggers a virus
  G._fakePin = fakePin;
}

// Hook into activateLic to detect fake pin
// activateLic fake pin check is inlined

// ── CORP ATTACK 3: Fake GhostOS crash ──────────────────────────
function corpFakeCrash() {
  trigGlitch(5);
  AUD.lose();
  const overlay = document.createElement('div');
  overlay.id = 'fake-crash';
  overlay.style.cssText = 'position:fixed;inset:0;background:#000011;z-index:99000;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:var(--font);';
  overlay.innerHTML = `
    <div style="font-size:13px;color:#4444ff;letter-spacing:2px;margin-bottom:20px">GHOST OS — KERNEL PANIC</div>
    <div style="color:#fff;font-size:13px;line-height:2;text-align:left;max-width:500px;">
      <div>ERROR: 0xDEAD_B33F :: MEMORY_CORRUPTION</div>
      <div style="color:#888">Dumping kernel state...</div>
      <div style="color:#888">TOR_RELAY: LOST</div>
      <div style="color:#888">IDENTITY_MASK: COMPROMISED</div>
      <div id="fake-crash-progress" style="color:#4444ff;margin-top:12px">Recovering [          ] 0%</div>
    </div>`;
  document.body.appendChild(overlay);
  // Animate recovery
  let pct = 0;
  const iv = setInterval(() => {
    pct += Math.floor(Math.random() * 15) + 5;
    if (pct >= 100) {
      pct = 100;
      clearInterval(iv);
      setTimeout(() => {
        overlay.remove();
        showNotif('✅ Système récupéré', 'GhostOS a redémarré les services critiques.', 'lic');
        AUD.licenseOk();
      }, 600);
    }
    const bar = '█'.repeat(Math.floor(pct/10)) + ' '.repeat(10-Math.floor(pct/10));
    const el = document.getElementById('fake-crash-progress');
    if (el) el.textContent = `Recovering [${bar}] ${pct}%`;
  }, 300);
  setTimeout(() => { if (document.getElementById('fake-crash')) { overlay.remove(); } }, 8000);
}

