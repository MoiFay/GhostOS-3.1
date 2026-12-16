// ================================================================
// SCREAMER SYSTEM — pure fright, zero gameplay impact
// ================================================================
// SVG scary face generators
const SCREAMER_FACES = [
  // Face 1: wide mouth screaming face, hollow eyes
  (c) => `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" width="320" height="352" style="filter:drop-shadow(0 0 40px ${c})">
    <ellipse cx="100" cy="100" rx="90" ry="105" fill="#0a0000" stroke="${c}" stroke-width="3"/>
    <!-- hollow eyes -->
    <ellipse cx="65" cy="80" rx="22" ry="28" fill="#000" stroke="${c}" stroke-width="2"/>
    <ellipse cx="135" cy="80" rx="22" ry="28" fill="#000" stroke="${c}" stroke-width="2"/>
    <circle cx="65" cy="80" r="8" fill="${c}" opacity="0.9"/>
    <circle cx="135" cy="80" r="8" fill="${c}" opacity="0.9"/>
    <!-- screaming mouth -->
    <ellipse cx="100" cy="155" rx="45" ry="38" fill="#110000" stroke="${c}" stroke-width="2.5"/>
    <rect x="75" y="140" width="50" height="6" fill="${c}" opacity="0.6" rx="2"/>
    <rect x="75" y="162" width="50" height="6" fill="${c}" opacity="0.6" rx="2"/>
    <!-- teeth -->
    ${['80','91','102','113'].map(x => `<rect x="${x}" y="140" width="9" height="16" fill="#ddd" rx="1"/>`).join('')}
    ${['80','91','102','113'].map(x => `<rect x="${x}" y="158" width="9" height="14" fill="#999" rx="1"/>`).join('')}
    <!-- veins on forehead -->
    <path d="M60,40 Q70,30 80,45" stroke="${c}" stroke-width="1.5" fill="none" opacity="0.5"/>
    <path d="M120,35 Q130,25 145,40" stroke="${c}" stroke-width="1.5" fill="none" opacity="0.5"/>
    <!-- nose -->
    <path d="M90,115 Q100,125 110,115" stroke="${c}" stroke-width="1.5" fill="none"/>
  </svg>`,

  // Face 2: distorted face, asymmetric, cracked
  (c) => `<svg viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg" width="300" height="345" style="filter:drop-shadow(0 0 50px ${c});transform:rotate(-3deg)">
    <ellipse cx="100" cy="110" rx="85" ry="105" fill="#050005" stroke="${c}" stroke-width="2"/>
    <!-- cracked lines -->
    <path d="M40,40 L60,80 L45,120" stroke="${c}" stroke-width="1" fill="none" opacity="0.4"/>
    <path d="M155,50 L140,90 L160,130" stroke="${c}" stroke-width="1" fill="none" opacity="0.4"/>
    <!-- mismatched eyes -->
    <ellipse cx="68" cy="90" rx="25" ry="18" fill="#000" stroke="${c}" stroke-width="2"/>
    <ellipse cx="138" cy="85" rx="15" ry="30" fill="#000" stroke="${c}" stroke-width="2"/>
    <circle cx="68" cy="90" r="10" fill="${c}"/>
    <circle cx="138" cy="85" r="6" fill="${c}"/>
    <!-- pupils -->
    <circle cx="65" cy="88" r="4" fill="#000"/>
    <circle cx="136" cy="83" r="2" fill="#000"/>
    <!-- crooked grin with blood -->
    <path d="M55,155 Q75,175 100,165 Q130,155 150,170" stroke="${c}" stroke-width="3" fill="none"/>
    <path d="M70,157 L70,175" stroke="${c}" stroke-width="1.5" opacity="0.7"/>
    <path d="M90,160 L88,178" stroke="${c}" stroke-width="1.5" opacity="0.7"/>
    <path d="M110,158 L112,176" stroke="${c}" stroke-width="1.5" opacity="0.7"/>
    <!-- drips -->
    <path d="M80,175 Q82,190 80,200" stroke="${c}" stroke-width="2" fill="none" opacity="0.8"/>
    <path d="M105,172 Q107,185 105,195" stroke="${c}" stroke-width="2" fill="none" opacity="0.8"/>
  </svg>`,

  // Face 3: skull-like, dark sockets, sharp features
  (c) => `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" width="290" height="348" style="filter:drop-shadow(0 0 60px ${c})">
    <ellipse cx="100" cy="105" rx="88" ry="100" fill="#020002" stroke="${c}" stroke-width="2.5"/>
    <!-- deep eye sockets -->
    <ellipse cx="65" cy="90" rx="28" ry="25" fill="#000" stroke="${c}" stroke-width="1.5"/>
    <ellipse cx="135" cy="90" rx="28" ry="25" fill="#000" stroke="${c}" stroke-width="1.5"/>
    <!-- glowing eyes inside -->
    <ellipse cx="65" cy="90" rx="14" ry="12" fill="${c}" opacity="0.15"/>
    <ellipse cx="135" cy="90" rx="14" ry="12" fill="${c}" opacity="0.15"/>
    <circle cx="65" cy="90" r="6" fill="${c}" opacity="0.8"/>
    <circle cx="135" cy="90" r="6" fill="${c}" opacity="0.8"/>
    <!-- nose cavity -->
    <path d="M88,120 L100,140 L112,120 Z" fill="#000" stroke="${c}" stroke-width="1" opacity="0.7"/>
    <!-- wide open mouth -->
    <rect x="50" y="158" width="100" height="55" rx="8" fill="#000" stroke="${c}" stroke-width="2"/>
    <!-- top teeth row -->
    ${[53,67,81,95,109,123,137].map(x => `<rect x="${x}" y="159" width="11" height="20" fill="#cccccc" rx="2"/>`).join('')}
    <!-- bottom teeth -->
    ${[53,67,81,95,109,123,137].map(x => `<rect x="${x}" y="192" width="11" height="18" fill="#aaaaaa" rx="2"/>`).join('')}
    <!-- tongue -->
    <ellipse cx="100" cy="200" rx="25" ry="10" fill="#880020" opacity="0.8"/>
    <!-- cheekbones -->
    <path d="M20,95 Q35,80 50,90" stroke="${c}" stroke-width="2" fill="none" opacity="0.5"/>
    <path d="M180,95 Q165,80 150,90" stroke="${c}" stroke-width="2" fill="none" opacity="0.5"/>
  </svg>`,

  // Face 4: glitch/static face — corrupted digital horror
  (c) => `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" width="310" height="341" style="filter:drop-shadow(0 0 40px ${c})">
    <ellipse cx="100" cy="110" rx="90" ry="105" fill="#000505" stroke="${c}" stroke-width="2"/>
    <!-- glitch lines -->
    <rect x="20" y="70" width="160" height="3" fill="${c}" opacity="0.3"/>
    <rect x="20" y="85" width="120" height="2" fill="${c}" opacity="0.2" transform="translate(15,0)"/>
    <rect x="20" y="130" width="160" height="4" fill="${c}" opacity="0.25"/>
    <rect x="20" y="160" width="90" height="2" fill="${c}" opacity="0.2"/>
    <!-- offset eye left -->
    <g transform="translate(-4, 0)">
      <ellipse cx="68" cy="85" rx="20" ry="22" fill="#000" stroke="${c}" stroke-width="2"/>
      <circle cx="68" cy="85" r="9" fill="${c}"/>
      <circle cx="70" cy="82" r="4" fill="#fff"/>
    </g>
    <!-- offset eye right (glitched higher) -->
    <g transform="translate(6,-8)">
      <ellipse cx="132" cy="85" rx="20" ry="22" fill="#000" stroke="${c}" stroke-width="2"/>
      <circle cx="132" cy="85" r="9" fill="${c}"/>
      <circle cx="134" cy="82" r="4" fill="#fff"/>
    </g>
    <!-- corrupted mouth -->
    <rect x="55" y="148" width="90" height="42" rx="5" fill="#000" stroke="${c}" stroke-width="2"/>
    <rect x="55" y="148" width="90" height="8" fill="${c}" opacity="0.15"/>
    <rect x="55" y="182" width="90" height="8" fill="${c}" opacity="0.15"/>
    <!-- teeth random -->
    ${[58,70,82,94,106,118,130].map((x,i)=>`<rect x="${x}" y="${148+2}" width="10" height="${14+i%3*3}" fill="#ddd" opacity="${0.7+i*0.05}" rx="1"/>`).join('')}
    <!-- static noise dots -->
    ${Array.from({length:30},(_,i)=>`<rect x="${20+Math.floor(i*6.2)%170}" y="${30+Math.floor(i*7.3)%160}" width="2" height="2" fill="${c}" opacity="${0.1+i%5*0.05}"/>`).join('')}
  </svg>`,

  // Face 5: Extreme close-up terror face
  (c) => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="340" height="340" style="filter:drop-shadow(0 0 50px ${c})">
    <!-- full bleed face fill -->
    <ellipse cx="100" cy="95" rx="110" ry="120" fill="#080000" stroke="${c}" stroke-width="3"/>
    <!-- exaggerated wide eyes -->
    <ellipse cx="55" cy="75" rx="35" ry="30" fill="#000" stroke="${c}" stroke-width="2.5"/>
    <ellipse cx="145" cy="75" rx="35" ry="30" fill="#000" stroke="${c}" stroke-width="2.5"/>
    <!-- irises -->
    <circle cx="55" cy="78" r="16" fill="#330000"/>
    <circle cx="145" cy="78" r="16" fill="#330000"/>
    <!-- pupils dilated -->
    <circle cx="55" cy="78" r="12" fill="${c}" opacity="0.7"/>
    <circle cx="145" cy="78" r="12" fill="${c}" opacity="0.7"/>
    <!-- tiny pupils -->
    <circle cx="52" cy="75" r="4" fill="#fff"/>
    <circle cx="142" cy="75" r="4" fill="#fff"/>
    <!-- veins in eyes -->
    <path d="M25,60 Q40,72 50,72" stroke="${c}" stroke-width="1" fill="none" opacity="0.6"/>
    <path d="M25,88 Q38,80 48,82" stroke="${c}" stroke-width="1" fill="none" opacity="0.6"/>
    <path d="M175,60 Q160,72 150,72" stroke="${c}" stroke-width="1" fill="none" opacity="0.6"/>
    <!-- mouth tear wide open -->
    <path d="M30,145 Q100,200 170,145" fill="${c}" opacity="0.1" stroke="${c}" stroke-width="2"/>
    <path d="M30,145 Q100,185 170,145" fill="#000"/>
    <!-- teeth both jaws -->
    ${[35,50,65,80,95,110,125,140,155].map(x=>`<rect x="${x}" y="145" width="12" height="20" fill="#eee" rx="2"/>`).join('')}
    ${[35,50,65,80,95,110,125,140,155].map(x=>`<rect x="${x}" y="168" width="12" height="18" fill="#ccc" rx="2"/>`).join('')}
    <!-- blood drip from mouth corner -->
    <path d="M30,148 Q28,165 32,190" stroke="${c}" stroke-width="3" fill="none"/>
    <circle cx="31" cy="192" r="5" fill="${c}"/>
    <!-- forehead texture -->
    <path d="M60,20 Q100,10 140,20" stroke="${c}" stroke-width="1" fill="none" opacity="0.3"/>
    <path d="M40,35 Q100,22 160,35" stroke="${c}" stroke-width="1" fill="none" opacity="0.2"/>
  </svg>`,
];

const SCREAMER_TEXTS = [
  'ILS VOUS ONT TROUVÉ',
  'TROP TARD',
  'JE VOUS VOIS',
  'VOUS ÊTES MORT',
  'MAMADOUSTAR VOUS ATTEND',
];

const SCREAMER_COLORS = ['#ff0000','#ff2200','#cc0000','#ff0040','#dd0000'];

let screamerFired = 0;
const SCREAMER_MAX = 5;

function schedScreamer() {
  if (screamerFired >= SCREAMER_MAX || G.gameOver) return;
  // 2.5 to 6 minutes between screamers
  const delay = (2.5 * 60 + Math.random() * 3.5 * 60) * 1000;
  CLOCK.after(delay, () => {
    if (!G.gameOver && screamerFired < SCREAMER_MAX && !isMinigameOpen()) fireScreamer();
    schedScreamer();
  });
}

function fireScreamer() {
  if (G.gameOver) return;
  screamerFired++;
  const idx = Math.floor(Math.random() * SCREAMER_FACES.length);
  const color = SCREAMER_COLORS[Math.floor(Math.random() * SCREAMER_COLORS.length)];
  const text  = SCREAMER_TEXTS[Math.floor(Math.random() * SCREAMER_TEXTS.length)];
  const el    = document.getElementById('screamer');
  const inner = document.getElementById('screamer-inner');
  if (!el || !inner) return;

  inner.innerHTML = `
    <div style="animation:screamPop 0.08s ease;margin-bottom:16px;">
      ${SCREAMER_FACES[idx](color)}
    </div>
    <div style="font-size:32px;font-weight:900;color:${color};letter-spacing:8px;font-family:var(--font);
      text-shadow:0 0 40px ${color},0 0 80px ${color};animation:screamPop .08s ease;">
      ${text}
    </div>`;
  el.style.display = 'flex';
  el.style.background = `radial-gradient(ellipse at center, rgba(${color === '#ff0000' ? '60,0,0' : color === '#ff0040' ? '60,0,20' : '50,0,0'},.95) 0%, #000 70%)`;

  // REAL SCREAM AUDIO — layered noise burst + high pitch shriek
  try {
    const actx = new (window.AudioContext || window.webkitAudioContext)();

    // White noise burst (the "body" of a scream)
    const bufLen = actx.sampleRate * 1.2;
    const buf = actx.createBuffer(1, bufLen, actx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      // Shaped noise: loud at start, fades
      const env = Math.max(0, 1 - i / (bufLen * 0.7));
      data[i] = (Math.random() * 2 - 1) * env * env;
    }
    const noise = actx.createBufferSource();
    noise.buffer = buf;
    // Bandpass to shape it like a voice
    const bp = actx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 0.8;
    const noiseGain = actx.createGain();
    noiseGain.gain.setValueAtTime(1.2, actx.currentTime);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + 1.1);
    noise.connect(bp); bp.connect(noiseGain); noiseGain.connect(actx.destination);
    noise.start();

    // High pitch oscillator shriek (the "scream" frequency)
    const shriek = actx.createOscillator();
    const shriekG = actx.createGain();
    const dist = actx.createWaveShaper();
    // Hard clip distortion curve
    const curve = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = (i * 2) / 256 - 1;
      curve[i] = Math.max(-1, Math.min(1, x * 8));
    }
    dist.curve = curve;
    shriek.type = 'sawtooth';
    shriek.frequency.setValueAtTime(1800, actx.currentTime);
    shriek.frequency.linearRampToValueAtTime(800, actx.currentTime + 0.5);
    shriek.frequency.linearRampToValueAtTime(1400, actx.currentTime + 0.8);
    shriek.frequency.linearRampToValueAtTime(300, actx.currentTime + 1.1);
    shriekG.gain.setValueAtTime(0.7, actx.currentTime);
    shriekG.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + 1.2);
    shriek.connect(dist); dist.connect(shriekG); shriekG.connect(actx.destination);
    shriek.start(actx.currentTime);
    shriek.stop(actx.currentTime + 1.2);

  } catch(e) {}

  // Hold for 2 seconds then close
  setTimeout(closeScreamer, 2000);
}

function closeScreamer() {
  const el = document.getElementById('screamer');
  if (el) { el.style.display = 'none'; el.style.background = 'rgba(0,0,0,.88)'; }
}

// Source-code proxy nodes (inspector) — use same findProxy(), counted normally

