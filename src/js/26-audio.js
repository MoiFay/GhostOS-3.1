// ================================================================
// STARTUP
// ================================================================
// AUDIO ENGINE — Web Audio API (no external files)
// ================================================================
const AUD = (() => {
  let ctx = null;
  let masterGain = null;  // Single master — ALL audio routes here
  let bgGain = null;      // BGM sub-gain (for ducking)
  let bgPlaying = false;
  let bgNodes = [];
  let vol = 0.6;          // 0..1 master volume

  function getCtx() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      // Master chain: masterGain → destination
      masterGain = ctx.createGain();
      masterGain.gain.value = vol;
      masterGain.connect(ctx.destination);
      // BGM sub-gain → masterGain
      bgGain = ctx.createGain();
      bgGain.gain.setValueAtTime(0, ctx.currentTime);
      bgGain.connect(masterGain);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  // SFX gain — routes through masterGain
  function sfxOut() {
    const g = getCtx().createGain();
    g.gain.value = 1.0;
    g.connect(masterGain);
    return g;
  }

  function setVolume(v) {
    vol = Math.max(0, Math.min(1, v));
    if (masterGain && ctx) masterGain.gain.setTargetAtTime(vol, ctx.currentTime, 0.01);
    const slider = document.getElementById('vol-slider');
    if (slider) slider.value = Math.round(vol * 100);
    const icon = document.getElementById('vol-icon');
    if (icon) icon.innerHTML = volIco(vol);
  }

  // ---- UI CLICK ----
  function click() {
    const c = getCtx(); const m = sfxOut();
    const o = c.createOscillator(); const g = c.createGain();
    o.connect(g); g.connect(m);
    o.frequency.setValueAtTime(800, c.currentTime);
    o.frequency.exponentialRampToValueAtTime(400, c.currentTime + 0.06);
    g.gain.setValueAtTime(0.15, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.08);
    o.start(c.currentTime); o.stop(c.currentTime + 0.09);
  }

  // ---- PAGE NAVIGATE ----
  function navigate() {
    const c = getCtx(); const m = sfxOut();
    [0, 0.04].forEach((t, i) => {
      const o = c.createOscillator(); const g = c.createGain();
      o.connect(g); g.connect(m);
      o.frequency.value = i === 0 ? 300 : 450;
      g.gain.setValueAtTime(0.1, c.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + t + 0.1);
      o.start(c.currentTime + t); o.stop(c.currentTime + t + 0.12);
    });
  }

  // ---- MAIL NOTIFICATION ----
  function mail() {
    const c = getCtx(); const m = sfxOut();
    [0, 0.12, 0.22].forEach((t, i) => {
      const o = c.createOscillator(); const g = c.createGain();
      o.connect(g); g.connect(m);
      o.type = 'sine'; o.frequency.value = [880, 1100, 1320][i];
      g.gain.setValueAtTime(0, c.currentTime + t);
      g.gain.linearRampToValueAtTime(0.2, c.currentTime + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + t + 0.15);
      o.start(c.currentTime + t); o.stop(c.currentTime + t + 0.18);
    });
  }

  // ---- URGENT MAIL (LICENSE PIN) ----
  function urgentMail() {
    const c = getCtx(); const m = sfxOut();
    [0, 0.1, 0.2, 0.3].forEach((t, i) => {
      const o = c.createOscillator(); const g = c.createGain();
      o.connect(g); g.connect(m);
      o.type = 'square'; o.frequency.value = i % 2 === 0 ? 660 : 880;
      g.gain.setValueAtTime(0, c.currentTime + t);
      g.gain.linearRampToValueAtTime(0.08, c.currentTime + t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + t + 0.08);
      o.start(c.currentTime + t); o.stop(c.currentTime + t + 0.09);
    });
  }

  // ---- EVIDENCE COLLECTED ----
  function evidence() {
    const c = getCtx(); const m = sfxOut();
    [0, 0.1, 0.2, 0.35].forEach((t, i) => {
      const o = c.createOscillator(); const g = c.createGain();
      o.connect(g); g.connect(m);
      o.type = 'sine'; o.frequency.value = [440, 554, 659, 880][i];
      g.gain.setValueAtTime(0.18, c.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + t + 0.2);
      o.start(c.currentTime + t); o.stop(c.currentTime + t + 0.25);
    });
  }

  // ---- VIRUS ALERT ----
  function virusAlert() {
    const c = getCtx(); const m = sfxOut();
    for (let i = 0; i < 6; i++) {
      const t = i * 0.13;
      const o = c.createOscillator(); const g = c.createGain();
      o.connect(g); g.connect(m);
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(i % 2 === 0 ? 180 : 220, c.currentTime + t);
      g.gain.setValueAtTime(0.12, c.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + t + 0.1);
      o.start(c.currentTime + t); o.stop(c.currentTime + t + 0.12);
    }
    const lfo = c.createOscillator(); const lg = c.createGain();
    lfo.connect(lg); lg.connect(m);
    lfo.type = 'triangle'; lfo.frequency.value = 55;
    lg.gain.setValueAtTime(0.08, c.currentTime);
    lg.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.9);
    lfo.start(c.currentTime); lfo.stop(c.currentTime + 1);
  }

  // ---- SCAN START ----
  function scan() {
    const c = getCtx(); const m = sfxOut();
    const o = c.createOscillator(); const g = c.createGain();
    o.connect(g); g.connect(m);
    o.type = 'sine';
    o.frequency.setValueAtTime(200, c.currentTime);
    o.frequency.linearRampToValueAtTime(1200, c.currentTime + 0.8);
    g.gain.setValueAtTime(0.12, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.85);
    o.start(c.currentTime); o.stop(c.currentTime + 0.9);
  }

  // ---- GLITCH ----
  function glitch() {
    const c = getCtx(); const m = sfxOut();
    const buf = c.createBuffer(1, c.sampleRate * 0.08, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.3;
    const src = c.createBufferSource(); const g = c.createGain();
    const filter = c.createBiquadFilter();
    filter.type = 'bandpass'; filter.frequency.value = 800; filter.Q.value = 0.5;
    src.buffer = buf; src.connect(filter); filter.connect(g); g.connect(m);
    g.gain.value = 0.4; src.start(c.currentTime);
  }

  // ---- WIN JINGLE ----
  function win() {
    const c = getCtx(); const m = sfxOut();
    const melody = [523, 659, 784, 1047, 784, 1047, 1175, 1047];
    const times  = [0, 0.15, 0.30, 0.50, 0.70, 0.85, 1.00, 1.20];
    melody.forEach((freq, i) => {
      const o = c.createOscillator(); const g = c.createGain();
      o.connect(g); g.connect(m);
      o.type = 'sine'; o.frequency.value = freq;
      g.gain.setValueAtTime(0, c.currentTime + times[i]);
      g.gain.linearRampToValueAtTime(0.25, c.currentTime + times[i] + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + times[i] + 0.28);
      o.start(c.currentTime + times[i]); o.stop(c.currentTime + times[i] + 0.3);
    });
  }

  // ---- GAME OVER ----
  function lose() {
    const c = getCtx(); const m = sfxOut();
    const melody = [440, 415, 392, 370, 349];
    const times  = [0, 0.22, 0.44, 0.66, 0.90];
    melody.forEach((freq, i) => {
      const o = c.createOscillator(); const g = c.createGain();
      o.connect(g); g.connect(m);
      o.type = 'sawtooth'; o.frequency.value = freq;
      g.gain.setValueAtTime(0.18, c.currentTime + times[i]);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + times[i] + 0.35);
      o.start(c.currentTime + times[i]); o.stop(c.currentTime + times[i] + 0.4);
    });
  }

  // ---- PROXY NODE ----
  function proxy() {
    const c = getCtx(); const m = sfxOut();
    [0, 0.07, 0.15].forEach((t, i) => {
      const o = c.createOscillator(); const g = c.createGain();
      o.connect(g); g.connect(m);
      o.type = 'sine'; o.frequency.value = [600, 800, 1000][i];
      g.gain.setValueAtTime(0.14, c.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + t + 0.14);
      o.start(c.currentTime + t); o.stop(c.currentTime + t + 0.16);
    });
  }

  // ---- PURGE CACHE ----
  function purge() {
    const c = getCtx(); const m = sfxOut();
    const o = c.createOscillator(); const g = c.createGain();
    o.connect(g); g.connect(m);
    o.type = 'sine';
    o.frequency.setValueAtTime(1000, c.currentTime);
    o.frequency.exponentialRampToValueAtTime(200, c.currentTime + 0.35);
    g.gain.setValueAtTime(0.18, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.38);
    o.start(c.currentTime); o.stop(c.currentTime + 0.4);
  }

  // ---- WINDOW OPEN ----
  function winOpen() {
    const c = getCtx(); const m = sfxOut();
    [0, 0.05].forEach((t, i) => {
      const o = c.createOscillator(); const g = c.createGain();
      o.connect(g); g.connect(m);
      o.frequency.value = i === 0 ? 500 : 700;
      g.gain.setValueAtTime(0.07, c.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + t + 0.09);
      o.start(c.currentTime + t); o.stop(c.currentTime + t + 0.1);
    });
  }

  // ---- LICENSE OK ----
  function licenseOk() {
    const c = getCtx(); const m = sfxOut();
    [0, 0.09, 0.18].forEach((t, i) => {
      const o = c.createOscillator(); const g = c.createGain();
      o.connect(g); g.connect(m);
      o.type = 'sine'; o.frequency.value = [523, 659, 784][i];
      g.gain.setValueAtTime(0.16, c.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + t + 0.18);
      o.start(c.currentTime + t); o.stop(c.currentTime + t + 0.2);
    });
  }

  // ---- LICENSE EXPIRED ----
  function licenseExpired() {
    const c = getCtx(); const m = sfxOut();
    const o = c.createOscillator(); const g = c.createGain();
    o.connect(g); g.connect(m);
    o.type = 'square';
    o.frequency.setValueAtTime(440, c.currentTime);
    o.frequency.setValueAtTime(220, c.currentTime + 0.15);
    o.frequency.setValueAtTime(110, c.currentTime + 0.30);
    g.gain.setValueAtTime(0.15, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.55);
    o.start(c.currentTime); o.stop(c.currentTime + 0.6);
  }

  // ================================================================
  // BGM — Ambient dark drone + slow melody
  // ================================================================
  function startBGM() {
    if (bgPlaying) return;
    getCtx();
    bgPlaying = true;
    bgGain.gain.cancelScheduledValues(ctx.currentTime);
    bgGain.gain.setValueAtTime(0, ctx.currentTime);
    bgGain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 3);

    function makeDrone(freq, detune, type = 'sine') {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass'; filter.frequency.value = 600;
      o.type = type; o.frequency.value = freq;
      o.detune.value = detune;
      o.connect(filter); filter.connect(g); g.connect(bgGain);
      g.gain.value = 0.4;
      o.start(); bgNodes.push(o);
    }

    makeDrone(55,  0,   'sine');
    makeDrone(55,  7,   'sine');
    makeDrone(110, -5,  'triangle');
    makeDrone(82.4, 0,  'sine');

    // LFO tremolo — modulate bgGain as AudioParam, safely
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.15;
    lfoGain.gain.value = 0.08;
    // Connect to bgGain.gain via a GainNode (don't directly connect oscillator to AudioParam to avoid leaks)
    const tremoloTarget = ctx.createGain();
    tremoloTarget.gain.value = 1;
    lfo.connect(lfoGain);
    lfoGain.connect(tremoloTarget.gain);
    tremoloTarget.connect(bgGain);
    lfo.start(); bgNodes.push(lfo);

    // Ambient noise layer
    function makeNoise() {
      if (!bgPlaying) return;
      const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1);
      const src = ctx.createBufferSource();
      const flt = ctx.createBiquadFilter(); flt.type = 'bandpass'; flt.frequency.value = 120; flt.Q.value = 0.3;
      const g2 = ctx.createGain(); g2.gain.value = 0.04;
      src.buffer = buf; src.connect(flt); flt.connect(g2); g2.connect(bgGain);
      src.onended = () => { if (bgPlaying) makeNoise(); };
      src.start(); bgNodes.push(src);
    }
    makeNoise();

    // Melody (pentatonic minor)
    const SCALE = [110, 130.8, 146.8, 164.8, 196, 220, 261.6, 293.7];
    const BEAT = 2.8;
    function melodyTick() {
      if (!bgPlaying) return;
      if (Math.random() < 0.65) {
        const t = ctx.currentTime;
        const freq = SCALE[Math.floor(Math.random() * SCALE.length)];
        const o2 = ctx.createOscillator();
        const g3 = ctx.createGain();
        const flt2 = ctx.createBiquadFilter(); flt2.type = 'lowpass'; flt2.frequency.value = 900;
        o2.type = 'triangle'; o2.frequency.value = freq;
        o2.connect(flt2); flt2.connect(g3); g3.connect(bgGain);
        g3.gain.setValueAtTime(0, t);
        g3.gain.linearRampToValueAtTime(0.18, t + 0.4);
        g3.gain.exponentialRampToValueAtTime(0.001, t + BEAT * 0.9);
        o2.start(t); o2.stop(t + BEAT); bgNodes.push(o2);
      }
      setTimeout(melodyTick, BEAT * 1000 + (Math.random() * 400 - 200));
    }
    setTimeout(melodyTick, 1500);

    // Occasional percussive hit
    function percTick() {
      if (!bgPlaying) return;
      if (Math.random() < 0.45) {
        const t2 = ctx.currentTime;
        const o3 = ctx.createOscillator(); const g4 = ctx.createGain();
        o3.connect(g4); g4.connect(bgGain);
        o3.type = 'sine';
        o3.frequency.setValueAtTime(80, t2);
        o3.frequency.exponentialRampToValueAtTime(30, t2 + 0.3);
        g4.gain.setValueAtTime(0.35, t2);
        g4.gain.exponentialRampToValueAtTime(0.001, t2 + 0.5);
        o3.start(t2); o3.stop(t2 + 0.55); bgNodes.push(o3);
      }
      setTimeout(percTick, 3000 + Math.random() * 4000);
    }
    setTimeout(percTick, 2000);
  }

  function stopBGM() {
    bgPlaying = false;
    if (bgGain && ctx) {
      bgGain.gain.setValueAtTime(bgGain.gain.value, ctx.currentTime);
      bgGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);
    }
    setTimeout(() => { bgNodes.forEach(n => { try { n.stop?.(); n.disconnect?.(); } catch(e){} }); bgNodes = []; }, 2000);
  }

  function duckBGM(duration = 2) {
    if (!bgGain || !ctx) return;
    const t = ctx.currentTime;
    bgGain.gain.setValueAtTime(bgGain.gain.value, t);
    bgGain.gain.linearRampToValueAtTime(0.04, t + 0.1);
    bgGain.gain.linearRampToValueAtTime(0.5, t + duration);
  }

  // setVolume is the single control for everything
  function setVolume(v) {
    vol = Math.max(0, Math.min(1, v));
    if (masterGain && ctx) masterGain.gain.setTargetAtTime(vol, ctx.currentTime, 0.01);
    const icon = document.getElementById('vol-icon');
    if (icon) icon.innerHTML = volIco(vol);
  }

  function toggleMute() {
    setVolume(vol > 0 ? 0 : 0.6);
    return vol === 0;
  }

  return { click, navigate, mail, urgentMail, evidence, virusAlert, scan, glitch,
           win, lose, proxy, purge, winOpen, licenseOk, licenseExpired,
           startBGM, stopBGM, duckBGM, setVolume, toggleMute,
           getVol: () => vol };
})();

function startupSeq(){
  const bar=document.getElementById('su-bar');const msg=document.getElementById('su-msg');
  const steps=[[0,'Initialisation du noyau...'],[8,'Chargement des pilotes...'],[18,'Montage volumes chiffrés...'],[30,'Configuration réseau TOR...'],[42,'Établissement tunnel anonyme...'],[55,'Masquage identité réseau...'],[65,'Modules de sécurité...'],[76,'Vérification intégrité...'],[87,'Interface GhostOS...'],[95,'Services de protection...'],[100,'Système prêt. Connexion établie.']];
  let i=0;
  const run=()=>{
    if(i>=steps.length){
      setTimeout(()=>{
        const s=document.getElementById('startup');s.style.opacity='0';s.style.transition='opacity .6s';
        setTimeout(()=>{
          s.remove();
          // Reveal desktop now that startup is done
          const desk = document.getElementById('desktop');
          const tbar = document.getElementById('taskbar');
          if (desk) desk.style.visibility = '';
          if (tbar) tbar.style.visibility = '';
          G.running=true;
          const save = G._resumeData; G._resumeData = null;
          if (save) restoreGame(save);   // partie sauvegardée : on reprend son état
          else {
            initEvMap();
            initLockedPages();
            initProceduralGen(); // Chains, network statuses, secondary objective
          }
          initMatrix();startTimer();startClock();
          if (save) afterRestore(save); else { initMails(); schedLic(CONFIG.LIC_FIRST_MS); }
          AUD.startBGM();
          schedVirus();
          schedCorpAttack(); // THE CORPORATION starts attacking
          schedScreamer(); // 5 screamers spread across the run
          // First mission; each next one is scheduled when the previous one ends
          schedNextMission(save ? 60000 : CONFIG.MISSION_FIRST_MS);
          openWin('mail');
          if (save) setTimeout(()=>{openWin('browser');showNotif('↻ Partie reprise',`${G.evidence.length}/${G.EVID_NEED} preuves — traçage ${Math.round(G.tracking)} %.`,'lic');if(save.hadMission)showNotif('🎯 Mission annulée','La mission en cours a été perdue à la déconnexion. Une nouvelle arrive bientôt.','warn');},900);
          else setTimeout(()=>{openWin('browser');showNotif('📧 3 messages non lus','Message URGENT de SPECTR3 + message de vos clients !','warn');showNotif('🛡 Antivirus',`Premier code PIN dans ~${Math.round(CONFIG.LIC_FIRST_MS/1000)} secondes.`,'err');showNotif('🧹 Astuce','Purgez régulièrement le cache TOR dans la barre !','lic');},900);
        },600);
      },300);return;
    }
    const[pct,txt]=steps[i++];bar.style.width=pct+'%';msg.textContent=txt;
    setTimeout(run,180+Math.random()*200);
  };
  setTimeout(run,400);
}
