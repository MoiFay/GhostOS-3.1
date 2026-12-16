// ================================================================
// INTRUSION ATTEMPT MINI-GAME
// During evidence collection, 30% chance an intrusion fires.
// Win → get the evidence. Lose → evidence gone + lose a random collected one.
// ================================================================
let intrusionTarget = null; // { id, def }

function launchIntrusionMG(evId, evDef) {
  if (isMinigameOpen()) { finalizeCollect(evId, evDef); return; }
  intrusionTarget = { id: evId, def: evDef };
  // Pick one of the existing 3 puzzle types randomly
  const types = ['sequence', 'route', 'decode'];
  const type = types[Math.floor(Math.random() * types.length)];
  const fakeMission = { puzzle: type, tmpl: { genTitle: () => 'CONTRE-MESURE DÉTECTÉE' } };

  document.getElementById('mg-modal').classList.add('on');
  document.getElementById('mg-title').textContent = '🚨 TENTATIVE D\'INTRUSION — DÉFENDEZ VOS DONNÉES';

  // Add intrusion-specific header in body
  // Put intrusion warning in the title bar area, above the puzzle
  const mgBox = document.querySelector('#mg-modal .mg-box');
  if (mgBox && !mgBox.querySelector('.intrusion-banner')) {
    const banner = document.createElement('div');
    banner.className = 'intrusion-banner';
    banner.style.cssText = 'background:rgba(255,0,0,.1);border-bottom:1px solid var(--rd);padding:8px 14px;font-size:13px;color:var(--r);';
    banner.innerHTML = '⚠ <strong>INTRUSION DÉTECTÉE</strong> — Réussissez ou perdez une preuve de votre dossier !';
    mgBox.querySelector('.wh').insertAdjacentElement('afterend', banner);
  }

  AUD.virusAlert();
  trigGlitch(2);

  // Reuse existing puzzle builders with intrusion callbacks
  G._intrusionType = type;
  if (type === 'sequence')  buildSeqPuzzle(fakeMission, true);
  else if (type === 'route') buildRoutePuzzle(fakeMission, true);
  else buildDecodePuzzle(fakeMission, true);
}

function closeMG(success) {
  // Guard — prevent double-call paying reward twice
  if (!document.getElementById('mg-modal')?.classList.contains('on')) return;
  clearInterval(window._mgTimerIv);
  document.getElementById('mg-modal').classList.remove('on');
  document.getElementById('mg-body').innerHTML = '';
  // Clean intrusion banner if present
  document.querySelector('.intrusion-banner')?.remove();

  // Handle intrusion result
  if (intrusionTarget) {
    if (G.gameOver) { intrusionTarget = null; return; }
    if (success) {
      G.stats.intrusionsOk++;
      finalizeCollect(intrusionTarget.id, intrusionTarget.def);
      showNotif('✅ Intrusion repoussée !', 'Preuve sécurisée malgré l\'attaque.', 'lic');
    } else {
      // Don't get the new evidence + lose a random existing one
      G.stats.intrusionsLost++;
      showNotif('💥 DONNÉES PERDUES', 'Intrusion réussie — une preuve effacée de votre dossier !', 'err');
      AUD.lose();
      trigGlitch(4);
      if (G.evidence.length > 0) {
        const lostIdx = Math.floor(Math.random() * G.evidence.length);
        const lost = G.evidence.splice(lostIdx, 1)[0];
        document.getElementById('evid-cnt').textContent = G.evidence.length;
        showNotif('🗑 Preuve effacée', `"${lost.n}" supprimée de votre dossier.`, 'err');
        if (openWins['dossier']) renderDossier('dossier');
      }
    }
    intrusionTarget = null;
    return;
  }

  // Normal mission mini-game result
  const m = G.activeMission;
  if (!m) return;
  if (success) {
    CLOCK.cancel(missionWorkTimer);
    G.stats.missionsOk++;
    addC(m.reward);
    showNotif(`✅ MISSION RÉUSSIE`, `+${m.reward} 💰 — ${m.client.name} vous remercie.`, 'lic');
    AUD.evidence();
    addMail({
      id: 'done_' + m.id,
      from: `${m.client.name.toLowerCase()}@7uP.onion`,
      subject: `[RÉSULTAT] Mission complétée avec succès`,
      unread: true,
      body: `Excellent travail.\n\nLa mission "${m.tmpl.genTitle()}" a été exécutée avec succès.\n\n💰 ${m.reward} crédits ont été virés sur votre compte.\n\n— ${m.client.prefix} ${m.client.name}`
    });
    G.activeMission = null; updateMissionWidget(); schedNextMission();
  } else {
    addStrike(`Mini-jeu échoué : "${m.tmpl.genTitle()}"`);
    G.activeMission = null; updateMissionWidget(); schedNextMission();
  }
  mg = null;
}

