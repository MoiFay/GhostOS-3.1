// ================================================================
// MATRIX RAIN
// ================================================================
function initMatrix(){
  const cv=document.getElementById('matrix-canvas');const ctx=cv.getContext('2d');
  cv.width=window.innerWidth;cv.height=window.innerHeight-42;
  const cols=Math.floor(cv.width/16);const drops=Array(cols).fill(0);
  const chars='ABCDEFGHIJKLMNPQRSTUVWXYZabcdefghjklmnpqrstuvwxyz0123456789@#$%&*<>?/\\|{}[]░▒▓∂÷π≈√∑∫◊∆Ω';
  setInterval(()=>{
    ctx.fillStyle='rgba(4,9,4,.05)';ctx.fillRect(0,0,cv.width,cv.height);
    ctx.fillStyle='#00ff41';ctx.font='13px monospace';
    drops.forEach((y,i)=>{const c=chars[Math.floor(Math.random()*chars.length)];ctx.fillText(c,i*16,y*16);if(y*16>cv.height&&Math.random()>.975)drops[i]=0;drops[i]++;});
  },55);
}

// ================================================================
// CONTEXT MENU
// ================================================================
document.getElementById('desktop').addEventListener('contextmenu',e=>{
  e.preventDefault();
  const m=document.getElementById('ctx');
  m.style.left=e.clientX+'px';
  m.style.top=e.clientY+'px';
  // Show "Inspecter" only when browser is open
  const inspectBtn = document.getElementById('ctx-inspect');
  if (inspectBtn) inspectBtn.style.display = openWins['browser'] ? 'flex' : 'none';
  m.classList.add('on');
});
document.addEventListener('click',()=>document.getElementById('ctx').classList.remove('on'));
document.addEventListener('contextmenu',e=>{
  if(e.target.closest('.window')){
    e.preventDefault();
    // Allow right-click inside browser content area to also open inspector menu
    if(e.target.closest('#win-browser')){
      const m=document.getElementById('ctx');
      m.style.left=e.clientX+'px';m.style.top=e.clientY+'px';
      const inspectBtn=document.getElementById('ctx-inspect');
      if(inspectBtn)inspectBtn.style.display='flex';
      m.classList.add('on');
    }
  }
});

