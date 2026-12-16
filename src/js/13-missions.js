// ================================================================
// MISSION SYSTEM
// ================================================================
const CLIENTS = [
  {name:'Oralion',   gender:'H', prefix:'M.'},
  {name:'Krakratz',  gender:'H', prefix:'M.'},
  {name:'Pénix',     gender:'H', prefix:'M.'},
  {name:'Doflaa',    gender:'H', prefix:'M.'},
  {name:'MrPills',   gender:'H', prefix:'M.'},
  {name:'Mel',       gender:'F', prefix:'Mme'},
  {name:'Marwan',    gender:'H', prefix:'M.'},
  {name:'Stell',     gender:'F', prefix:'Mme'},
  {name:'ChupaChouks',gender:'H',prefix:'M.'},
  {name:'Jbla',      gender:'H', prefix:'M.'},
];

const MISSION_TEMPLATES = [
  {
    type:'corp_hack',
    genTitle: ()=> `Hacker le serveur de ${rComp()}`,
    genDesc: (c)=> `${c.prefix} ${c.name} a besoin d'accéder aux serveurs internes de ${rComp()}. Il faut contourner leur système de sécurité et extraire les journaux d'accès des 30 derniers jours. Aucune trace ne doit être laissée.`,
    reward:()=> 95 + Math.floor(Math.random()*65),
    puzzle:'sequence',
  },
  {
    type:'spy_spouse',
    genTitle: ()=> `Surveiller les communications d'un conjoint`,
    genDesc: (c)=> `${c.prefix} ${c.name} soupçonne son ${c.gender==='H'?'épouse':'époux'} de le tromper. Il faut intercepter ses messages privés sur les 7 derniers jours et compiler un rapport discret. Aucun contact direct.`,
    reward:()=> 62 + Math.floor(Math.random()*45),
    puzzle:'decode',
  },
  {
    type:'bank_trace',
    genTitle: ()=> `Tracer des virements bancaires suspects`,
    genDesc: (c)=> `${c.prefix} ${c.name} a détecté des mouvements inhabituels sur son compte. Il faut remonter la chaîne de virements jusqu'à l'origine, traverser ${2+Math.floor(Math.random()*3)} comptes intermédiaires. Résultats sous 24h.`,
    reward:()=> 122 + Math.floor(Math.random()*78),
    puzzle:'route',
  },
  {
    type:'recover_data',
    genTitle: ()=> `Récupérer des fichiers effacés`,
    genDesc: (c)=> `${c.prefix} ${c.name} a perdu des fichiers critiques suite à une suppression malveillante. Il faut accéder au serveur distant, bypasser le système de fichiers et restaurer les données avant qu'elles soient écrasées définitivement.`,
    reward:()=> 82 + Math.floor(Math.random()*52),
    puzzle:'sequence',
  },
  {
    type:'doxx',
    genTitle: ()=> `Identifier l'auteur d'un message anonyme`,
    genDesc: (c)=> `${c.prefix} ${c.name} reçoit des messages de menace depuis un compte anonyme. Il faut retrouver l'identité réelle derrière ce profil en traversant plusieurs couches de proxies. Discrétion absolue requise.`,
    reward:()=> 75 + Math.floor(Math.random()*52),
    puzzle:'route',
  },
  {
    type:'leak_docs',
    genTitle: ()=> `Extraire des documents confidentiels`,
    genDesc: (c)=> `${c.prefix} ${c.name} a besoin de preuves dans un dossier juridique. Des documents sont enfermés dans un serveur protégé. Extraction silencieuse, aucune alarme déclenchée, résultats cryptés.`,
    reward:()=> 102 + Math.floor(Math.random()*72),
    puzzle:'decode',
  },
  {
    type:'social_eng',
    genTitle: ()=> `Accéder au compte d'un dirigeant`,
    genDesc: (c)=> `${c.prefix} ${c.name} a besoin d'accéder au compte d'un dirigeant d'entreprise pour valider une théorie. Bypass de l'authentification à deux facteurs requis. Fenêtre d'action : limitée.`,
    reward:()=> 130 + Math.floor(Math.random()*72),
    puzzle:'sequence',
  },
];

const COMPANIES = ['NeoCorp','DataVault SA','Orion Finance','ZephyrTech','MegaLink','NovaSec','AlphaGrid','CipherNet','PrismData','VeloxSys'];
function rComp(){ return COMPANIES[Math.floor(Math.random()*COMPANIES.length)]; }
function rClient(){
  const available = CLIENTS.filter(c => c.name !== G._lastClientName);
  const c = available[Math.floor(Math.random()*available.length)];
  G._lastClientName = c.name;
  return c;
}
function rTemplate(){ return MISSION_TEMPLATES[Math.floor(Math.random()*MISSION_TEMPLATES.length)]; }

// How long the offer email stays open before strike (real seconds)
const MISSION_WORK_TTL   = CONFIG.MISSION_TTL_MS;      // time to launch the hack after receiving
const MISSION_INTERVAL   = CONFIG.MISSION_INTERVAL_MS; // delay before the next mission

let missionNextTimer = null;
let missionWorkTimer  = null;
let missionCountdown  = 0; // remaining ms for current deadline shown in modal

function sendMissionEmail() {
  if (G.gameOver) return;
  if (G.activeMission) return;
  G.missionCount++;
  const client = rClient();
  const tmpl   = rTemplate();
  const reward = tmpl.reward();
  const mid    = 'mission_' + G.missionCount;
  const title  = tmpl.genTitle();
  const desc   = tmpl.genDesc(client);
  // SPECTR3 auto-accepts — mission is immediately active
  const mission = {
    id: mid, client, tmpl, reward,
    puzzle: tmpl.puzzle,
    state: 'active',
    workExpiry: CLOCK.now() + MISSION_WORK_TTL,
  };
  G.activeMission = mission;
  // Mail with a direct "Launch hack" button
  addMail({
    id: mid,
    from: `spectr3@gh0st.onion`,
    subject: `[MISSION TRANSMISE] ${title} — via SPECTR3`,
    unread: true, urgent: true,
    missionId: mid,
    body:
`MISSION TRANSMISE PAR SPECTR3\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nClient : ${client.prefix} ${client.name} (@7uP.onion)\nMission : ${title}\n\n${desc}\n\nRémunération : 💰 ${reward} crédits\n\n⚠ DÉLAI : ${fmtMin(MISSION_WORK_TTL)} pour lancer le hack.\nPassé ce délai = ÉCHEC + STRIKE.\n\n— SPECTR3 (intermédiaire certifié)`
  });
  showNotif(`🎯 MISSION REÇUE`, `${client.prefix} ${client.name} — ${fmtMin(MISSION_WORK_TTL)} pour lancer le hack !`, 'warn');
  AUD.urgentMail();
  updateMissionWidget();
  // Work timer starts immediately
  CLOCK.cancel(missionWorkTimer);
  missionWorkTimer = CLOCK.after(MISSION_WORK_TTL, () => {
    // A hack in progress is not interrupted: its own timer decides
    if (G.activeMission?.id === mid && G.activeMission.state === 'active' && !isMinigameOpen()) {
      addStrike(`Mission expirée (non lancée) : "${title}"`);
      G.activeMission = null;
      updateMissionWidget();
      schedNextMission();
    }
  });
}

// Only one "next mission" timer exists at any time.
function schedNextMission(delay = MISSION_INTERVAL) {
  if (G.gameOver) return;
  CLOCK.cancel(missionNextTimer);
  missionNextTimer = CLOCK.after(delay, () => { if (!G.gameOver) sendMissionEmail(); });
}

function showMissionModal() {
  const m = G.activeMission;
  if (!m) return;
  const modal = document.getElementById('m-modal');
  const body  = document.getElementById('m-modal-body');
  const title = m.tmpl.genTitle();
  const rem   = Math.max(0, m.workExpiry - CLOCK.now());
  const rm    = Math.floor(rem / 60000);
  const rs    = Math.floor((rem % 60000) / 1000);
  document.getElementById('m-modal-title').textContent = '🎯 MISSION — ' + title;
  body.innerHTML = `
    <div class="m-client">CLIENT (via SPECTR3) : ${m.client.prefix} ${m.client.name}</div>
    <div class="m-title">${title}</div>
    <div class="m-desc">${m.tmpl.genDesc(m.client)}</div>
    <div class="m-meta">
      <div>Rémunération : <span class="m-reward-val">💰 ${m.reward} crédits</span></div>
      <div>Type : <span style="color:var(--cy)">${{sequence:'Séquence',route:'Routage réseau',decode:'Décodage'}[m.puzzle]}</span></div>
    </div>
    <div class="m-dl" style="color:${rem<60000?'var(--r)':'var(--o)'}">
      ⏳ Temps restant : <strong id="m-live-cd">${rm}m ${String(rs).padStart(2,'0')}s</strong>
    </div>
    <div class="m-btns">
      <button class="m-accept" onclick="closeMissionModal();if(G.activeMission)launchMinigame(G.activeMission)">[ ▶ LANCER LE HACK ]</button>
      <button class="m-skip" style="font-size:10px;padding:9px 10px;" onclick="closeMissionModal()">Fermer</button>
    </div>`;
  modal.classList.add('on');
  // Live countdown in modal
  clearInterval(window._mCountdownIv);
  window._mCountdownIv = setInterval(() => {
    const r2  = Math.max(0, m.workExpiry - CLOCK.now());
    const el  = document.getElementById('m-live-cd');
    if (el) el.textContent = Math.floor(r2/60000) + 'm ' + String(Math.floor((r2%60000)/1000)).padStart(2,'0') + 's';
    if (r2 <= 0) { clearInterval(window._mCountdownIv); closeMissionModal(); }
  }, 500);
}

function closeMissionModal() {
  clearInterval(window._mCountdownIv);
  document.getElementById('m-modal').classList.remove('on');
}

function skipMission() { closeMissionModal(); } // kept for X button only

function acceptMission() { /* no longer used — auto-accept */ }

function updateMissionWidget() {
  const w = document.getElementById('mission-w');
  const l = document.getElementById('mission-lbl');
  if (!w || !l) return;
  if (!G.activeMission) { w.className = ''; return; }
  const m = G.activeMission;
  w.className = 'on';
  const rem = Math.max(0, m.workExpiry - CLOCK.now());
  const rm  = Math.floor(rem / 60000);
  const rs  = Math.floor((rem % 60000) / 1000);
  const timeStr = `${rm}:${String(rs).padStart(2,'0')}`;
  if (rem < 60000) w.classList.add('urgent'); else w.classList.remove('urgent');
  l.innerHTML = `▶ LANCER HACK — ${m.client.name} <span style="font-size:9px;opacity:.8">(${timeStr})</span>`;
  w.onclick = () => { const cur = G.activeMission; if (cur) launchMinigame(cur); else showMissionModal(); };
}

// Keep the mission widget countdown live
setInterval(() => {
  if (G.running && !G.gameOver && G.activeMission) updateMissionWidget();
}, 1000);

// ================================================================
// STRIKES SYSTEM
// ================================================================
function addStrike(reason) {
  G.strikes++;
  updateStrikeWidget();
  showNotif(`⚠ STRIKE ${G.strikes}/${G.MAX_STRIKES} !`, reason, 'err');
  AUD.virusAlert();
  trigGlitch(3);
  if (G.strikes >= G.MAX_STRIKES) {
    setTimeout(() => showLose('VIRÉ', `Vous avez accumulé ${G.MAX_STRIKES} échecs.\nVos clients ont perdu confiance.\nVous êtes renvoyé de l'opération.\n\nRaison du dernier échec :\n${reason}`), 600);
  }
}

function updateStrikeWidget() {
  const w = document.getElementById('strikes-w');
  if (!w) return;
  for (let i = 0; i < 3; i++) {
    const d = document.getElementById('sdot' + i);
    if (d) d.className = 'sdot' + (i < G.strikes ? ' hit' : '');
  }
  if (G.strikes === 0) { w.className = ''; w.style.color='#666'; w.style.borderColor='#333'; }
  else if (G.strikes === 1) { w.className = 'active'; }
  else if (G.strikes >= 2) { w.className = 'danger'; }
}

