// ================================================================
// CONFIG — single source of truth for every game rule.
// The debrief, the mails and the README all quote these values.
// ================================================================
const CONFIG = {
  GAME_REAL_MIN:      30,            // real minutes for the 12 system hours
  GAME_IG_SEC:        12*3600,       // 12 in-game hours
  EVID_NEED:          15,            // proofs required to submit
  MAX_FAKES:          2,             // max fake proofs tolerated at submission
  FAKE_RATIO:         0.25,          // share of proofs falsified by the CORP
  INTRUSION_CHANCE:   0.35,          // chance of intrusion mini-game on collect
  COLLECT_SCAN_MS:    5000,          // extraction scan before a proof is secured
  LIC_DUR_MS:         3.5*60*1000,   // AV licence validity after activation
  LIC_FIRST_MS:       50*1000,       // first PIN mail
  PIN_VALID_MS:       4*60*1000,     // a PIN can be entered up to 4 min after reception
  PIN_RESEND_MS:      3*60*1000,     // a missed PIN is replaced after 3 min
  PURGE_AMOUNT:       4,             // % tracking removed by a purge
  PURGE_DELAY_MS:     120*1000,      // purge cooldown
  PURGE_TURBO_MS:     60*1000,       // purge cooldown with PurgeTurbo
  PROXY_REDUCTION:    8,             // % tracking removed per proxy node
  CLOAK_DUR_MS:       45*1000,
  CLOAK_CD_MS:        180*1000,
  MISSION_FIRST_MS:   90*1000,
  MISSION_TTL_MS:     4*60*1000,     // time to launch the hack once a mission arrives
  MISSION_INTERVAL_MS:7*60*1000,     // delay before the next mission
  MAX_STRIKES:        3,
  NET_MONITORED_MULT: 1.5,
  NET_SECURE_MULT:    0.5,
  TRACK_MULT:         1.0,           // base tracking multiplier (difficulty)
  OMEGA_WINDOW_MS:    5*60*1000,     // time to grab PROTOCOL_OMEGA after the twist
  VERIFIER_PRICE:     80,
  VERIFIER_USES:      3,
  CRACK_PRICE:        120,
};
// Readable versions for texts
const fmtMin = ms => { const s = Math.round(ms/1000), m = Math.floor(s/60), r = s%60; return r ? `${m} min ${String(r).padStart(2,'0')}` : `${m} min`; };

// ================================================================
// GAME CLOCK — every gameplay timer goes through here so that the
// pause really freezes everything (missions, PINs, viruses, attacks...)
// ================================================================
const CLOCK = {
  tasks: new Set(),
  now() { return Date.now() - G.pausedMs - (G.paused ? Date.now() - G._pauseStartMs : 0); },
  after(ms, fn) { const t = { due: this.now() + ms, fn }; this.tasks.add(t); return t; },
  every(ms, fn) { const t = { due: this.now() + ms, fn, period: ms }; this.tasks.add(t); return t; },
  cancel(t) { if (t) this.tasks.delete(t); },
  tick() {
    if (G.paused) return;
    const n = this.now();
    for (const t of [...this.tasks]) {
      if (!this.tasks.has(t) || n < t.due) continue;
      if (t.period) t.due += t.period; else this.tasks.delete(t);
      try { t.fn(); } catch (e) { console.error('[CLOCK]', e); }
    }
  },
};
setInterval(() => CLOCK.tick(), 100);

