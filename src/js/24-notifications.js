// ================================================================
// GLITCH & NOTIFICATIONS
// ================================================================
function trigGlitch(n=2){
  AUD.glitch();
  const ov=document.getElementById('glitch-ov');let i=0;
  const r=()=>{ov.classList.add('on');setTimeout(()=>{ov.classList.remove('on');if(++i<n)setTimeout(r,180+Math.random()*220);},130);};r();
}
const notifHistory = []; // {title, msg, type, time}
let unreadNotifs = 0;

const NOTIF_MAX = 3;
function dismissToast(d){ if(!d.isConnected||d.classList.contains('out'))return; d.classList.add('out'); setTimeout(()=>d.remove(),320); }
function showNotif(title,msg,type='lic'){
  // Store in history
  const now = new Date();
  const timeStr = String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0')+':'+String(now.getSeconds()).padStart(2,'0');
  notifHistory.unshift({title, msg, type, time:timeStr});
  if (notifHistory.length > 30) notifHistory.pop();
  // Update badge if panel is closed
  const panel = document.getElementById('notif-hist-panel');
  if (!panel?.classList.contains('on')) {
    unreadNotifs++;
    const badge = document.getElementById('notif-hist-badge');
    if (badge) { badge.style.display='flex'; badge.textContent = unreadNotifs > 9 ? '9+' : unreadNotifs; }
  }
  // Show toast
  // Au plus NOTIF_MAX à l'écran : les plus anciennes partent dans l'historique
  const c=document.getElementById('notifs');const d=document.createElement('div');
  d.className=`notif ${type}`;d.innerHTML=`<div class="nt ${type}">${title}</div><div>${msg}</div>`;
  c.appendChild(d);d.onclick=()=>dismissToast(d);
  const live=[...c.querySelectorAll('.notif:not(.out)')];
  live.slice(0,Math.max(0,live.length-NOTIF_MAX)).forEach(dismissToast);
  setTimeout(()=>dismissToast(d),type==='err'?7000:5000);
}

function toggleNotifHistory() {
  const panel = document.getElementById('notif-hist-panel');
  if (!panel) return;
  const isOpen = panel.classList.contains('on');
  if (isOpen) {
    panel.classList.remove('on');
  } else {
    panel.classList.add('on');
    unreadNotifs = 0;
    const badge = document.getElementById('notif-hist-badge');
    if (badge) badge.style.display = 'none';
    renderNotifHistory();
  }
}

function renderNotifHistory() {
  const list = document.getElementById('notif-hist-list');
  if (!list) return;
  if (notifHistory.length === 0) {
    list.innerHTML = '<div style="padding:20px;text-align:center;color:#444;font-size:13px;">Aucune notification</div>';
    return;
  }
  list.innerHTML = notifHistory.map(n => `
    <div class="nh-item">
      <span class="nh-time">${n.time}</span>
      <div class="nh-title ${n.type}">${n.title}</div>
      <div class="nh-msg">${n.msg}</div>
    </div>`).join('');
}

function clearNotifHistory() {
  notifHistory.length = 0;
  renderNotifHistory();
}

// Close panel on outside click
document.addEventListener('mousedown', e => {
  const panel = document.getElementById('notif-hist-panel');
  const btn = document.getElementById('notif-hist-btn');
  if (panel?.classList.contains('on') && !panel.contains(e.target) && !btn?.contains(e.target)) {
    panel.classList.remove('on');
  }
});

