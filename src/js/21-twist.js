// ================================================================
// NARRATIVE TWIST — fires at ~70% tracking
// ================================================================
let twistTriggered = false;

function checkNarrativeTwist() {
  if (twistTriggered || G.gameOver) return;
  // Fire when the player is 1 authentic proof away from what the dossier needs
  // (capped by the authentic proofs that actually exist this run)
  const realProofs = G.evidence.filter(e => !G.fakeEvIds.has(e.id)).length;
  const realTotal = G.EV_TOTAL - G.fakeEvIds.size;
  if (realProofs < Math.min(G.EVID_NEED, realTotal) - 1) return;
  twistTriggered = true;
  CLOCK.after(500, () => {
    if (G.gameOver) return;
    // Dramatic glitch sequence
    trigGlitch(5);
    AUD.virusAlert();
    setTimeout(() => {
      addMail({
        id: 'twist_msg',
        from: 'RÉEL_SPECTR3@gh0st.onion',
        subject: '⚠ VÉRITÉ — LISEZ IMMÉDIATEMENT',
        unread: true, urgent: true,
        body: `OPÉRATEUR — ARRÊTEZ.\n\nJe suis le vrai SPECTR3.\nCelui qui vous a contacté depuis le début n'est pas moi.\n\nC'est une IA de THE CORPORATION.\nElle vous a manipulé pour collecter des preuves...\nqui INNOCENTENT MAMADOUSTAR.\n\nChaque "preuve" que vous avez sécurisée a été\nalterée pour blanchir les crimes réels.\n\nPire : vos actions ont permis à la CORP\nde localiser 14 vrais témoins.\nElias, Aurel et Emree ne sont pas vos clients.\nCe sont des appâts.\n\nVous avez été utilisé.\n\nSi vous soumettez ce dossier,\nla CORPORATION est blanchie.\nLes vrais criminels disparaissent.\n\nLa seule façon de tout arrêter :\nTrouvez le fichier PROTOCOL_OMEGA\nsur sp3ctr3.onion/advanced\nAvant que le compteur Ω (barre des tâches) atteigne 0.\nVous avez ${fmtMin(CONFIG.OMEGA_WINDOW_MS)}.\n\nSans OMEGA, ils pourront contester tout votre dossier.\n\n— Le vrai SPECTR3`
      });
      AUD.urgentMail();
      showNotif('🔴 MESSAGE URGENT', 'RÉEL_SPECTR3 vous a contacté — LISEZ MAINTENANT', 'err');
      startOmega();
    }, 1500);
  });
}

// ---- PROTOCOL_OMEGA: the follow-up of the twist ----
let omegaTick = null;
function startOmega(){
  if (G.omegaDeadline || G.gameOver) return;
  G.omegaDeadline = CLOCK.now() + CONFIG.OMEGA_WINDOW_MS;
  let w = document.getElementById('omega-w');
  if (!w) {
    w = document.createElement('div');
    w.id = 'omega-w';
    w.title = 'PROTOCOL_OMEGA — sp3ctr3.onion/advanced';
    w.style.cssText = 'display:flex;align-items:center;gap:3px;padding:2px 8px;border-radius:2px;border:1px solid var(--r);color:var(--r);font-size:12px;cursor:pointer;white-space:nowrap;animation:avBlink 1s infinite;';
    w.onclick = () => nav('sp3_adv');
    document.getElementById('tb-right')?.prepend(w);
  }
  updateOmegaWidget();
  omegaTick = CLOCK.every(1000, updateOmegaWidget);
}
function updateOmegaWidget(){
  const w = document.getElementById('omega-w'); if (!w) return;
  if (G.omegaFound) { w.textContent = 'Ω SÉCURISÉ'; w.style.color = w.style.borderColor = 'var(--g)'; w.style.animation = ''; CLOCK.cancel(omegaTick); return; }
  const rem = Math.max(0, G.omegaDeadline - CLOCK.now());
  if (rem <= 0 && !G.omegaExpired) {
    G.omegaExpired = true;
    CLOCK.cancel(omegaTick);
    w.textContent = 'Ω EFFACÉ'; w.style.animation = ''; w.style.opacity = '.6';
    trigGlitch(3); AUD.licenseExpired();
    showNotif('Ω PROTOCOL_OMEGA effacé', 'Trop tard. Le dossier reste soumettable, mais sera contestable.', 'err');
    refreshPage();
    return;
  }
  if (!G.omegaExpired) w.textContent = `Ω ${Math.floor(rem/60000)}:${String(Math.floor(rem%60000/1000)).padStart(2,'0')}`;
}
function omegaBlockHtml(){
  if (!G.omegaDeadline) return '';
  if (G.omegaFound) return `<div class="ps"><div class="ev-already">Ω PROTOCOL_OMEGA — sécurisé. Soumettez le dossier.</div></div>`;
  if (G.omegaExpired) return `<div class="ps"><div class="ptx" style="color:var(--r)">Ω PROTOCOL_OMEGA — fichier effacé par THE CORPORATION.</div></div>`;
  if (G._omegaGrabbing) return `<div class="ps"><button class="ev-collect-btn" disabled style="opacity:.5;cursor:wait">[ ⏳ EXTRACTION DE PROTOCOL_OMEGA... ]</button></div>`;
  return `<div class="ps" style="border-color:var(--r)"><div style="font-size:12px;color:var(--r);letter-spacing:2px;margin-bottom:6px">Ω FICHIER DÉTECTÉ — PROTOCOL_OMEGA.bin</div>
    <div class="ptx" style="margin-bottom:8px">Preuve de la manipulation par l'IA de THE CORPORATION. Extraction longue, traçage élevé.</div>
    <button class="ev-collect-btn" onclick="grabOmega()">[ Ω EXTRAIRE PROTOCOL_OMEGA — +6% TRAÇAGE ]</button></div>`;
}
function grabOmega(){
  if (!G.omegaDeadline || G.omegaFound || G.omegaExpired || G._omegaGrabbing || G.gameOver) return;
  if (G.hist[G.histIdx] !== 'sp3_adv') return;
  G._omegaGrabbing = true;
  refreshPage();
  AUD.scan(); trigGlitch(2);
  showNotif('Ω Extraction en cours', 'Ne quittez pas... 8 secondes.', 'warn');
  CLOCK.after(8000, () => {
    G._omegaGrabbing = false;
    if (G.gameOver || G.omegaExpired) { refreshPage(); return; }
    G.omegaFound = true;
    addT(6);
    AUD.evidence(); trigGlitch(3);
    updateOmegaWidget();
    showNotif('Ω PROTOCOL_OMEGA SÉCURISÉ', 'Soumettez le dossier pour révéler la vérité.', 'lic');
    addMail({ id:'omega_ok', from:'RÉEL_SPECTR3@gh0st.onion', subject:'Ω Vous l\'avez. Soumettez maintenant.', unread:true,
      body:`PROTOCOL_OMEGA est entre vos mains.\n\nIl prouve que l'IA a falsifié une partie des preuves\net permet aux autorités de séparer le vrai du faux.\n\nSoumettez le dossier. Maintenant.\n\n— Le vrai SPECTR3` });
    refreshPage();
    if (openWins['dossier']) renderDossier('dossier');
  });
}

