// ================================================================
// ALL PAGES  (~25 pages)
// ================================================================
const PAGES = {

home:{url:'ghost://newtab',render(){return `<div class="pt">🌐 GHOST BROWSER v2.4 — TOR ACTIF</div>
<div class="ps" style="border-color:rgba(255,136,0,.2)"><div style="font-size:12px;color:var(--o);letter-spacing:1px;margin-bottom:5px">⚠ MESSAGES EN ATTENTE</div>
<div class="ptx">Lisez votre mail urgent de SPECTR3. <span class="pl" onclick="openWin('mail')">→ Ouvrir les mails.</span><br>
Activez votre antivirus avec le code PIN. <span class="pl" onclick="openWin('antivirus')">→ Configurer l'AV.</span></div></div>
<div class="ps quick"><div style="font-size:12px;color:var(--td);letter-spacing:1px;margin-bottom:6px">ACCÈS RAPIDE — RÉSEAU DARKNET</div>
<span class="pl" onclick="nav('forum')">📋 d4rkf0rum.onion — Forums</span>
<span class="pl" onclick="nav('intel')">🔍 1nt3l.onion — Renseignements</span>
<span class="pl" onclick="nav('corp')">🏢 c0rp-1nt3rn4l.onion — Portail THE CORPORATION</span>
<span class="pl" onclick="nav('offshore')">🏦 0ffsh0r3.onion — Base offshore</span>
<span class="pl" onclick="nav('market')">🛒 m4rk3t.onion — Marché souterrain</span>
<span class="pl" onclick="nav('blk')">📁 bl4ckm41l.onion — Archive chantage</span>
<span class="pl" onclick="nav('shadow')">👥 sh4d0w.onion — Réseau fantôme</span>
<span class="pl" onclick="nav('spectr3')">📩 sp3ctr3.onion — Dead drop SPECTR3</span><span class="pl" onclick="nav('organ_market')">🫀 0rg4n-m4rk3t.onion — Marché d'organes</span><span class="pl" onclick="nav('human_traf')">⛓️ h-tr4d3.onion — Trafic humain</span><span class="pl" onclick="nav('arms_heavy')">🔫 4rm5-c4t4log.onion — Armement lourd</span><span class="pl" onclick="nav('clients')">👥 Vos clients — Elias, Aurel &amp; Emree</span></div>
<div class="ps"><div class="ptx">Preuves: <span style="color:var(--cy)">${G.evidence.length}/${G.EV_TOTAL}</span> &nbsp;|&nbsp; Nœuds proxy: <span style="color:var(--cy)">${G.proxies.size}/${G.PROXY_TOTAL}</span> &nbsp;|&nbsp; AV: <span style="color:${G.licActive?'var(--g)':'var(--r)'}">${G.licActive?'ACTIF':'INACTIF'}</span></div></div>
<div class="ps" style="border-color:rgba(0,204,187,.15)"><div style="font-size:12px;color:#00ddcc;margin-bottom:5px;letter-spacing:1px">📡 ASTUCE — NŒUDS PROXY TOR</div>
<div class="ptx" style="font-size:13px">Des adresses de nœuds proxy sont cachées dans les pages du réseau.<br>Cherchez des codes surlignés en <span style="color:#00ddcc">cyan</span>. Cliquez dessus pour rerouter votre connexion et réduire votre traçage de <span style="color:var(--g)">-${CONFIG.PROXY_REDUCTION}%</span> chacun.</div></div>`;}},

forum:{url:'d4rkf0rum.onion',render(){addT(0.74);return `<div class="pt">📋 D4RK FORUM</div>
<div class="ps"><span class="pl" onclick="nav('f_corp')">🔴 [CHAUD] THE CORPORATION — Qui sont-ils vraiment ? (312 rép.)</span>
<span class="pl" onclick="nav('f_sp3')">👥 Message de SPECTR3 — Lisez absolument (47 rép.)</span>
<span class="pl" onclick="nav('f_av')">🛡 Guide antivirus GhostOS — Licences PIN expliquées (89 rép.)</span>
<span class="pl" onclick="nav('f_leak')">💾 MEGA LEAK — Documents internes THE CORP (203 rép.)</span>
<span class="pl" onclick="nav('f_surv')">👁️ Programme de surveillance secret — Révélations (156 rép.)</span>
<span class="pl" onclick="nav('f_mole')">🎭 Taupe dans le gouvernement ? Preuves ici (78 rép.)</span></div>`;}},

f_corp:{url:'d4rkf0rum.onion/corp',render(){addT(1.15);return `<div class="pt">🔴 THE CORPORATION</div>
<div class="ps"><div class="ptx">Posté par <span style="color:var(--r)">ANON_7734</span> — il y a 6h<br><br>
J'ai travaillé pour eux 3 ans. Ce que j'ai vu... fraude, trafic, éliminations physiques.<br><br>
À leur tête : deux hommes que vous ne trouverez dans aucun registre officiel.<br>
<span style="color:var(--r)">MAMADOUSTAR</span> — le fondateur. Cerveau total de l'organisation. Introuvable.<br>
<span style="color:var(--r)">TWEKAAZ</span> — son co-fondateur et bras droit. Coordonne le terrain depuis l'ombre.<br><br>
Ces deux-là ont construit quelque chose d'indestructible... ou presque.<br>
Leurs systèmes : <span style="color:var(--y)">c0rp-1nt3rn4l.onion</span><br><br>
Relais de sortie que j'utilisais : ${pNode('pn1','tor-exit.anon7734.relay')}</div></div>
<div class="ps"><div class="ptx" style="color:var(--r)">CORP_WATCH : "Ce thread sera supprimé dans 1h. Vos IP sont toutes enregistrées."</div></div>`;}},

f_sp3:{url:'d4rkf0rum.onion/spectr3',render(){addT(0.74);return `<div class="pt">👥 SPECTR3 — MESSAGE PUBLIC</div>
<div class="ps"><div class="ptx">Posté par <span style="color:var(--cy)">SPECTR3</span><br><br>
À l'opérateur qui a reçu mon message chiffré : ne postez rien ici. Utilisez le dead drop.<br><br>
Rappel pour tous : <span style="color:var(--r)">ANTIVIRUS OBLIGATOIRE EN PERMANENCE.</span><br>
Je vous envoie des codes PIN par mail régulièrement. <span style="color:var(--y)">VÉRIFIEZ VOS MAILS.</span><br><br>
Et n'oubliez pas de <span style="color:var(--g)">purger votre cache TOR</span> régulièrement — bouton dans la barre des tâches.</div></div>`;}},

f_av:{url:'d4rkf0rum.onion/av-guide',render(){addT(0.67);return `<div class="pt">🛡 GUIDE — LICENCES ANTIVIRUS</div>
<div class="ps"><div class="ptx">Sous GhostOS l'AV fonctionne avec des <span style="color:var(--cy)">codes PIN de licence</span> à durée limitée.<br><br>
1. Recevez un PIN par mail de votre contact<br>
2. Ouvrez Antivirus → entrez PIN → <strong>ACTIVER LICENCE</strong><br>
3. Valide ${fmtMin(CONFIG.LIC_DUR_MS)} — un nouveau code arrive avant expiration<br><br>
<span style="color:var(--r)">⚠ Licence expirée + virus actif = FIN DE PARTIE</span><br><br>
CONTRE-MESURES DISPONIBLES :<br>
🧹 <span style="color:var(--cy)">Purge cache TOR</span> — barre des tâches, cooldown ${fmtMin(CONFIG.PURGE_DELAY_MS)}, -${CONFIG.PURGE_AMOUNT}% traçage<br>
📡 <span style="color:#00ddcc">Nœuds proxy</span> — cachés dans les pages, -${CONFIG.PROXY_REDUCTION}% traçage chacun<br>
🔐 <span style="color:var(--g)">GhostVPN</span> — boutique, -15% vitesse de traçage permanente<br>
🛡 <span style="color:var(--g)">TraceBlocker Pro</span> — boutique, -25% vitesse de traçage permanente</div></div>`;}},

f_leak:{url:'d4rkf0rum.onion/leak',render(){addT(1.44);return `<div class="pt">💾 MEGA LEAK — THE CORP</div>
<div class="ps"><div class="ptx">Documents répartis sur plusieurs nodes. <span style="color:var(--y)">Chaque preuve doit être téléchargée manuellement.</span><br><br>
<span class="pl" onclick="nav('c_fin')">💰 Finance — c0rp-1nt3rn4l.onion/finance</span>
<span class="pl" onclick="nav('c_log')">🚢 Logistique — c0rp-1nt3rn4l.onion/logistics</span>
<span class="pl" onclick="nav('c_mem')">📝 Mémos — c0rp-1nt3rn4l.onion/memos</span>
<span class="pl" onclick="nav('c_hr')">👤 RH — c0rp-1nt3rn4l.onion/hr</span>
<span class="pl" onclick="nav('c_sec')">🔒 Sécurité — c0rp-1nt3rn4l.onion/security</span>
<span class="pl" onclick="nav('off_shell')">🏢 Sociétés écrans — 0ffsh0r3.onion/shell</span>
<span class="pl" onclick="nav('mkt_drug')">🌐 Réseau drogue — m4rk3t.onion/drugs</span></div></div>
<div class="ps"><div style="font-size:12px;color:var(--td);letter-spacing:1px;margin-bottom:8px">📥 FICHIERS DISPONIBLES EN TÉLÉCHARGEMENT</div>
${dlBtn('corp_report_q3.enc')}
${dlBtn('ghost_patchv9.exe')}
${dlBtn('CORP_BACKUP_2049.tar')}
${dlBtn('readme_ops.txt')}</div>
<div class="pw">⚠ Certains fichiers peuvent contenir des malwares. Analysez avant d'ouvrir.</div>`;}},

f_surv:{url:'d4rkf0rum.onion/surv',render(){addT(1.44);return `<div class="pt">👁️ PROGRAMME SURVEILLANCE</div>
<div class="ps"><div class="ptx">Posté par <span style="color:var(--r)">W4TCHDOG</span><br><br>
THE CORPORATION opère un programme de surveillance de masse non déclaré.<br>
847 cibles incluant des journalistes, activistes, politiciens.<br><br>
Les données sont stockées sur <span style="color:var(--y)">sh4d0w.onion/surveillance</span>.<br>
Le protocole de surveillance est signé EXEC-02.<br><br>
Ce n'est pas de la paranoïa. Ce sont des faits. ${pNode('pn2','192.168.sh.0x3F')}</div></div>`;}},

f_mole:{url:'d4rkf0rum.onion/mole',render(){addT(1.73);return `<div class="pt">🎭 TAUPE GOUVERNEMENTALE</div>
<div class="ps"><div class="ptx">Posté par <span style="color:var(--cy)">0xGH0ST</span><br><br>
J'ai des preuves d'un ministre directement rémunéré par THE CORPORATION.<br>
Les paiements transitent via <span class="pl" onclick="nav('intel')">1nt3l.onion</span> → section MOLE.<br><br>
Document source disponible sur <span class="pl" onclick="nav('f_mole_src')">ce thread dédié →</span></div></div>`;}},

f_mole_src:{url:'d4rkf0rum.onion/mole/source',render(){addT(2.88);return `<div class="pt">🎭 SOURCE — TAUPE</div>
<div class="ps"><div class="ptx">
Virement mensuel: 85,000€/mois depuis compte CX-447-KILO<br>
Bénéficiaire: [NOM CENSURÉ] — Ministre des Affaires Intérieures<br>
En échange: Blocage de 3 enquêtes criminelles visant THE CORP en 2048-2049<br><br>
${pNode('pn11','mole-drop.0xD3.onion')} Source primaire sur <span class="pl" onclick="nav('intel')">1nt3l.onion — section MOLE</span> pour téléchargement complet.</div></div>`;}},

intel:{url:'1nt3l.onion',render(){addT(1.44);return `<div class="pt">🔍 1NT3L — FLUX EN DIRECT</div>
<div class="ps"><div class="ptx">
<span style="color:var(--r)">⬤</span> THE CORP a activé protocole de purge données — fenêtre critique<br>
<span style="color:var(--y)">⬤</span> SPECTR3 a contacté opérateur externe — identité inconnue<br>
<span style="color:var(--g)">⬤</span> Preuves confirmées sur : finances, logistique, RH, shadow<br>
<span style="color:var(--r)">⬤</span> Agents de THE CORP surveillent le réseau activement<br>
<span style="color:var(--cy)">⬤</span> Nœud proxy détecté sur le réseau : ${pNode('pn3','7F:3B:intel.0x2A')}</div></div>
<div class="ps"><span class="pl" onclick="nav('intel_mole')">🎭 SPÉCIAL : Source taupe gouvernementale — MOLE</span>
<span class="pl" onclick="nav('offshore')">🏦 Base offshore → 0ffsh0r3.onion</span>
<span class="pl" onclick="nav('market')">⚔️ Marché souterrain → m4rk3t.onion</span>
<span class="pl" onclick="nav('blk')">📁 Archive chantage → bl4ckm41l.onion</span>
<span class="pl" onclick="nav('sh_exec')">☠️ Exécutions shadow → sh4d0w.onion/exec</span></div>`;}},

intel_mole:{url:'1nt3l.onion/mole',render(){addT(3.58);return `<div class="pt">🎭 DOSSIER TAUPE — CLASSIFIÉ</div>
<div class="pw">⚠ Fichier très sensible — Traçage accru</div>
<div class="ps"><div class="ptx">
DOSSIER: OPERATION NIGHTINGALE<br>
Sujet: Ministre des Affaires Intérieures — [NOM CENSURÉ]<br>
Relation avec THE CORP: Depuis 2041<br>
Total reçu: 3,570,000 € (85k€/mois × 42 mois)<br>
Enquêtes bloquées: 3 enquêtes criminelles majeures<br>
Preuves: Virements confirmés, enregistrements audio, emails<br></div>
${pageEvBtn('intel_mole')}</div>`;}},

corp:{url:'c0rp-1nt3rn4l.onion',render(){addT(2.88);randEv();return `<div class="pt">🏢 THE CORPORATION — PORTAIL</div>
<div class="pw">⚠ ACCÈS NON AUTORISÉ — Traçage +2.9%</div>
<div class="ps"><span class="pl" onclick="nav('c_fin')">💰 Finance &amp; Comptabilité</span>
<span class="pl" onclick="nav('c_log')">🚢 Logistique &amp; Transport</span>
<span class="pl" onclick="nav('c_mem')">📝 Mémos Exécutifs</span>
<span class="pl" onclick="nav('c_hr')">👤 Ressources Humaines</span>
<span class="pl" onclick="nav('c_sec')">🔒 Sécurité Interne</span>
<span class="pl" onclick="nav('c_exec')">🚪 Bureau Exécutif [ACCÈS LIMITÉ]</span></div>
<div class="ps"><div style="font-size:12px;color:var(--td);letter-spacing:1px;margin-bottom:8px">📥 EXPORTS SYSTÈME DISPONIBLES</div>
${dlBtn('agent_manifest.bin')}
${dlBtn('tor_updater.bin')}</div>`;}},

c_fin:{url:'c0rp-1nt3rn4l.onion/finance',render(){addT(3.58);return `<div class="pt">💰 FINANCE — COMPTES OFFSHORE</div>
<div class="pw">⚠ Données classifiées — Traçage +3.6%</div>
<div class="ps"><div class="ptx">RAPPORT Q3-2049 — OPÉRATION CLEAN<br><br>
<pre style="font-size:12px;color:var(--td);overflow-x:auto">COMPTE        | BANQUE              | MONTANT
--------------|---------------------|----------------
CX-447-KILO   | Caïmans Priv. Bank  | 214,500,000 €
CX-112-DELTA  | Zurich Offshore     | 312,800,000 €
CX-889-OMEGA  | Panama Bancorp      | 320,000,000 €
TOTAL DÉTOURNÉ                       | 847,300,000 €</pre>
</div>${pageEvBtn('c_fin')}</div>`;}},

c_log:{url:'c0rp-1nt3rn4l.onion/logistics',render(){addT(2.5);if(!G._clogTrapped){G._clogTrapped=true;setTimeout(trigVirus,800);}return `<div class="pt">🚢 LOGISTIQUE — MANIFESTES</div>
<div class="pw">⚠ PAGE PIÉGÉE — Virus déclenché ! +3%</div>
<div class="ps"><div class="ptx">EXPÉDITION 0x4F — CONFIDENTIEL<br>
Contenu déclaré: "Matériel industriel"<br>
Contenu réel: <span style="color:var(--r)">2,400 kg substances contrôlées</span><br>
Signataire: EXEC-03 — Destination: Port ALPHA-9</div>${pageEvBtn('c_log')}</div>`;}},

c_mem:{url:'c0rp-1nt3rn4l.onion/memos',render(){addT(3.58);return `<div class="pt">📝 MÉMOS EXÉCUTIFS</div>
<div class="ps"><div class="ptx">DE: EXEC-01 | À: Équipe Ops<br>
OBJET: Instructions corruption Q4<br><br>
"Procédez au versement de la 2ème tranche aux fonctionnaires listés (annexe C-7).<br>
Montant: 4,200,000€ via comptes CX-112. Décisions de la commission avant le 01.12."<br>Nœud relais : ${pNode('pn7','relay-corp.0x4C.int')}</div>${pageEvBtn('c_mem')}</div>
<div class="ps"><div class="ptx" style="font-size:13px">Autres mémos disponibles : <span class="pl" onclick="nav('c_exec')">Bureau exécutif (accès restreint)</span></div></div>`;}},

c_hr:{url:'c0rp-1nt3rn4l.onion/hr',render(){addT(2.88);return `<div class="pt">👤 RESSOURCES HUMAINES</div>
<div class="ps"><div class="ptx">
<pre style="font-size:12px;color:var(--td)">ID    | ALIAS          | RÔLE                    | ACTIVITÉS
------|----------------|-------------------------|-----------------------------
A-000 | MAMADOUSTAR    | FONDATEUR / PDG         | Direction générale, stratégie criminelle globale
A-001 | TWEKAAZ        | CO-FONDATEUR / N°2      | Opérations, coordination terrain, éliminations
A-002 | SPECTRE        | Chef Opérations         | Éliminations physiques ×7
A-003 | CIPHER         | Directeur Finance       | Fraude, blanchiment
A-004 | WRAITH         | Directeur Logistique    | Trafic substances, contrebande
A-005 | DAGGER         | Chef Sécurité           | Chantage, intimidation</pre>
<br><span style="color:var(--r)">NOTE: MAMADOUSTAR et TWEKAAZ sont les cerveaux de THE CORPORATION.<br>Aucune opération ne se fait sans leur accord explicite.</span><br>
Nœud proxy interne détecté : ${pNode('pn4','hr-node.0xC3.corp')}</div>${pageEvBtn('c_hr')}</div>`;}},

c_sec:{url:'c0rp-1nt3rn4l.onion/security',render(){addT(2.5);return `<div class="pt">🔒 SÉCURITÉ INTERNE — SURVEILLANCE</div>
<div class="pw">⚠ Module sensible — Traçage +2.5%</div>
<div class="ps"><div class="ptx">PROGRAMME ARGUS — SURVEILLANCE CIVILE<br>
Opérationnel depuis 2047. 847 cibles actives.<br>
Journalistes: 112 | Activistes: 203 | Politiciens: 89 | Autres: 443<br>
Méthodes: Écoutes, accès aux comptes, suivi physique.<br>
Coordinateur: EXEC-02</div>${pageEvBtn('c_sec')}</div>`;}},

c_exec:{url:'c0rp-1nt3rn4l.onion/executive',render(){addT(3.2);randEv();return `<div class="pt">🚪 BUREAU EXÉCUTIF</div>
<div class="pw">⚠ ACCÈS TRÈS RESTREINT — Traçage +3.2%</div>
<div class="ps"><div class="ptx">COMPTES PERSONNELS — DIRECTION THE CORPORATION<br><br>
<pre style="font-size:12px;color:var(--td)">DIRIGEANT         | ALIAS        | COMPTE PERSONNEL  | SOLDE
------------------|--------------|-------------------|-----------------
[CENSURÉ]         | MAMADOUSTAR  | PP-PRIV-0x0       | 890,000,000 €
[CENSURÉ]         | TWEKAAZ      | PP-PRIV-0x00      | 670,000,000 €
EXEC-03           | SPECTRE      | PP-PRIV-0x1       | 342,000,000 €
EXEC-04           | CIPHER       | PP-PRIV-0x2       | 341,000,000 €
EXEC-05           | WRAITH       | PP-PRIV-0x3       | 338,500,000 €</pre>
Total personnel détourné : <span style="color:var(--r)">2,581,500,000 €</span><br><br>
<span style="color:var(--y)">MAMADOUSTAR</span> : fondateur historique. Aucun document officiel ne lie son identité réelle à THE CORPORATION. Introuvable.<br>
<span style="color:var(--y)">TWEKAAZ</span> : co-fondateur. Coordonne les opérations de terrain. Dernier signalement : Europe de l'Est, 2049.</div>${pageEvBtn('c_exec')}</div>`;}},

offshore:{url:'0ffsh0r3.onion',render(){addT(3.58);return `<div class="pt">🏦 BASE OFFSHORE — BLANCHIMENT</div>
<div class="ps"><div class="ptx">OPÉRATION CLEAN SWEEP — 2049<br>
Argent sale → 17 sociétés écrans → 4 holdings → Comptes offshore finaux<br>
Total blanchi: <span style="color:var(--r)">1,247,000,000 €</span><br>
Nœud proxy offshore: ${pNode('pn5','0ff-exit.0x9F.onion')}</div>${pageEvBtn('offshore')}</div>
<div class="ps"><span class="pl" onclick="nav('off_shell')">🏢 Détail sociétés écrans → 0ffsh0r3.onion/shell</span>
<span class="pl" onclick="nav('off_acc')">🔐 Comptes offshore complets → 0ffsh0r3.onion/accounts</span></div>
<div class="ps"><div style="font-size:12px;color:var(--td);letter-spacing:1px;margin-bottom:8px">📥 EXPORTS DISPONIBLES</div>
${dlBtn('offshore_map.tar')}
${dlBtn('security_patch.exe')}</div>`;}},

off_shell:{url:'0ffsh0r3.onion/shell',render(){addT(2.5);return `<div class="pt">🏢 SOCIÉTÉS ÉCRANS — RÉSEAU</div>
<div class="ps"><div class="ptx">17 sociétés écrans actives (extrait) :<br>
CORP-LUX-01 à CORP-LUX-07 (Luxembourg)<br>
CORP-MAL-01 à CORP-MAL-05 (Malte)<br>
CORP-CYP-01 à CORP-CYP-05 (Chypre)<br>
Chacune recevant entre 20M€ et 150M€/an en fonds d'origine illicite</div>${pageEvBtn('off_shell')}</div>`;}},

off_acc:{url:'0ffsh0r3.onion/accounts',render(){addT(2.8);return `<div class="pt">🔐 COMPTES OFFSHORE COMPLETS</div>
<div class="pw">⚠ Données ultra-sensibles — Traçage +2.8%</div>
<div class="ps"><div class="ptx">Relevés complets de 847 comptes offshore liés à THE CORPORATION.<br>
Banques: 23 établissements dans 11 pays.<br>
Période couverte: 2041-2049. Nœud : ${pNode('pn13','acc-node.0x6B.off')} Total cumulé: 4.7Md€.</div>${pageEvBtn('off_acc')}</div>`;}},

market:{url:'m4rk3t.onion',render(){addT(2.5);randEv();return `<div class="pt">⚔️ MARCHÉ SOUTERRAIN</div>
<div class="pw">⚠ ZONE HAUTEMENT SURVEILLÉE — Traçage +2.5%</div>
<div class="ps"><div class="ptx">VENDEUR: CORP-ARMORY [VÉRIFIÉ ████ 100%]<br>
Catalogue Q4-2049 : 340 armes (fusils, explosifs, armes légères)<br>
Acheteurs: Organisations terroristes [liste classifiée]<br>
Validé par: <span style="color:var(--r)">EXEC-01</span><br>Nœud marché : ${pNode('pn9','mkt-exit.0xB2.dark')}</div>${pageEvBtn('market')}</div>
<div class="ps"><span class="pl" onclick="nav('mkt_drug')">💊 Réseau distribution substances → m4rk3t.onion/drugs</span>
<span class="pl" onclick="nav('mkt_lab')">🧪 Laboratoire clandestin → m4rk3t.onion/lab</span></div>
<div class="ps"><div style="font-size:12px;color:var(--td);letter-spacing:1px;margin-bottom:8px">📥 FICHIERS PARTAGÉS PAR LE VENDEUR</div>
${dlBtn('logistics_0x4F.dat')}
${dlBtn('tor_updater.bin')}</div>`;}},

mkt_drug:{url:'m4rk3t.onion/drugs',render(){addT(2.8);return `<div class="pt">🌐 RÉSEAU DISTRIBUTION — DROGUES</div>
<div class="ps"><div class="ptx">
OPÉRATION VEINBLUE — Réseau Europe<br>
Points de distribution actifs: 47 villes<br>
Tonnage annuel 2049: 12.4 tonnes toutes substances<br>
Chiffre d'affaires: 340M€/an<br>
Coordinateur: WRAITH (A-003)</div>${pageEvBtn('mkt_drug')}</div>`;}},

mkt_lab:{url:'m4rk3t.onion/lab',render(){addT(3.2);return `<div class="pt">🧪 LABORATOIRE CLANDESTIN</div>
<div class="pw">⚠ Données très sensibles — Traçage +3.2%</div>
<div class="ps"><div class="ptx">
Localisation: Belgique — Zone industrielle [coordonnées classifiées]<br>
Capacité: 800 kg/mois de classe A<br>
Personnel: 23 chimistes — sous contrats falsifiés<br>
Couverture: Laboratoire pharmaceutique "PHARMA-BC SA"</div>${pageEvBtn('mkt_lab')}</div>`;}},

blk:{url:'bl4ckm41l.onion',render(){addT(2.5);return `<div class="pt">📁 ARCHIVE CHANTAGE — POLITIQUES</div>
<div class="ps"><div class="ptx">DOSSIERS ACTIFS — PERSONNALITÉS POLITIQUES<br>
3 ministres européens (photos + documents compromettants)<br>
7 directeurs de banques (transactions illicites documentées)<br>
Ces dossiers garantissent l'impunité depuis 2041<br>Nœud archive : ${pNode('pn8','blk-node.0xE1.vault')}</div>${pageEvBtn('blk')}</div>
<div class="ps"><span class="pl" onclick="nav('blk_jud')">⚖️ Section judiciaire → bl4ckm41l.onion/judiciary</span></div>`;}},

blk_jud:{url:'bl4ckm41l.onion/judiciary',render(){addT(2.8);return `<div class="pt">⚖️ CHANTAGE — JUDICIAIRE</div>
<div class="ps"><div class="ptx">DOSSIERS ACTIFS — MAGISTRATS<br>
Procureur DELACOURT: Affaire sous pression depuis 09/2048<br>
Procureur MARAIS: Instructions bloquées depuis 03/2049<br>
Méthode: Menaces sur la famille + preuves fabriquées<br>
Coordinateur: DAGGER (A-004)</div>${pageEvBtn('blk_jud')}</div>`;}},

shadow:{url:'sh4d0w.onion',render(){addT(2.88);return `<div class="pt">👥 SH4D0W NETWORK — HUB</div>
<div class="ps">
<span class="pl" onclick="nav('sh_exec')">☠️ Communications exécutives [CLASSIFIÉ MAX]</span>
<span class="pl" onclick="nav('sh_surv')">👁️ Programme surveillance complet</span>
<span class="pl" onclick="nav('sh_coup')">💥 Plan de déstabilisation</span>
<span class="pl" onclick="nav('sh_spy')">🕵️ Réseau d'espions actifs</span>
<span class="pl" onclick="nav('spectr3')">📩 Dead drop SPECTR3</span></div>
<div class="ps"><div class="ptx" style="color:var(--r)">[AGENT_7]: "Quelqu'un fouille notre réseau. Localisez-le."<br>[EXEC_SEC]: "Protocole de traçage max activé."<br>Nœud de sortie shadow: ${pNode('pn6','sh-exit.0x7D.dark')}</div></div>
<div class="ps"><div style="font-size:12px;color:var(--td);letter-spacing:1px;margin-bottom:8px">📥 DUMPS SHADOW DISPONIBLES</div>
${dlBtn('shadow_comms.enc')}
${dlBtn('evidence_all.zip')}
${dlBtn('ghost_patchv9.exe')}</div>`;}},

sh_exec:{url:'sh4d0w.onion/exec',render(){addT(4);randEv();return `<div class="pt">☠️ PROTOCOLE GHOST — ÉLIMINATIONS</div>
<div class="pw">⚠ SURVEILLANCE MAXIMALE — Traçage +4%</div>
<div class="ps"><div class="ptx">PROTOCOLE FANTÔME v9.1 — CONFIDENTIEL ABSOLU<br>DATE: 2049-11-28<br><br>
"Les 23 sujets suivants représentent un risque critique pour l'Organisation.<br>Activation du protocole d'élimination autorisée.<br>Méthode: Accident, overdose, disparition. Délai: 72h."<br><br>
Signé: <span style="color:var(--r)">MAMADOUSTAR (fondateur) — TWEKAAZ (co-fondateur)</span><br>Nœud shadow : ${pNode('pn10','shd-exec.0xF4.zero')}<br>
<span style="font-size:12px;color:var(--td)">Contresigné par SPECTRE pour exécution terrain</span></div>${pageEvBtn('sh_exec')}</div>
<div class="ps"><div style="font-size:12px;color:var(--td);letter-spacing:1px;margin-bottom:8px">📥 DOCUMENTS CLASSIFIÉS</div>
${dlBtn('shadow_comms.enc')}
${dlBtn('security_patch.exe')}</div>`;}},

sh_surv:{url:'sh4d0w.onion/surveillance',render(){addT(3.2);return `<div class="pt">👁️ PROGRAMME ARGUS — DÉTAILS</div>
<div class="ps"><div class="ptx">PROGRAMME ARGUS — RAPPORT COMPLET<br>
847 cibles : journalistes, activistes, opposants<br>
Méthodes actives: écoutes téléphoniques (non déclarées),<br>
accès illégaux aux comptes bancaires, surveillance physique 24/7<br>
Budget annuel: 47M€ — Financé par détournement des fonds CORP</div>${pageEvBtn('sh_surv')}</div>
<div class="ps"><div style="font-size:12px;color:var(--td);letter-spacing:1px;margin-bottom:8px">📥 EXPORTS ARGUS</div>
${dlBtn('argus_targets.csv')}
${dlBtn('tor_updater.bin')}</div>`;}},

sh_coup:{url:'sh4d0w.onion/coup',render(){addT(4.5);randEv();return `<div class="pt">💥 PLAN DE DÉSTABILISATION</div>
<div class="pw">⚠ DOCUMENT ULTRA-SECRET — Traçage +4.5%</div>
<div class="ps"><div class="ptx">OPÉRATION FRACTURE — 2050<br>
Pays ciblés: 2 gouvernements d'Europe de l'Est<br>
Méthode: Corruption des institutions, manipulation médiatique,<br>déstabilisation économique ciblée, financement oppositions pro-CORP<br>
Délai d'exécution: 18 mois à partir de 01/2050<br>
Approbation: <span style="color:var(--r)">MAMADOUSTAR &amp; TWEKAAZ</span> — signature conjointe requise</div>${pageEvBtn('sh_coup')}</div>`;}},

sh_spy:{url:'sh4d0w.onion/spynet',render(){addT(4);return `<div class="pt">🕵️ RÉSEAU D'ESPIONS ACTIFS</div>
<div class="ps"><div class="ptx">PROGRAMME SHADOW AGENTS — INFILTRATIONS<br>
14 agents actifs dans les gouvernements européens:<br>
4 dans des ministères (finances, intérieur, justice, défense)<br>
3 dans des banques centrales<br>
7 dans des organismes de régulation<br>
Chacun rapporte directement à EXEC-02</div>${pageEvBtn('sh_spy')}</div>`;}},

spectr3:{url:'sp3ctr3.onion',render(){addT(0.74);const can=G.evidence.length>=G.EVID_NEED;return `<div class="pt">📩 DEAD DROP — SPECTR3</div>
<div class="ps" style="border-color:rgba(0,255,238,.2)"><div class="ptx">Message de <span style="color:var(--cy)">SPECTR3</span> :<br><br>
"Progression notée. Rappels :<br><br>
<span style="color:var(--y)">1.</span> Vérifiez vos mails pour les codes PIN antivirus<br>
<span style="color:var(--y)">2.</span> Purgez le cache TOR régulièrement (barre des tâches)<br>
<span style="color:var(--y)">3.</span> Cherchez les nœuds proxy 📡 dans les pages (cyan, cliquables)<br>
<span style="color:var(--y)">4.</span> Achetez GhostVPN si vous avez des crédits<br>
<span style="color:var(--y)">5.</span> Il vous faut ${G.EVID_NEED} preuves sur ${G.EV_TOTAL} pour soumettre<br><br>
Pour les preuves les plus difficiles: shadow/coup, shadow/exec,<br>intel/mole, sp3ctr3.onion/advanced — ne les négligez pas.<br>— SPECTR3<br>Nœud sécurisé : ${pNode('pn12','sp3-relay.0xA7.tor')}"</div></div>
<div class="ps"><div class="ptx">Preuves: <span style="color:var(--cy)">${G.evidence.length}/${G.EV_TOTAL}</span> — Statut: <span style="color:${can?'var(--g)':'var(--r)'}">${can?'✅ PRÊT À SOUMETTRE':'❌ INCOMPLET'}</span></div>
${can?`<button style="width:100%;margin-top:8px;padding:8px;background:rgba(0,255,65,.1);border:1px solid var(--g);color:var(--g);font-family:var(--font);font-size:13px;cursor:pointer;border-radius:2px;letter-spacing:2px;" onclick="openWin('dossier')">[ OUVRIR LE DOSSIER — SOUMETTRE ]</button>`:''}
<span class="pl" onclick="nav('sp3_adv')" style="margin-top:10px">→ Accès avancé — sp3ctr3.onion/advanced</span></div>`;}},

sp3_adv:{url:'sp3ctr3.onion/advanced',render(){addT(2.5);return `<div class="pt">📩 DEAD DROP AVANCÉ — SPECTR3</div>
<div class="pw">⚠ Connexion très sensible — Traçage +2.5%</div>
<div class="ps"><div class="ptx">Fichier classifié supplémentaire :<br>
PROTOCOLE D'ACTIVATION — Codename: OMEGA<br>
Si THE CORP détecte une fuite majeure, OMEGA efface automatiquement<br>toutes les preuves numériques dans un rayon de 3 nodes.<br>
Ce protocole est ce qu'ils veulent préserver par-dessus tout.</div>${pageEvBtn('sp3_adv')}</div>`;}},

'404':{url:'ghost://404',render(){return `<div style="text-align:center;padding:30px;color:var(--r)"><div style="font-size:38px;margin-bottom:9px">❌</div><div style="font-size:14px;margin-bottom:7px">404 — PAGE INTROUVABLE</div><div style="font-size:14px;color:var(--td)">Cette adresse n'existe pas sur le réseau.</div></div>`;}},
};

// Fix malformed page
PAGES.sh_spy = {url:'sh4d0w.onion/spynet',render(){addT(4);return `<div class="pt">🕵️ RÉSEAU D'ESPIONS ACTIFS</div><div class="ps"><div class="ptx">PROGRAMME SHADOW AGENTS — INFILTRATIONS<br>14 agents actifs dans des gouvernements européens :<br>4 ministères (finances, intérieur, justice, défense)<br>3 banques centrales<br>7 organismes de régulation<br>Chacun rapporte directement à EXEC-02</div>${pageEvBtn('sh_spy')}</div>`;}};

