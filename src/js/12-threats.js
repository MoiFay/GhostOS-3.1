// ================================================================
// THREAT SYSTEM
// ================================================================
// ================================================================
// GHOSTCLOAK — Mode furtif
// ================================================================
function activateCloak() {
  if (!G.software.ghostCloak) { showNotif('👻 Non installé','Achetez GhostCloak en boutique.','warn'); return; }
  if (G.gameOver) return;
  if (G.cloakActive) { showNotif('👻 Déjà actif','GhostCloak est déjà en cours.','warn'); return; }
  if (CLOCK.now() < G.cloakCooldown) {
    const rem = Math.ceil((G.cloakCooldown - CLOCK.now()) / 1000);
    showNotif('⏳ Cooldown','GhostCloak disponible dans ' + rem + 's.','warn'); return;
  }
  G.cloakActive = true;
  G.cloakExpiry = CLOCK.now() + CONFIG.CLOAK_DUR_MS;
  G.cloakCooldown = CLOCK.now() + CONFIG.CLOAK_DUR_MS + CONFIG.CLOAK_CD_MS;
  showNotif('👻 GHOSTCLOAK ACTIF',`Mode furtif — ${CONFIG.CLOAK_DUR_MS/1000} secondes sans traçage !`,'lic');
  AUD.proxy();
  updateCloakWidget();
  CLOCK.after(CONFIG.CLOAK_DUR_MS, () => {
    G.cloakActive = false;
    updateCloakWidget();
    showNotif('👻 GhostCloak expiré',`Mode furtif terminé. Cooldown ${fmtMin(CONFIG.CLOAK_CD_MS)}.`,'warn');
  });
}

function updateCloakWidget() {
  const w = document.getElementById('cloak-w');
  const l = document.getElementById('cloak-lbl');
  if (!w || !l) return;
  if (!G.software.ghostCloak) { w.style.display = 'none'; return; }
  w.style.display = 'flex';
  if (G.cloakActive) {
    const rem = Math.max(0, Math.ceil((G.cloakExpiry - CLOCK.now()) / 1000));
    w.style.cssText += ';border-color:var(--cy);color:var(--cy);background:rgba(0,255,238,.12);animation:avBlink .5s infinite;';
    l.textContent = 'ACTIF ' + rem + 's';
  } else if (CLOCK.now() < G.cloakCooldown) {
    const rem = Math.ceil((G.cloakCooldown - CLOCK.now()) / 1000);
    w.style.cssText = 'display:flex;align-items:center;gap:3px;padding:2px 8px;border-radius:2px;border:1px solid #333;font-size:10px;cursor:not-allowed;white-space:nowrap;color:#555;background:transparent;';
    l.textContent = 'CD ' + rem + 's';
  } else {
    w.style.cssText = 'display:flex;align-items:center;gap:3px;padding:2px 8px;border-radius:2px;border:1px solid rgba(0,255,238,.35);font-size:10px;cursor:pointer;white-space:nowrap;color:#00ddcc;background:rgba(0,255,238,.04);transition:all .3s;';
    l.textContent = 'PRÊT';
  }
}

setInterval(() => { if (G.running && G.software.ghostCloak) updateCloakWidget(); }, 1000);

function addT(n){
  if(G.gameOver) return;
  if(G.paused) return;
  if(G._silentRender) return; // page refresh: the visit was already paid
  if(G.cloakActive) return;
  // netMult from _renderNetMult (set during page render) or _curNetMult for collect
  const netMult = G._renderNetMult || 1.0;
  const totalMult = G.trackMult * (G.silentVirus ? G.silentVirusMult : 1.0) * netMult;
  G.tracking=Math.min(100,G.tracking+n*totalMult);
  updateTrackUI();
  if(G.tracking>=100)trackedGameOver();
  if(G.running&&!G.gameOver)checkNarrativeTwist();
}
function addC(n){G.coins+=n;updateCoins();}
function updateCoins(){document.getElementById('coins-disp').textContent=G.coins;const sb=document.getElementById('sbal');if(sb)sb.textContent=G.coins;}
function updateTrackUI(){
  const bar=document.getElementById('track-bar');const pct=document.getElementById('track-pct');
  if(bar){bar.style.width=G.tracking+'%';if(G.tracking>75)bar.style.background='var(--r)';else if(G.tracking>50)bar.style.background='linear-gradient(90deg,#aa0000,#ff6600)';else bar.style.background='linear-gradient(90deg,#660000,var(--r))';}
  if(pct)pct.textContent=Math.round(G.tracking)+'%';
}

function trigVirus(){
  if(G.virusActive||G.gameOver)return;
  // Never fire a virus before the first license PIN has been sent
  // + 10 seconds grace period to give the player time to see the mail
  if(G.firstLicSentMs===0 || CLOCK.now() < G.firstLicSentMs + 10000) return;
  G.virusActive=true;
  const pop=document.getElementById('virus-pop');
  pop.classList.add('on');pop.style.left=(80+Math.random()*300)+'px';pop.style.top=(60+Math.random()*200)+'px';
  G.virusPct=0;
  G.virusIv=setInterval(()=>{
    if(G.paused||G.gameOver)return; // pause support
    G.virusPct=Math.min(100,G.virusPct+1.5);
    const bar=document.getElementById('vp-b');const pct=document.getElementById('vp-pct');
    if(bar)bar.style.width=G.virusPct+'%';if(pct)pct.textContent=Math.round(G.virusPct);
    addT(0.2); // reduced from 0.25
    if(G.virusPct>=100){
      clearInterval(G.virusIv);
      if(!G.licActive){
        trigBSOD();
      } else {
        // Licence active — virus chiffre quand même des preuves avant d'être stoppé
        dismissVirus();
        trigGlitch(5);
        AUD.virusAlert();
        const destroyed = Math.min(G.evidence.length, 2 + Math.floor(Math.random()*2)); // 2-3 preuves détruites
        const lost = [];
        for(let i=0;i<destroyed&&G.evidence.length>0;i++){
          const idx = Math.floor(Math.random()*G.evidence.length);
          lost.push(G.evidence.splice(idx,1)[0]);
        }
        document.getElementById('evid-cnt').textContent = G.evidence.length;
        if(lost.length>0){
          showNotif('💀 PREUVES CHIFFRÉES !', `${lost.length} preuve(s) détruites : ${lost.map(e=>e.n).join(', ')}`, 'err');
          if(openWins['dossier'])renderDossier('dossier');
        }
        showNotif('⚠ Virus non stoppé à temps','Scannez plus vite la prochaine fois !','err');
      }
    }
  },130);
  showNotif('🦠 VIRUS DÉTECTÉ !','Scannez l\'AV maintenant !','err');
  AUD.virusAlert();
  AUD.duckBGM(3);
  trigGlitch(3);document.body.classList.add('shaking');setTimeout(()=>document.body.classList.remove('shaking'),400);
}

function dismissVirus(){
  G.virusActive=false;clearInterval(G.virusIv);G.virusPct=0;
  document.getElementById('virus-pop').classList.remove('on');
  const b=document.getElementById('vp-b');if(b)b.style.width='0%';
  const p=document.getElementById('vp-pct');if(p)p.textContent='0';
  if(openWins['antivirus'])renderAntivirus('antivirus');
}

function runScan(wid){
  if(!G.licActive){showNotif('❌ Scan impossible','Licence AV requise.','err');return;}
  AUD.scan();
  const log=document.getElementById('av-log-'+wid);if(!log)return;
  log.innerHTML='';
  const hasSV = G.silentVirus;
  const lines=[
    '<span style="color:var(--gd)">&gt; GhostProtect v3.1 — Licence validée...</span>',
    '&gt; Analyse processus système...',
    G.virusActive?'<span style="color:var(--r)">⚠ MENACE: ghost_ransomware.exe</span>':'<span style="color:var(--gd)">✓ Processus actifs: propres</span>',
    hasSV?'<span style="color:var(--r)">⚠ VIRUS SILENCIEUX DÉTECTÉ: tracking_daemon.sys</span>':'<span style="color:var(--gd)">✓ Processus cachés: aucun</span>',
    G.virusActive?'<span style="color:var(--o)">⚙ Suppression ransomware...</span>':hasSV?'<span style="color:var(--o)">⚙ Suppression virus silencieux...</span>':'<span style="color:var(--gd)">✓ Fichiers: intacts</span>',
    (G.virusActive||hasSV)?'<span style="color:var(--gd)">✓ MENACES SUPPRIMÉES — Système nettoyé</span>':'<span style="color:var(--gd)">✓ Scan terminé. Système sain.</span>',
  ];
  let i=0;
  const iv=setInterval(()=>{
    if(i>=lines.length){
      clearInterval(iv);
      if(G.virusActive)dismissVirus();
      if(hasSV){
        G.silentVirus=false;G.silentVirusMult=1.0;
        updateSVWidget();
        showNotif('✓ Virus silencieux supprimé','Vitesse de traçage normalisée.','lic');
        if(openWins['antivirus'])renderAntivirus('antivirus');
      }
      // Also clear any active smart virus
      if (activeSmartVirus) {
        clearSmartVirus();
        showNotif('🧹 Virus nettoyé', 'Système restauré.', 'lic');
      }
      return;
    }
    log.innerHTML+=lines[i]+'<br>';log.scrollTop=log.scrollHeight;i++;
  },290);
}

function randEv(){
  if(G.gameOver||G.paused||G._silentRender)return;
  const r=Math.random();
  if(r<0.2)trigGlitch(3);
  else if(r<0.35)trigVirus();
  else if(r<0.45){showNotif('👁️ Surveillance','Activité suspecte détectée.','warn');addT(2.5);}
  else if(r<0.53)trigSmartVirus();
}

