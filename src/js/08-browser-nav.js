// ================================================================
// BROWSER NAVIGATION (continued)
// ================================================================
// A page the player cannot read yet (login, offline network, crypto lock)
function isPageBlocked(id){
  if (_loginProtectedPages.has(id) && !G.unlockedPages?.has(id)) return true;
  const off = isNetworkOffline(id);
  if (off && !G.unlockedPages?.has('net_'+off)) return true;
  return isPageLocked(id);
}

// Page HTML + the extras every page may need this run
function buildPageHtml(id, pg){
  let html = siteBarHtml(id, pg) + (pg.render ? pg.render() : '');
  // Evidence placed on a page whose template has no collect slot: append it
  if (G.evMap[id] && !html.includes('data-evslot')) html += `<div class="ps">${pageEvBtn(id)}</div>`;
  // The forum leak hosts the mirror links of offline networks
  if (id === 'f_leak') html += mirrorLinksHtml();
  // PROTOCOL_OMEGA, after the twist
  if (id === 'sp3_adv') html += omegaBlockHtml();
  return html;
}

// Re-draw the current page after a state change (collect, analysis, purchase...)
// without charging the visit again and without random events.
function refreshPage(){
  const id = G.hist[G.histIdx];
  const cnt = document.getElementById('br-cnt');
  if (!id || !cnt || !openWins['browser']) return;
  if (isPageBlocked(id)) { renderPage(id, true); return; }
  const pg = PAGES[id] || PAGES['404'];
  const scroll = cnt.scrollTop;
  G._silentRender = true;
  try { cnt.innerHTML = buildPageHtml(id, pg); } finally { G._silentRender = false; }
  cnt.scrollTop = scroll;
}

let _renderToken = 0;
function renderPage(id, isRefresh = false){
  if (!isRefresh) AUD.navigate();
  const token = ++_renderToken;
  // Login-protected pages check
  if (_loginProtectedPages.has(id) && !G.unlockedPages?.has(id)) {
    G._curNetMult = 1;
    const cnt = document.getElementById('br-cnt');
    const urlEl = document.getElementById('br-url');
    if (urlEl && PAGES[id]) urlEl.value = PAGES[id].url || id;
    if (cnt) cnt.innerHTML = blockedCard({ icon:'lock', tone:'g', title:'AUTHENTIFICATION REQUISE',
      body:`Cette page nécessite des identifiants.<br>Ils se trouvent dans vos <span style="color:var(--y)">preuves collectées</span>.`,
      action:`<button class="blk-btn" onclick="showLoginModal('${id}')">${ico('lock')} SE CONNECTER</button>`,
      foot: PAGES[id]?.url || id });
    return;
  }
  // Apply network tracking multiplier for this page
  G._curNetMult = getNetworkMult(id);
  // Check if page is in offline network
  const offDomain = isNetworkOffline(id);
  if (offDomain && !(G.unlockedPages?.has('net_'+offDomain))) {
    const cnt = document.getElementById('br-cnt');
    if (cnt) cnt.innerHTML = blockedCard({ icon:'antenna', tone:'r', title:'RÉSEAU HORS-LIGNE',
      body:`Ce réseau est inaccessible pour cette partie.<br>Un <span style="color:var(--y)">lien miroir</span> circule sur le forum darknet.`,
      action:`<button class="blk-btn" onclick="nav('f_leak')">${ico('arrow-right')} OUVRIR LE FORUM</button>`,
      foot:'Réseau : ' + offDomain.toUpperCase() });
    const urlEl = document.getElementById('br-url');
    if (urlEl && PAGES[id]) urlEl.value = PAGES[id].url || id;
    return;
  }
  // Check if page is locked
  if (isPageLocked(id)) {
    const cnt = document.getElementById('br-cnt');
    if (cnt) cnt.innerHTML = renderLockedPage(id);
    const urlEl = document.getElementById('br-url');
    if (urlEl && PAGES[id]) urlEl.value = PAGES[id].url || id;
    return;
  }
  const pg=PAGES[id]||PAGES['404'];
  const url=document.getElementById('br-url');if(url)url.value=pg.url||'ghost://unknown';
  const cnt=document.getElementById('br-cnt');if(!cnt)return;
  cnt.innerHTML=`<div class="page-loading"><div class="pl-spin"></div>Connexion à ${(pg.url||'').split('/')[0]}…<span>routage TOR · 3 relais</span></div>`;
  // Apply network mult to this page's tracking costs
  const _pageMult = G._curNetMult || 1.0;
  G._renderNetMult = _pageMult; // pages read this during their render
  setTimeout(()=>{
    if (token !== _renderToken) return; // the player already went elsewhere
    try { cnt.innerHTML = buildPageHtml(id, pg); } finally { G._renderNetMult = 1.0; }
    if(openWins['dossier'])renderDossier('dossier');
  },120+Math.random()*200);
}

// ---- Offline networks: mirror links on the forum leak ----
const DOMAIN_LABELS = {corp:'c0rp-1nt3rn4l.onion',offshore:'0ffsh0r3.onion',market:'m4rk3t.onion',shadow:'sh4d0w.onion',darkweb:'darkweb (0rg4n / h-tr4d3 / 4rm5)',intel:'1nt3l.onion'};
function mirrorLinksHtml(){
  const off = Object.entries(G.netStatus).filter(([d,s]) => s==='offline');
  if (!off.length) return '';
  return `<div class="ps"><div style="font-size:12px;color:var(--td);letter-spacing:1px;margin-bottom:8px">🪞 MIROIRS — RÉSEAUX HORS-LIGNE</div>
    ${off.map(([d]) => G.unlockedPages?.has('net_'+d)
      ? `<div style="font-size:13px;color:var(--gd)">✓ Miroir actif : ${DOMAIN_LABELS[d]||d}</div>`
      : `<span class="pl" onclick="useMirror('${d}')">🪞 Miroir de ${DOMAIN_LABELS[d]||d} — accès alternatif</span>`).join('')}</div>`;
}
function useMirror(domain){
  if (!DOMAIN_MAP[domain]) return;
  if (!G.unlockedPages) G.unlockedPages = new Set();
  G.unlockedPages.add('net_'+domain);
  addT(2);
  AUD.licenseOk();
  showNotif('🪞 Miroir connecté', `${DOMAIN_LABELS[domain]||domain} accessible via le miroir.`, 'lic');
  nav(DOMAIN_MAP[domain][0]);
}
function nav(id){
  if(!openWins['browser']){openWin('browser');return;}
  if(G.hist[G.histIdx]!==id){G.hist=G.hist.slice(0,G.histIdx+1);G.hist.push(id);G.histIdx=G.hist.length-1;}
  renderPage(id);
  // Auto-refresh inspector if open — shows source of the new page
  if(openWins['inspector']){
    if(!G.inspectedPages.has(id)){ G.inspectedPages.add(id); addT(0.74); }
    renderInspector('inspector');
  }
}
function navUrl(url){
  url=(url||'').trim().toLowerCase();
  // New trafficking/arms/client pages
  if(url.includes('0rg4n-m4rk3t')||url.includes('organ')){nav('organ_market');return;}
  if(url.includes('h-tr4d3')&&url.includes('victims')){nav('victims_db');return;}
  if(url.includes('h-tr4d3')){nav('human_traf');return;}
  if(url.includes('4rm5')&&url.includes('buyers')){nav('arms_buyers');return;}
  if(url.includes('4rm5')){nav('arms_heavy');return;}
  if(url.includes('cl13nts')||url.includes('clients')){nav('clients');return;}
  if(url.includes('c0rp-s3cr3t')||url.includes('hidden_accounts')){nav('hidden_accounts');return;}
  if(url.includes('sh4d0w-exec')||url.includes('hidden_orders')){nav('hidden_orders');return;}
  if(url.includes('argus.corp')||url.includes('hidden_targets')){nav('hidden_targets');return;}
  const map={'ghost://newtab':'home','ghost://about':'home','d4rkf0rum':'forum','1nt3l.onion/mole':'f_mole','1nt3l':'intel','c0rp-1nt3rn4l.onion/finance':'c_fin','c0rp-1nt3rn4l.onion/logistics':'c_log','c0rp-1nt3rn4l.onion/memos':'c_mem','c0rp-1nt3rn4l.onion/hr':'c_hr','c0rp-1nt3rn4l.onion/security':'c_sec','c0rp-1nt3rn4l.onion/executive':'c_exec','c0rp-1nt3rn4l':'corp','0ffsh0r3.onion/shell':'off_shell','0ffsh0r3.onion/accounts':'off_acc','0ffsh0r3':'offshore','m4rk3t.onion/drugs':'mkt_drug','m4rk3t.onion/lab':'mkt_lab','m4rk3t':'market','bl4ckm41l.onion/judiciary':'blk_jud','bl4ckm41l':'blk','sh4d0w.onion/exec':'sh_exec','sh4d0w.onion/surveillance':'sh_surv','sh4d0w.onion/coup':'sh_coup','sh4d0w.onion/spynet':'sh_spy','sh4d0w':'shadow','sp3ctr3.onion/advanced':'sp3_adv','sp3ctr3':'spectr3'};
  for(const[k,v]of Object.entries(map)){if(url.includes(k)){nav(v);return;}}
  nav('404');
}
function brBack(){if(G.histIdx>0){G.histIdx--;renderPage(G.hist[G.histIdx]);}}
function brFwd(){if(G.histIdx<G.hist.length-1){G.histIdx++;nav(G.hist[G.histIdx]);}}

