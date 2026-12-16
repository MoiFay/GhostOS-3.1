// ================================================================
// RANDOMIZED EVIDENCE PLACEMENT
// ================================================================

// All page slots that can hold a collectable evidence item
const PAGE_EV_SLOTS = [
  // Corp internal
  'c_fin','c_log','c_mem','c_hr','c_sec','c_exec',
  // Offshore
  'offshore','off_shell','off_acc',
  // Market
  'market','mkt_drug','mkt_lab',
  // Blackmail
  'blk','blk_jud',
  // Shadow
  'shadow','sh_exec','sh_surv','sh_coup','sh_spy',
  // Dark web
  'organ_market','human_traf','victims_db',
  'arms_heavy','arms_buyers',
  // Intel & SPECTR3
  'intel','intel_mole','spectr3','sp3_adv','clients',
  // Forum threads
  'f_leak','f_surv','f_mole_src','f_corp','f_sp3','f_mole',
  // Hidden login pages
  'hidden_accounts','hidden_orders','hidden_targets',
];

// Page slots for inspector source clues
const INSP_EV_SLOTS = ['corp','c_fin','c_hr','offshore','shadow','sh_exec','blk','spectr3','market','c_mem','c_exec','intel_mole','off_acc','blk_jud','sh_surv','sh_spy','f_leak','victims_db'];

// Download file slots that can yield evidence
// (the two heavy decoy archives never hold evidence)
const DL_EV_SLOTS = [
  'corp_report_q3.enc','agent_manifest.bin','logistics_0x4F.dat',
  'offshore_map.tar','shadow_comms.enc','argus_targets.csv',
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function initEvMap() {
  const allIds = shuffle(Object.keys(EV));
  const pageSlots  = shuffle([...PAGE_EV_SLOTS]);
  const inspSlots  = shuffle([...INSP_EV_SLOTS]);
  const dlSlots    = shuffle([...DL_EV_SLOTS]);

  // Distribute: 12 → page slots, 7 → inspector slots, 4 → download slots, rest → pages
  let idx = 0;
  const pageCount  = 12;
  const inspCount  = 7;
  const dlCount    = 4;

  for (let i = 0; i < pageCount && idx < allIds.length; i++, idx++) {
    G.evMap[pageSlots[i]] = allIds[idx];
  }
  for (let i = 0; i < inspCount && idx < allIds.length; i++, idx++) {
    G.inspMap[inspSlots[i]] = allIds[idx];
  }
  for (let i = 0; i < dlCount && idx < allIds.length; i++, idx++) {
    G.dlMap[dlSlots[i]] = allIds[idx];
  }
  // Any remaining evidence: distribute to remaining page slots
  for (let i = pageCount; idx < allIds.length && i < pageSlots.length; i++, idx++) {
    if (!G.evMap[pageSlots[i]]) G.evMap[pageSlots[i]] = allIds[idx];
  }
  // A proof holding login credentials must never sit behind the login it unlocks
  // (or behind another login): swap it with a proof from a normal page.
  const hiddenSlots = ['hidden_accounts','hidden_orders','hidden_targets'];
  hiddenSlots.forEach(slot => {
    if (!LOGIN_CREDENTIALS[G.evMap[slot]]) return;
    const swap = Object.keys(G.evMap).find(p => !hiddenSlots.includes(p) && !LOGIN_CREDENTIALS[G.evMap[p]]);
    if (swap) [G.evMap[slot], G.evMap[swap]] = [G.evMap[swap], G.evMap[slot]];
  });
  // Mark a share of placed evidence as fake/corrupted
  G.fakeEvIds.clear();
  G.verifiedEvIds.clear();
  const allPlaced = [...new Set([...Object.values(G.evMap), ...Object.values(G.inspMap), ...Object.values(G.dlMap)])];
  G.EV_TOTAL = allPlaced.length;
  const tot = document.getElementById('evid-total'); if (tot) tot.textContent = G.EV_TOTAL;
  const fakeCount = Math.round(allPlaced.length * CONFIG.FAKE_RATIO);
  shuffle(allPlaced).slice(0, fakeCount).forEach(id => G.fakeEvIds.add(id));
}

// Subtle visual clues injected on pages with fake evidence
const FAKE_CLUES = [
  // Clue type A: future date
  { type:'date', html: () => {
    const y = 2050 + Math.floor(Math.random()*5);
    const m = String(1+Math.floor(Math.random()*12)).padStart(2,'0');
    const d = String(1+Math.floor(Math.random()*28)).padStart(2,'0');
    return `<div style="background:rgba(80,60,0,.12);border-left:2px solid #776600;padding:5px 8px;margin:6px 0;font-size:13px;color:#998800;">
      📅 Date du document : <strong>${d}/${m}/${y}</strong>
      <span style="font-size:12px;opacity:.7"> — Nous sommes en 2049. Ce document n'existe pas encore.</span>
    </div>`;
  }},
  // Clue type B: content contradicts page title
  { type:'contradict', html: () => `<div style="background:rgba(80,60,0,.12);border-left:2px solid #776600;padding:5px 8px;margin:6px 0;font-size:13px;color:#998800;">
    📄 Extrait du document : <em>"Aucune activité suspecte n'a été détectée sur cette période. Tous les comptes sont conformes."</em>
    <span style="font-size:12px;opacity:.7"> — Contredit directement le titre de la page.</span>
  </div>`},
  { type:'contradict', html: () => `<div style="background:rgba(80,60,0,.12);border-left:2px solid #776600;padding:5px 8px;margin:6px 0;font-size:13px;color:#998800;">
    📄 Conclusion du rapport : <em>"Opération annulée. Aucun transfert effectué. Dossier clos le 01/01/2049."</em>
    <span style="font-size:12px;opacity:.7"> — La page prétend le contraire.</span>
  </div>`},
  // Clue type C: date in future (variant)
  { type:'date', html: () => {
    const y = 2051 + Math.floor(Math.random()*4);
    return `<div style="background:rgba(80,60,0,.12);border-left:2px solid #776600;padding:5px 8px;margin:6px 0;font-size:13px;color:#998800;">
      📅 Établi le : <strong>??/${String(1+Math.floor(Math.random()*12)).padStart(2,'0')}/${y}</strong>
      <span style="font-size:12px;opacity:.7"> — Date impossible : dans le futur.</span>
    </div>`;
  }},
  { type:'contradict', html: () => `<div style="background:rgba(80,60,0,.12);border-left:2px solid #776600;padding:5px 8px;margin:6px 0;font-size:13px;color:#998800;">
    📄 Note interne : <em>"Ce fichier est une copie de démonstration. Les données sont fictives et ne reflètent pas la réalité."</em>
    <span style="font-size:12px;opacity:.7"> — Mention explicite de falsification.</span>
  </div>`},
  { type:'date', html: () => `<div style="background:rgba(80,60,0,.12);border-left:2px solid #776600;padding:5px 8px;margin:6px 0;font-size:13px;color:#998800;">
    📅 Dernière mise à jour : <strong>14/07/2053</strong>
    <span style="font-size:12px;opacity:.7"> — Quatre ans dans le futur. Document antidaté ou falsifié.</span>
  </div>`},
  { type:'contradict', html: () => `<div style="background:rgba(80,60,0,.12);border-left:2px solid #776600;padding:5px 8px;margin:6px 0;font-size:13px;color:#998800;">
    📄 Résumé exécutif : <em>"Enquête interne : aucune fraude constatée. Personnel innocenté. Classement sans suite recommandé."</em>
    <span style="font-size:12px;opacity:.7"> — Ce document blanchit exactement ce que la page accuse.</span>
  </div>`},
  { type:'date', html: () => `<div style="background:rgba(80,60,0,.12);border-left:2px solid #776600;padding:5px 8px;margin:6px 0;font-size:13px;color:#998800;">
    📅 Signé et archivé le : <strong>01/01/2060</strong>
    <span style="font-size:12px;opacity:.7"> — Ce document n'a pas encore été créé.</span>
  </div>`},
];

function getFakeClue(evId) {
  const seed = evId.split('').reduce((a,c)=>a+c.charCodeAt(0),0);
  const clue = FAKE_CLUES[seed % FAKE_CLUES.length];
  return clue.html();
}

// ---- Dynamic collect button for a PAGE ----
function pageEvBtn(pageId) {
  const evId = G.evMap[pageId];
  if (!evId) return '';
  const def = EV[evId]; if (!def) return '';
  if (G.evidence.find(e => e.id === evId)) {
    const isFake = G.fakeEvIds.has(evId);
    const isVerified = G.verifiedEvIds.has(evId);
    const badge = isFake && isVerified ? ' <span style="color:var(--r);font-size:12px">⚠ FALSIFIÉE</span>'
                : isVerified ? ' <span style="color:var(--g);font-size:12px">✓ AUTHENTIQUE</span>'
                : ' <span style="color:var(--td);font-size:12px">? NON VÉRIFIÉE</span>';
    return `<div class="ev-already" data-evslot="${pageId}">🔒 ${def.n} — sécurisée${badge}</div>`;
  }
  const isFake = G.fakeEvIds.has(evId);
  const isVerified = G.verifiedEvIds.has(evId);
  // Clue is only visible if the proof has been analyzed via the verifier
  const clueHtml = (isFake && isVerified)
    ? `<div style="background:rgba(255,0,0,.06);border-left:2px solid var(--rd);padding:6px 8px;margin-bottom:6px;font-size:13px;color:var(--r);border-radius:1px;">⚠ Analyse : ${getFakeClue(evId)}</div>`
    : '';
  const verifiedBadge = isVerified && !isFake
    ? `<div style="font-size:12px;color:var(--g);margin-bottom:6px">🔬 Analyse terminée : <strong>DOCUMENT AUTHENTIQUE</strong></div>`
    : isVerified && isFake
    ? `<div style="font-size:12px;color:var(--r);margin-bottom:6px">🔬 Analyse terminée : <strong>⚠ DOCUMENT FALSIFIÉ</strong></div>`
    : '';
  const canVerify = G.verifierUses > 0 && !isVerified;
  // Button always present — onclick checks state dynamically at click time
  const verifyBtnHtml = isVerified ? '' :
    `<button onclick="G.verifierUses > 0 ? verifyEvidence('${evId}') : (openWin('shop'), showNotif('🔬 Vérificateur requis','Achetez-le en boutique pour ${CONFIG.VERIFIER_PRICE} 💰 — ${CONFIG.VERIFIER_USES} analyses.','warn'))"
      style="padding:8px 10px;background:${canVerify ? 'rgba(0,255,238,.06)' : 'rgba(255,255,255,.02)'};border:1px solid ${canVerify ? 'var(--cy)' : '#333'};color:${canVerify ? 'var(--cy)' : '#555'};font-family:var(--font);font-size:12px;cursor:pointer;border-radius:2px;white-space:nowrap;letter-spacing:1px;"
      id="verify-btn-${evId}">🔬 ${canVerify ? `ANALYSER (${G.verifierUses})` : 'ANALYSER <span style="font-size:11px">(boutique)</span>'}</button>`;
  const collecting = G._collecting.has(evId);
  return `<div data-evslot="${pageId}" style="background:rgba(255,221,0,.04);border:1px solid rgba(255,221,0,.15);padding:10px;border-radius:2px;margin-top:8px;">
    <div style="font-size:11px;color:var(--td);letter-spacing:2px;margin-bottom:5px">📄 DOCUMENT CLASSIFIÉ DÉTECTÉ</div>
    <div style="font-size:13px;color:var(--t);margin-bottom:5px">${def.i} <strong style="color:var(--cy)">${def.n}</strong> <span class="ev-tag" style="margin-left:4px">${def.tag}</span></div>
    ${clueHtml}${verifiedBadge}
    <div style="display:flex;gap:6px;flex-wrap:wrap;">
      ${collecting ? `<button class="ev-collect-btn scanning" style="flex:1;--scan-ms:${CONFIG.COLLECT_SCAN_MS}ms" disabled>EXTRACTION EN COURS…</button>`
                   : `<button class="ev-collect-btn" style="flex:1;" onclick="collectEv('${evId}')">${ico('lock')} SÉCURISER LA PREUVE <span style="opacity:.7;font-weight:400">· +${def.cost}% traçage</span></button>`}
      ${verifyBtnHtml}
    </div>
  </div>`;
}

// ---- evBtn alias kept for legacy calls (uses pageEvBtn logic) ----
function evBtn(evIdOrPageId) {
  // If called with an evId directly (legacy), find which page it's on
  // and show the button — used by pages that don't know their dynamic assignment
  // We treat it as a pageId lookup first, then evId fallback
  if (G.evMap[evIdOrPageId] !== undefined) return pageEvBtn(evIdOrPageId);
  // Legacy: evId passed directly — find if it's assigned somewhere and show button
  const def = EV[evIdOrPageId]; if (!def) return '';
  if (G.evidence.find(e => e.id === evIdOrPageId)) {
    return `<div class="ev-already">✅ ${def.n} — sécurisée dans votre dossier</div>`;
  }
  return `<button class="ev-collect-btn" onclick="collectEv('${evIdOrPageId}')">${ico('lock')} SÉCURISER LA PREUVE <span style="opacity:.7;font-weight:400">· +${def.cost}% traçage</span></button>`;
}

function collectEv(id) {
  const def = EV[id]; if (!def) return;
  if (G.evidence.find(e => e.id === id) || G._collecting.has(id)) return;
  G._collecting.add(id);
  refreshPage();
  const scanSec = CONFIG.COLLECT_SCAN_MS / 1000;

  // Scan animation
  const scanBarId = 'scan-progress-' + id;
  if (!document.getElementById(scanBarId)) {
    const div = document.createElement('div');
    div.id = scanBarId;
    div.style.cssText = 'position:fixed;bottom:60px;left:50%;transform:translateX(-50%);background:rgba(17,24,21,.97);border:1px solid rgba(var(--y-a),.45);border-radius:10px;padding:12px 18px;z-index:9000;font-family:var(--font);font-size:13px;color:var(--y);min-width:320px;text-align:center;box-shadow:var(--shadow);animation:winIn .2s var(--ease);';
    div.innerHTML = `<div style="margin-bottom:8px;letter-spacing:.08em;font-weight:600">${ico('lock')} EXTRACTION EN COURS <span style="color:var(--td);font-weight:400">· ${scanSec}s</span></div><div style="background:rgba(255,255,255,.08);border-radius:3px;height:6px;overflow:hidden"><div id="sbar-${id}" style="height:100%;background:var(--y);border-radius:3px;width:0%;transition:width ${(scanSec-0.2).toFixed(1)}s linear"></div></div>`;
    document.body.appendChild(div);
    setTimeout(() => { const b = document.getElementById('sbar-'+id); if(b) b.style.width='100%'; }, 50);
  }

  CLOCK.after(CONFIG.COLLECT_SCAN_MS, () => {
    G._collecting.delete(id);
    const bar = document.getElementById(scanBarId);
    if (bar) bar.remove();
    if (G.gameOver) return;
    if (G.evidence.find(e => e.id === id)) return;

    // Intrusion attempt — never on top of a mini-game already running
    if (Math.random() < CONFIG.INTRUSION_CHANCE && !isMinigameOpen()) {
      launchIntrusionMG(id, def);
    } else {
      finalizeCollect(id, def);
    }
  });
}

function finalizeCollect(id, def) {
  G.evidence.push(def);
  addT(def.cost);
  addC(def.cost * 8);
  AUD.evidence();
  document.getElementById('evid-cnt').textContent = G.evidence.length;
  showNotif('🔒 Preuve sécurisée !', def.n + ' (+' + def.cost + '% traçage)', 'lic');
  trigGlitch(1);
  checkChains();
  checkSecondaryObj();
  checkNarrativeTwist();
  if (openWins['dossier']) renderDossier('dossier');
  if (G.evidence.length >= G.EVID_NEED)
    showNotif('🎯 DOSSIER PRÊT !', G.evidence.length + '/' + G.EV_TOTAL + ' preuves. Soumettez le dossier !', 'lic');
  refreshPage();
  // Reveal login credentials if this proof contains them
  const _cred = LOGIN_CREDENTIALS[id];
  if (_cred) {
    showNotif('🔐 Credentials trouvés !', `${_cred.user} / ${_cred.pass} — page cachée débloquée`, 'lic');
    addMail({ id:'cred_'+id, from:'system@ghostos.local', subject:`🔐 Credentials extraits — ${def.n}`, unread:true,
      body:`Credentials extraits depuis la preuve "${def.n}" :\n\nIdentifiant : ${_cred.user}\nMot de passe : ${_cred.pass}\n\nPage accessible : ${PAGES[_cred.page]?.url || _cred.page}\n\n— GhostOS System` });
    PAGES[_cred.page] = HIDDEN_PAGES[_cred.page];
  }
  saveGame();
}

function addEv(id) {
  const def = EV[id]; if (!def) return;
  if (G.evidence.find(e => e.id === id)) return;
  G.evidence.push(def);
  const reward = def.cost * 8;
  addC(reward);
  AUD.evidence();
  document.getElementById('evid-cnt').textContent = G.evidence.length;
  showNotif('🔒 Preuve extraite !', def.n + ' ajoutée au dossier.', 'lic');
  trigGlitch(1);
  checkChains();
  checkSecondaryObj();
  checkNarrativeTwist();
  if (openWins['dossier']) renderDossier('dossier');
  if (G.evidence.length >= G.EVID_NEED)
    showNotif('🎯 DOSSIER PRÊT !', G.evidence.length + '/' + G.EV_TOTAL + ' preuves. Soumettez !', 'lic');
}

