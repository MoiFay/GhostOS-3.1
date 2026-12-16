// ================================================================
// NEW EVIDENCE — ORGAN & HUMAN TRAFFICKING
// ================================================================
Object.assign(EV, {
  organs:  { id:'organs', n:'Réseau trafic d\'organes',     i:'🫀', tag:'TRAFIC HUMAIN', d:'Base de données de 847 victimes prélevées — reins, foie, cornées.', cost:8 },
  humtraf: { id:'humtraf',n:'Réseau trafic humain',         i:'⛓️', tag:'TRAFIC HUMAIN', d:'Filières de traite identifiées : 14 pays, 2.300 victimes en 2049.',  cost:9 },
  victims: { id:'victims',n:'Registre des victimes',        i:'📋', tag:'TRAFIC HUMAIN', d:'Dossiers nominatifs de victimes dont Elias, Aurel et Emree.',       cost:7 },
  arms2:   { id:'arms2',  n:'Catalogue armes lourdes',      i:'🔫', tag:'ARMEMENT',      d:'Inventaire armes lourdes : RPG, lance-missiles, munitions.',         cost:7 },
  arms3:   { id:'arms3',  n:'Réseau acheteurs armes',       i:'🌍', tag:'ARMEMENT',      d:'23 acheteurs actifs — cartels, milices, groupes terroristes.',       cost:6 },
});

// ================================================================
// CSS helper — blurred censored image placeholder
// ================================================================
function censoredImg(label, w='100%', h='120px') {
  return `<div style="width:${w};height:${h};background:linear-gradient(135deg,#1a0a0a,#0d0505);border:1px solid #3a1010;border-radius:2px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;margin:6px 0;position:relative;overflow:hidden;">
    <div style="position:absolute;inset:0;backdrop-filter:blur(8px);background:rgba(0,0,0,.4);"></div>
    <div style="position:relative;font-size:22px;">🚫</div>
    <div style="position:relative;font-size:11px;color:#884444;letter-spacing:2px;text-transform:uppercase;">${label}</div>
    <div style="position:relative;font-size:11px;color:#442222;">[ CONTENU CENSURÉ — CLASSIFIÉ ]</div>
  </div>`;
}

// ================================================================
// NEW PAGES — organ market, arms catalog, human trafficking, victims
// ================================================================
Object.assign(PAGES, {

  // ---- ORGAN MARKET ----
  organ_market: { url:'0rg4n-m4rk3t.onion', render() {
    addT(4.5);
    return `<div class="pt">🫀 0RG4N-M4RK3T — MARCHÉ D'ORGANES</div>
    <div class="pw">⚠ CONTENU EXTRÊMEMENT SENSIBLE — Traçage +4.5%</div>
    <div class="ps" style="border-color:rgba(255,0,0,.2)">
      <div style="font-size:12px;color:var(--r);letter-spacing:1px;margin-bottom:8px">PLATEFORME CERTIFIÉE THE CORPORATION — V4.2</div>
      <div class="ptx">Vente d'organes humains prélevés sur des personnes vivantes ou décédées.<br>
      Opérationnel depuis 2041. 847 "transactions" enregistrées.<br>
      Coordinateur : <span style="color:var(--r)">TWEKAAZ</span></div>
    </div>
    <div class="ps">
      <div style="font-size:12px;color:var(--td);letter-spacing:1px;margin-bottom:8px">CATALOGUE — STOCK DISPONIBLE</div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">
        <div style="background:#0a0505;border:1px solid #2a1010;padding:10px;border-radius:2px;text-align:center;">
          ${censoredImg('REIN ×2','100%','80px')}
          <div style="font-size:13px;color:var(--r);margin-top:4px">REIN</div>
          <div style="font-size:12px;color:var(--td)">Stock: 14 unités</div>
          <div style="font-size:12px;color:var(--y)">Prix: 85,000 €</div>
        </div>
        <div style="background:#0a0505;border:1px solid #2a1010;padding:10px;border-radius:2px;text-align:center;">
          ${censoredImg('FOIE','100%','80px')}
          <div style="font-size:13px;color:var(--r);margin-top:4px">FOIE</div>
          <div style="font-size:12px;color:var(--td)">Stock: 7 unités</div>
          <div style="font-size:12px;color:var(--y)">Prix: 120,000 €</div>
        </div>
        <div style="background:#0a0505;border:1px solid #2a1010;padding:10px;border-radius:2px;text-align:center;">
          ${censoredImg('CORNÉES','100%','80px')}
          <div style="font-size:13px;color:var(--r);margin-top:4px">CORNÉES</div>
          <div style="font-size:12px;color:var(--td)">Stock: 22 paires</div>
          <div style="font-size:12px;color:var(--y)">Prix: 18,000 €</div>
        </div>
      </div>
    </div>
    <div class="ps">
      <div class="ptx" style="color:var(--td);font-size:13px">
      Les "donneurs" sont recrutés de force via le réseau de traite humaine.<br>
      Prélèvements effectués dans des cliniques clandestines (Belgique, Roumanie, Moldavie).<br>
      <span style="color:var(--r)">Parmi les victimes documentées : ELIAS, AUREL et EMREE — reins prélevés de force en 2047.</span>
      </div>
    </div>
    ${pageEvBtn('organ_market')}`;
  }},

  // ---- HUMAN TRAFFICKING ----
  human_traf: { url:'h-tr4d3.onion/listings', render() {
    addT(5.5);
    return `<div class="pt">⛓️ H-TR4D3 — RÉSEAU DE TRAITE HUMAINE</div>
    <div class="pw">⚠ PAGE ULTRA SENSIBLE — Traçage +5.5% — DOCUMENT JURIDIQUE CRITIQUE</div>
    <div class="ps" style="border-color:rgba(255,0,0,.25)">
      <div style="font-size:12px;color:var(--r);letter-spacing:1px;margin-bottom:6px">RÉSEAU OPÉRATIONNEL DEPUIS 2039 — MAMADOUSTAR &amp; TWEKAAZ</div>
      <div class="ptx">
      Filière de traite humaine opérant dans 14 pays d'Europe et d'Afrique.<br>
      Victimes : adultes et mineurs arrachés à leurs familles.<br>
      Exploités comme main-d'œuvre forcée, utilisés pour prélèvement d'organes ou vendus.<br><br>
      <span style="color:var(--r)">Chiffre d'affaires 2049 : 340,000,000 €<br>
      Victimes recensées : 2,300 personnes — dont 847 toujours portées disparues.</span>
      </div>
    </div>
    <div class="ps">
      <div style="font-size:12px;color:var(--td);letter-spacing:1px;margin-bottom:8px">ARCHIVES — LOTS TRAITÉS EN 2049 [CENSURÉ]</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <div style="background:#0a0505;border:1px solid #2a1010;padding:10px;border-radius:2px;">
          ${censoredImg('DOSSIERS VICTIMES — ADULTES','100%','90px')}
          <div style="font-size:12px;color:var(--td);margin-top:4px">Lot A — 847 dossiers adultes<br>Origines : Moldavie, Roumanie, Albanie</div>
        </div>
        <div style="background:#0a0505;border:1px solid #2a1010;padding:10px;border-radius:2px;">
          ${censoredImg('DOSSIERS VICTIMES — MINEURS','100%','90px')}
          <div style="font-size:12px;color:var(--td);margin-top:4px">Lot B — 312 dossiers mineurs<br><span style="color:var(--r)">Classifié niveau 5 — accès MAMADOUSTAR only</span></div>
        </div>
      </div>
    </div>
    <div class="ps">
      <div class="ptx" style="color:var(--r);font-size:13px">
      Les femmes d'ELIAS, AUREL et EMREE figurent dans ce registre.<br>
      Vendues en 2047 via cette plateforme. Leur trace se perd en Lot A-2047-FR-447.
      </div>
    </div>
    ${pageEvBtn('human_traf')}
    <span class="pl" onclick="nav('victims_db')">→ Accéder au registre nominatif des victimes</span>`;
  }},

  // ---- VICTIMS DATABASE ----
  victims_db: { url:'h-tr4d3.onion/victims', render() {
    addT(4); return `<div class="pt">📋 REGISTRE DES VICTIMES — THE CORPORATION</div>
    <div class="pw">⚠ DOCUMENT JUDICIAIRE MAJEUR — Traçage +4%</div>
    <div class="ps">
      <div class="ptx">
      EXTRAIT — VICTIMES DIRECTES DE LA CORPORATION<br><br>
      <pre style="font-size:12px;color:var(--td);line-height:1.9">ID       | NOM     | PRÉJUDICE SUBI
---------|---------|--------------------------------------------------
V-2047-01 | ELIAS   | Rein gauche prélevé de force (07/2047)
         |         | Épouse enlevée et vendue — LOT A-2047-FR-447
         |         | Comptes bancaires vidés — Ruiné en 3 semaines
V-2047-02 | AUREL   | Les deux reins prélevés (09/2047) — dialyse à vie
         |         | Épouse enlevée et vendue — LOT A-2047-FR-448
         |         | Entreprise détruite par chantage — sans ressources
V-2047-03 | EMREE   | Rein droit prélevé (11/2047)
         |         | Épouse enlevée et vendue — LOT A-2047-FR-449
         |         | Maison saisie — sans domicile depuis 2048</pre>
      </div>
    </div>
    <div class="ps" style="border-color:rgba(0,255,238,.15)">
      <div style="font-size:12px;color:var(--cy);letter-spacing:1px;margin-bottom:6px">NOTE DE SPECTR3</div>
      <div class="ptx" style="color:var(--t)">
      Ces trois hommes vous ont engagé. Ils ont tout perdu à cause de MAMADOUSTAR et TWEKAAZ.<br>
      Ils financent votre opération dans l'espoir que justice soit rendue.<br>
      <span style="color:var(--y)">${pNode('pn14','intel-proxy.0x88.gov')} Ce registre est une preuve irréfutable. Sécurisez-la.</span>
      </div>
    </div>
    ${pageEvBtn('victims_db')}`;
  }},

  // ---- ARMS CATALOG ----
  arms_heavy: { url:'4rm5-c4t4log.onion/heavy', render() {
    addT(4.5);
    return `<div class="pt">🔫 4RM5-C4T4LOG — ARMEMENT LOURD</div>
    <div class="pw">⚠ ZONE TRÈS SURVEILLÉE — Traçage +4.5%</div>
    <div class="ps">
      <div style="font-size:12px;color:var(--td);letter-spacing:1px;margin-bottom:8px">CATALOGUE COMPLET — Q4 2049 — THE CORPORATION ARMORY</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">
        <div style="background:#0a0a05;border:1px solid #1a2a10;padding:10px;border-radius:2px;">
          ${censoredImg('RPG-7 / LANCE-ROQUETTES','100%','80px')}
          <div style="font-size:13px;color:var(--o);margin-top:4px;font-weight:700">Lance-roquettes RPG-7</div>
          <div style="font-size:12px;color:var(--td)">Stock: 47 unités + 230 ogives<br>Acheteurs confirmés: 3 milices actives</div>
          <div style="font-size:12px;color:var(--y)">Prix unitaire: 4,200 €</div>
        </div>
        <div style="background:#0a0a05;border:1px solid #1a2a10;padding:10px;border-radius:2px;">
          ${censoredImg('MISSILES SOL-AIR','100%','80px')}
          <div style="font-size:13px;color:var(--o);margin-top:4px;font-weight:700">Missiles sol-air MANPADS</div>
          <div style="font-size:12px;color:var(--td)">Stock: 12 systèmes complets<br>Provenance: stocks militaires détournés</div>
          <div style="font-size:12px;color:var(--y)">Prix unitaire: 38,000 €</div>
        </div>
        <div style="background:#0a0a05;border:1px solid #1a2a10;padding:10px;border-radius:2px;">
          ${censoredImg('EXPLOSIFS C-4','100%','80px')}
          <div style="font-size:13px;color:var(--o);margin-top:4px;font-weight:700">Explosifs militaires C-4</div>
          <div style="font-size:12px;color:var(--td)">Stock: 340 kg / lots de 10kg<br>Livraison dans 14 pays</div>
          <div style="font-size:12px;color:var(--y)">Prix/kg: 1,800 €</div>
        </div>
        <div style="background:#0a0a05;border:1px solid #1a2a10;padding:10px;border-radius:2px;">
          ${censoredImg('MITRAILLEUSES LOURDES','100%','80px')}
          <div style="font-size:13px;color:var(--o);margin-top:4px;font-weight:700">Mitrailleuses M240 + munitions</div>
          <div style="font-size:12px;color:var(--td)">Stock: 28 unités + 84,000 cartouches</div>
          <div style="font-size:12px;color:var(--y)">Prix unitaire: 9,500 €</div>
        </div>
      </div>
      <div class="ptx">Fournisseur principal : <span style="color:var(--r)">WRAITH (A-004)</span><br>
      Approbation des ventes &gt;100k€ : signature de <span style="color:var(--r)">TWEKAAZ</span></div>
    </div>
    ${pageEvBtn('arms_heavy')}`;
  }},

  // ---- ARMS BUYERS ----
  arms_buyers: { url:'4rm5-c4t4log.onion/buyers', render() {
    addT(4); return `<div class="pt">🌍 RÉSEAU ACHETEURS — ARMEMENT</div>
    <div class="ps"><div class="ptx">
    <pre style="font-size:12px;color:var(--td);line-height:1.9">ID    | TYPE               | PAYS         | TOTAL ACHATS 2049
------|--------------------|--------------|-----------------
B-001 | Cartel [CENSURÉ]   | Mexique      | 1,240,000 €
B-002 | Milice [CENSURÉ]   | Libye        | 890,000 €
B-003 | Groupe terroriste  | [CENSURÉ]    | 2,100,000 €
B-004 | Réseau criminel    | Balkans      | 560,000 €
B-005 | [CENSURÉ]          | Europe Est   | 3,400,000 €
...   | 18 autres acheteurs| ...          | 12,300,000 €</pre>
    </div>${pageEvBtn('arms_buyers')}</div>`;
  }},

  // ---- CLIENT BACKSTORY ----
  clients: { url:'sp3ctr3-cl13nts.onion', render() {
    addT(1.44); return `<div class="pt">👥 VOS CLIENTS — ELIAS, AUREL &amp; EMREE</div>
    <div class="ps" style="border-color:rgba(0,255,238,.2)">
      <div style="font-size:12px;color:var(--cy);letter-spacing:1px;margin-bottom:8px">DOSSIER TRANSMIS PAR SPECTR3</div>
      <div class="ptx">
      Ces trois hommes sont vos commanditaires. Ils financent cette opération.<br>
      En 2047, THE CORPORATION a méthodiquement détruit leurs vies.<br>
      Ils n'ont plus rien — sauf vous.
      </div>
    </div>
    <div class="ps">
      <div style="display:flex;gap:10px;align-items:flex-start;">
        ${censoredImg('PHOTO — ELIAS','90px','90px')}
        <div style="flex:1">
          <div style="font-size:13px;color:var(--cy);font-weight:700;margin-bottom:5px">ELIAS</div>
          <div class="ptx">Ancien entrepreneur. THE CORPORATION a ciblé son entreprise en 2047.<br>
          Enlèvement, prélèvement forcé du rein gauche. Son épouse <span style="color:var(--r)">enlevée et vendue</span>.<br>
          Ses comptes vidés, son entreprise sabotée. Ruiné en 3 semaines.<br>
          <span style="color:var(--y)">Vit caché. Dialyse 3×/semaine. Cherche sa femme depuis 2 ans.</span></div>
        </div>
      </div>
    </div>
    <div class="ps">
      <div style="display:flex;gap:10px;align-items:flex-start;">
        ${censoredImg('PHOTO — AUREL','90px','90px')}
        <div style="flex:1">
          <div style="font-size:13px;color:var(--cy);font-weight:700;margin-bottom:5px">AUREL</div>
          <div class="ptx">Ancien médecin. Ironie tragique : ses deux reins ont été prélevés par les chirurgiens de la CORP.<br>
          Son épouse <span style="color:var(--r)">enlevée et vendue</span> le même mois.<br>
          Son cabinet fermé de force, ses diplômes annulés par corruption.<br>
          <span style="color:var(--y)">Greffe en attente. Vit grâce à Elias et Emree. Ne dort plus.</span></div>
        </div>
      </div>
    </div>
    <div class="ps">
      <div style="display:flex;gap:10px;align-items:flex-start;">
        ${censoredImg('PHOTO — EMREE','90px','90px')}
        <div style="flex:1">
          <div style="font-size:13px;color:var(--cy);font-weight:700;margin-bottom:5px">EMREE</div>
          <div class="ptx">Ancien architecte. Rein droit prélevé lors d'un faux contrôle médical.<br>
          Son épouse <span style="color:var(--r)">enlevée et vendue</span>, sa maison saisie via montage juridique frauduleux.<br>
          Logé chez Aurel depuis 2048. Sans revenu, sans famille.<br>
          <span style="color:var(--y)">C'est lui qui a contacté SPECTR3 en premier. Il ne veut pas d'argent. Il veut des réponses.</span></div>
        </div>
      </div>
    </div>
    <div class="ps" style="border-color:rgba(255,0,0,.2)">
      <div style="font-size:12px;color:var(--r);letter-spacing:1px;margin-bottom:5px">MESSAGE D'ELIAS — ENREGISTRÉ PAR SPECTR3</div>
      <div class="ptx" style="color:var(--t);font-style:italic">
      "Nous ne vous demandons pas de la pitié. Nous vous demandons des preuves.<br>
      MAMADOUSTAR et TWEKAAZ doivent répondre de ce qu'ils ont fait.<br>
      Pas seulement à nous. À tout le monde."
      </div>
    </div>`;
  }},
});

