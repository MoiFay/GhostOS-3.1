// ================================================================
// LOCKED PAGES SYSTEM
// Some pages require the Crackeur to be purchased while ON that page
// ================================================================
const LOCKED_PAGES = new Set(); // populated at game start
const LOCKED_PAGE_IDS = ['sh_exec', 'sh_coup', 'c_exec', 'sp3_adv', 'organ_market', 'human_traf'];

function initLockedPages() {
  // Pick 3 random locked pages each run
  const shuffled = shuffle([...LOCKED_PAGE_IDS]);
  shuffled.slice(0, 3).forEach(id => LOCKED_PAGES.add(id));
}


// ================================================================
// PROCEDURAL GENERATION — chains, network status, secondary objective
// ================================================================

const DOMAIN_MAP = {
  'corp':    ['corp','c_fin','c_log','c_mem','c_hr','c_sec','c_exec'],
  'offshore':['offshore','off_shell','off_acc'],
  'market':  ['market','mkt_drug','mkt_lab'],
  'shadow':  ['shadow','sh_exec','sh_surv','sh_coup','sh_spy'],
  'darkweb': ['organ_market','human_traf','victims_db','arms_heavy','arms_buyers'],
  'intel':   ['intel','intel_mole','f_mole','f_mole_src'],
};

const CHAIN_TEMPLATES = [
  { name:'Piste Financière',   ids:['fin','shell','laun','acc'],      bonus:'track',   bonusVal:18, desc:'Suivre l\'argent jusqu\'aux comptes personnels' },
  { name:'Réseau de Trafic',   ids:['drug','drug2','lab','arms'],      bonus:'credits', bonusVal:200, desc:'Documenter toute la chaîne de distribution' },
  { name:'Corruption Totale',  ids:['corp','blk','blk2','mole'],       bonus:'track',   bonusVal:20, desc:'Prouver la corruption du bas en haut' },
  { name:'Programme Fantôme',  ids:['exec','surv','coup','spy'],       bonus:'reveal',  bonusVal:1,  desc:'Exposer les opérations classifiées' },
  { name:'Victimes CORP',      ids:['organs','humtraf','victims','emp'],bonus:'credits',bonusVal:250, desc:'Documenter les crimes contre les personnes' },
  { name:'Identité des Chefs', ids:['acc','exec','proto','sp3_src'],   bonus:'track',   bonusVal:25, desc:'Relier les preuves jusqu\'à MAMADOUSTAR' },
  { name:'Arsenal CORP',       ids:['arms','arms2','arms3'],            bonus:'credits', bonusVal:180, desc:'Cartographier le réseau d\'armement' },
  { name:'Réseau Offshore',    ids:['shell','laun','off_src','acc'],   bonus:'track',   bonusVal:15, desc:'Tracer les sociétés écrans' },
];

const OBJ_TEMPLATES = [
  { id:'obj_organs',  name:'Exposer le trafic d\'organes',    desc:'Collectez au moins 3 preuves liées au trafic humain.',       evTags:['TRAFIC HUMAIN'], minCount:3, reward:'track20' },
  { id:'obj_mamad',   name:'Relier MAMADOUSTAR aux crimes',   desc:'Trouvez les preuves le liant directement aux opérations.',   evIds:['acc','exec','proto'], minCount:2, reward:'credits300' },
  { id:'obj_arms',    name:'Documenter l\'arsenal CORP',      desc:'Collectez les 3 preuves sur le réseau d\'armement.',         evIds:['arms','arms2','arms3'], minCount:3, reward:'track15' },
  { id:'obj_corrupt', name:'Prouver la corruption systémique',desc:'Réunissez 2 preuves de corruption ET 1 de chantage.',        evTags:['CORRUPTION','CHANTAGE'], minCount:3, reward:'credits250' },
  { id:'obj_finance', name:'Tracer les milliards',            desc:'Réunissez 3 preuves financières liées aux comptes offshore.',evTags:['FINANCES'], minCount:3, reward:'credits200' },
  { id:'obj_victims', name:'Honorer Elias, Aurel et Emree',   desc:'Collectez le registre des victimes et 2 autres preuves liées.',evIds:['victims','organs','humtraf'], minCount:2, reward:'track25' },
  { id:'obj_all',     name:'Opération Complète',              desc:'Collectez des preuves de 5 catégories différentes.',         minCategories:5, reward:'credits400' },
  { id:'obj_shadow',  name:'Infiltrer le Shadow Network',     desc:'Collectez 2 preuves depuis le shadow network.',             evIds:['exec','surv','coup','spy','proto'], minCount:2, reward:'track20' },
];

function initProceduralGen() {
  // 1. Proof chains
  G.chains = [];
  shuffle([...CHAIN_TEMPLATES]).slice(0,4).forEach(t => {
    const validIds = t.ids.filter(id => EV[id]);
    if (validIds.length >= 2) G.chains.push({...t, ids:validIds, completed:false});
  });

  // 2. Network statuses
  G.netStatus = {};
  G.offlineMirrors = {};
  const domainKeys = shuffle(Object.keys(DOMAIN_MAP));
  G.netStatus[domainKeys[0]] = 'offline';
  G.netStatus[domainKeys[1]] = 'monitored';
  G.netStatus[domainKeys[2]] = 'secure';
  domainKeys.slice(3).forEach(d => { G.netStatus[d] = 'normal'; });
  G.offlineMirrors[domainKeys[0]] = 'f_leak';

  // 3. Secondary objective
  const obj = OBJ_TEMPLATES[Math.floor(Math.random()*OBJ_TEMPLATES.length)];
  G.secondaryObj = {...obj, done:false};

  // 4. Delayed notifications
  CLOCK.after(6000, () => {
    if (G.gameOver) return;
    const STATUS_NAMES = {corp:'LE CORP',offshore:'OFFSHORE',market:'MARCHÉ',shadow:'SHADOW',darkweb:'DARKWEB',intel:'INTEL'};
    const mon = Object.entries(G.netStatus).find(([,v])=>v==='monitored');
    const sec = Object.entries(G.netStatus).find(([,v])=>v==='secure');
    const off = Object.entries(G.netStatus).find(([,v])=>v==='offline');
    if (mon) showNotif('⚠ RÉSEAU SURVEILLÉ', `"${STATUS_NAMES[mon[0]]||mon[0]}" — traçage ×${CONFIG.NET_MONITORED_MULT} ce run`, 'err');
    if (sec) showNotif('🛡 RÉSEAU SÉCURISÉ',  `"${STATUS_NAMES[sec[0]]||sec[0]}" — traçage ×${CONFIG.NET_SECURE_MULT} ce run`, 'lic');
    if (off) showNotif('🚫 RÉSEAU HORS-LIGNE',`"${STATUS_NAMES[off[0]]||off[0]}" — cherchez le miroir dans le forum`, 'warn');
    showNotif('🎯 OBJECTIF SECONDAIRE', G.secondaryObj.name + ' — voir Dossier', 'warn');
  });
}

function getNetworkMult(pageId) {
  if (!pageId) return 1;
  for (const [domain, pages] of Object.entries(DOMAIN_MAP)) {
    if (pages.includes(pageId)) {
      const st = G.netStatus[domain];
      if (st === 'monitored') return CONFIG.NET_MONITORED_MULT;
      if (st === 'secure')    return CONFIG.NET_SECURE_MULT;
    }
  }
  return 1.0;
}

function isNetworkOffline(pageId) {
  if (!pageId) return null;
  for (const [domain, pages] of Object.entries(DOMAIN_MAP)) {
    if (pages.includes(pageId) && G.netStatus[domain] === 'offline') return domain;
  }
  return null;
}

function checkSecondaryObj() {
  const obj = G.secondaryObj;
  if (!obj || obj.done) return;
  let met = false;
  if (obj.evIds) {
    met = obj.evIds.filter(id => G.evidence.find(e=>e.id===id) && !G.fakeEvIds.has(id)).length >= obj.minCount;
  } else if (obj.evTags) {
    met = G.evidence.filter(e => obj.evTags.includes(e.tag) && !G.fakeEvIds.has(e.id)).length >= obj.minCount;
  } else if (obj.minCategories) {
    met = new Set(G.evidence.filter(e=>!G.fakeEvIds.has(e.id)).map(e=>e.tag)).size >= obj.minCategories;
  }
  if (met) {
    obj.done = true; AUD.win();
    showNotif('🎯 OBJECTIF SECONDAIRE COMPLÉTÉ !', obj.name, 'lic');
    if (obj.reward.startsWith('track')) {
      const amt = parseInt(obj.reward.replace('track',''));
      G.tracking = Math.max(0, G.tracking - amt); updateTrackUI();
      showNotif('📉 Récompense', `-${amt}% traçage`, 'lic');
    } else if (obj.reward.startsWith('credits')) {
      addC(parseInt(obj.reward.replace('credits','')));
    }
    if (openWins['dossier']) renderDossier('dossier');
  }
}

function checkChains() {
  G.chains.forEach(chain => {
    if (chain.completed) return;
    const all = chain.ids.every(id => G.evidence.find(e=>e.id===id) && !G.fakeEvIds.has(id));
    if (all) {
      chain.completed = true; AUD.evidence();
      showNotif(`🔗 Chaîne "${chain.name}" complétée !`, chain.desc, 'lic');
      if (chain.bonus==='track') { G.tracking=Math.max(0,G.tracking-chain.bonusVal); updateTrackUI(); showNotif('📉 Bonus',`-${chain.bonusVal}% traçage`,'lic'); }
      else if (chain.bonus==='credits') addC(chain.bonusVal);
      else if (chain.bonus==='reveal') {
        const uncollected = Object.entries(G.evMap).filter(([p,id])=>!G.evidence.find(e=>e.id===id));
        if (uncollected.length) {
          const [pg,id] = uncollected[Math.floor(Math.random()*uncollected.length)];
          showNotif('💡 Indice révélé', `"${EV[id]?.n}" — page: ${PAGES[pg]?.url||pg}`, 'lic');
        }
      }
      if (openWins['dossier']) renderDossier('dossier');
    }
  });
}

function isPageLocked(pageId) {
  return LOCKED_PAGES.has(pageId) && !G.unlockedPages?.has(pageId);
}

function renderLockedPage(pageId) {
  const pageName = PAGES[pageId]?.url || pageId;
  return `
    <div style="text-align:center;padding:30px 20px;">
      <div style="font-size:36px;margin-bottom:12px">🔐</div>
      <div style="font-size:16px;color:var(--r);font-weight:700;letter-spacing:2px;margin-bottom:8px">ACCÈS REFUSÉ</div>
      <div style="font-size:14px;color:var(--td);margin-bottom:16px;line-height:1.7">
        ${pageName}<br>
        Cette section est protégée par un chiffrement de niveau 5.<br>
        Un <span style="color:var(--y)">Crackeur</span> est requis pour y accéder.
      </div>
      <button onclick="buyCrackeurForPage('${pageId}')"
        style="padding:10px 20px;background:rgba(255,221,0,.08);border:1px solid var(--y);color:var(--y);font-family:var(--font);font-size:14px;cursor:pointer;border-radius:2px;letter-spacing:2px;">
        [ 🔓 ACHETER CRACKEUR — 120 💰 ]
      </button>
      <div style="font-size:12px;color:var(--td);margin-top:10px">Débloque cette page pour toute la partie.</div>
    </div>`;
}

function buyCrackeurForPage(pageId) {
  if (!LOCKED_PAGES.has(pageId)) return;
  if (G.coins < 120) { showNotif('❌ Crédits insuffisants', `Il vous faut 120 crédits. Vous avez ${G.coins}.`, 'err'); return; }
  G.coins -= 120; updateCoins();
  if (!G.unlockedPages) G.unlockedPages = new Set();
  G.unlockedPages.add(pageId);
  LOCKED_PAGES.delete(pageId);
  AUD.licenseOk();
  showNotif('🔓 Accès débloqué', `Page déverrouillée pour toute la partie.`, 'lic');
  trigGlitch(1);
  // Re-render the now-unlocked page
  nav(pageId);
  if (openWins['shop']) renderShop('shop');
}

