// ================================================================
// GAME OVER / WIN
// ================================================================
function trackedGameOver(){if(G.gameOver)return;G.gameOver=true;trigGlitch(6);setTimeout(()=>showLose('TRACÉ ET CAPTURÉ','Les agents de THE CORPORATION vous ont localisé.\nVotre connexion a été terminée de force.'),700);}
function trigBSOD(){
  if(G.gameOver)return;G.gameOver=true;
  document.getElementById('bsod').classList.add('on');
  let t=5;const iv=setInterval(()=>{document.getElementById('bsod-cnt').textContent=--t;if(t<=0){clearInterval(iv);document.getElementById('bsod').classList.remove('on');showLose('DONNÉES DÉTRUITES','Le virus a effacé toutes vos données.\nL\'antivirus n\'était pas actif.');}},1000);
}
function showLose(title,reason){
  G.gameOver=true;
  AUD.lose(); AUD.stopBGM();
  const {m,s}=playedTime();
  document.getElementById('ov-t').textContent=title;document.getElementById('ov-t').className='ov-t lose';
  document.getElementById('ov-r').textContent=reason;
  document.getElementById('ov-st').innerHTML=`Temps survécu : ${m} min ${s} sec\nPreuves collectées : ${G.evidence.length}/${G.EV_TOTAL}\nNœuds proxy trouvés : ${G.proxies.size}/${G.PROXY_TOTAL}\nTraçage final : ${Math.round(G.tracking)}%`;
  document.getElementById('ov').classList.add('on');
}
const ENDINGS = {
  normal: { title:'DOSSIER TRANSMIS', text: n => `Vous avez exposé THE CORPORATION.\n${n} preuves transmises aux autorités internationales.` },
  true:   { title:'VÉRITÉ RÉVÉLÉE',  text: n => `Dossier + PROTOCOL_OMEGA transmis.\nL'IA de THE CORPORATION est démasquée, ses falsifications annulées.\nMAMADOUSTAR et TWEKAAZ ne peuvent plus rien effacer.\n${n} preuves — et la vérité sur SPECTR3.` },
  bitter: { title:'VICTOIRE AMÈRE',  text: n => `${n} preuves transmises... mais sans PROTOCOL_OMEGA.\nLes avocats de THE CORPORATION contestent le dossier et l'IA efface ses traces.\nQuelques têtes tombent. MAMADOUSTAR et TWEKAAZ, eux, disparaissent.` },
};
function playedTime(){ const e=(CLOCK.now()-G.startMs)/1000; return {m:Math.floor(e/60), s:Math.floor(e%60)}; }
function showWin(ending='normal'){
  G.gameOver=true;trigGlitch(4);
  AUD.win(); AUD.stopBGM();
  const E = ENDINGS[ending] || ENDINGS.normal;
  setTimeout(()=>{
    const {m,s}=playedTime();
    document.getElementById('ov-t').textContent=E.title;document.getElementById('ov-t').className='ov-t win';
    document.getElementById('ov-r').textContent=E.text(G.evidence.length);
    document.getElementById('ov-st').innerHTML=`Temps utilisé : ${m} min ${s} sec\nPreuves : ${G.evidence.length}/${G.EV_TOTAL}\nNœuds proxy : ${G.proxies.size}/${G.PROXY_TOTAL}\nCrédits : ${G.coins}\nTraçage final : ${Math.round(G.tracking)}%`;
    document.getElementById('ov').classList.add('on');
  },400);
}

// ================================================================
// TIMER — CONFIG.GAME_IG_SEC in-game seconds over CONFIG.GAME_REAL_MIN real minutes
// ================================================================
function startTimer(){
  G.startMs = CLOCK.now();
  let lastSec = -1;
  const iv = setInterval(() => {
    if (G.gameOver) { clearInterval(iv); return; }
    if (G.paused || G.gameOver) return;
    const realElapsed = (CLOCK.now() - G.startMs) / 1000;
    const igRem = Math.max(0, G.totalIGSec - realElapsed * (CONFIG.GAME_IG_SEC / (CONFIG.GAME_REAL_MIN * 60)));
    const igSecFloor = Math.floor(igRem);
    // Only update DOM when the displayed second actually changes
    if (igSecFloor !== lastSec) {
      lastSec = igSecFloor;
      const h  = Math.floor(igRem / 3600);
      const mm = Math.floor((igRem % 3600) / 60);
      const ss = Math.floor(igRem % 60);
      document.getElementById('timer-disp').textContent =
        String(h).padStart(2,'0') + ':' + String(mm).padStart(2,'0') + ':' + String(ss).padStart(2,'0');
      if (igRem < 3600) document.getElementById('timer-w').classList.add('urgent');
      if (igRem <= 0) {
        clearInterval(iv);
        showLose('TEMPS ÉCOULÉ','12 heures système épuisées.\nTHE CORPORATION a effacé toutes les preuves.');
      }
    }
  }, 125);
}
function startClock(){
  const u=()=>{const n=new Date();document.getElementById('clock-w').textContent=String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0');};
  u();setInterval(u,15000);
}

