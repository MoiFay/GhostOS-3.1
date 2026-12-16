// ================================================================
// HOOK SMART VIRUSES INTO EXISTING VIRUS SCHEDULE
// ================================================================

// randEv smart virus is inlined



// Twist check is now inline in the real addT



// ================================================================
// renderAntivirus corp kill banner is inlined in updateAVW via corpKillBanner()

// Reveal login credentials hint when a proof with creds is collected
// finalizeCollect cred reveal is inlined


// ================================================================
// PAUSE SYSTEM
// ================================================================
function pauseGame() {
  if (!G.running || G.gameOver || G.paused) return;
  G.paused = true;
  G._pauseStartMs = Date.now();
  AUD.glitch();
  const overlay = document.getElementById('pause-overlay');
  if (overlay) overlay.style.display = 'flex';
  // Update ghost button
  const btn = document.getElementById('start-btn');
  if (btn) btn.innerHTML = ico('play') + ' REPRENDRE';
  document.body.classList.add('paused');
}

function resumeGame() {
  if (!G.paused) return;
  const pauseDuration = Date.now() - G._pauseStartMs;
  G.pausedMs += pauseDuration;
  G.paused = false;
  G._pauseStartMs = 0;
  // Every deadline is measured with CLOCK.now(), which already excludes pauses.
  const overlay = document.getElementById('pause-overlay');
  if (overlay) overlay.style.display = 'none';
  const btn = document.getElementById('start-btn');
  if (btn) btn.innerHTML = ico('ghost') + ' GHOST ' + ico('pause');
  document.body.classList.remove('paused');
  AUD.navigate();
}

function togglePause() {
  if (!G.running || G.gameOver) return;
  if (G.paused) resumeGame(); else pauseGame();
}

// Spacebar to toggle pause
document.addEventListener('keydown', e => {
  if (e.code === 'Space' && G.running && !G.gameOver) {
    // Don't trigger if typing in an input
    if (['INPUT','TEXTAREA'].includes(document.activeElement?.tagName)) return;
    e.preventDefault();
    togglePause();
  }
});

// PASSIVE TRACKING — slow base rate, accelerated by silent virus
CLOCK.every(15000, ()=>{
  if(G.running&&!G.gameOver){
    // base 0.15%, but if silent virus active it goes through addT which multiplies
    addT(0.22);
    if(G.tracking>65&&Math.random()<0.06)trigGlitch(1);
  }
});

// Update purge UI every second when on cooldown
CLOCK.every(1000, ()=>{if(G.running&&CLOCK.now()<G.purgeCooldown)updatePurgeUI();});

// License check every 5s + AV widget refresh
CLOCK.every(5000, ()=>{if(G.running&&!G.gameOver){checkLic();updateAVW();}});

// Refresh AV window if open
setInterval(()=>{if(G.running&&!G.gameOver&&openWins['antivirus'])renderAntivirus('antivirus');},12000);

// Random virus every 100-180 real seconds
// Random virus every 3-4 game minutes
function schedVirus(){CLOCK.after(180000+Math.random()*60000,()=>{if(G.running&&!G.gameOver&&!G.virusActive)trigVirus();if(!G.gameOver)schedVirus();});}

