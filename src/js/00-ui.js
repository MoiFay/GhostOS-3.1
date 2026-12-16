// ================================================================
// UI KIT — icônes SVG (sprite défini en haut de body.html)
// ================================================================
// ico('globe') → <svg class="ico"><use href="#i-globe"/></svg>
function ico(name, extra = '') {
  return `<svg class="ico ${extra}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
}
// Icône du volume selon un niveau 0–1
function volIco(v) { return ico(v <= 0 ? 'vol-x' : v < 0.4 ? 'vol-low' : 'vol'); }

// Carte « page inaccessible » commune (identifiants, réseau hors-ligne, chiffrement)
// tone : 'r' (menace), 'y' (preuve / achat), 'g' (action)
function blockedCard({ icon, tone = 'r', title, body, action = '', foot = '' }) {
  return `<div class="blk-card tone-${tone}">
    <div class="blk-ico">${ico(icon)}</div>
    <div class="blk-title">${title}</div>
    <div class="blk-body">${body}</div>
    ${action}
    ${foot ? `<div class="blk-foot">${foot}</div>` : ''}
  </div>`;
}

// Bandeau en haut de chaque site : domaine + état du réseau pour cette partie
function siteBarHtml(id, pg) {
  if (!pg?.url || pg.url.startsWith('ghost://')) return '';
  let net = null;
  for (const [d, pages] of Object.entries(typeof DOMAIN_MAP !== 'undefined' ? DOMAIN_MAP : {})) if (pages.includes(id)) net = d;
  const st = net ? G.netStatus?.[net] : null;
  const chip = st === 'monitored' ? `<span class="site-chip r">${ico('alert')} RÉSEAU SURVEILLÉ · traçage ×${CONFIG.NET_MONITORED_MULT}</span>`
             : st === 'secure'    ? `<span class="site-chip c">${ico('shield')} RÉSEAU SÉCURISÉ · traçage ×${CONFIG.NET_SECURE_MULT}</span>`
             : `<span class="site-chip">${ico('lock')} TOR · chiffré</span>`;
  return `<div class="site-bar"><span class="site-dom">${pg.url.split('/')[0]}</span>${chip}</div>`;
}
