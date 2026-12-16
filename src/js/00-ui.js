// ================================================================
// UI KIT — icônes SVG (sprite défini en haut de body.html)
// ================================================================
// ico('globe') → <svg class="ico"><use href="#i-globe"/></svg>
function ico(name, extra = '') {
  return `<svg class="ico ${extra}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
}
// Icône du volume selon un niveau 0–1
function volIco(v) { return ico(v <= 0 ? 'vol-x' : v < 0.4 ? 'vol-low' : 'vol'); }
