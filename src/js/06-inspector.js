// ================================================================
// INSPECTOR — fake source viewer with hidden clues
// ================================================================

// Page source definitions — what the "source" shows for each page
const PAGE_SOURCES = {
  home: `&lt;!-- GhostBrowser v2.4 | TOR_RELAY: 0x4FA2 --&gt;\n&lt;html&gt;\n  &lt;head&gt;\n    &lt;meta name="ghost-session" content="enc_0xDEAD9F"&gt;\n  &lt;/head&gt;\n  &lt;body id="newtab"&gt;\n    &lt;!-- index chargé depuis cache local --&gt;\n  &lt;/body&gt;\n&lt;/html&gt;`,

  corp: `&lt;!-- c0rp-1nt3rn4l.onion | auth_bypass: active --&gt;\n&lt;html&gt;\n  &lt;head&gt;\n    &lt;!-- INTERNAL BUILD v7.3 --&gt;\n    &lt;!-- <span class="src-hidden" onclick="inspectFound('corp_src','Identifiant système interne','Trouvé dans la source de c0rp-1nt3rn4l.onion','👁️','TECHNIQUE')">SYSTEM_ID: CORP-INTERNAL-7F3A // ne pas exposer</span> --&gt;\n  &lt;/head&gt;\n  &lt;body&gt;\n    &lt;nav id="corp-nav" data-clearance="3"&gt;\n    &lt;!-- portail v7 - migration prévue Q1 2050 --&gt;\n  &lt;/body&gt;\n&lt;/html&gt;`,

  c_fin: `&lt;!-- finance.corp | chiffrement: AES-256 --&gt;\n&lt;html&gt;\n  &lt;!-- <span class="src-hidden" onclick="inspectFound('fin_src','Clé de chiffrement financière','Trouvée dans la source de /finance','🔑','FINANCES')">CIPHER_KEY: FIN-AES-0x8B4D // rotation prévue 01/2050</span> --&gt;\n  &lt;!-- PROXY_EXIT: <span class="proxy-node" onclick="findProxy('pn_src1')" id="pn-pn_src1" title="📡 Nœud proxy caché dans le source">0xF1N.proxy-exit.7743</span> --&gt;\n  &lt;body&gt;\n    &lt;table id="accounts" data-offshore="true"&gt;\n    &lt;!-- données Q3 exportées vers backup_node_7 --&gt;\n  &lt;/body&gt;\n&lt;/html&gt;`,

  c_hr: `&lt;!-- hr.corp | base RH v3 --&gt;\n&lt;html&gt;\n  &lt;body&gt;\n    &lt;!-- <span class="src-hidden" onclick="inspectFound('hr_src','Liste agents — section cachée','Trouvée dans la source RH','🕵️','PERSONNEL')">AGENT_A006: PHANTOM | ROLE: Directeur Opérations | STATUT: actif // CONFIDENTIEL</span> --&gt;\n    &lt;div id="agent-list" data-access="level-5"&gt;\n    &lt;!-- entrées supprimées lors de l audit Q3 --&gt;\n  &lt;/body&gt;\n&lt;/html&gt;`,

  offshore: `&lt;!-- 0ffsh0r3.onion | relay: 0xBB3F --&gt;\n&lt;html&gt;\n  &lt;head&gt;\n    &lt;meta name="backend" content="node_cayman_primary"&gt;\n    &lt;!-- <span class="src-hidden" onclick="inspectFound('off_src','Serveur backup offshore','Adresse de backup trouvée dans la source','🏦','FINANCES')">BACKUP_NODE: 192.168.44.7:8443 // accès admin: offshore_root:C4YM4N_S3CR3T</span> --&gt;\n    &lt;!-- TOR_NODE: <span class="proxy-node" onclick="findProxy('pn_src2')" id="pn-pn_src2" title="📡 Nœud proxy caché dans le source">onion-relay.C4YM.0xB3F2</span> --&gt;\n  &lt;/head&gt;\n  &lt;body id="offshore-main"&gt;\n  &lt;/body&gt;\n&lt;/html&gt;`,

  shadow: `&lt;!-- sh4d0w.onion | clearnet_proxy: none --&gt;\n&lt;html&gt;\n  &lt;!-- <span class="src-hidden" onclick="inspectFound('shd_src','Token d\'accès shadow network','Token admin trouvé dans la source','🌑','CLASSIFIÉ')">SHADOW_TOKEN: eyJhbGciOiJIUzUxMiJ9.SH4D0W_MASTER_ACCESS // expiration: jamais</span> --&gt;\n  &lt;body&gt;\n    &lt;div id="shadow-hub" data-level="max"&gt;\n    &lt;!-- relais actif depuis 2041 --&gt;\n  &lt;/body&gt;\n&lt;/html&gt;`,

  sh_exec: `&lt;!-- shadow/exec | clearance: ULTRA --&gt;\n&lt;html&gt;\n  &lt;body&gt;\n    &lt;!-- <span class="src-hidden" onclick="inspectFound('exec_src','Signature numérique EXEC-01','Clé de signature trouvée dans la source','☠️','CLASSIFIÉ')">EXEC01_SIGN: 0xDEAD_BEEF_4F2A_C09B // valide pour protocole_fantome.bin</span> --&gt;\n    &lt;!-- EXIT_NODE: <span class="proxy-node" onclick="findProxy('pn_src3')" id="pn-pn_src3" title="📡 Nœud proxy caché dans le source">exec-shadow.0xDEAD.exit</span> --&gt;\n    &lt;section id="elimination-orders"&gt;\n    &lt;!-- version 9.1 — approuvée 2049-11-28 --&gt;\n  &lt;/body&gt;\n&lt;/html&gt;`,

  blk: `&lt;!-- bl4ckm41l.onion | vault v2 --&gt;\n&lt;html&gt;\n  &lt;!-- <span class="src-hidden" onclick="inspectFound('blk_src','Index chantage — non répertorié','Entrée cachée dans la source de bl4ckm41l','🗄️','CHANTAGE')">DOSSIER_48: SUJET=[Président commission européenne] TYPE=financier DATE=2049-09 STATUT=actif</span> --&gt;\n  &lt;body id="blackmail-vault"&gt;\n  &lt;/body&gt;\n&lt;/html&gt;`,

  spectr3: `&lt;!-- sp3ctr3.onion | dead_drop --&gt;\n&lt;html&gt;\n  &lt;body&gt;\n    &lt;!-- message chiffré pour l opérateur --&gt;\n    &lt;!-- <span class="src-hidden" onclick="inspectFound('sp3_src','Identité partielle SPECTR3','Indice d\'identité trouvé dans la source','👤','CLASSIFIÉ')">AUTHOR_HINT: ex-CORP employee | dept=SECURITY | year_left=2047 // ne pas diffuser</span> --&gt;\n    &lt;!-- RELAY: <span class="proxy-node" onclick="findProxy('pn_src4')" id="pn-pn_src4" title="📡 Nœud proxy caché dans le source">spectr3.drop.0x9E4A</span> --&gt;\n  &lt;/body&gt;\n&lt;/html&gt;`,

  market: `&lt;!-- m4rk3t.onion | dark-market v4 --&gt;\n&lt;html&gt;\n  &lt;head&gt;\n    &lt;!-- VENDOR_ID: CORP-ARMORY-0x4A --&gt;\n    &lt;!-- PROXY: <span class="proxy-node" onclick="findProxy('pn_src5')" id="pn-pn_src5" title="📡 Nœud proxy caché dans le source">mkt-relay.0x4A.onion</span> --&gt;\n  &lt;/head&gt;\n  &lt;body id="market-main"&gt;\n    &lt;!-- catalogue généré dynamiquement --&gt;\n  &lt;/body&gt;\n&lt;/html&gt;`,

  c_exec: `&lt;!-- executive.corp | clearance: 5 --&gt;\n&lt;html&gt;\n  &lt;body&gt;\n    &lt;!-- EXEC_RELAY: <span class="proxy-node" onclick="findProxy('pn_src6')" id="pn-pn_src6" title="📡 Nœud proxy caché dans le source">exec-private.0xFF.corp</span> --&gt;\n    &lt;div id="exec-panel" data-ceo="MAMADOUSTAR"&gt;\n    &lt;!-- données personnelles — ultra-confidentiel --&gt;\n  &lt;/body&gt;\n&lt;/html&gt;`,
};

// Evidence collectible via inspector
const INSPECT_EV = {
  corp_src: {id:'corp_src', n:'Identifiant système interne',     i:'👁️', tag:'TECHNIQUE',  d:'SYSTEM_ID de c0rp-1nt3rn4l — trouvé dans le code source.',   cost:3},
  fin_src:  {id:'fin_src',  n:'Clé de chiffrement financière',   i:'🔑', tag:'FINANCES',   d:'Clé AES des comptes offshore — extraite du source HTML.',     cost:4},
  hr_src:   {id:'hr_src',   n:'Agent PHANTOM — section cachée',  i:'🕵️', tag:'PERSONNEL',  d:'Agent A-006 "PHANTOM" dissimulé dans la source RH.',          cost:3},
  off_src:  {id:'off_src',  n:'Serveur backup offshore',         i:'🏦', tag:'FINANCES',   d:'Accès admin au nœud backup Caïmans — trouvé en source.',      cost:4},
  shd_src:  {id:'shd_src',  n:'Token shadow network',            i:'🌑', tag:'CLASSIFIÉ',  d:'Token d\'accès permanent au shadow network.',                  cost:6},
  exec_src: {id:'exec_src', n:'Signature numérique EXEC-01',     i:'☠️', tag:'CLASSIFIÉ',  d:'Clé de signature de l\'exécutif — lien avec protocole Ghost.',cost:6},
  blk_src:  {id:'blk_src',  n:'Dossier chantage #48 — caché',   i:'🗄️', tag:'CHANTAGE',   d:'Président de commission UE — dossier non répertorié publiquement.',cost:4},
  sp3_src:  {id:'sp3_src',  n:'Indice identité SPECTR3',         i:'👤', tag:'CLASSIFIÉ',  d:'SPECTR3 est un ex-employé du département Sécurité (2047).',   cost:3}
};
// Add inspect evidence to main EV map
Object.assign(EV, INSPECT_EV);

function inspectFound(id, name, desc, icon, tag) {
  const ev = EV[id]; if (!ev) return;
  if (G.evidence.find(e => e.id === id)) {
    showNotif('ℹ️ Déjà collecté', 'Cette preuve est déjà dans votre dossier.', 'warn');
    return;
  }
  addEv(id);
  addT(ev.cost);
}

function openInspector() {
  document.getElementById('ctx').classList.remove('on');
  const curPage = G.hist[G.histIdx] || 'home';
  if (!openWins['browser']) { showNotif('ℹ️ Inspecteur','Ouvrez d\'abord le navigateur.','warn'); return; }
  if (!G.inspectedPages.has(curPage)) {
    G.inspectedPages.add(curPage);
    addT(0.74);
  }
  openWin('inspector');
}

function renderInspector(id) {
  const b = document.getElementById('wb-' + id); if (!b) return;
  const curPage = G.hist[G.histIdx] || 'home';
  if (isPageBlocked(curPage)) {
    b.style.cssText = 'flex-direction:column;padding:0;';
    b.innerHTML = `<div class="inspector-source">&lt;!-- ${(PAGES[curPage]?.url || 'ghost://unknown')} --&gt;\n&lt;html&gt;\n  &lt;body&gt;\n    &lt;!-- 403 — contenu chiffré, accès refusé --&gt;\n  &lt;/body&gt;\n&lt;/html&gt;</div>
    <div style="background:#050505;border-top:1px solid var(--b);padding:7px 12px;font-size:12px;color:var(--td);flex-shrink:0;">🔐 Page inaccessible — débloquez-la pour lire son code source.</div>`;
    return;
  }
  const assignedEvId = G.inspMap[curPage]; // What evidence is hidden here this run
  const assignedEv = assignedEvId ? EV[assignedEvId] : null;

  // Build the hidden element if any
  const hiddenEl = assignedEv
    ? `<span class="src-hidden" onclick="inspectorCollect('${assignedEvId}')"
         title="Cliquer pour extraire"
         >${assignedEv.i} ${assignedEv.n.toUpperCase()} // CONFIDENTIEL — ne pas exposer</span>`
    : '';

  // Build source — generic with optional hidden clue injected
  const baseSource = PAGE_SOURCES[curPage] || null;
  let srcHtml;
  if (baseSource) {
    // Replace the static FIRST src-hidden element with dynamic one, or append if none
    if (hiddenEl && !baseSource.includes('src-hidden')) {
      srcHtml = baseSource.replace(
        /(&lt;body[^&]*&gt;)/,
        `$1\n    &lt;!-- CLASSIFIED: ${hiddenEl} --&gt;`
      );
    } else if (hiddenEl) {
      // Replace existing src-hidden span with dynamic one
      srcHtml = baseSource.replace(/<span class="src-hidden"[^<]*<\/span>/, hiddenEl);
    } else {
      // No evidence assigned here this run: legacy clues stay as plain, non-collectable text
      srcHtml = baseSource.replace(/<span class="src-hidden"[^>]*>([^<]*)<\/span>/g, '$1');
    }
  } else {
    // Generic source with possible hidden element
    srcHtml = `<span class="src-comment">&lt;!-- ${(PAGES[curPage]?.url || 'ghost://unknown')} --&gt;</span>
&lt;html&gt;
  &lt;head&gt;
    &lt;meta charset="utf-8"&gt;
    &lt;meta name="ghost-relay" content="0x${Math.floor(Math.random()*65535).toString(16).toUpperCase()}"&gt;
  &lt;/head&gt;
  &lt;body id="${curPage}"&gt;
${hiddenEl ? `    &lt;!-- CLASSIFIED: ${hiddenEl} --&gt;\n` : ''}    &lt;!-- contenu standard --&gt;
  &lt;/body&gt;
&lt;/html&gt;`;
  }

  const alreadyFound = assignedEvId && G.evidence.find(e => e.id === assignedEvId);
  const hint = assignedEv && !alreadyFound
    ? `💡 Un élément <span style="color:var(--y)">surligné en jaune</span> est présent. Cliquez dessus pour l'extraire.`
    : assignedEv && alreadyFound
    ? `✅ Preuve déjà extraite de cette page.`
    : `Aucun élément caché détecté sur cette page.`;

  b.style.cssText = 'flex-direction:column;padding:0;';
  b.innerHTML = `
    <div class="inspector-tabs">
      <div class="itab active">Elements</div>
      <div class="itab" style="color:#444">Console</div>
      <div class="itab" style="color:#444">Network</div>
      <div style="flex:1;"></div>
      <div style="padding:5px 10px;font-size:11px;color:var(--td)">${PAGES[curPage]?.url||'ghost://unknown'}</div>
    </div>
    <div class="inspector-source">${srcHtml}</div>
    <div style="background:#050505;border-top:1px solid var(--b);padding:7px 12px;font-size:12px;color:var(--td);flex-shrink:0;">
      ${hint}
    </div>`;
}

function inspectorCollect(evId) {
  const def = EV[evId]; if (!def) return;
  if (G.evidence.find(e => e.id === evId)) {
    showNotif('ℹ️ Déjà collectée', 'Cette preuve est déjà dans votre dossier.', 'warn');
    return;
  }
  addEv(evId);
  addT(def.cost);
  showNotif('🔍 Preuve extraite du source !', def.n + ' — trouvée dans le code HTML.', 'lic');
  // Refresh inspector to update the element
  if (openWins['inspector']) renderInspector('inspector');
}

