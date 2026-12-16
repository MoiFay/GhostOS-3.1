// ================================================================
// LOGIN SYSTEM — credentials hidden in proofs, unlock hidden pages
// ================================================================

// Credentials hidden in certain proofs (revealed when proof is collected)
const LOGIN_CREDENTIALS = {
  'fin':   { user: 'finance_admin', pass: 'CORP-FIN-2049', page: 'hidden_accounts' },
  'exec':  { user: 'exec01_ghost',  pass: 'PHANTOM_9F2A',  page: 'hidden_orders' },
  'surv':  { user: 'argus_root',    pass: 'WATCH_4EVER',   page: 'hidden_targets' },
};

// Hidden pages unlocked via login
const HIDDEN_PAGES = {
  hidden_accounts: { url:'c0rp-s3cr3t.onion/accounts', render() {
    addT(3.5);
    return `<div class="pt">🔐 COMPTES SECRETS — ACCÈS ADMIN</div>
    <div class="pw">⚠ Accès authentifié — Traçage +3.5%</div>
    <div class="ps"><div class="ptx" style="color:var(--r)">
    COMPTE PERSONNEL — MAMADOUSTAR<br>
    Solde réel : <strong>890,000,000 €</strong><br>
    Dernière transaction : il y a 3 jours<br>
    Destination : CAYMAN_VAULT_7<br>
    IP de connexion : <span style="color:var(--cy)">192.168.44.7</span>
    </div>${pageEvBtn('hidden_accounts')}</div>`;
  }},
  hidden_orders: { url:'sh4d0w-exec.onion/orders', render() {
    addT(4.5);
    return `<div class="pt">☠️ ORDRES DIRECTS — MAMADOUSTAR</div>
    <div class="pw">⚠ Zone ultra-secrète — Traçage +4.5%</div>
    <div class="ps"><div class="ptx">
    ORDRE 2049-11-29 :<br>
    "Éliminer l'opérateur qui fouille nos systèmes.<br>
    Il a été identifié. Adresse connue.<br>
    Délai d'exécution : 48h."<br><br>
    <span style="color:var(--r)">Signé : MAMADOUSTAR</span>
    </div>${pageEvBtn('hidden_orders')}</div>`;
  }},
  hidden_targets: { url:'argus.corp/targets', render() {
    addT(4.0);
    return `<div class="pt">👁️ LISTE CIBLES — PROGRAMME ARGUS</div>
    <div class="pw">⚠ Accès authentifié — Traçage +4%</div>
    <div class="ps"><div class="ptx">
    CIBLE #847 — STATUT : ACTIF<br>
    Profil : Opérateur anonyme<br>
    Localisation : En cours de triangulation<br>
    Méthode de traçage : Empreinte comportementale<br><br>
    <span style="color:var(--r)">Vous êtes la cible #847.</span>
    </div>${pageEvBtn('hidden_targets')}</div>`;
  }},
};

// Add hidden pages to EV and PAGES
Object.assign(EV, {
  hidden_accounts: { id:'hidden_accounts', n:'Compte secret MAMADOUSTAR', i:'💳', tag:'FINANCES', d:'Détails du compte personnel de 890M€ — accès admin.', cost:10 },
  hidden_orders:   { id:'hidden_orders',   n:'Ordre d\'élimination vous ciblant', i:'🎯', tag:'CLASSIFIÉ', d:'Ordre signé de MAMADOUSTAR pour votre élimination.', cost:12 },
  hidden_targets:  { id:'hidden_targets',  n:'Votre profil dans ARGUS', i:'👁️', tag:'CLASSIFIÉ', d:'Vous êtes la cible #847 du programme de surveillance.', cost:10 },
});
Object.assign(PAGES, HIDDEN_PAGES);

// Hidden pages already in PAGE_EV_SLOTS above

// Show login form for a page
function showLoginModal(pageId) {
  const creds = Object.values(LOGIN_CREDENTIALS).find(c => c.page === pageId);
  if (!creds) return;
  const existing = document.getElementById('login-modal');
  if (existing) existing.remove();
  const modal = document.createElement('div');
  modal.id = 'login-modal';
  modal.style.cssText = 'position:fixed;inset:0;z-index:11500;background:rgba(0,0,0,.9);display:flex;align-items:center;justify-content:center;';
  modal.innerHTML = `
    <div style="background:var(--s);border:1px solid var(--gd);border-radius:3px;width:340px;padding:20px;font-family:var(--font);">
      <div style="font-size:13px;color:var(--g);letter-spacing:2px;margin-bottom:14px">🔐 AUTHENTIFICATION REQUISE</div>
      <div style="font-size:12px;color:var(--td);margin-bottom:10px">Identifiants trouvés dans vos preuves</div>
      <input id="login-user" placeholder="Identifiant" style="width:100%;background:#0a0a0a;border:1px solid var(--b);color:var(--t);font-family:var(--font);font-size:13px;padding:7px;margin-bottom:7px;border-radius:2px;box-sizing:border-box;">
      <input id="login-pass" type="password" placeholder="Mot de passe" style="width:100%;background:#0a0a0a;border:1px solid var(--b);color:var(--t);font-family:var(--font);font-size:13px;padding:7px;margin-bottom:12px;border-radius:2px;box-sizing:border-box;">
      <div id="login-err" style="color:var(--r);font-size:12px;margin-bottom:8px;display:none">❌ Identifiants incorrects</div>
      <div style="display:flex;gap:8px;">
        <button onclick="attemptLogin('${pageId}')" style="flex:1;padding:8px;background:rgba(0,255,65,.08);border:1px solid var(--gd);color:var(--g);font-family:var(--font);font-size:13px;cursor:pointer;border-radius:2px;">[ CONNEXION ]</button>
        <button onclick="document.getElementById('login-modal').remove()" style="padding:8px 12px;background:transparent;border:1px solid #333;color:#555;font-family:var(--font);font-size:13px;cursor:pointer;border-radius:2px;">✕</button>
      </div>
    </div>`;
  document.body.appendChild(modal);
}

function attemptLogin(pageId) {
  const user = document.getElementById('login-user')?.value?.trim();
  const pass = document.getElementById('login-pass')?.value?.trim();
  const creds = Object.values(LOGIN_CREDENTIALS).find(c => c.page === pageId);
  if (!creds) return;
  addT(1); // tracking cost for login attempt
  if (user === creds.user && pass === creds.pass) {
    document.getElementById('login-modal')?.remove();
    AUD.licenseOk();
    showNotif('✅ Accès accordé', 'Authentification réussie.', 'lic');
    if (!G.unlockedPages) G.unlockedPages = new Set();
    G.unlockedPages.add(pageId);
    nav(pageId);
  } else {
    const err = document.getElementById('login-err');
    if (err) { err.style.display = 'block'; AUD.licenseExpired(); trigGlitch(1); addT(2); }
  }
}

// Intercept nav to login-protected pages
const _loginProtectedPages = new Set(['hidden_accounts', 'hidden_orders', 'hidden_targets']);

