// ================================================================
// DOWNLOAD SYSTEM
// ================================================================

// File definitions: type 'evidence' | 'virus' | 'safe'
const FILES = {
  // mb: megabytes — drives scan duration (1MB ~= 1.2s, min 2s, max 18s)
  'corp_report_q3.enc':  { name:'corp_report_q3.enc',   size:'2.4 MB',  mb:2.4,  ico:'📄', type:'evidence', label:'Rapport financier Q3 THE CORP' },
  'agent_manifest.bin':  { name:'agent_manifest.bin',    size:'847 KB',  mb:0.85, ico:'📦', type:'evidence', label:'Manifeste agents internes' },
  'logistics_0x4F.dat':  { name:'logistics_0x4F.dat',    size:'1.1 MB',  mb:1.1,  ico:'🚢', type:'evidence', label:'Données logistique expédition 0x4F' },
  'offshore_map.tar':    { name:'offshore_map.tar',       size:'3.2 MB',  mb:3.2,  ico:'🗜️', type:'evidence', label:'Cartographie réseau offshore' },
  'shadow_comms.enc':    { name:'shadow_comms.enc',       size:'560 KB',  mb:0.56, ico:'👥', type:'evidence', label:'Communications shadow exécutives' },
  'argus_targets.csv':   { name:'argus_targets.csv',      size:'1.8 MB',  mb:1.8,  ico:'📊', type:'evidence', label:'Liste cibles programme ARGUS' },
  // Heavy fake files — waste time
  'CORP_BACKUP_2049.tar':{ name:'CORP_BACKUP_2049.tar',  size:'48 MB',   mb:48,   ico:'🗜️', type:'heavy_fake', label:'Backup système CORP — Archive complète [NON VÉRIFIÉ]' },
  'evidence_all.zip':    { name:'evidence_all.zip',       size:'31 MB',   mb:31,   ico:'📦', type:'heavy_fake', label:'Toutes les preuves compilées [NON VÉRIFIÉ]' },
  // Viruses
  'ghost_patchv9.exe':   { name:'ghost_patchv9.exe',      size:'4.1 MB',  mb:4.1,  ico:'⚠️', type:'virus',    label:'Patch système GhostOS v9 [NON VÉRIFIÉ]' },
  'tor_updater.bin':     { name:'tor_updater.bin',        size:'2.7 MB',  mb:2.7,  ico:'⚠️', type:'virus',    label:'Mise à jour TOR automatique [NON VÉRIFIÉ]' },
  'security_patch.exe':  { name:'security_patch.exe',     size:'3.3 MB',  mb:3.3,  ico:'⚠️', type:'virus',    label:'Correctif sécurité urgent [NON VÉRIFIÉ]' },
  'readme_ops.txt':      { name:'readme_ops.txt',         size:'12 KB',   mb:0.01, ico:'📝', type:'safe',     label:'Instructions opération [TEXTE]' },
};

// Calculate download scan duration from file size in MB
function fileScanMs(mb) {
  // 1 MB = ~1.2s, min 2s, max 18s
  return Math.min(18000, Math.max(2000, Math.round(mb * 1200)));
}

function dlBtn(fileId) {
  const f = FILES[fileId]; if (!f) return '';
  const done = G.downloads.has(fileId);
  const assignedEvId = G.dlMap[fileId];
  const alreadyCollected = assignedEvId && G.evidence.find(e => e.id === assignedEvId);
  const resultId = 'dlr-' + fileId.replace(/\./g,'_');
  let hint = '';
  if (alreadyCollected) hint = `<div style="font-size:11px;color:var(--gd);margin-top:3px">✓ Données déjà extraites</div>`;
  // All files look identical — no visual hint about content
  return `
    <div class="dl-btn ${done ? 'done' : ''}" onclick="${done ? '' : `downloadFile('${fileId}')`}" id="dlb-${fileId.replace(/\./g,'_')}">
      <span class="dl-ico">${f.ico}</span>
      <span class="dl-info">
        <div class="dl-name">${f.label}</div>
        <div class="dl-size">${f.name} — ${f.size}</div>
        ${hint}
      </span>
      <span style="font-size:12px;color:inherit;flex-shrink:0">${done ? '✓ TÉLÉCHARGÉ' : '⬇ TÉLÉCHARGER'}</span>
    </div>
    <div id="${resultId}" style="display:none;"></div>`;
}

function downloadFile(fileId) {
  const f = FILES[fileId]; if (!f || G.downloads.has(fileId)) return;
  const safeId = fileId.replace(/\./g,'_');
  const btn = document.getElementById('dlb-' + safeId);
  const res = document.getElementById('dlr-' + safeId);

  if (btn) { btn.style.opacity = '0.5'; btn.style.pointerEvents = 'none'; }

  CLOCK.after(fileScanMs(f.mb || 1), () => {  // duration based on file size
    if (G.gameOver) return;
    G.downloads.add(fileId);
    if (btn) { btn.className = 'dl-btn done'; btn.style.opacity = '1'; btn.style.pointerEvents = 'none'; btn.querySelector('span:last-child').textContent = '✓ TÉLÉCHARGÉ'; }

    // Check if this file has a dynamically assigned evidence this run
    const assignedEvId = G.dlMap[fileId];

    if (f.type === 'virus') {
      G.silentVirus = true;
      G.silentVirusMult = 1.6;
      updateSVWidget();
      // Generic scan result — no obvious red flag, virus is silent
      const genericResults = [
        '✓ Décompression terminée. Modules chargés en mémoire.',
        '✓ Analyse complète. Fichier intégré au système.',
        '✓ Installation terminée. Processus en arrière-plan actif.',
        '✓ Données extraites. Traitement en cours...',
      ];
      if (res) { res.style.display='block'; res.className='dl-result ok'; res.innerHTML=genericResults[Math.floor(Math.random()*genericResults.length)]; }
      addT(2.5);
      // No obvious notification — player discovers via 🐛 widget or tracking spike
    } else if (f.type === 'heavy_fake') {
      // Looks like it worked — but nothing inside
      const fakeResults = [
        '✓ Extraction terminée. Contenu : données système chiffrées (lecture impossible sans clé).',
        '✓ Fichier traité. Format propriétaire — conversion impossible sans logiciel CORP.',
        '✓ Archive décompressée. Fichiers internes : 0 exploitables sur 2847.',
        '✓ Analyse terminée. Données corrompues — récupération partielle impossible.',
      ];
      if (res) { res.style.display='block'; res.className='dl-result ok'; res.innerHTML=fakeResults[Math.floor(Math.random()*fakeResults.length)]; }
    } else if (assignedEvId) {
      addEv(assignedEvId);
      addT(2.88);
      const def = EV[assignedEvId];
      if (res) { res.style.display='block'; res.className='dl-result ok'; res.innerHTML=`✓ Fichier analysé — <strong>${def?.n || 'document'}</strong> extrait et ajouté au dossier.`; }
    } else {
      if (res) { res.style.display='block'; res.className='dl-result ok'; res.innerHTML='✓ Fichier traité. Aucune donnée pertinente trouvée pour ce run.'; }
    }
  });
}

function updateSVWidget() {
  const w = document.getElementById('sv-w');
  if (!w) return;
  if (G.silentVirus) {
    w.className = 'on';
  } else {
    w.className = '';
    w.style.display = 'none';
  }
}

