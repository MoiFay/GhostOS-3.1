// ================================================================
// WINDOW MANAGER
// ================================================================
let zC=200;
const openWins={};
// w/h = taille souhaitée ; elle est réduite si l'écran est trop petit
const WIN_CFG={
  browser:  {t:'GHOST BROWSER',        i:'globe',  w:900,h:640},
  dossier:  {t:'DOSSIER',              i:'folder', w:520,h:600},
  shop:     {t:'BOUTIQUE',             i:'cart',   w:620,h:600},
  mail:     {t:'MAIL',                 i:'mail',   w:640,h:560},
  antivirus:{t:'ANTIVIRUS',            i:'shield', w:440,h:600},
  inspector:{t:'INSPECTEUR — SOURCE',  i:'code',   w:760,h:560},
};
const TB_H=46;
function deskSize(){ return { w: window.innerWidth, h: window.innerHeight - TB_H }; }
// Place une nouvelle fenêtre là où elle recouvre le moins les fenêtres visibles
// (à égalité : au plus près d'un point de cascade, pour garder un bureau ordonné)
let cascadeN=0;
function nextWinRect(cfg){
  const d=deskSize(), L=104;
  const w=Math.min(cfg.w, d.w-L-8), h=Math.min(cfg.h, d.h-20);
  const others=[...document.querySelectorAll('.window')].filter(e=>e.style.display!=='none')
    .map(e=>({x:e.offsetLeft,y:e.offsetTop,w:e.offsetWidth,h:e.offsetHeight}));
  const cx=L+40+(cascadeN%6)*32, cy=16+(cascadeN%6)*28; cascadeN++;
  let best=null;
  for(let x=L;x<=Math.max(L,d.w-w-8);x+=24){
    for(let y=10;y<=Math.max(10,d.h-h-8);y+=24){
      let ov=0;
      for(const o of others){
        const ix=Math.min(x+w,o.x+o.w)-Math.max(x,o.x), iy=Math.min(y+h,o.y+o.h)-Math.max(y,o.y);
        if(ix>0&&iy>0)ov+=ix*iy;
      }
      const score=ov+Math.hypot(x-cx,y-cy)*40;
      if(!best||score<best.s)best={s:score,x,y};
    }
  }
  return {x:best.x,y:best.y,w,h};
}
function openWin(id){
  AUD.winOpen();
  if(openWins[id]){const w=document.getElementById('win-'+id);if(w){w.style.display='flex';openWins[id].min=false;focusWin(id);}return;}
  const cfg=WIN_CFG[id];if(!cfg)return;
  const r=nextWinRect(cfg);
  const win=document.createElement('div');
  win.className='window';win.id='win-'+id;
  win.style.cssText=`width:${r.w}px;height:${r.h}px;left:${r.x}px;top:${r.y}px;`;
  win.innerHTML=`<div class="win-hdr" id="wh-${id}">${ico(cfg.i)}<span class="win-title">${cfg.t}</span><div class="win-ctrls"><div class="wbtn mn" title="Réduire" onclick="minWin('${id}')">${ico('minus')}</div><div class="wbtn mx" title="Agrandir" onclick="maxWin('${id}')">${ico('square')}</div><div class="wbtn cl" title="Fermer" onclick="closeWin('${id}')">${ico('x')}</div></div></div><div class="win-body" id="wb-${id}" style="display:flex;flex-direction:column;"></div><div class="win-resize" id="wr-${id}"></div>`;
  document.getElementById('wins-c').appendChild(win);
  openWins[id]={min:false,max:false,orig:null};
  ({browser:renderBrowser,dossier:renderDossier,shop:renderShop,mail:renderMail,antivirus:renderAntivirus,inspector:renderInspector})[id]?.(id);
  const hdr=document.getElementById('wh-'+id);
  focusWin(id);makeDrag(win,hdr);makeResize(win,document.getElementById('wr-'+id));addTB(id,cfg);
  hdr.addEventListener('dblclick',e=>{if(!e.target.closest('.wbtn'))maxWin(id);});
  win.addEventListener('mousedown',()=>focusWin(id));
}
function focusWin(id){
  const w=document.getElementById('win-'+id);
  if(w&&w.classList.contains('focused')&&+w.style.zIndex===zC)return;
  document.querySelectorAll('.window').forEach(w=>w.classList.remove('focused'));document.querySelectorAll('.tb-btn').forEach(b=>b.classList.remove('active'));
  if(w){w.classList.add('focused');w.style.zIndex=++zC;}
  const b=document.getElementById('tb-'+id);if(b)b.classList.add('active');
}
function closeWin(id){document.getElementById('win-'+id)?.remove();document.getElementById('tb-'+id)?.remove();delete openWins[id];if(!Object.keys(openWins).length)cascadeN=0;}
function minWin(id){const w=document.getElementById('win-'+id);if(!w)return;openWins[id].min=!openWins[id].min;w.style.display=openWins[id].min?'none':'flex';if(openWins[id].min)document.getElementById('tb-'+id)?.classList.remove('active');}
// Place une fenêtre dans un rectangle, avec une courte animation
function setWinRect(w,r){
  w.classList.add('anim');
  w.style.left=r.x+'px';w.style.top=r.y+'px';w.style.width=r.w+'px';w.style.height=r.h+'px';
  setTimeout(()=>w.classList.remove('anim'),220);
}
function saveOrig(id,w){ if(!openWins[id].orig) openWins[id].orig={x:w.offsetLeft,y:w.offsetTop,w:w.offsetWidth,h:w.offsetHeight}; }
function restoreWin(id){ const w=document.getElementById('win-'+id),o=openWins[id]?.orig; if(w&&o){setWinRect(w,o);} if(openWins[id]){openWins[id].orig=null;openWins[id].max=false;openWins[id].snap=null;} }
function maxWin(id){
  const w=document.getElementById('win-'+id);if(!w||!openWins[id])return;
  if(openWins[id].max||openWins[id].snap){restoreWin(id);return;}
  saveOrig(id,w);const d=deskSize();setWinRect(w,{x:0,y:0,w:d.w,h:d.h});openWins[id].max=true;
}
// Accrochage : moitié gauche, moitié droite ou plein écran (haut)
function snapRect(zone){
  const d=deskSize();
  if(zone==='left')  return {x:0,y:0,w:Math.floor(d.w/2),h:d.h};
  if(zone==='right') return {x:Math.ceil(d.w/2),y:0,w:Math.floor(d.w/2),h:d.h};
  if(zone==='top')   return {x:0,y:0,w:d.w,h:d.h};
  return null;
}
function snapZone(x,y){ if(y<=4)return 'top'; if(x<=6)return 'left'; if(x>=window.innerWidth-6)return 'right'; return null; }
function addTB(id,cfg){
  const b=document.createElement('button');b.className='tb-btn';b.id='tb-'+id;
  b.title=cfg.t;
  b.innerHTML=ico(cfg.i)+`<span>${cfg.t.split(' —')[0]}</span>`;
  b.onclick=()=>{const w=document.getElementById('win-'+id);if(!w)return;
    if(openWins[id]?.min){minWin(id);focusWin(id);}
    else if(w.classList.contains('focused'))minWin(id);
    else focusWin(id);};
  document.getElementById('tb-wins').appendChild(b);
}
function makeDrag(win,hdr){
  const id=win.id.replace('win-','');
  let ox=0,oy=0,sx=0,sy=0,drag=false,zone=null;
  const prev=document.getElementById('snap-preview');
  hdr.addEventListener('mousedown',e=>{if(e.button!==0||e.target.closest('.wbtn'))return;drag=true;sx=e.clientX;sy=e.clientY;ox=win.offsetLeft;oy=win.offsetTop;focusWin(id);e.preventDefault();});
  document.addEventListener('mousemove',e=>{
    if(!drag)return;
    // Une fenêtre agrandie ou accrochée reprend sa taille dès qu'on la tire
    if((openWins[id]?.max||openWins[id]?.snap)&&Math.hypot(e.clientX-sx,e.clientY-sy)>6){
      const o=openWins[id].orig;openWins[id].max=false;openWins[id].snap=null;openWins[id].orig=null;
      if(o){const ratio=(e.clientX-win.offsetLeft)/win.offsetWidth;win.style.width=o.w+'px';win.style.height=o.h+'px';ox=e.clientX-o.w*ratio;oy=e.clientY-18;sx=e.clientX;sy=e.clientY;}
    }
    const d=deskSize();
    win.style.left=Math.max(-win.offsetWidth+120,Math.min(ox+e.clientX-sx,d.w-120))+'px';
    win.style.top=Math.max(0,Math.min(oy+e.clientY-sy,d.h-38))+'px';
    zone=snapZone(e.clientX,e.clientY);
    const r=zone&&snapRect(zone);
    if(r){prev.style.cssText=`left:${r.x+6}px;top:${r.y+6}px;width:${r.w-12}px;height:${r.h-12}px;`;prev.classList.add('on');}
    else prev.classList.remove('on');
  });
  document.addEventListener('mouseup',()=>{
    if(!drag)return;drag=false;prev.classList.remove('on');
    if(zone&&openWins[id]){
      openWins[id].orig={x:Math.max(0,win.offsetLeft),y:win.offsetTop,w:win.offsetWidth,h:win.offsetHeight};
      setWinRect(win,snapRect(zone));
      if(zone==='top')openWins[id].max=true;else openWins[id].snap=zone;
    }
    zone=null;
  });
}
function makeResize(win,handle){
  let r=false,sx=0,sy=0,sw=0,sh=0;
  handle.addEventListener('mousedown',e=>{r=true;sx=e.clientX;sy=e.clientY;sw=win.offsetWidth;sh=win.offsetHeight;e.preventDefault();e.stopPropagation();});
  document.addEventListener('mousemove',e=>{if(!r)return;win.style.width=Math.max(320,sw+e.clientX-sx)+'px';win.style.height=Math.max(200,sh+e.clientY-sy)+'px';});
  document.addEventListener('mouseup',()=>r=false);
}
// Les fenêtres agrandies ou accrochées suivent le redimensionnement de l'écran
window.addEventListener('resize',()=>{
  for(const id in openWins){
    const w=document.getElementById('win-'+id);if(!w)continue;
    const z=openWins[id].max?'top':openWins[id].snap;
    if(z){const r=snapRect(z);w.style.left=r.x+'px';w.style.top=r.y+'px';w.style.width=r.w+'px';w.style.height=r.h+'px';continue;}
    // Les autres restent entièrement visibles
    const d=deskSize();
    const ww=Math.min(w.offsetWidth,d.w-8), hh=Math.min(w.offsetHeight,d.h-8);
    w.style.width=ww+'px';w.style.height=hh+'px';
    w.style.left=Math.max(0,Math.min(w.offsetLeft,d.w-ww))+'px';
    w.style.top=Math.max(0,Math.min(w.offsetTop,d.h-hh))+'px';
  }
});

// ================================================================
// WINDOW RENDERERS
// ================================================================
function renderBrowser(id){
  const b=document.getElementById('wb-'+id);
  b.style.cssText='flex-direction:column;padding:0;';
  b.innerHTML=`<div class="br-bar"><button class="brbtn" title="Précédent" onclick="brBack()">${ico('left')}</button><button class="brbtn" title="Suivant" onclick="brFwd()">${ico('right')}</button><button class="brbtn" title="Accueil" onclick="nav('home')">${ico('home')}</button><input id="br-url" type="text" value="ghost://newtab" onkeydown="if(event.key==='Enter')navUrl(this.value)"><button class="br-go" onclick="navUrl(document.getElementById('br-url').value)">OUVRIR</button></div><div id="br-cnt" style="flex:1;overflow-y:auto;padding:14px;background:#070707;scrollbar-width:thin;scrollbar-color:#003b0d transparent;"></div>`;
  nav('home');
}

function verifyEvidence(evId) {
  if (G.verifierUses <= 0) { showNotif('❌ Plus d\'analyses','Achetez un Vérificateur en boutique.','warn'); return; }
  const def = EV[evId]; if (!def) return;
  if (G._verifying) { showNotif('🔬 Analyse en cours','Attendez la fin de l\'analyse actuelle.','warn'); return; }
  G._verifying = true;
  // Scan time based on evidence cost (proxy for size)
  const scanSec = Math.max(2, Math.round(2 + def.cost * 0.5));
  const scanMs = scanSec * 1000;
  // Show scan bar
  const scanDiv = document.createElement('div');
  scanDiv.id = 'verify-scan-bar';
  scanDiv.style.cssText = 'position:fixed;bottom:50px;left:50%;transform:translateX(-50%);background:#0a0a0f;border:1px solid var(--cy);border-radius:3px;padding:10px 18px;z-index:9000;font-family:var(--font);font-size:13px;color:var(--cy);min-width:280px;text-align:center;';
  scanDiv.innerHTML = `<div style="margin-bottom:6px;letter-spacing:2px">🔬 ANALYSE EN COURS... <span style="color:var(--td);font-size:12px">(${scanSec}s)</span></div><div style="background:#111;border-radius:2px;height:4px;overflow:hidden"><div id="verify-fill" style="height:100%;background:var(--cy);width:0%;transition:width ${scanSec-0.15}s linear"></div></div>`;
  document.body.appendChild(scanDiv);
  setTimeout(() => { const f = document.getElementById('verify-fill'); if(f) f.style.width='100%'; }, 50);
  G.verifierUses--;
  CLOCK.after(scanMs, () => {
    G._verifying = false;
    scanDiv.remove();
    G.verifiedEvIds.add(evId);
    const isFake = G.fakeEvIds.has(evId);
    if (isFake) {
      AUD.licenseExpired(); trigGlitch(2);
      showNotif('🔬 Analyse terminée', 'Anomalies détectées dans ce document.', 'warn');
    } else {
      AUD.licenseOk();
      showNotif('🔬 Analyse terminée', 'Document vérifié — aucune anomalie.', 'lic');
    }
    refreshPage();
    if (openWins['dossier']) renderDossier('dossier');
  });
}

function removeFromDossier(evId) {
  const idx = G.evidence.findIndex(e => e.id === evId);
  if (idx === -1) return;
  G.evidence.splice(idx, 1);
  document.getElementById('evid-cnt').textContent = G.evidence.length;
  showNotif('🗑 Preuve supprimée', 'Retirée de votre dossier.', 'warn');
  if (openWins['dossier']) renderDossier('dossier');
  refreshPage();
}

function renderDossier(id){
  // Corrupt dossier virus check
  if (G._corruptedDossier) {
    const b = document.getElementById('wb-' + id); if(!b) return;
    const shuffled = [...G.evidence].sort(() => Math.random()-0.5);
    const glitchedHtml = shuffled.map(e => `<div class="ev-item" style="border-color:var(--r);filter:hue-rotate(${Math.random()*360}deg)"><div class="ev-ico">▓</div><div><div class="ev-name" style="color:var(--r)">CORROMPU — ${e.n.split('').sort(()=>Math.random()-.5).join('')}</div><div class="ev-src" style="color:#330000">DONNÉES CORROMPUES</div></div></div>`).join('');
    b.innerHTML = `<div class="dos-hdr"><h2 style="color:var(--r)">⚠ DOSSIER CORROMPU</h2><p style="color:var(--r)">Virus en cours — données illisibles. Scannez l'antivirus pour restaurer.</p></div><div>${glitchedHtml}</div>`;
    return;
  }
  const b=document.getElementById('wb-'+id);if(!b)return;
  const pct=Math.min(100,(G.evidence.length/G.EV_TOTAL)*100);
  const can=G.evidence.length>=G.EVID_NEED;
  const verifiedFakesInDossier=G.evidence.filter(e=>G.fakeEvIds.has(e.id)&&G.verifiedEvIds.has(e.id));
  const fakeWarning=verifiedFakesInDossier.length>0
    ?`<div style="background:rgba(255,0,0,.07);border:1px solid rgba(255,0,0,.3);padding:8px 10px;border-radius:2px;margin:6px 13px;font-size:13px;color:var(--r);">⚠ <strong>${verifiedFakesInDossier.length} preuve(s) identifiée(s) comme fausse(s)</strong> dans le dossier.<br><span style="font-size:12px;color:var(--td)">Max ${CONFIG.MAX_FAKES} fausses tolérées à la soumission.</span></div>`:'';
  const evList=G.evidence.length===0
    ?`<div style="padding:30px;text-align:center;color:var(--td);font-size:14px"><div style="font-size:26px;margin-bottom:8px">📭</div>Naviguez sur le darknet.<br>Cliquez <span style="color:var(--y)">[ 🔒 SÉCURISER LA PREUVE ]</span></div>`
    :G.evidence.map(e=>{
      const isFake=G.fakeEvIds.has(e.id);
      const isVer=G.verifiedEvIds.has(e.id);
      const badge=isVer&&isFake?`<span style="color:var(--r);font-size:11px;margin-left:6px">⚠ FALSIFIÉE</span>`:isVer&&!isFake?`<span style="color:var(--g);font-size:11px;margin-left:6px">✓ AUTH</span>`:'';
      const verifyBtn = !isVer && G.verifierUses > 0
        ? `<button onclick="verifyEvidence('${e.id}')" title="Analyser cette preuve (${G.verifierUses} restante(s))" style="background:rgba(0,255,238,.06);border:1px solid rgba(0,255,238,.3);color:var(--cy);font-size:11px;cursor:pointer;padding:2px 5px;border-radius:2px;font-family:var(--font);white-space:nowrap;">🔬</button>`
        : !isVer && G.verifierUses <= 0
        ? `<span title="Achetez un Vérificateur en boutique" style="font-size:11px;color:#333;padding:2px 4px;">🔬</span>`
        : '';
      const rmBtn=`<button onclick="removeFromDossier('${e.id}')" title="Retirer du dossier" style="background:transparent;border:1px solid #333;color:#555;font-size:11px;cursor:pointer;padding:2px 5px;border-radius:2px;font-family:var(--font);">✕</button>`;
      const borderCol = isVer&&isFake ? 'rgba(255,0,0,.3)' : isVer&&!isFake ? 'rgba(0,255,65,.2)' : 'var(--b)';
      return `<div class="ev-item" style="border-color:${borderCol}"><div class="ev-ico">${e.i}</div><div style="flex:1"><div class="ev-name">${e.n}${badge}</div><div class="ev-src">${e.d}</div><span class="ev-tag">${e.tag}</span></div><div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">${verifyBtn}${rmBtn}</div></div>`;
    }).join('');
  // Build chains panel
  const chainsHtml = G.chains.length ? `<div style="padding:8px 13px 2px;">
    <div style="font-size:11px;color:var(--td);letter-spacing:2px;margin-bottom:6px">🔗 CHAÎNES DE PREUVES</div>
    ${G.chains.map(ch => {
      const collected = ch.ids.filter(id => G.evidence.find(e=>e.id===id)).length; // includes fakes — player doesn't know
      const pct = Math.round(collected/ch.ids.length*100);
      return `<div style="background:${ch.completed?'rgba(0,255,65,.06)':'#080808'};border:1px solid ${ch.completed?'var(--gd)':'#1a1a1a'};border-radius:2px;padding:7px 9px;margin-bottom:5px;">
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="font-size:12px;color:${ch.completed?'var(--g)':'var(--t)'};">${ch.completed?'✓ ':''}<strong>${ch.name}</strong></span>
          <span style="font-size:12px;color:var(--td)">${collected}/${ch.ids.length}</span>
        </div>
        <div style="background:#111;border-radius:1px;height:2px;"><div style="height:100%;background:${ch.completed?'var(--g)':'var(--cy)'};width:${pct}%;transition:width .4s;"></div></div>
        ${ch.completed?'':`<div style="font-size:11px;color:#555;margin-top:3px">${ch.desc}</div>`}
      </div>`;
    }).join('')}
  </div>` : '';

  // Build secondary objective panel
  const obj = G.secondaryObj;
  const objHtml = obj ? `<div style="padding:6px 13px;">
    <div style="font-size:11px;color:var(--td);letter-spacing:2px;margin-bottom:5px">🎯 OBJECTIF SECONDAIRE</div>
    <div style="background:${obj.done?'rgba(0,255,65,.05)':'rgba(255,221,0,.04)'};border:1px solid ${obj.done?'var(--gd)':'rgba(255,221,0,.2)'};border-radius:2px;padding:8px 10px;">
      <div style="font-size:13px;color:${obj.done?'var(--g)':'var(--y)'};font-weight:700;margin-bottom:3px">${obj.done?'✓ ':''} ${obj.name}</div>
      <div style="font-size:12px;color:var(--td)">${obj.desc}</div>
      ${!obj.done?`<div style="font-size:11px;color:#555;margin-top:3px">Récompense : ${obj.reward.startsWith('track')?`-${obj.reward.replace('track','')}% traçage`:`+${obj.reward.replace('credits','')} crédits`}</div>`:''}
    </div>
  </div>` : '';

  const omegaHtml = G.omegaDeadline ? `<div style="margin:6px 13px;padding:8px 10px;border-radius:2px;font-size:13px;border:1px solid ${G.omegaFound?'var(--gd)':'var(--rd)'};color:${G.omegaFound?'var(--g)':'var(--r)'}">Ω PROTOCOL_OMEGA : ${G.omegaFound?'sécurisé — la vérité sera révélée à la soumission.':G.omegaExpired?'effacé — le dossier sera contestable.':'à récupérer sur sp3ctr3.onion/advanced avant la fin du compteur.'}</div>` : '';
  b.innerHTML=`<div class="dos-hdr"><h2>📂 DOSSIER — OPÉRATION FANTÔME</h2><p>Minimum ${G.EVID_NEED} preuves. <strong style="color:var(--r)">Max ${CONFIG.MAX_FAKES} fausses tolérées.</strong></p><div class="dos-pbar"><div class="dos-fill" style="width:${pct}%"></div></div><div style="font-size:12px;color:var(--td);margin-top:4px">${G.evidence.length}/${G.EV_TOTAL} — ${Math.max(0,G.EVID_NEED-G.evidence.length)} encore nécessaire(s)</div></div>${fakeWarning}${omegaHtml}<button class="dos-sub" ${can?'':'disabled'} onclick="submitDossier()">${can?'[ ✅ SOUMETTRE LE DOSSIER ]':`[ EN ATTENTE — ${G.EVID_NEED-G.evidence.length} preuve(s) manquante(s) ]`}</button><div>${evList}</div>`;
}

function renderShop(id){
  const b=document.getElementById('wb-'+id);
  const sw=G.software;
  b.innerHTML=`<div class="shdr"><h2>🛒 BOUTIQUE FANTÔME</h2><p>Outils et logiciels de survie.</p><div class="sbal">💰 <span id="sbal">${G.coins}</span> crédits</div></div>
  <div class="shop-section-title">LOGICIELS — Installables en permanence</div>
  <div class="sgrid">
    ${sw.vpn
      ? `<div class="scard installed"><div class="sc-ico">🔐</div><div class="sc-name">GhostVPN</div><div class="sc-desc">Réduit la vitesse de traçage de 15%.</div><div class="sc-installed">✅ INSTALLÉ</div></div>`
      : shopSW('vpn','🔐','GhostVPN','Réduit la vitesse de traçage de 15% en permanence.',120)}
    ${sw.traceblock
      ? `<div class="scard installed"><div class="sc-ico">🛡</div><div class="sc-name">TraceBlocker Pro</div><div class="sc-desc">Réduit la vitesse de traçage de 25%.</div><div class="sc-installed">✅ INSTALLÉ</div></div>`
      : shopSW('traceblock','🛡','TraceBlocker Pro','Réduit la vitesse de traçage de 25% en permanence. Cumul avec VPN.',180)}
    ${sw.purgeTurbo
      ? `<div class="scard installed"><div class="sc-ico">⚡</div><div class="sc-name">PurgeTurbo</div><div class="sc-desc">Cooldown purge cache : ${CONFIG.PURGE_TURBO_MS/1000}s au lieu de ${CONFIG.PURGE_DELAY_MS/1000}s.</div><div class="sc-installed">✅ INSTALLÉ</div></div>`
      : shopSW('purgeTurbo','⚡','PurgeTurbo',`Réduit le cooldown de la purge cache de ${CONFIG.PURGE_DELAY_MS/1000}s à ${CONFIG.PURGE_TURBO_MS/1000}s.`,90)}
    ${sw.ghostCloak
      ? `<div class="scard installed"><div class="sc-ico">👻</div><div class="sc-name">GhostCloak</div><div class="sc-desc">Immunité traçage 45s. Cooldown 3min. Activable via la barre des tâches.</div><div class="sc-installed">✅ INSTALLÉ</div></div>`
      : shopSW('ghostCloak','👻','GhostCloak',`Mode furtif : ${CONFIG.CLOAK_DUR_MS/1000}s sans aucun traçage, activable à la demande. Cooldown ${fmtMin(CONFIG.CLOAK_CD_MS)}.`,140)}
    <div class="scard"><div class="sc-ico">📡</div><div class="sc-name">Scanner Proxy</div><div class="sc-desc">Révèle l'emplacement d'un nœud proxy non trouvé dans le réseau.</div><div class="sc-price">💰 80 crédits</div><button class="sbuy" onclick="buyItem('scan_proxy',80)">ACHETER</button></div>
  </div>
  <div class="shop-section-title">OUTILS — Usage unique</div>
  <div class="sgrid">
    <div class="scard"><div class="sc-ico">🔬</div><div class="sc-name">Vérificateur</div><div class="sc-desc">Analyse une preuve (sur sa page ou dans le Dossier) — révèle si elle est authentique ou falsifiée. <strong style="color:var(--y)">${CONFIG.VERIFIER_USES} utilisations.</strong>${G.verifierUses>0?` <span style="color:var(--cy)">(${G.verifierUses} restante(s))</span>`:''}</div><div class="sc-price">💰 ${CONFIG.VERIFIER_PRICE} crédits</div><button class="sbuy" onclick="buyItem('verifier',${CONFIG.VERIFIER_PRICE})">ACHETER</button></div>
    <div class="scard"><div class="sc-ico">🔍</div><div class="sc-name">Outil d'indice</div><div class="sc-desc">Révèle où se trouve une preuve non collectée (page, code source ou fichier).</div><div class="sc-price">💰 80 crédits</div><button class="sbuy" onclick="buyItem('hint',80)">ACHETER</button></div>
    <div class="scard"><div class="sc-ico">🧹</div><div class="sc-name">Purge Massive</div><div class="sc-desc">Purge immédiate du cache — réduit le traçage de 18% sans cooldown.</div><div class="sc-price">💰 100 crédits</div><button class="sbuy" onclick="buyItem('purge_big',100)">ACHETER</button></div>
    <div class="scard"><div class="sc-ico">🔧</div><div class="sc-name">Kit d'urgence</div><div class="sc-desc">Supprime un virus actif sans licence AV. Usage unique.</div><div class="sc-price">💰 160 crédits</div><button class="sbuy" onclick="buyItem('repair',160)">ACHETER</button></div>
    <div class="scard"><div class="sc-ico">🔓</div><div class="sc-name">Crackeur</div><div class="sc-desc">${LOCKED_PAGES.size > 0 ? 'Débloque une page protégée. <span style="color:var(--y)">Naviguez sur une page verrouillée 🔐 puis achetez ici.</span>' : '<span style="color:var(--gd)">Toutes les pages accessibles.</span>'}</div><div class="sc-price">💰 ${CONFIG.CRACK_PRICE} crédits</div>${(()=>{ const curPage = G.hist[G.histIdx]; const onLocked = LOCKED_PAGES.has(curPage); return onLocked ? `<button class="sbuy" onclick="buyCrackeurForPage('${curPage}')">DÉBLOQUER CETTE PAGE</button>` : `<button class="sbuy" style="opacity:.35;cursor:not-allowed" disabled>ALLER SUR UNE PAGE 🔐</button>`; })()}</div>
  </div>`;
}
function shopSW(id,ico,n,d,p){return `<div class="scard"><div class="sc-ico">${ico}</div><div class="sc-name">${n}</div><div class="sc-desc">${d}</div><div class="sc-price">💰 ${p} crédits</div><button class="sbuy" onclick="buyItem('${id}',${p})">INSTALLER</button></div>`;}

function renderMail(id){
  const b=document.getElementById('wb-'+id);
  b.style.flexDirection='row';
  b.innerHTML=`<div id="ml-list"></div><div id="ml-viewer" class="ml-viewer"></div>`;
  closeMail();
  refreshMailList();
}
function refreshMailList(){
  const el=document.getElementById('ml-list');if(!el)return;
  el.innerHTML=G.mails.slice().reverse().map(m=>`<div class="ml-item ${G._mailOpen===m.id?'sel':''} ${G.mailRead[m.id]?'':'unread'} ${m.urgent&&!G.mailRead[m.id]?'urg':''}" id="mi-${m.id}" onclick="openMail('${m.id}')"><div class="mlfrom">${!G.mailRead[m.id]?'<span class="mldot"></span>':''}${m.from}</div><div class="mlsubj">${m.subject}</div></div>`).join('');
}
function openMail(id){
  const m=G.mails.find(x=>x.id===id);if(!m)return;
  G.mailRead[id]=true;
  G._mailOpen=id;
  const v=document.getElementById('ml-viewer');if(!v)return;
  v.classList.add('on');
  let extra='';
  if(m.pin){extra=`<div class="pin-box"><h4>🔑 CODE PIN ANTIVIRUS</h4><div class="pin-code">${m.pin}</div><button class="pin-copy" onclick="copyPinAV('${m.pin}')">${ico('shield')} COPIER DANS L'ANTIVIRUS</button></div>`;}
  document.querySelectorAll('.ml-item.sel').forEach(e=>e.classList.remove('sel'));document.getElementById('mi-'+id)?.classList.add('sel');
  v.innerHTML=`<div class="mvfrom">De : ${m.from}</div><div class="mvsubj">${m.subject}</div>${m.encrypted?buildEncMail(m.body):`<div class="mvbody">${m.body}</div>`}${extra}`;
  const item=document.getElementById('mi-'+id);if(item){item.classList.remove('unread','urg');item.querySelector('.mldot')?.remove();}
  // If it's a mission mail, show the mission modal directly
  if(m.missionId && G.activeMission?.id===m.missionId){
    setTimeout(()=>showMissionModal(),300);
  }
}
function closeMail(){const v=document.getElementById('ml-viewer');G._mailOpen=null;if(v){v.classList.remove('on');v.innerHTML=`<div class="ml-empty">${ico('mail')}<div>Sélectionnez un message</div></div>`;}}
function copyPinAV(pin){openWin('antivirus');setTimeout(()=>{const el=document.getElementById('av-pin');if(el){el.value=pin;el.focus();showNotif('📋 PIN prêt','Cliquez sur [ ACTIVER LICENCE ].','lic');}},200);}
function buildEncMail(body){return `<div class="enc-wrap" id="enc-body">${body}</div><button class="dec-btn" id="dec-btn" onclick="toggleDec()">[ DÉCODER LE MESSAGE CHIFFRÉ ]</button>`;}
function toggleDec(){const enc=document.getElementById('enc-body');const btn=document.getElementById('dec-btn');if(!enc)return;if(enc.classList.contains('decoded')){enc.classList.remove('decoded');btn.textContent='[ DÉCODER LE MESSAGE CHIFFRÉ ]';}else{enc.classList.add('decoded');btn.textContent='[ RE-CHIFFRER ]';showNotif('🔓 Déchiffré','Lisez les instructions de SPECTR3.','lic');}}

function renderAntivirus(id){
  const b=document.getElementById('wb-'+id);if(!b)return;
  let sCls='none',sTxt='AUCUNE LICENCE',sDesc='Entrez un code PIN reçu par mail.';
  if(G.licActive){sCls='ok';sTxt='LICENCE ACTIVE';sDesc='Antivirus opérationnel. Surveillez vos mails pour le renouvellement.';}
  else if(G.licCount>0){sCls='exp';sTxt='LICENCE EXPIRÉE';sDesc='⚠ Entrez le PIN du dernier mail immédiatement !';}
  const svLine = G.silentVirus ? `<div style="background:rgba(255,0,0,.06);border:1px solid var(--rd);padding:8px;border-radius:2px;margin-bottom:9px;font-size:13px;color:var(--r)">🐛 <strong>VIRUS SILENCIEUX ACTIF</strong> — Traçage x${G.silentVirusMult}<br><span style="font-size:12px;color:var(--td)">Lancez un scan pour le supprimer.</span></div>` : '';
  // Corp kill AV banner
  const corpKillBanner = G._corpKilledExpiry ? (()=>{
    const remaining=Math.max(0,Math.ceil((G._corpKilledExpiry-CLOCK.now())/1000));
    const canR=CLOCK.now()<G._corpKilledExpiry;
    return `<div style="background:rgba(255,0,0,.08);border:1px solid var(--rd);padding:9px 12px;border-radius:2px;margin-bottom:9px;font-size:13px;"><strong style="color:var(--r)">🔴 AV DÉSACTIVÉ PAR THE CORPORATION</strong><br>${canR?`<span style="color:var(--td);font-size:12px">Licence encore valide ${remaining}s</span><br><button onclick="reactivateAfterCorpKill()" style="margin-top:6px;padding:6px 12px;background:rgba(0,255,65,.08);border:1px solid var(--gd);color:var(--g);font-family:var(--font);font-size:13px;cursor:pointer;border-radius:2px;">[ ⚡ RÉACTIVER LA DERNIÈRE LICENCE ]</button>`:`<span style="color:var(--r);font-size:12px">Licence expirée — attendez le prochain PIN.</span>`}</div>`;
  })() : '';
  b.innerHTML=`<div class="av-wrap">${corpKillBanner}${svLine}<div class="av-sbox"><div class="av-ico">${G.virusActive?'🔴':G.licActive?'🟢':'🟡'}</div><div class="av-info"><h3 class="${G.virusActive?'bad-h':G.licActive?'ok-h':'warn-h'}">${G.virusActive?'⚠ VIRUS ACTIF !':sTxt}</h3><p>${G.virusActive?'Chiffrement en cours ! Scannez maintenant !':sDesc}</p></div></div><div class="av-lsec"><h4>LICENCE</h4><span class="av-ls ${sCls}">${sCls==='ok'?'● ACTIVE':sCls==='exp'?'● EXPIRÉE':'○ AUCUNE'}</span><div style="margin-top:9px"><div style="font-size:12px;color:var(--td);margin-bottom:5px;letter-spacing:1px">ENTRER CODE PIN :</div><input class="av-pininp" id="av-pin" placeholder="XXXX-XXXX" onkeydown="if(event.key==='Enter')activateLic(this.value)" style="text-transform:uppercase;text-align:center;"><button class="av-pinbtn" onclick="activateLic(document.getElementById('av-pin').value)">[ ACTIVER LICENCE ]</button></div></div><button class="av-scanbtn" ${G.licActive?'':'disabled'} onclick="runScan('${id}')">${G.licActive?'[ LANCER UN SCAN COMPLET ]':'[ SCAN INDISPONIBLE — LICENCE REQUISE ]'}</button><div class="av-log" id="av-log-${id}"><span style="color:var(--gd)">GhostProtect v3.1 — Prêt.</span><br><span style="color:var(--td)">${G.licActive?'Licence valide.':'⚠ Aucune licence active.'}</span></div></div>`;
}

