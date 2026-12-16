// ================================================================
// GAME STATE
// ================================================================
const G = {
  startMs:0, totalIGSec:CONFIG.GAME_IG_SEC, running:false, gameOver:false,
  coins:0, tracking:0, trackMult:1.0,
  software:{ vpn:false, traceblock:false, purgeTurbo:false, ghostCloak:false },
  cloakActive:false, cloakExpiry:0, cloakCooldown:0,
  evidence:[], EVID_NEED:CONFIG.EVID_NEED,
  fakeEvIds: new Set(),       // evIds that are fake this run
  verifiedEvIds: new Set(),   // evIds the player has verified as authentic
  verifierUses: 0,            // remaining uses of the Vérificateur tool
  // ── Procedural generation ──
  chains: [],          // [{name, ids:[], bonus, bonusVal, completed}]
  netStatus: {},       // {domainKey: 'normal'|'monitored'|'offline'|'secure'}
  offlineMirrors: {}, // {domainKey: pageId}
  secondaryObj: null, // {id, name, desc, evIds:[], reward, done}
  _lastClientName: '',
  _corpKilledExpiry: null,
  _renderNetMult: 1.0,
  _clogTrapped: false,  // one-shot trap on c_log page
  paused: false,
  pausedMs: 0,       // total accumulated pause time
  _pauseStartMs: 0,  // timestamp when pause began
  _fakePin: null,          // fake PIN from CORP mail
  _lagActive: false,       // lag virus active
  _corruptedDossier: false, // corrupt dossier virus active
  proxies: new Set(), PROXY_TOTAL:20,
  purgeCooldown:0, PURGE_DELAY:CONFIG.PURGE_DELAY_MS, PURGE_AMOUNT:CONFIG.PURGE_AMOUNT,
  licPin:null, licExpiry:0, licActive:false,
  pendingLics:[],
  firstLicSentMs:0,
  virusActive:false, virusIv:null, virusPct:0,
  silentVirus:false, silentVirusMult:1.0,
  downloads: new Set(),
  inspectedPages: new Set(),
  mails:[], mailRead:{},
  licCount:0,
  hist:['home'], histIdx:0,
  // Randomized evidence placement
  evMap:{}, inspMap:{}, dlMap:{},
  // Mission system
  activeMission: null,    // current mission object or null
  missionCount: 0,
  strikes: 0,             // 0-3, 3 = game over
  MAX_STRIKES: CONFIG.MAX_STRIKES,
  // Twist / PROTOCOL_OMEGA
  omegaDeadline: 0, omegaFound: false, omegaExpired: false,
  EV_TOTAL: 0,              // set by initEvMap
  _collecting: new Set(),   // proofs currently being extracted
  _verifying: false,
  _silentRender: false,     // true while a page is refreshed (no tracking, no events)
  difficulty: 'normal',
  // Statistiques de la partie (écran de fin)
  stats: { maxTrack:0, missionsOk:0, missionsFail:0, intrusionsOk:0, intrusionsLost:0, purges:0, earned:0 },
};

// ================================================================
// 18 EVIDENCE DEFINITIONS  (cost = tracking % added on collection)
// ================================================================
const EV = {
  fin:   {id:'fin',   n:'Fraude financière',         i:'💰', tag:'FINANCES',     d:'847M€ détournés via 3 comptes offshore aux Caïmans.',          cost:4},
  drug:  {id:'drug',  n:'Trafic de stupéfiants',     i:'💊', tag:'TRAFIC',       d:'Manifestes de transport de 2.4 tonnes de substances.',         cost:4},
  corp:  {id:'corp',  n:'Mémo de corruption',        i:'📝', tag:'CORRUPTION',   d:'Instructions directes pour corrompre des fonctionnaires.',      cost:4},
  emp:   {id:'emp',   n:'Dossiers criminels agents', i:'👤', tag:'PERSONNEL',    d:'Activités criminelles des agents de THE CORPORATION.',          cost:3},
  shell: {id:'shell', n:'Réseau sociétés écrans',    i:'🏢', tag:'FINANCES',     d:'17 sociétés écrans en Europe pour blanchir des fonds.',         cost:4},
  laun:  {id:'laun',  n:'Schéma de blanchiment',     i:'🏦', tag:'FINANCES',     d:'1.247Md€ blanchis via des holdings offshore en 2049.',          cost:4},
  arms:  {id:'arms',  n:'Trafic d\'armes',           i:'⚔️', tag:'ARMEMENT',     d:'340 armes livrées à des groupes terroristes identifiés.',       cost:6},
  drug2: {id:'drug2', n:'Réseau de distribution',    i:'🌐', tag:'TRAFIC',       d:'Carte complète du réseau de distribution en Europe.',            cost:5},
  blk:   {id:'blk',   n:'Chantage — politiques',     i:'📁', tag:'CHANTAGE',     d:'Dossiers compromettants sur 3 ministres européens.',            cost:4},
  blk2:  {id:'blk2',  n:'Chantage — judiciaire',     i:'⚖️', tag:'CHANTAGE',     d:'2 procureurs sous pression directe de THE CORPORATION.',       cost:4},
  exec:  {id:'exec',  n:'Ordres d\'élimination',     i:'☠️', tag:'CLASSIFIÉ',    d:'Protocole Ghost : 23 cibles à neutraliser physiquement.',       cost:8},
  surv:  {id:'surv',  n:'Programme de surveillance', i:'👁️', tag:'SURVEILLANCE', d:'Réseau d\'espionnage ciblant 847 citoyens et journalistes.',    cost:6},
  coup:  {id:'coup',  n:'Plan de déstabilisation',   i:'💥', tag:'CLASSIFIÉ',    d:'Plan de coup d\'État préparé dans 2 pays européens.',           cost:8},
  acc:   {id:'acc',   n:'Comptes secrets dirigeants',i:'🔐', tag:'FINANCES',     d:'Comptes personnels des 5 exécutifs contenant 340M€ chacun.',    cost:5},
  lab:   {id:'lab',   n:'Laboratoire clandestin',    i:'🧪', tag:'TRAFIC',       d:'Site de production de substances de classe A en Belgique.',    cost:5},
  spy:   {id:'spy',   n:'Réseau d\'espions actifs',  i:'🕵️', tag:'SURVEILLANCE', d:'14 espions infiltrés dans des gouvernements européens.',        cost:7},
  mole:  {id:'mole',  n:'Taupe gouvernementale',     i:'🎭', tag:'CORRUPTION',   d:'Un ministre directement rémunéré par THE CORPORATION.',        cost:7},
  proto: {id:'proto', n:'Protocole d\'activation',   i:'💾', tag:'CLASSIFIÉ',    d:'Code d\'activation du protocole de purge totale des preuves.',  cost:9}
};

