# 👻 GhostOS — Darknet Investigation Game

> *Un jeu de simulation d'OS darknet dans le navigateur. Infiltrez THE CORPORATION, collectez des preuves, gérez vos menaces — et ne vous faites pas tracer.*

![GhostOS](https://img.shields.io/badge/GhostOS-v3.1-00ff41?style=flat-square&labelColor=000000)
![Langage](https://img.shields.io/badge/Stack-HTML%20%2F%20CSS%20%2F%20JS-00ff41?style=flat-square&labelColor=000000)
![Taille](https://img.shields.io/badge/Taille-Single%20File-00ff41?style=flat-square&labelColor=000000)
![Durée](https://img.shields.io/badge/Durée-~30%20min-00ff41?style=flat-square&labelColor=000000)

---

## 🎮 Présentation

**GhostOS** est un jeu de navigateur en fichier HTML unique qui simule un système d'exploitation fictif de hacker. Le joueur navigue sur un réseau darknet pour collecter des preuves contre une organisation criminelle internationale, tout en gérant des menaces en temps réel.

**Pas d'installation. Pas de serveur. Ouvrez le fichier — jouez.**

---

## 📖 Histoire

Trois hommes — **Elias**, **Aurel** et **Emree** — ont tout perdu à cause de **THE CORPORATION**, une organisation criminelle internationale dirigée par **MAMADOUSTAR** et son co-fondateur **TWEKAAZ**.

Leurs femmes ont été enlevées et vendues. Leurs organes prélevés de force. Leurs vies détruites.

Ils vous financent via un intermédiaire codename **SPECTR3**. Votre mission : infiltrer les systèmes de THE CORPORATION, constituer un dossier de preuves irréfutables, et soumettre aux autorités avant qu'il soit trop tard.

---

## 🎯 Objectif

Collecter **15 preuves sur 34 disponibles** et soumettre le dossier en moins de **30 minutes réelles** (= 12 heures système).
La pause (bouton ⏸ ou touche ESPACE) arrête tous les chronomètres.

---

## ⚙️ Mécaniques de jeu

### 🔍 Collecte de preuves
- Les 34 preuves sont distribuées **aléatoirement** à chaque partie dans 3 types d'emplacements :
  - **Pages darknet** — bouton `[ 🔒 SÉCURISER LA PREUVE ]` visible dans le contenu
  - **Code source HTML** — via l'outil Inspecter (clic droit), cherchez les éléments jaunes
  - **Téléchargements** — certains fichiers contiennent des données exploitables (d'autres sont infectés)
- Chaque collecte déclenche un **scan de 5 secondes** obligatoire
- **35% de chance d'intrusion** à la fin du scan — un mini-jeu s'ouvre :
  - ✅ Victoire → preuve sécurisée
  - ❌ Échec → preuve perdue + **une preuve de votre dossier est effacée**

### 🔬 Fausses preuves
- ~25% des preuves sont **falsifiées** par THE CORPORATION, sans aucun signe visible
- Le **Vérificateur** (boutique, 80 💰, 3 analyses) révèle si une preuve est authentique
- Plus de **2 fausses preuves** dans le dossier soumis = **dossier rejeté**

### 🎯 Missions clients
- SPECTR3 transmet une mission de client privé **7 minutes après la fin de la précédente** (la première après 1 min 30)
- Missions **auto-acceptées** — vous avez **4 minutes** pour ouvrir le mail et lancer le hack
- 3 types de mini-jeux :
  - 🧩 **Séquence** — mémorisez et reproduisez 4 symboles
  - 🗺️ **Routage réseau** — tracez un chemin sur une grille
  - 🔓 **Décodage** — reconstituez un mot de passe lettre par lettre
- 10 clients possibles avec 7 types de missions différents

### ⚠️ Système de strikes
- Ignorer une mission ou échouer le mini-jeu = **STRIKE**
- **3 strikes = VIRÉ = FIN DE PARTIE**
- Compteur `● ● ●` visible dans la barre des tâches

### 🛡️ Antivirus — gestion critique
- SPECTR3 envoie des **codes PIN** par mail (premier code après 50 s)
- Chaque licence dure **3 min 30** après activation ; le code suivant arrive ~30 s avant la fin
- Un code non utilisé reste valable 4 minutes ; un code manqué est remplacé au bout de 3 minutes
- Méfiez-vous : THE CORPORATION envoie aussi de **faux codes PIN**
- Procédure : copier le PIN → app Antivirus → ACTIVER LICENCE
- **Licence expirée + virus actif = BSOD = mort**

### 📈 Traçage
- Chaque collecte de preuve augmente le traçage
- À **100%** → agents localisés → fin de partie
- Gérez-le avec : purge cache TOR, nœuds proxy, GhostCloak, logiciels boutique

### 🌐 Statuts réseau
- À chaque partie, un réseau est **surveillé** (traçage ×1.5), un autre **sécurisé** (×0.5)
- Un réseau est **hors-ligne** : son lien miroir se trouve sur la page *MEGA LEAK* du forum

### 🔑 Pages cachées
- Certaines preuves contiennent des **identifiants** qui débloquent 3 pages cachées (envoyés par mail)

### Ω Le twist
- Quand votre dossier est presque complet, quelqu'un d'autre vous contacte...
- Un compte à rebours de 5 minutes démarre : récupérez **PROTOCOL_OMEGA** sur `sp3ctr3.onion/advanced` pour obtenir la vraie fin

### 🔐 Pages verrouillées
- 3 pages aléatoires par partie sont protégées par chiffrement de niveau 5
- Pour débloquer : naviguer sur la page → acheter le **Crackeur (120 💰)** en boutique
- Le Crackeur est inactif si vous n'êtes pas sur la page verrouillée

### 😱 Screamers
- 5 intrusions psychologiques aléatoires de THE CORPORATION par partie
- Pas d'impact gameplay — uniquement pour déstabiliser le joueur

---

## 🗺️ Le réseau darknet

Plus de **30 pages** à explorer, organisées en réseaux :

| Réseau | Pages | Contenu |
|--------|-------|---------|
| `d4rkf0rum.onion` | Forum, leak, surveillance | Intelligence et rumeurs |
| `c0rp-1nt3rn4l.onion` | Finance, RH, mémos, exec | Documents internes CORP |
| `0ffsh0r3.onion` | Shell companies, comptes | Blanchiment d'argent |
| `m4rk3t.onion` | Armes, drogues, labo | Trafics |
| `bl4ckm41l.onion` | Politique, judiciaire | Chantage |
| `sh4d0w.onion` | Exec, surveillance, coup | Opérations classifiées |
| `0rg4n-m4rk3t.onion` | Organes | Trafic humain |
| `h-tr4d3.onion` | Victimes, traite | Trafic humain |
| `4rm5-c4t4log.onion` | Armement lourd | Catalogue & acheteurs |
| `sp3ctr3.onion` | Dead drop | Contact SPECTR3 |

---

## 🧰 Contre-mesures disponibles

| Outil | Effet | Source |
|-------|-------|--------|
| 🧹 **Purge cache TOR** | -4% traçage | Barre des tâches (cooldown 2 min) |
| 📡 **20 nœuds proxy TOR** | -8% traçage chacun | Texte cyan cliquable dans les pages et les sources |
| 👻 **GhostCloak** | 45s sans traçage | Boutique (140 💰, cooldown 3 min) |
| 🔐 **GhostVPN** | -15% vitesse traçage | Boutique (120 💰) |
| 🛡️ **TraceBlocker Pro** | -25% vitesse traçage | Boutique (180 💰, cumulable) |
| ⚡ **PurgeTurbo** | Cooldown purge → 1 min | Boutique (90 💰) |
| 🧹 **Purge Massive** | -18% traçage direct | Boutique (100 💰) |
| 🔧 **Kit d'urgence** | Supprime un virus sans licence AV | Boutique (160 💰) |
| 🔬 **Vérificateur** | 3 analyses authentique / falsifiée | Boutique (80 💰) |
| 🔍 **Outil d'indice** | Révèle l'emplacement d'une preuve non collectée | Boutique (80 💰) |
| 📡 **Scanner proxy** | Révèle l'emplacement d'un nœud proxy | Boutique (80 💰) |

---

## 🔊 Système audio

Tous les sons sont **générés dynamiquement** via Web Audio API — aucun fichier audio externe.

- 🎵 **Musique de fond** — drone ambiant sombre, mélodie pentatonique mineure, percussions graves
- 17 effets sonores distincts (navigation, collecte, virus, licences, mini-jeux, victoire/défaite...)
- 🔊 **Contrôle de volume** via slider dans la barre des tâches

---

## 💀 Conditions de défaite

| Condition | Cause |
|-----------|-------|
| **Tracé** | Traçage atteint 100% |
| **BSOD** | Virus actif + licence AV expirée |
| **Temps écoulé** | 12h système épuisées (30 min réelles) |
| **Dossier rejeté** | Plus de 2 fausses preuves soumises |
| **Viré** | 3 strikes accumulés |

---

## 🏆 Condition de victoire

Collecter 15 preuves (2 fausses maximum) → ouvrir l'app **📂 Dossier** → cliquer **[ ✅ SOUMETTRE LE DOSSIER ]**

Trois fins possibles selon ce que vous aurez découvert : *Dossier transmis*, *Victoire amère* ou *Vérité révélée*.

---

## 🎚️ Difficulté, score et sauvegarde

Le niveau se choisit en bas du briefing, avant d'allumer l'ordinateur :

| Niveau | Preuves | Durée | Fausses tolérées | Particularités |
|---|---|---|---|---|
| **INFILTRÉ** | 12 | 35 min | 3 | traçage ×0,8, moins d'intrusions, licences plus longues |
| **OPÉRATEUR** | 15 | 30 min | 2 | l'expérience prévue |
| **FANTÔME** | 18 | 30 min | 1 | traçage ×1,2, 30 % de fausses preuves, licences et missions plus courtes |

En fin de partie, un **score** et un **rang** (S à D) résument la partie : preuves authentiques, nœuds proxy, missions, intrusions repoussées, temps restant et traçage maximum. Une défaite ne dépasse pas le rang C. Le meilleur score de chaque niveau est conservé.

La partie est **sauvegardée automatiquement** (toutes les 20 s, à chaque preuve et en quittant la page), uniquement à un moment calme : pas de virus, de mini-jeu ou d'extraction en cours. Au retour, le briefing propose **REPRENDRE**. Une mission en cours au moment de la déconnexion est annulée sans strike.

---

## ⌨️ Raccourcis clavier

| Touche | Action |
|---|---|
| `Espace` | Pause / reprendre |
| `1` … `5` | Navigateur · Dossier · Mail · Boutique · Antivirus |
| `P` | Purger le cache TOR |
| `C` | Activer GhostCloak (si installé) |
| `Échap` | Fermer la fenêtre active ou le panneau ouvert |
| `Alt` + `←` / `→` | Page précédente / suivante du navigateur |
| `H` ou `?` | Aide des raccourcis |

Un **tutoriel** guide la première partie (mail, antivirus, première preuve, traçage, dossier). Il se rejoue depuis le menu clic droit du bureau.

---

## 🚀 Lancer le jeu

```bash
# Option 1 — Ouvrir directement dans le navigateur
open index.html

# Option 2 — Via un serveur local
python3 -m http.server 8080
# puis ouvrir http://localhost:8080/index.html
```

**Navigateurs supportés :** Chrome, Firefox, Edge (dernières versions)  
**Requis :** JavaScript activé, Web Audio API (supporté par tous les navigateurs modernes)
**Écran :** 1024 px de large minimum conseillés, souris et clavier. Sur un écran plus petit ou tactile, le jeu prévient, ouvre les fenêtres en plein écran et ouvre les applications d'un simple appui.

### En ligne (GitHub Pages)

Le workflow `.github/workflows/pages.yml` publie `index.html` à chaque push sur `main`. Il faut l'activer une seule fois : **Settings → Pages → Source : GitHub Actions**. Le jeu est alors en ligne sur `https://moifay.github.io/GhostOS-3.1/`.

## ♿ Accessibilité

⚠️ Le jeu contient des **flashs lumineux**, des **sons forts** et des **images effrayantes soudaines** (screamers).

Les options se règlent en bas du briefing, ou en jeu via clic droit sur le bureau → **Accessibilité** :
- **Flashs et glitchs** : désactivés, les attaques ne font plus clignoter l'écran (un léger voile reste).
- **Animations** : désactivées, plus de tremblements, pulsations ni transitions.
- **Screamers** : *Normaux*, *Doux* (un simple message, sans image ni cri) ou *Aucun*.

Si le système demande de réduire les animations, flashs et animations sont coupés et les screamers passent en *Doux* par défaut. Tous les éléments cliquables de l'interface sont accessibles au clavier (`Tab` puis `Entrée` ou `Espace`), et les notifications sont annoncées aux lecteurs d'écran.

---

## 🛠️ Stack technique

- **100% HTML / CSS / JS vanilla** — aucune dépendance, aucun framework
- **Fichier unique à jouer** (`index.html`) — généré depuis les sources de `src/`
- **Toutes les règles** (durées, coûts, seuils) sont réunies dans l'objet `CONFIG` (`src/js/01-config-clock.js`)
- **Horloge de jeu unique** (`CLOCK`) — tous les minuteurs et échéances du gameplay en dépendent, la pause gèle tout
- **Interface « console moderne »** — police JetBrains Mono, icônes SVG maison (sprite dans `src/body.html`, helper `ico()`), palette en variables CSS dans `src/style.css`
- **Bureau** — fenêtres placées sans se recouvrir, accrochage aux bords (gauche / droite / haut = plein écran), double-clic sur la barre de titre pour agrandir
- **Web Audio API** — génération sonore procédurale
- **Canvas API** — animation matrix de fond
- Fenêtres draggables/resizables natives en JS pur

---

## 📁 Structure du projet

```
index.html                  ← Le jeu complet, GÉNÉRÉ (ne pas modifier à la main)
build.js                    ← Assemble src/ en index.html (Node, sans dépendance)
src/
  index.template.html       ← Squelette de la page avec les lignes @include
  style.css                 ← Tout le CSS
  body.html                 ← Le HTML du bureau, des fenêtres et des écrans
  js/01-config-clock.js     ← CONFIG (règles) et CLOCK (horloge pausable)
  js/02-state.js … 27-boot.js  ← Le reste du jeu, un fichier par système
README.md                   ← Ce fichier
```

## 🔧 Modifier le jeu

1. Modifier les fichiers de `src/` (jamais `index.html` directement).
2. Reconstruire : `node build.js`
3. Ouvrir `index.html` pour tester.

Les fichiers JS de `src/js/` sont des scripts classiques qui partagent la même portée globale : ils sont concaténés dans l'ordre de leur numéro, qui compte donc. `node build.js --check` vérifie que `index.html` est à jour (c'est aussi ce que fait la CI GitHub à chaque push).

Pour tout minuteur ou toute échéance qui touche au gameplay, utiliser `CLOCK.after()`, `CLOCK.every()` et `CLOCK.now()` plutôt que `setTimeout` / `Date.now()` : sinon la pause ne l'arrêtera pas.

---

## 🎨 Lore & personnages

| Personnage | Rôle |
|------------|------|
| **MAMADOUSTAR** | Fondateur / PDG de THE CORPORATION |
| **TWEKAAZ** | Co-fondateur, coordination des opérations terrain |
| **SPECTR3** | Intermédiaire mystérieux, ex-employé de THE CORPORATION |
| **Elias** | Client — rein prélevé, épouse vendue (LOT A-2047-FR-447) |
| **Aurel** | Client — deux reins prélevés, dialyse à vie, épouse vendue |
| **Emree** | Client — rein prélevé, maison saisie, épouse vendue |

---

## ⚠️ Avertissement

Ce jeu est une **fiction** à but ludique. Il simule un univers cyberpunk fictif. Tout personnage, organisation et événement sont entièrement inventés.

---

*GhostOS v3.1 — CLASSIFIED BUILD — 2049.dark*
