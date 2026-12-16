// ================================================================
// MAIL SYSTEM
// ================================================================
function addMail(m){
  G.mails.push(m);
  if (G.running && !m.urgent) AUD.mail();
  if(openWins['mail'])refreshMailList();
}

const ENC_BODY=`<span class="enn">░█▓▒░█▓░▓█░▒▓█░▒▒▓░</span>
<span class="enn">CHIFFREMENT: GhostCipher-9 | VÉRIF: ██████████</span>
<span class="enn">∂÷π≈√∑∫◊∆Ω≈÷π√∑∫∆◊∂≈÷∑</span>
<span class="enr">Je sais que vous lisez ceci.</span>
<span class="enn">∑◊∂÷π≈√∆∂Ω◊∂∑≈÷π∑◊∂÷π≈</span>
<span class="enr">Mon nom n'a pas d'importance. Appelez-moi</span> <span class="enh">SPECTR3</span><span class="enr">.</span>
<span class="enn">◊∑√∫∂÷∆Ω≈π◊√∑∫≈∂÷Ω∆◊∑√</span>
<span class="enr">Vous avez exactement</span> <span class="enh">12 heures système</span> <span class="enr">avant qu'ils effacent tout.</span>
<span class="enn">∂≈÷π√∑∫◊∆Ω≈÷π◊∑√∫∂÷∆Ω</span>
<span class="enr">L'organisation s'appelle</span> <span class="enh">THE CORPORATION</span><span class="enr">.</span>
<span class="enr">Fraude massive. Trafic. Corruption. Éliminations physiques.</span>
<span class="enr">Infiltrés partout : gouvernements, banques, médias.</span>
<span class="enr">À leur tête :</span> <span class="enh">MAMADOUSTAR</span> <span class="enr">(fondateur) et</span> <span class="enh">TWEKAAZ</span> <span class="enr">(co-fondateur).</span>
<span class="enred">Ces deux hommes n'existent dans aucun registre officiel. Les exposer changera tout.</span>
<span class="enn">≈∑√∑π◊∑∫÷∂∆Ω≈◊∑√∫∆π÷∂</span>
<span class="enr">Votre mission :</span>
<span class="enh">&gt; Naviguer sur le darknet — visiter leurs systèmes internes</span>
<span class="enh">&gt; Trouver les preuves et cliquer [ 🔒 SÉCURISER LA PREUVE ]</span>
<span class="enh">&gt; Collecter au moins ${CONFIG.EVID_NEED} preuves sur __EV_TOTAL__</span>
<span class="enh">&gt; Soumettre le dossier dans les 12 heures</span>
<span class="enn">Ω∆∫∑π≈◊∂∆√∫Ω÷π∑◊≈</span>
<span class="enr">CONTRE-MESURES — utilisez-les :</span>
<span class="enh">🧹 Purge cache TOR</span> <span class="enr">— barre des tâches, cooldown ${fmtMin(CONFIG.PURGE_DELAY_MS)}, -${CONFIG.PURGE_AMOUNT}% traçage</span>
<span class="enh">📡 Nœuds proxy cachés</span> <span class="enr">— dans les pages, texte cyan cliquable, -${CONFIG.PROXY_REDUCTION}% chacun</span>
<span class="enh">🔐 GhostVPN / TraceBlocker</span> <span class="enr">— boutique, réduit la vitesse de traçage en permanence</span>
<span class="enn">∂÷π≈√∑∫◊∆Ω≈÷π◊∑√∫∂÷∆</span>
<span class="enr">MAIS — si vous vous faites tracer trop fort, ils enverront un</span> <span class="enred">VIRUS DESTRUCTEUR</span><span class="enr">.</span>
<span class="enred">Un virus sans antivirus actif = FIN DE PARTIE. DONNÉES DÉTRUITES.</span>
<span class="enr">Je vous enverrai des codes</span> <span class="enh">PIN de licence AV</span> <span class="enr">par mail régulièrement.</span>
<span class="enh">VÉRIFIEZ VOS MAILS. ENTREZ CHAQUE PIN DANS L'ANTIVIRUS.</span>
<span class="enn">◊∑√∫∆π÷∂Ω≈∑√∑π◊∑∫÷∂</span>
<span class="enr">Vous êtes ma seule chance. Et moi, votre seule chance.</span>
<span class="enr">— SPECTR3</span>
<span class="enn">░█▓▒░█▓░▓█░▒▓█░▒▒▓░</span>`;

function initMails(){
  addMail({id:'sys',from:'system@ghostos.local',subject:'GhostOS 3.1 — Initialisation système complète',unread:true,body:`Bienvenue sur GhostOS v3.1.\n\nSystème opérationnel. Chiffrement TOR actif.\nAnonymisation réseau en cours...\n\nRECOMMANDATIONS :\n• Lisez votre message chiffré immédiatement\n• Activez votre antivirus dès réception du code PIN\n• Utilisez la purge cache TOR régulièrement\n• Cherchez les nœuds proxy (📡) dans les pages\n\n— GhostOS System v3.1`});

  addMail({
    id:'clients_msg',
    from:'elias.aurel.emree@proton.onion',
    subject:'Nous avons tout perdu. Aidez-nous.',
    unread:true,
    urgent:false,
    body:
`À vous qui lisez ceci,

Nous sommes trois. Elias, Aurel et Emree.

En 2047, une organisation que nous ne connaissions pas
a détruit nos vies en l'espace de quelques semaines.

Nos femmes ont été enlevées et vendues.
Nos reins ont été prélevés de force sous prétexte
d'examens médicaux obligatoires.
Nos comptes ont été vidés. Nos entreprises détruites.
Nos maisons saisies.

Nous avons tout perdu.

Aurel est sous dialyse à vie. Emree est sans abri.
Et moi — Elias — je cherche ma femme depuis deux ans.

SPECTR3 nous a dit qu'il avait trouvé quelqu'un.
Quelqu'un capable de pénétrer leurs systèmes.
Quelqu'un qui pourrait trouver les preuves.

C'est vous.

Nous ne vous demandons pas de vengeance.
Nous vous demandons la vérité.

Prouvez ce qu'ils ont fait.
Soumettez le dossier.
Faites que ça compte.

— Elias, Aurel et Emree

P.S. Nos dossiers complets sont sur sp3ctr3-cl13nts.onion`
  });

  addMail({id:'sp3_init',from:'░░░░░░░░░@gh0st.onion',subject:'[CHIFFRÉ] Message urgent — Lisez immédiatement',unread:true,urgent:true,encrypted:true,body:ENC_BODY.replace('__EV_TOTAL__', G.EV_TOTAL)});
}

// ================================================================
// SHOP ACTIONS
// ================================================================
function buyItem(id,price){
  if(G.coins<price){showNotif('💰 Fonds insuffisants',`Il vous faut ${price} crédits.`,'err');return;}
  G.coins-=price;updateCoins();
  switch(id){
    case 'vpn':
      if(G.software.vpn){showNotif('ℹ️ Déjà installé','GhostVPN est déjà actif.','warn');G.coins+=price;updateCoins();return;}
      G.software.vpn=true;recalcTrackMult();
      showNotif('🔐 GhostVPN installé','Vitesse de traçage réduite de 15% en permanence.','lic');break;
    case 'traceblock':
      if(G.software.traceblock){showNotif('ℹ️ Déjà installé','TraceBlocker est déjà actif.','warn');G.coins+=price;updateCoins();return;}
      G.software.traceblock=true;recalcTrackMult();
      showNotif('🛡 TraceBlocker Pro installé','Vitesse de traçage réduite de 25% en permanence.','lic');break;
    case 'purgeTurbo':
      if(G.software.purgeTurbo){showNotif('ℹ️ Déjà installé','PurgeTurbo est déjà actif.','warn');G.coins+=price;updateCoins();return;}
      G.software.purgeTurbo=true;G.PURGE_DELAY=CONFIG.PURGE_TURBO_MS;
      showNotif('⚡ PurgeTurbo installé',`Cooldown purge réduit à ${CONFIG.PURGE_TURBO_MS/1000} secondes.`,'lic');break;
    case 'ghostCloak':
      if(G.software.ghostCloak){showNotif('ℹ️ Déjà installé','GhostCloak est déjà actif.','warn');G.coins+=price;updateCoins();return;}
      G.software.ghostCloak=true;
      showNotif('👻 GhostCloak installé','Cliquez sur 👻 dans la barre des tâches pour activer le mode furtif.','lic');
      updateCloakWidget();break;
    case 'scan_proxy': {
      const unfound=Object.keys(PROXY_LOCATIONS).filter(p=>!G.proxies.has(p));
      if(!unfound.length){showNotif('📡 Tous trouvés !','Tous les nœuds proxy ont été exploités.','warn');G.coins+=price;updateCoins();return;}
      const p=unfound[Math.floor(Math.random()*unfound.length)];
      const [pg,inSrc]=PROXY_LOCATIONS[p];
      showNotif('📡 Scanner proxy',`Nœud détecté ${inSrc?'dans le code source de':'sur'} : ${PAGES[pg]?.url||pg}`,'proxy');break;
    }
    case 'verifier':
      G.verifierUses += CONFIG.VERIFIER_USES;
      showNotif('🔬 Vérificateur',`${G.verifierUses} analyse(s) disponible(s). Le bouton ANALYSER est actif sur les pages et dans le Dossier.`,'lic');
      refreshPage();
      if(openWins['dossier']) renderDossier('dossier');
      break;
    case 'hint': {
      // Only point to proofs that actually exist this run and are not collected yet
      const spots=[
        ...Object.entries(G.evMap).map(([pg,ev])=>({ev,where:'page '+(PAGES[pg]?.url||pg)})),
        ...Object.entries(G.inspMap).map(([pg,ev])=>({ev,where:'code source de '+(PAGES[pg]?.url||pg)+' (clic droit → Inspecter)'})),
        ...Object.entries(G.dlMap).map(([f,ev])=>({ev,where:'fichier '+f})),
      ].filter(x=>!G.evidence.find(e=>e.id===x.ev));
      if(!spots.length){showNotif('🔍 Complet !','Toutes les preuves sont trouvées.','warn');G.coins+=price;updateCoins();return;}
      const r=spots[Math.floor(Math.random()*spots.length)];
      showNotif('🔍 Indice',`${EV[r.ev]?.n} — ${r.where}`,'lic');
      addMail({id:'hint_'+Date.now(),from:'system@ghostos.local',subject:'🔍 Indice — '+EV[r.ev]?.n,unread:true,body:`Preuve non collectée :\n\n${EV[r.ev]?.n}\nEmplacement : ${r.where}\n\n— GhostOS`});
      break;
    }
    case 'purge_big':
      G.tracking=Math.max(0,G.tracking-18);updateTrackUI();
      showNotif('🧹 Purge Massive','Traçage réduit de 18% !','lic');trigGlitch(1);break;
    case 'repair':
      dismissVirus();G.licExpiry=CLOCK.now()+CONFIG.LIC_DUR_MS;G.licActive=true;
      G.pendingLics.push({pin:'REPAIR',validUntil:CLOCK.now()+CONFIG.LIC_DUR_MS});
      updateAVW();showNotif('🔧 Réparation','Virus supprimé + licence temporaire.','lic');
      if(openWins['antivirus'])renderAntivirus('antivirus');break;
    case 'crack':
      showNotif('ℹ️ Crackeur','Naviguez sur une page verrouillée 🔐 pour l\'utiliser.','warn');break;
  }
  if(openWins['shop'])renderShop('shop');
  const sb=document.getElementById('sbal');if(sb)sb.textContent=G.coins;
}

// ================================================================
// SUBMIT DOSSIER
// ================================================================
function submitDossier(){
  if(G.evidence.length<G.EVID_NEED){showNotif('❌ Dossier incomplet',`Il vous faut ${G.EVID_NEED} preuves.`,'err');return;}
  if(G.gameOver)return;
  const fakeNotRemoved=G.evidence.filter(e=>G.fakeEvIds.has(e.id));
  if(fakeNotRemoved.length>CONFIG.MAX_FAKES){
    trigGlitch(4);AUD.lose();
    showNotif('❌ DOSSIER REJETÉ',`${fakeNotRemoved.length} fausses preuves — dossier non recevable.`,'err');
    setTimeout(()=>showLose('DOSSIER REJETÉ',`Le dossier contenait ${fakeNotRemoved.length} pièces falsifiées.
Les autorités ont refusé de le traiter.

Retirez les fausses preuves avant de soumettre.
Utilisez le Vérificateur en boutique.`),1500);
    return;
  }
  // Freeze every threat during the transmission
  G.gameOver=true;
  const ending = !twistTriggered ? 'normal' : G.omegaFound ? 'true' : 'bitter';
  trigGlitch(3);showNotif('📤 Dossier soumis...','Transmission sécurisée en cours...','lic');
  setTimeout(()=>{showNotif('✅ TRANSMISSION RÉUSSIE','Les autorités ont reçu les preuves !','lic');setTimeout(()=>showWin(ending),1500);},2500);
}

