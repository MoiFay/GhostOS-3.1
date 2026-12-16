// ================================================================
// PROXY NODES — hidden in page content, clickable
// ================================================================
function findProxy(nodeId) {
  if (G.proxies.has(nodeId)) {
    showNotif('ℹ️ Déjà exploité', 'Ce nœud proxy a déjà été utilisé.', 'warn');
    return;
  }
  G.proxies.add(nodeId);
  const reduction = CONFIG.PROXY_REDUCTION;
  G.tracking = Math.max(0, G.tracking - reduction);
  updateTrackUI();
  document.getElementById('proxy-cnt').textContent = G.proxies.size;
  AUD.proxy();
  showNotif('📡 Nœud Proxy TOR !', `Reroutage réussi — Traçage -${reduction}%`, 'proxy');
  trigGlitch(1);
  // Mark as used in current page
  const el = document.getElementById('pn-' + nodeId);
  if (el) { el.className = 'proxy-node used'; el.onclick = null; el.title = 'Nœud déjà exploité'; }
}

const PROXY_LOCATIONS = {
  pn1:['f_corp',0], pn2:['f_surv',0], pn3:['intel',0], pn4:['c_hr',0], pn5:['offshore',0], pn6:['shadow',0], pn7:['c_mem',0],
  pn8:['blk',0], pn9:['market',0], pn10:['sh_exec',0], pn11:['f_mole_src',0], pn12:['spectr3',0], pn13:['off_acc',0], pn14:['victims_db',0],
  pn_src1:['c_fin',1], pn_src2:['offshore',1], pn_src3:['sh_exec',1], pn_src4:['spectr3',1], pn_src5:['market',1], pn_src6:['c_exec',1],
};

function pNode(id, label) {
  const used = G.proxies.has(id);
  return `<span class="proxy-node ${used ? 'used' : ''}" id="pn-${id}" ${used ? '' : `onclick="findProxy('${id}')" title="📡 Nœud proxy TOR — Cliquer pour rerouter"`}>${label}</span>`;
}

// ================================================================
// PURGE CACHE
// ================================================================
function purgeCache() {
  if (G.gameOver) return;
  if (CLOCK.now() < G.purgeCooldown) {
    const rem = Math.ceil((G.purgeCooldown - CLOCK.now()) / 1000);
    showNotif('⏳ Cooldown actif', `Purge disponible dans ${rem}s.`, 'warn');
    return;
  }
  G.purgeCooldown = CLOCK.now() + G.PURGE_DELAY;
  G.tracking = Math.max(0, G.tracking - G.PURGE_AMOUNT);
  G.stats.purges++;
  updateTrackUI();
  AUD.purge();
  showNotif('🧹 Cache TOR purgé', `Traçage -${G.PURGE_AMOUNT}% — Cooldown: ${G.PURGE_DELAY/1000}s`, 'lic');
  trigGlitch(1);
  updatePurgeUI();
}

function updatePurgeUI() {
  const w = document.getElementById('purge-w');
  const cd = document.getElementById('purge-cd');
  if (!w || !cd) return;
  if (CLOCK.now() < G.purgeCooldown) {
    const rem = Math.ceil((G.purgeCooldown - CLOCK.now()) / 1000);
    w.className = 'cd';
    cd.textContent = `${rem}s`;
    setTimeout(updatePurgeUI, 1000);
  } else {
    w.className = 'ready';
    cd.textContent = 'PRÊT';
  }
}

// ================================================================
// LICENSE / AV PIN
// ================================================================
function genPIN() {
  const c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let p='';
  for(let i=0;i<8;i++){if(i===4)p+='-';p+=c[Math.floor(Math.random()*c.length)];}
  return p;
}
// Only one PIN timer and one fallback timer exist at any time.
let licTimer = null, licFallback = null;
function schedLic(delay){
  CLOCK.cancel(licTimer); CLOCK.cancel(licFallback);
  licTimer = CLOCK.after(delay, ()=>{
    if(G.gameOver)return;
    sendLicEmail();
    // Next PIN is scheduled when this one is activated (see activateLic).
    // Fallback: if the player misses it, send a new one.
    licFallback = CLOCK.after(CONFIG.PIN_RESEND_MS, ()=>{
      if(!G.gameOver && !G.licActive) schedLic(0);
    });
  });
}
function sendLicEmail(){
  G.licCount++;
  if(G.licCount===1) G.firstLicSentMs = CLOCK.now();
  const pin=genPIN();
  // PIN is valid for 4 minutes from send — enough time to read and enter
  G.pendingLics.push({pin, validUntil:CLOCK.now()+CONFIG.PIN_VALID_MS});
  addMail({id:'lic_'+G.licCount,from:'sp3ctr3@gh0st.onion',
    subject:`[URGENT] Licence AV #${String(G.licCount).padStart(3,'0')} — Entrez maintenant`,
    unread:true,urgent:true,pin,
    body:`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nNOUVELLE LICENCE ANTIVIRUS\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nCode PIN :\n\n[ ${pin} ]\n\nValidité : ${fmtMin(CONFIG.PIN_VALID_MS)} après réception.\nLicence active pendant ${fmtMin(CONFIG.LIC_DUR_MS)} après activation.\n\n⚠ Ouvrez Antivirus → entrez PIN → ACTIVER LICENCE\n\nSans licence + virus actif = FIN DE PARTIE.\n\n— SPECTR3`});
  AUD.urgentMail();
  showNotif('📧 NOUVEAU CODE AV !','PIN: '+pin+' — Activez l\'antivirus !','lic');
}
function activateLic(pin){
  // Fake PIN trap from CORP mail
  if (G._fakePin && pin.toUpperCase().trim() === G._fakePin.toUpperCase()) {
    G._fakePin = null;
    trigGlitch(4);
    showNotif('☠️ PIÈGE ACTIVÉ', 'Ce code était falsifié par THE CORPORATION !', 'err');
    AUD.virusAlert();
    CLOCK.after(500, () => trigVirus());
    return false;
  }
  const p=pin.toUpperCase().replace(/[^A-Z0-9\-]/g,'');
  const lic=G.pendingLics.find(l=>l.pin===p);
  if(!lic){showNotif('❌ PIN INVALIDE','Code non reconnu.','err');return false;}
  if(CLOCK.now()>lic.validUntil){showNotif('⏰ PIN EXPIRÉ','Ce code a expiré — attendez le prochain mail.','err');return false;}
  // Licence runs for LIC_DUR from NOW (activation time), not from send time
  G.licPin=p; G.licExpiry=CLOCK.now()+CONFIG.LIC_DUR_MS; G.licActive=true;
  G.pendingLics=G.pendingLics.filter(l=>l.pin!==p);
  updateAVW(); AUD.licenseOk();
  showNotif('✅ LICENCE ACTIVÉE','Antivirus actif — '+fmtMin(CONFIG.LIC_DUR_MS)+'.','lic');
  if(openWins['antivirus'])renderAntivirus('antivirus');
  // Schedule next PIN to arrive ~30s before this licence expires
  schedLic(CONFIG.LIC_DUR_MS - 30000);
  return true;
}
function checkLic(){
  if(!G.licActive)return;
  if(CLOCK.now()>G.licExpiry){
    G.licActive=false;G.licPin=null;
    updateAVW();
    AUD.licenseExpired();
    showNotif('⚠ LICENCE EXPIRÉE !','AV inactif ! Vérifiez vos mails !','err');
    trigGlitch(2);
    if(openWins['antivirus'])renderAntivirus('antivirus');
  }
}
function updateAVW(){
  const w=document.getElementById('av-w');
  const l=document.getElementById('av-lbl');
  if(!w||!l)return;
  if(G.licActive){
    w.className='ok';l.textContent='AV ACTIF';
  } else if(G.licCount===0){
    w.className='none';l.textContent='AUCUNE LICENCE';
  } else {
    w.className='bad';l.textContent='LICENCE EXPIRÉE';
  }
}
function recalcTrackMult(){
  let m=CONFIG.TRACK_MULT;
  if(G.software.vpn)m*=0.85;
  if(G.software.traceblock)m*=0.75;
  G.trackMult=m;
}

