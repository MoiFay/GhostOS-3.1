// ================================================================
// MINIGAME ENGINE
// ================================================================
let mg = null; // current minigame state

function isMinigameOpen() { return !!document.getElementById('mg-modal')?.classList.contains('on'); }

function launchMinigame(mission) {
  if (!mission || G.gameOver || isMinigameOpen()) return;
  mission.state = 'running';
  CLOCK.cancel(missionWorkTimer); // the hack is launched: the launch deadline no longer applies
  mg = null;
  const type = mission.puzzle;
  document.getElementById('mg-modal').classList.add('on');
  document.getElementById('mg-title').textContent = '⚙ HACKING — ' + mission.tmpl.genTitle().toUpperCase();
  if (type === 'sequence')  buildSeqPuzzle(mission);
  else if (type === 'route') buildRoutePuzzle(mission);
  else if (type === 'decode') buildDecodePuzzle(mission);
}

function oldCloseMG_removed(){}

// ---- PUZZLE 1: SEQUENCE ----
// Show a 4-symbol sequence, player must reproduce it by clicking buttons
function buildSeqPuzzle(mission) {
  const SYMS = ['△','□','○','◇','★','⬡','⬢','⬟'];
  const LEN = 4;
  const seq = Array.from({length:LEN}, () => SYMS[Math.floor(Math.random()*SYMS.length)]);
  let step = 0;
  let showing = true;
  let timeLeft = 60;
  let attempts = 0;
  const MAX_ERRORS = 4;
  mg = { seq, step };

  function render() {
    document.getElementById('mg-body').innerHTML = `
      <div class="mg-instr">Mémorisez la séquence affichée pendant 3 secondes, puis reproduisez-la dans l'ordre. 4 erreurs tolérées.</div>
      <div class="mg-tbar"><div class="mg-tfill${timeLeft<20?' crit':timeLeft<35?' low':''}" id="mg-tf" style="width:${(timeLeft/60)*100}%"></div></div>
      <div class="sq-disp" id="sq-disp">${showing ? seq.join('  ') : '? ? ? ?'}</div>
      <div id="sq-input" style="font-size:18px;letter-spacing:6px;text-align:center;color:var(--td);padding:8px;min-height:36px;">${'◈ '.repeat(step)}${'_ '.repeat(LEN-step)}</div>
      <div class="sq-grid">${SYMS.map(s=>`<button class="sq-btn" onclick="seqClick('${s}')">${s}</button>`).join('')}</div>
      <div id="sq-fb"></div>`;
  }

  render();
  // Hide sequence after 3s
  setTimeout(() => {
    showing = false;
    const el = document.getElementById('sq-disp');
    if (el) el.textContent = '? ? ? ?';
  }, 3000);

  window.seqClick = (sym) => {
    if (!mg || G.gameOver) return;
    if (sym === seq[step]) {
      step++;
      mg.step = step;
      const inp = document.getElementById('sq-input');
      if (inp) inp.innerHTML = `<span style="color:var(--cy)">${seq.slice(0,step).join('  ')}</span>${'  _ '.repeat(LEN-step)}`;
      if (step >= LEN) {
        document.getElementById('sq-fb').innerHTML = '<div class="mg-fb ok">✅ Séquence correcte — accès accordé !</div>';
        AUD.licenseOk();
        setTimeout(() => closeMG(true), 1000);
      }
    } else {
      attempts++;
      const b = [...document.querySelectorAll('.sq-btn')].find(b=>b.textContent===sym);
      if (b) { b.classList.add('wrong'); setTimeout(()=>b.classList.remove('wrong'),400); }
      if (attempts >= MAX_ERRORS) {
        document.getElementById('sq-fb').innerHTML = '<div class="mg-fb err">❌ Trop d\'erreurs — connexion terminée.</div>';
        AUD.licenseExpired();
        setTimeout(() => closeMG(false), 1200);
      } else {
        step = 0; mg.step = 0;
        const inp = document.getElementById('sq-input');
        if (inp) inp.innerHTML = `<span style="color:var(--r)">Erreur ${attempts}/${MAX_ERRORS}</span> — recommencez`;
      }
    }
  };

  // Timer
  clearInterval(window._mgTimerIv);
  window._mgTimerIv = setInterval(() => {
    if (G.paused) return;
    timeLeft--;
    const tf = document.getElementById('mg-tf');
    if (tf) { tf.style.width=(timeLeft/60*100)+'%'; tf.className='mg-tfill'+(timeLeft<20?' crit':timeLeft<35?' low':''); }
    if (timeLeft<=0) { clearInterval(window._mgTimerIv); const b=document.getElementById('mg-body'); if(b) b.insertAdjacentHTML('beforeend','<div class="mg-fb err">⏱ Temps écoulé — échec.</div>'); setTimeout(()=>closeMG(false),1200); }
  }, 1000);
}

// ---- PUZZLE 2: ROUTE ----
// Find path from S to E on a 5x5 grid avoiding blocked cells
function buildRoutePuzzle(mission) {
  mg = { type: 'route' };
  const SIZE = 5;
  const startIdx = 0, endIdx = SIZE*SIZE-1;

  // Generate a grid that GUARANTEES at least one valid path (BFS check)
  function hasPath(blocked) {
    const visited = new Set([startIdx]);
    const queue = [startIdx];
    while (queue.length) {
      const cur = queue.shift();
      if (cur === endIdx) return true;
      const row = Math.floor(cur/SIZE), col = cur%SIZE;
      [[row-1,col],[row+1,col],[row,col-1],[row,col+1]].forEach(([r,c]) => {
        if (r<0||r>=SIZE||c<0||c>=SIZE) return;
        const ni = r*SIZE+c;
        if (!visited.has(ni) && !blocked.has(ni)) { visited.add(ni); queue.push(ni); }
      });
    }
    return false;
  }

  let blocked = new Set();
  let attempts = 0;
  do {
    blocked = new Set();
    while (blocked.size < 5) {
      const i = Math.floor(Math.random()*SIZE*SIZE);
      if (i !== startIdx && i !== endIdx) blocked.add(i);
    }
    attempts++;
  } while (!hasPath(blocked) && attempts < 100);

  let path = new Set([startIdx]);
  let current = startIdx;
  let timeLeft = 90;

  function render() {
    let gridHTML = `<div class="rt-grid" style="grid-template-columns:repeat(${SIZE},46px)">`;
    for (let i=0; i<SIZE*SIZE; i++) {
      let cls = 'rt-node', label = '';
      if (i===startIdx){cls+=' start';label='S';}
      else if(i===endIdx){cls+=' end';label='E';}
      else if(blocked.has(i)){cls+=' blocked';label='█';}
      else if(path.has(i)){cls+=' path';label='◈';}
      gridHTML += `<div class="${cls}" onclick="routeClick(${i})">${label}</div>`;
    }
    gridHTML += '</div>';
    document.getElementById('mg-body').innerHTML = `
      <div class="mg-instr">Tracez un chemin de <span style="color:var(--g)">S</span> jusqu'à <span style="color:var(--y)">E</span> en cliquant sur les cases adjacentes. Évitez les cases bloquées (█).</div>
      <div class="mg-tbar"><div class="mg-tfill${timeLeft<25?' crit':timeLeft<45?' low':''}" id="mg-tf" style="width:${(timeLeft/90)*100}%"></div></div>
      ${gridHTML}
      <div id="rt-fb"></div>`;
  }

  render();

  window.routeClick = (idx) => {
    if(!mg||G.gameOver) return;
    if(blocked.has(idx)) return;
    const row=Math.floor(idx/SIZE), col=idx%SIZE;
    const curRow=Math.floor(current/SIZE), curCol=current%SIZE;
    const adj=(Math.abs(row-curRow)+Math.abs(col-curCol))===1;
    if(!adj){document.getElementById('rt-fb').innerHTML='<div class="mg-fb err">Case non adjacente.</div>';return;}
    if(path.has(idx)){
      // Backtrack — remove everything after idx
      const pathArr = [...path];
      const idxInPath = pathArr.indexOf(idx);
      path = new Set(pathArr.slice(0, idxInPath+1));
      current = idx;
    } else {
      path.add(idx);
      current = idx;
    }
    render();
    if(idx===endIdx){
      document.getElementById('rt-fb').innerHTML='<div class="mg-fb ok">✅ Route établie — accès accordé !</div>';
      AUD.licenseOk();
      setTimeout(()=>closeMG(true),1000);
    }
  };

  clearInterval(window._mgTimerIv);
  window._mgTimerIv = setInterval(()=>{
    if (G.paused) return;
    timeLeft--;
    const tf=document.getElementById('mg-tf');
    if(tf){tf.style.width=(timeLeft/90*100)+'%';tf.className='mg-tfill'+(timeLeft<30?' crit':timeLeft<55?' low':'');}
    if(timeLeft<=0){clearInterval(window._mgTimerIv);const b=document.getElementById('mg-body');if(b)b.innerHTML+='<div class="mg-fb err">⏱ Temps écoulé — échec.</div>';setTimeout(()=>closeMG(false),1200);}
  },1000);
}

// ---- PUZZLE 3: DECODE ----
// Encrypted word, player clicks to select correct letters from a shuffled set
function buildDecodePuzzle(mission) {
  mg = { type: 'decode' };  // fix: ensure mg is set
  const WORDS = ['PHANTOM','CIPHER','WRAITH','SHADOW','NEXUS','VECTOR','SPECTER','ROGUE','VORTEX','SIGNAL','BRIDGE','FALCON'];
  const target = WORDS[Math.floor(Math.random()*WORDS.length)];
  const ALL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%';
  // Pool = target letters shuffled + some noise
  const noise = Array.from({length:12-target.length},()=>ALL[Math.floor(Math.random()*ALL.length)]);
  const pool = [...target.split(''), ...noise].sort(()=>Math.random()-0.5);
  let selected = [];
  let timeLeft = 60;

  function render(){
    document.getElementById('mg-body').innerHTML = `
      <div class="mg-instr">Reconstituez le mot de passe chiffré en cliquant sur les caractères dans le bon ordre. Mot à trouver : <strong style="color:var(--cy)">${target.length} caractères</strong>.</div>
      <div class="mg-tbar"><div class="mg-tfill${timeLeft<20?' crit':timeLeft<35?' low':''}" id="mg-tf" style="width:${(timeLeft/60)*100}%"></div></div>
      <div style="font-size:10px;color:var(--td);margin-bottom:6px;letter-spacing:2px">MOT DE PASSE CIBLE :</div>
      <div class="dc-row" style="margin-bottom:14px">${target.split('').map((_,i)=>`<div class="dc-char ${selected[i]?'ok':''}">${selected[i]||'_'}</div>`).join('')}</div>
      <div style="font-size:10px;color:var(--td);margin-bottom:6px;letter-spacing:2px">CARACTÈRES DISPONIBLES :</div>
      <div class="dc-row">${pool.map((c,i)=>`<div class="dc-char${selected.includes(c)&&selected.indexOf(c)===pool.indexOf(c)?'':''}" id="dc_${i}" onclick="decodeClick('${c}',${i})">${c}</div>`).join('')}</div>
      <div id="dc-fb"></div>`;
  }

  render();

  window.decodeClick = (ch, poolIdx) => {
    if(!mg||G.gameOver)return;
    const el=document.getElementById('dc_'+poolIdx);
    if(el&&el.style.opacity==='0.3')return; // already used
    if(ch===target[selected.length]){
      selected.push(ch);
      if(el){el.style.opacity='0.3';el.style.borderColor='var(--g)';}
      render();
      if(selected.length>=target.length){
        document.getElementById('dc-fb').innerHTML='<div class="mg-fb ok">✅ Mot de passe reconstitué — accès accordé !</div>';
        AUD.licenseOk();
        setTimeout(()=>closeMG(true),1000);
      }
    } else {
      // wrong — reset selection
      selected=[];
      // flash wrong
      if(el){el.classList.add('sel');setTimeout(()=>{el.classList.remove('sel');render();},400);}
      const fb=document.getElementById('dc-fb');
      if(fb)fb.innerHTML='<div class="mg-fb err">Mauvais caractère — recommencez.</div>';
    }
  };

  clearInterval(window._mgTimerIv);
  window._mgTimerIv=setInterval(()=>{
    if (G.paused) return;
    timeLeft--;
    const tf=document.getElementById('mg-tf');
    if(tf){tf.style.width=(timeLeft/60*100)+'%';tf.className='mg-tfill'+(timeLeft<20?' crit':timeLeft<35?' low':'');}
    if(timeLeft<=0){clearInterval(window._mgTimerIv);const b=document.getElementById('mg-body');if(b)b.innerHTML+='<div class="mg-fb err">⏱ Temps écoulé — échec.</div>';setTimeout(()=>closeMG(false),1200);}
  },1000);
}

