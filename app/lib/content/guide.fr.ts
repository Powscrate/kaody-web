import type { GuideContent } from './guide';

export const guideFr: GuideContent = {
  meta: {
    title: 'Guide complet',
    description:
      'Apprenez Kaody pas à pas : installer l’APK, créer un projet, maîtriser l’éditeur, Terminix, les paquets, Exécuter et l’Aperçu Web, Git en SSH, les agents de code IA, les réglages, les mises à jour et le dépannage.',
  },

  hero: {
    breadcrumbAria: 'Fil d’Ariane',
    breadcrumbHome: 'Accueil',
    breadcrumbCurrent: 'Guide',
    eyebrow: 'Guide d’utilisation · v{{version}}',
    title: 'Le guide',
    titleAccent: 'Kaody complet',
    lede: 'Tout ce qu’il faut pour passer du premier lancement à un vrai projet : installation, fichiers, éditeur, terminal Terminix, paquets, Git, agents de code IA, réglages et solutions aux problèmes courants. Aucune expérience du terminal Android n’est nécessaire.',
    chips: ['12 chapitres', 'Android {{minAndroid}}+', 'APK {{fileSize}}', 'Éditeur hors ligne'],
    secondaryCta: 'Commencer par le démarrage rapide',
    screenshotSrc: '/images/screenshots/editor.jpeg',
    screenshotAlt:
      'L’éditeur Kaody affichant un fichier JavaScript avec le tiroir de fichiers, la barre d’état et le bouton Exécuter',
  },

  start: {
    eyebrow: 'Commencez ici',
    title: 'Quatre étapes pour se lancer',
    sub: 'Peu de temps ? Faites ces quatre choses, puis revenez au chapitre dont vous avez besoin.',
    items: [
      {
        href: '#installation',
        label: 'Installer',
        title: 'Installer l’APK',
        text: 'Téléchargez `{{apk}}`, autorisez l’installation depuis votre navigateur et vérifiez l’empreinte si vous le souhaitez.',
      },
      {
        href: '#projets',
        label: 'Créer',
        title: 'Créer un projet',
        text: 'Choisissez un modèle ou ouvrez un dossier existant, puis touchez un fichier dans le tiroir.',
      },
      {
        href: '#terminal',
        label: 'Outils',
        title: 'Installer les outils Linux',
        text: 'Ouvrez Terminix, installez l’environnement Linux (~40 Mo), puis ajoutez Node.js, Python ou Git avec `pkg`.',
      },
      {
        href: '#execution',
        label: 'Exécuter',
        title: 'Lancer votre code',
        text: 'Touchez `▶`, choisissez `Exécuter le fichier actif` ou `Aperçu Web`, vérifiez la commande, puis confirmez.',
      },
    ],
  },

  toc: {
    title: 'Sur cette page',
    mobileTitle: 'Sommaire',
    mobileHint: '12 chapitres — touchez pour ouvrir',
    backToTop: 'Retour en haut',
  },

  copy: {
    copy: 'Copier',
    copied: 'Copié',
  },

  sections: [
    /* ── 01 ─────────────────────────────────────────────────────────────── */
    {
      id: 'demarrage',
      short: 'Démarrage rapide',
      eyebrow: 'Chapitre 01',
      title: 'Cinq minutes jusqu’à votre première exécution',
      lede: 'Ce chapitre est le chemin le plus court entre une installation neuve et l’exécution de code. Chaque étape renvoie au chapitre complet plus loin dans le guide.',
      blocks: [
        {
          kind: 'steps',
          items: [
            {
              title: 'Installer Kaody',
              text: 'Téléchargez `{{apk}}` ({{fileSize}}, Android {{minAndroid}}+), autorisez votre navigateur à installer des applications inconnues et ouvrez le fichier. Détails dans [Installation](#installation).',
            },
            {
              title: 'Traverser les écrans de bienvenue',
              text: 'Kaody présente l’éditeur, Terminix, les paquets et Git, puis propose d’**installer les outils Linux** (environ 40 Mo). Touchez `Installer maintenant` si vous avez du Wi-Fi, ou `Plus tard` pour les installer ultérieurement. Terminez par `Commencer`.',
            },
            {
              title: 'Créer ou ouvrir un projet',
              text: 'Choisissez `Créer un projet…`, prenez un modèle, nommez-le et choisissez son emplacement. `Stockage de l’appareil` est partagé avec les autres applications ; `Dossier Kaody` est privé à Kaody. Voir [Projets et fichiers](#projets).',
            },
            {
              title: 'Ouvrir un fichier et le modifier',
              text: 'Touchez `☰` pour ouvrir le tiroir, puis touchez un fichier. Modifiez-le et enregistrez avec `Ctrl+S` ou le bouton d’enregistrement. Suivez l’indicateur `Lig / Col` pour savoir où vous êtes.',
            },
            {
              title: 'L’exécuter',
              text: 'Touchez le bouton vert `▶` et choisissez `Exécuter le fichier actif` (ou `Exécuter le projet`). Kaody affiche d’abord la commande exacte : vérifiez-la, puis touchez `Exécuter dans Terminix`. La sortie apparaît dans une nouvelle session Terminix.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'tip',
          title: 'La règle à retenir pour les paquets',
          text: 'Une fois les outils Linux installés, ouvrez Terminix et lancez `pkg update`, puis `pkg install git`, `pkg install nodejs` ou `pkg install python`. **Un seul paquet par commande** — `pkg install nodejs git` n’installe que le dernier nom.',
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'terminal',
              title: 'Barre du haut',
              text: '`☰` ouvre le tiroir de fichiers ; le `▶` vert ouvre le menu Exécuter ; l’icône palette ouvre la palette de commandes ; `⋮` contient Enregistrer, Créer un projet…, Thèmes, Paquets, Paramètres et plus encore.',
            },
            {
              icon: 'layers',
              title: 'Barre de modes',
              text: 'Basculez entre `Éditeur`, `Partage` et `Terminix`. `Ctrl+E` alterne entre l’éditeur et le terminal quand le terminal a le focus.',
            },
            {
              icon: 'keyboard',
              title: 'Palette de commandes',
              text: '`Ctrl+Shift+P` (ou l’icône palette) liste toutes les actions : exécuter, aperçu, Git, terminaux, thèmes, stockage, paquets. `Ctrl+P` ouvre les fichiers.',
            },
            {
              icon: 'folder',
              title: 'Tiroir et changement de projet',
              text: 'Le tiroir contient `Fichiers`, `Recherche` et `Contrôle de source`. Le bouton dossier en haut change de projet sans fermer vos onglets ouverts.',
            },
          ],
        },
        {
          kind: 'list',
          variant: 'check',
          items: [
            'Kaody s’ouvre sur un projet que vous avez créé ou ouvert.',
            'Vous avez enregistré un fichier et il apparaît dans Terminix avec `ls`.',
            'Vous savez où se trouvent le bouton `▶` et la palette de commandes.',
          ],
        },
      ],
    },

    /* ── 02 ─────────────────────────────────────────────────────────────── */
    {
      id: 'installation',
      short: 'Installation',
      eyebrow: 'Chapitre 02',
      title: 'Installer Kaody et vérifier l’APK',
      lede: 'Kaody est distribué sous forme d’APK direct pendant que la version Google Play est en préparation. L’installation prend environ une minute ; Android vous avertira car l’application ne vient pas du Play Store.',
      figures: [
        {
          src: '/images/screenshots/onboard_first_screen.jpeg',
          alt: 'Écran de bienvenue de Kaody présentant l’éditeur, le terminal, les paquets et Git',
          caption: 'Le premier écran après l’installation : `Bienvenue dans Kaody`.',
        },
      ],
      blocks: [
        {
          kind: 'table',
          head: ['Prérequis', 'Ce qu’il vous faut'],
          rows: [
            ['Android', 'Android {{minAndroid}} (Oreo) ou plus récent.'],
            ['Téléchargement', '{{fileSize}} (`{{apk}}`), téléchargé directement depuis ce site.'],
            [
              'Architecture',
              'L’éditeur, le terminal et les paquets fonctionnent sur tout téléphone compatible. OpenCode, Kilo Code et Cline nécessitent un téléphone ARM 64 bits (arm64) et Android 9 ou plus récent.',
            ],
            [
              'Compte et réseau',
              'Aucun compte. L’éditeur et le terminal fonctionnent hors ligne ; Internet est nécessaire pour les téléchargements, les paquets, Git, les aperçus et les agents IA.',
            ],
          ],
        },
        {
          kind: 'steps',
          items: [
            {
              title: 'Télécharger l’APK',
              text: 'Touchez `Télécharger l’APK` sur ce site. Le fichier `{{apk}}` est enregistré dans vos Téléchargements.',
            },
            {
              title: 'Autoriser l’installation depuis le navigateur',
              text: 'Ouvrez le fichier téléchargé. Quand Android le demande, allez dans Paramètres → Installer des applications inconnues, autorisez votre navigateur, revenez en arrière et touchez `Installer`.',
            },
            {
              title: 'Passer l’avertissement Play Protect',
              text: 'Android peut signaler que l’application est inconnue ou non analysée. Choisissez `Plus de détails` → `Installer quand même` si vous faites confiance à la source. Cet avertissement concerne la distribution, pas un virus : voir [Sécurité et confidentialité](#securite).',
            },
            {
              title: 'Ouvrir Kaody et terminer les écrans de bienvenue',
              text: 'Le parcours est : `Bienvenue dans Kaody` → fonctionnalités → `Installer les outils Linux` (environ 40 Mo, avec bash, coreutils, Node.js, Python, Rust et Git) → `Créez votre premier projet` → gestes et raccourcis → `Commencer`. Vous pouvez passer les outils et le projet et les faire plus tard.',
            },
          ],
        },
        {
          kind: 'code',
          title: 'Vérifier le téléchargement',
          code: `# Linux, macOS ou WSL
sha256sum {{apk}}

# Windows (PowerShell)
Get-FileHash {{apk}} -Algorithm SHA256

# Empreinte SHA-256 attendue pour Kaody {{version}}
{{sha256}}`,
          caption:
            'La même empreinte est publiée dans la [section Sécurité et confiance](/#security), avec le fichier associé `{{apk}}.sha256` et le rapport VirusTotal.',
        },
        {
          kind: 'callout',
          variant: 'warn',
          title: 'Pourquoi Android affiche un avertissement',
          text: 'Android affiche une invite Play Protect pour toute application installée hors du Play Store. C’est un avertissement de réputation, pas une détection de virus. Kaody est signé par Powscrate, ne demande que les autorisations nécessaires à un terminal et ne contient ni publicité, ni traqueur, ni télémétrie. L’empreinte SHA-256 et le rapport VirusTotal permettent de vérifier le fichier exact avant de l’installer.',
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'spark',
              title: 'Écrans de bienvenue',
              text: 'Une courte visite de l’éditeur, du terminal, des paquets et de Git. Vous pouvez la passer ; rien n’est verrouillé derrière.',
            },
            {
              icon: 'package',
              title: 'Outils Linux',
              text: 'Un téléchargement unique d’environ 40 Mo qui débloque bash, `pkg`, Git, Node.js, Python et Rust. Choisissez `Installer maintenant` ou `Plus tard` : sans cela, Terminix propose encore un shell Android basique.',
            },
            {
              icon: 'folder',
              title: 'Premier projet',
              text: 'Choisissez un modèle comme `Script Node` ou `Site statique` ; chacun inclut un `run.sh` qui vérifie les outils nécessaires.',
            },
            {
              icon: 'keyboard',
              title: 'Gestes et raccourcis',
              text: 'Un rappel rapide des gestes et de `Ctrl+K`. Vous pouvez rouvrir l’aide-mémoire des raccourcis à tout moment.',
            },
          ],
        },
        {
          kind: 'table',
          head: ['Emplacement', 'Où il se trouve', 'Conservé après désinstallation ?', 'Idéal pour'],
          rows: [
            [
              '`Dossier Kaody`',
              '`files/home` dans l’application (privé)',
              'Non — supprimé avec les données de l’application',
              'Essais rapides, fichiers jetables, projets poussés vers Git',
            ],
            [
              '`Stockage de l’appareil`',
              '`/storage/emulated/0` (partagé avec les autres applications)',
              'Oui — les fichiers restent sur le téléphone',
              'Vrais projets, sauvegardes, code conservé entre installations',
            ],
          ],
          caption:
            'Vous choisissez cet emplacement à la création d’un projet, ou plus tard avec le bouton dossier en haut du tiroir.',
        },
        {
          kind: 'callout',
          variant: 'info',
          title: 'Comment fonctionnent les mises à jour',
          text: 'Kaody {{version}} n’a pas de mise à jour intégrée. Pour mettre à jour, téléchargez l’APK plus récent sur ce site et installez-le **par-dessus** l’application existante. Tant qu’elle est signée avec la même clé, Android conserve vos projets, vos réglages et vos outils Linux installés. Ne désinstallez pas d’abord. Voir [Mises à jour et dépannage](#mises-a-jour).',
        },
        {
          kind: 'faq',
          items: [
            {
              q: 'Faut-il être rooté ?',
              a: 'Non. Kaody fonctionne dans son propre stockage d’application avec un utilisateur non privilégié. Rien ne nécessite de téléphone rooté.',
            },
            {
              q: 'Kaody fonctionne-t-il hors ligne ?',
              a: 'L’éditeur et le terminal fonctionnent hors ligne. Installer des paquets, cloner ou pousser avec Git, les agents IA et les aperçus de pages réseau nécessitent une connexion Internet.',
            },
            {
              q: 'Est-ce la même application qui arrivera sur Google Play ?',
              a: 'Oui. Pendant la préparation de la version Play Store, l’APK proposé ici est la version officielle. Les mises à jour arrivent de la même façon : installez le nouvel APK par-dessus l’ancien.',
            },
          ],
        },
      ],
    },

    /* ── 03 ─────────────────────────────────────────────────────────────── */
    {
      id: 'projets',
      short: 'Projets et fichiers',
      eyebrow: 'Chapitre 03',
      title: 'Projets, fichiers et sauvegardes',
      lede: 'Dans Kaody, un projet est simplement un dossier. Créez-en un à partir d’un modèle, ouvrez un dossier existant ou clonez un dépôt Git — et passez de l’un à l’autre à tout moment sans perdre vos onglets ouverts.',
      blocks: [
        {
          kind: 'p',
          text: 'À l’ouverture, Kaody affiche le sélecteur de projet : `Continuer : nom` revient au dossier actuel, `Ouvrir un projet existant…` parcourt les dossiers, `Créer un projet…` part d’un modèle et `Cloner un dépôt` clone depuis Git. Dans l’application, touchez le bouton dossier en haut du tiroir pour revenir à cet écran.',
        },
        {
          kind: 'steps',
          items: [
            {
              title: 'Ouvrir le menu de projet',
              text: 'Touchez le bouton dossier en haut du tiroir (ou `⋮` → `Créer un projet…`) et choisissez `Créer un projet…`.',
            },
            {
              title: 'Choisir un modèle',
              text: 'Les modèles créent des fichiers de départ et un README ; le README explique comment lancer le projet.',
            },
            {
              title: 'Le nommer et choisir un emplacement',
              text: 'Saisissez le nom du projet, puis répondez à `Où créer le projet ?` : `Dossier Kaody` ou `Stockage de l’appareil`.',
            },
            {
              title: 'Coder',
              text: 'Une nouvelle session Terminix s’ouvre dans le dossier du projet et les fichiers apparaissent dans le tiroir. Touchez un fichier pour le modifier.',
            },
          ],
        },
        {
          kind: 'table',
          head: ['Modèle', 'Fichiers créés', 'Outils Linux nécessaires ?', 'Comment l’exécuter'],
          rows: [
            ['`Vide`', 'Un dossier avec un README', 'Non', 'Ce que vous y ajoutez'],
            ['`Script Node`', '`index.js`, `package.json`', 'Oui — Node.js', '`▶` → `Exécuter le projet` ou `node index.js`'],
            ['`Script Python`', '`main.py`', 'Oui — Python', '`▶` → `Exécuter le projet` ou `python main.py`'],
            ['`Programme Rust`', '`Cargo.toml`, `src/main.rs`', 'Oui — Rust / Cargo', '`▶` → `Exécuter le projet` (Cargo run)'],
            [
              '`Site statique`',
              '`index.html`, `style.css`, `script.js`',
              'Non',
              'Ouvrir `index.html` dans un navigateur, ou servir le dossier pour l’`Aperçu Web`',
            ],
            [
              '`React / Vite`',
              '`package.json`, `vite.config.js`, `src/App.jsx`',
              'Oui — Node.js',
              '`npm install`, puis `npm run dev` et `Aperçu Web`',
            ],
          ],
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'file',
              title: 'Nouveau fichier / dossier',
              text: 'Utilisez les boutons du tiroir pour créer un fichier ou un dossier dans le projet courant, puis donnez-lui un nom.',
            },
            {
              icon: 'wrench',
              title: 'Renommer, copier, déplacer',
              text: 'Passez par le menu du fichier. Copier et déplacer fonctionnent sur les fichiers ordinaires enregistrés jusqu’à 16 Mio et n’écrasent jamais volontairement un fichier existant.',
            },
            {
              icon: 'refresh',
              title: 'Supprimer avec récupération',
              text: 'Supprimer déplace un fichier dans la récupération Kaody au lieu de l’effacer aussitôt : jusqu’à 30 fichiers de 16 Mio chacun. Les dossiers vides sont supprimés définitivement.',
            },
            {
              icon: 'info',
              title: 'Détails du fichier',
              text: 'Vérifiez l’encodage (UTF-8, avec ou sans BOM), les fins de ligne (LF, CRLF, CR), le saut de ligne final et l’état en lecture seule du tampon courant.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'warn',
          title: 'La récupération n’est pas une sauvegarde',
          text: 'La récupération Kaody vit dans le stockage privé de l’application et disparaît si vous désinstallez Kaody ou effacez ses données. Copiez les fichiers importants dans `Stockage de l’appareil`, poussez-les vers Git ou gardez une autre copie ailleurs.',
        },
        {
          kind: 'list',
          variant: 'check',
          items: [
            'Un fichier de plus de 4 Mio s’ouvre en lecture seule pour que l’éditeur reste réactif.',
            'Si un fichier change sur le disque pendant que son onglet est ouvert, Kaody affiche un bandeau : `Examiner` ou `Recharger depuis le disque`. Le rechargement est bloqué tant que l’onglet a des modifications non enregistrées.',
            'Si un fichier n’est pas en UTF-8 valide, Kaody propose de l’ouvrir en Latin-1 (`Ouvrir en Latin-1`).',
            'La recherche (`Recherche` dans le tiroir) parcourt le projet courant et affiche `N résultats · N fichiers parcourus`, avec `limite atteinte` ou le nombre de fichiers ignorés quand des limites s’appliquent.',
            'Dans un fichier, `Ctrl+F` ouvre Rechercher/Remplacer avec la casse, le mot entier et les expressions régulières.',
          ],
        },
        {
          kind: 'p',
          text: 'Enregistrez régulièrement avec `Ctrl+S` ou le bouton d’enregistrement. C’est le fichier enregistré sur le disque que Git, les vérifications et les exécutions utilisent ; la `Récupération des modifications` ne garde que des copies privées (voir [Réglages, thèmes et stockage](#reglages)).',
        },
        {
          kind: 'faq',
          items: [
            {
              q: 'Où conserver un projet auquel je tiens ?',
              a: 'Dans `Stockage de l’appareil` (stockage partagé) et/ou dans un dépôt Git poussé vers un serveur distant. `Dossier Kaody` est privé à l’application et disparaît quand ses données sont supprimées.',
            },
            {
              q: 'Puis-je travailler sur plusieurs projets à la fois ?',
              a: 'Oui. Changer de projet conserve vos onglets ouverts. Utilisez le bouton dossier en haut du tiroir pour passer d’un dossier à l’autre.',
            },
          ],
        },
      ],
    },

    /* ── 04 ─────────────────────────────────────────────────────────────── */
    {
      id: 'editeur',
      short: 'Éditeur',
      eyebrow: 'Chapitre 04',
      title: 'L’éditeur de code',
      lede: 'L’éditeur est pensé pour les petits écrans mais se comporte comme sur ordinateur : coloration syntaxique, complétion des parenthèses, suggestions, palette de commandes, rechercher/remplacer, formatage, diagnostics et un aide-mémoire complet des raccourcis clavier.',
      figures: [
        {
          src: '/images/screenshots/editor.jpeg',
          alt: 'Éditeur affichant un fichier JavaScript avec numéros de ligne, minicarte, onglets et barre d’état',
          caption: 'Modification d’un fichier avec onglets, minicarte et barre d’état.',
        },
        {
          src: '/images/screenshots/command_palette.jpeg',
          alt: 'Palette de commandes listant des actions comme exécuter, Git, thèmes et paramètres',
          caption: 'La palette de commandes (`Ctrl+Shift+P`) liste toutes les actions.',
        },
      ],
      blocks: [
        {
          kind: 'p',
          text: 'Touchez un fichier dans le tiroir pour l’ouvrir. Les onglets défilent en haut de l’éditeur ; la barre d’état affiche le langage, `Lig x, Col y`, l’encodage, les fins de ligne et l’environnement ou le shell actif. La minicarte sur le bord droit donne un aperçu du fichier.',
        },
        {
          kind: 'keys',
          items: [
            { keys: 'Ctrl+S', label: 'Enregistrer le fichier' },
            { keys: 'Ctrl+F', label: 'Rechercher et remplacer dans le fichier' },
            { keys: 'Ctrl+G', label: 'Aller à la ligne' },
            { keys: 'Ctrl+/', label: 'Commenter / décommenter' },
            { keys: 'Ctrl+Z', label: 'Annuler' },
            { keys: 'Ctrl+Shift+Z / Ctrl+Y', label: 'Rétablir' },
            { keys: 'Ctrl+D', label: 'Dupliquer la ligne' },
            { keys: 'Tab / Shift+Tab', label: 'Indenter / désindenter' },
            { keys: 'Ctrl+P', label: 'Ouvrir un fichier rapidement' },
            { keys: 'Ctrl+Shift+P', label: 'Palette de commandes' },
            { keys: 'Ctrl+K', label: 'Aide-mémoire des raccourcis' },
            { keys: 'Ctrl+E', label: 'Basculer éditeur / terminal' },
          ],
        },
        {
          kind: 'p',
          text: 'D’autres raccourcis, listés dans la palette : `Ctrl+R` exécuter le fichier actif, `Ctrl+N` nouveau fichier, `Ctrl+Shift+S` tout enregistrer, `Ctrl+Shift+F` rechercher dans le projet, `Ctrl+Shift+N` nouvelle session Terminix, `Ctrl+Shift+M` problèmes, `Ctrl+Shift+O` plan, `Ctrl+Shift+E` / `Ctrl+Shift+T` focus éditeur / terminal, `Ctrl+Alt+L` changer de disposition, `Alt+Entrée` suggérer du code, `F12` aller à la définition JS/TS. Ouvrez la liste complète à tout moment avec `Ctrl+K`.',
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'warn',
              title: 'Vérification automatique de la syntaxe',
              text: 'Après une pause dans la saisie, Kaody vérifie le tampon localement et liste les problèmes dans `Problèmes`. Langages pris en charge : Python, JavaScript, JSON, Bash, Rust et Go. Certaines vérifications ont besoin des outils Linux.',
            },
            {
              icon: 'spark',
              title: 'Assistance JS/TS',
              text: 'Pour les projets JavaScript et TypeScript, démarrez le serveur de langage depuis `Gérer les outils JS/TS` : erreurs, `Aller à la définition` et `Plan du document`. Il travaille sur les fichiers enregistrés du projet.',
            },
            {
              icon: 'wrench',
              title: 'Vérification Rust',
              text: 'Dans un projet Rust approuvé, `Lancer Cargo…` exécute `cargo metadata` et `cargo check` sur les fichiers enregistrés. Cargo peut télécharger des dépendances et écrire `Cargo.lock` et `target/`.',
            },
            {
              icon: 'sliders',
              title: 'Formater le document',
              text: 'Formate le document courant avec Prettier intégré ou un formateur installé. `Annuler` revient en arrière.',
            },
            {
              icon: 'copy',
              title: 'Abréviations Emmet',
              text: 'Tapez une abréviation Emmet en HTML ou CSS et développez-la depuis les suggestions. Emmet nécessite Node.js installé.',
            },
            {
              icon: 'search',
              title: 'Rechercher, remplacer, plan',
              text: 'Rechercher/Remplacer dans le fichier, `Aller à la ligne`, `Aller au symbole` et `Plan du document`. La recherche dans le projet est dans le tiroir.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'warn',
          title: 'Enregistrez avant les vérifications et les exécutions',
          text: 'Les vérifications de syntaxe, Cargo, le serveur JS/TS, Git et les agents de code lisent tous le fichier sur le disque, pas le texte non enregistré. Enregistrez d’abord.',
        },
        {
          kind: 'table',
          head: ['Situation', 'Ce que fait Kaody'],
          rows: [
            ['Fichier de plus de 4 Mio', 'L’ouvre en lecture seule.'],
            [
              'Fichier modifié hors de Kaody',
              'Affiche un bandeau en haut : `Examiner` ou `Recharger depuis le disque`. Le rechargement est refusé tant que l’onglet a des modifications non enregistrées.',
            ],
            ['Fichier non UTF-8', 'Propose `Ouvrir en Latin-1`.'],
            [
              'Récupération des modifications',
              'Copies privées non chiffrées conservées dans le stockage de l’application. Désactivable dans Paramètres ; les copies existantes restent.',
            ],
            [
              'Projet non approuvé pour Cargo ou JS/TS',
              'Demande d’abord la confiance et explique que ces outils exécutent du code du projet.',
            ],
          ],
        },
        {
          kind: 'faq',
          items: [
            {
              q: 'Pourquoi mon fichier est-il en lecture seule ?',
              a: 'Le plus souvent il dépasse 4 Mio (l’éditeur ouvre ces fichiers en lecture seule), ou il se trouve dans un emplacement où vous ne pouvez pas écrire. Vérifiez l’état courant dans `Détails du fichier`.',
            },
            {
              q: 'Pourquoi le panneau Problèmes reste vide ?',
              a: 'La vérification automatique ne prend en charge que Python, JavaScript, JSON, Bash, Rust et Go, et certaines vérifications exigent les outils Linux correspondants. Ouvrez `Statut et détails` dans le panneau Problèmes pour voir ce qui a réellement tourné.',
            },
            {
              q: 'Comment fermer l’aide-mémoire des raccourcis ?',
              a: 'Touchez en dehors ou appuyez sur Retour. Rouvrez-le à tout moment avec `Ctrl+K`.',
            },
          ],
        },
      ],
    },

    /* ── 05 ─────────────────────────────────────────────────────────────── */
    {
      id: 'terminal',
      short: 'Terminix et paquets',
      eyebrow: 'Chapitre 05',
      title: 'Terminix, le vrai terminal Linux',
      lede: 'Terminix est le nom du volet terminal dans Kaody. C’est un vrai shell PTY : sessions, onglets, contrôle des tâches, couleurs et outils Linux que vous installez — sans root.',
      figures: [
        {
          src: '/images/screenshots/terminal.jpeg',
          alt: 'Terminal Terminix avec onglets de session et invite de shell',
          caption: 'Terminix : plusieurs sessions, un vrai shell et la barre de touches supplémentaires.',
        },
        {
          src: '/images/screenshots/packages.jpeg',
          alt: 'Écran Paquets avec recherche et bouton Installer',
          caption: 'L’écran `Paquets` propose les mêmes installations sans taper de commandes.',
        },
      ],
      blocks: [
        {
          kind: 'p',
          text: 'Ouvrez Terminix depuis la barre de modes ou avec `Ctrl+E`. La barre bascule entre `Éditeur`, `Partage` et `Terminix`. Chaque shell est un onglet : `shell 1`, `shell 2`, et `+` pour une nouvelle session. Un point indique qu’une session travaille ; appuyez longuement sur un onglet pour le renommer ou le fermer. La fermeture demande confirmation car elle arrête le shell et peut interrompre OpenCode ou un autre travail en cours.',
        },
        {
          kind: 'steps',
          items: [
            {
              title: 'Ouvrir Terminix',
              text: 'Si vous avez passé les outils Linux, vous verrez `Environnement non installé` : touchez `Installer` et attendez (environ 40 Mo), ou touchez `Utiliser le shell basique` pour continuer avec le shell Android minimal.',
            },
            {
              title: 'Ouvrir une session neuve',
              text: 'Attendez la fin de l’installation, puis ouvrez une nouvelle session avec `+` pour que les nouveaux outils soient dans le chemin.',
            },
            {
              title: 'Explorer',
              text: 'Essayez `pwd` (où suis-je ?), `ls` (qu’y a-t-il ici ?) et `cd mon-projet` (entrer dans un dossier).',
            },
            {
              title: 'Actualiser l’index des paquets',
              text: 'Lancez `pkg update` une fois avant d’installer quoi que ce soit.',
            },
            {
              title: 'Installer les outils un par un',
              text: 'Lancez `pkg install nodejs`, puis `pkg install python`, puis `pkg install git`, et ouvrez à nouveau une nouvelle session à la fin.',
            },
          ],
        },
        {
          kind: 'code',
          title: 'Commandes du quotidien',
          code: `# Où suis-je, qu'y a-t-il ici ?
pwd
ls -la
cd mon-projet

# Paquets — un seul paquet par commande pkg install
pkg update
pkg search node
pkg install nodejs
pkg install python
pkg install git

# Vérifier ce qui est installé
node --version
python --version
git --version

# Lancer un serveur local pour l'Aperçu Web
python -m http.server 8000
npm run dev`,
          caption: 'Tapez les commandes exactement comme indiqué ; les lignes commençant par `#` sont des commentaires.',
        },
        {
          kind: 'table',
          head: ['Commande', 'Ce qu’elle fait'],
          rows: [
            [
              '`pkg install <nom|url|chemin>`',
              'Installe un paquet du dépôt, une archive depuis une URL ou une archive locale (`.zip`, `.tar.gz`, `.deb`) prévue pour le préfixe de Kaody.',
            ],
            ['`pkg reinstall <nom>`', 'Retélécharge et répare un paquet installé.'],
            ['`pkg remove <nom>`', 'Retire un paquet installé depuis un dépôt.'],
            ['`pkg list`', 'Liste les paquets et outils installés.'],
            ['`pkg search <texte>`', 'Recherche dans l’index du dépôt.'],
            ['`pkg update`', 'Actualise l’index du dépôt.'],
            ['`pkg repo [url]`', 'Affiche ou change le dépôt de paquets.'],
            [
              '`pkg doctor [fichier]`',
              'Explique pourquoi un binaire ne démarre pas. L’écran `Paquets` propose aussi le `Diagnostic des paquets`.',
            ],
            ['`pkg bootstrap`', 'Installe l’environnement Linux (environ 40 Mo) s’il manque.'],
          ],
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'layers',
              title: 'Sessions',
              text: 'Un onglet par shell (`+` pour une nouvelle session, `Ctrl+Shift+N` depuis la palette). Fermer un onglet arrête son shell, mais les processus enfants peuvent continuer et la session ne peut pas être récupérée.',
            },
            {
              icon: 'keyboard',
              title: 'Touches et gestes',
              text: 'La barre de touches supplémentaires au-dessus du clavier propose Échap, Ctrl, Tab, les flèches et des symboles ; Ctrl et Alt restent enfoncés pour une touche. Pincez pour changer la taille de police (7 à 32 sp), appuyez longuement pour copier, sélectionner et rechercher, et utilisez la barre du bas pour coller, rechercher, interrompre (`Ctrl+C`) et ouvrir une session.',
            },
            {
              icon: 'file',
              title: 'Liens et fichiers',
              text: 'Touchez une URL pour l’ouvrir, ou un emplacement de fichier comme `src/app.js:12` pour ouvrir cette ligne dans l’éditeur. Seuls les fichiers texte lisibles du dossier de travail sélectionné s’ouvrent ainsi.',
            },
            {
              icon: 'terminal',
              title: 'Historique et affichage',
              text: 'L’historique garde de 1 000 à 20 000 lignes pour les nouvelles sessions (Paramètres → Terminix). En option : défilement avec les touches de volume, retour haptique et coloration Bash expérimentale pour les nouvelles sessions Bash.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'tip',
          title: 'Installez une fois, puis ouvrez une nouvelle session',
          text: 'Une commande fraîchement installée n’apparaît que dans les nouvelles sessions Terminix. Si `node` ou `git` est « introuvable » juste après l’installation, ouvrez une nouvelle session avec `+`.',
        },
        {
          kind: 'callout',
          variant: 'warn',
          title: 'Tâches longues et arrière-plan',
          text: 'Gardez Kaody ouvert pendant les longues installations et compilations. Quand un shell tourne en arrière-plan, une notification apparaît (`Terminix actif en arrière-plan`) avec `Garder le processeur actif` ou `Autoriser la veille du processeur`. Android peut malgré tout arrêter l’application pour économiser la batterie.',
        },
        {
          kind: 'faq',
          items: [
            {
              q: 'Pourquoi `pkg install nodejs git` n’installe-t-il que Git ?',
              a: 'Le script `pkg` accepte un seul paquet par appel. Lancez `pkg install nodejs` puis `pkg install git` séparément.',
            },
            {
              q: 'Une commande est « introuvable » après son installation. Que faire ?',
              a: 'Ouvrez une nouvelle session Terminix (`+`). Si elle échoue encore, lancez `pkg doctor` ou `pkg doctor <commande>` dans une nouvelle session, et vérifiez que les outils Linux sont installés.',
            },
            {
              q: 'Puis-je utiliser l’écran Paquets au lieu de taper pkg ?',
              a: 'Oui. `⋮` → `Paquets` (ou la palette de commandes) permet de rechercher et d’installer avec un bouton, affiche le statut d’installation et lance le `Diagnostic des paquets`. S’il indique `Configuration initiale nécessaire`, touchez d’abord `Configurer les outils Linux`.',
            },
          ],
        },
      ],
    },

    /* ── 06 ─────────────────────────────────────────────────────────────── */
    {
      id: 'execution',
      short: 'Exécuter et aperçu',
      eyebrow: 'Chapitre 06',
      title: 'Exécuter du code et prévisualiser des sites',
      lede: 'Le bouton Exécuter ne lance jamais rien en silence : il montre d’abord le fichier, le projet ou la commande, demande votre confirmation, puis l’exécute dans une nouvelle session Terminix. L’Aperçu Web ouvre un serveur Web en cours d’exécution dans Kaody.',
      blocks: [
        {
          kind: 'p',
          text: 'Touchez le bouton vert `▶` pour ouvrir le menu `Exécuter`. Il contient `Exécuter le fichier actif`, `Exécuter le projet`, `Tâches du projet`, `Aperçu Web`, `Agent de code`, `Retour à la session de l’agent`, `Fichiers ouverts modifiés sur disque` et `Vue d’ensemble du projet`. Les mêmes actions sont dans la palette de commandes.',
        },
        {
          kind: 'steps',
          items: [
            {
              title: 'Ouvrir le fichier à exécuter',
              text: '`Exécuter le fichier actif` enregistre d’abord le tampon actif ; les autres fichiers non enregistrés restent non enregistrés.',
            },
            {
              title: 'Choisir Exécuter le fichier actif',
              text: 'Touchez `▶` → `Exécuter le fichier actif`. Kaody affiche le fichier et la commande exacte qui sera utilisée.',
            },
            {
              title: 'Confirmer et suivre la sortie',
              text: 'Vérifiez la commande, puis touchez `Exécuter dans Terminix`. La sortie apparaît dans une nouvelle session Terminix. S’il n’existe pas d’exécuteur de fichier pour ce langage, Kaody vous renvoie vers Terminix ou `Exécuter le projet`.',
            },
            {
              title: 'Arrêter le programme',
              text: 'Utilisez `Ctrl+C` dans Terminix ou le bouton d’interruption. `Ctrl+C` demande au programme de s’arrêter, mais les processus enfants qu’il a lancés peuvent continuer.',
            },
          ],
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'file',
              title: 'Fichiers du projet',
              text: '`Exécuter le projet` cherche à la racine du projet un script `run.sh`, un `Cargo.toml` (Cargo run) ou des scripts dans `package.json`. S’il n’y en a pas, utilisez Terminix pour les autres commandes.',
            },
            {
              icon: 'package',
              title: 'Tâches du projet',
              text: '`Tâches du projet` enregistre vos propres commandes shell nommées, projet par projet. Elles sont privées mais non chiffrées : n’y mettez jamais de mots de passe ni de jetons. Chaque tâche est affichée pour vérification avant l’exécution.',
            },
            {
              icon: 'search',
              title: 'Vue d’ensemble du projet',
              text: '`Vue d’ensemble du projet` affiche les marqueurs de projet détectés, les outils trouvés ou manquants, les options d’exécution et des raccourcis vers Git, les diagnostics et les vérifications.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'warn',
          title: 'Exécuter du code n’est jamais sans risque',
          text: 'N’exécutez que du code fiable. Les programmes et scripts de compilation peuvent modifier des fichiers et utiliser le réseau. Les exécutions de projet n’utilisent que les fichiers enregistrés ; aucun onglet n’est enregistré automatiquement. `Ctrl+C` peut ne pas arrêter tous les processus enfants.',
        },
        {
          kind: 'steps',
          items: [
            {
              title: 'Démarrer votre serveur dans Terminix',
              text: 'Lancez par exemple `python -m http.server 8000` ou `npm run dev`, et laissez-le tourner dans sa session.',
            },
            {
              title: 'Ouvrir l’Aperçu Web',
              text: 'Touchez `▶` → `Aperçu Web`, puis saisissez l’adresse affichée par le serveur, par exemple `http://localhost:8000` ou `http://localhost:5173`.',
            },
            {
              title: 'Utiliser la barre d’outils de l’aperçu',
              text: 'Page précédente, page suivante, actualiser, la barre d’adresse (`Ouvrir cette adresse`), vue téléphone/ordinateur, verrouillage de l’orientation, `Ouvrir dans le navigateur` et plein écran.',
            },
            {
              title: 'Changer de vue avec prudence',
              text: 'Passer de la vue téléphone à la vue ordinateur recharge la page et peut perdre les saisies de formulaire : Kaody demande donc confirmation. En plein écran, utilisez Retour pour réafficher les commandes.',
            },
            {
              title: 'Aperçu depuis un autre appareil',
              text: 'Utilisez l’adresse IP Wi-Fi du téléphone au lieu de `localhost`. `localhost` désigne toujours ce téléphone.',
            },
          ],
        },
        {
          kind: 'list',
          variant: 'check',
          items: [
            'Kaody ne démarre jamais le serveur à votre place ; l’adresse doit être servie par quelque chose que vous avez lancé.',
            'Seules les adresses HTTP et HTTPS fonctionnent, sans identifiants dans l’URL.',
            'HTTP n’est pas chiffré. Évitez de saisir des secrets sur des pages prévisualisées en HTTP simple.',
            'Si une page ne se charge pas, vérifiez que le serveur tourne encore, que l’adresse et le port sont corrects et que le réseau est accessible.',
          ],
        },
        {
          kind: 'faq',
          items: [
            {
              q: 'Pourquoi Exécuter le projet dit qu’aucune option n’a été trouvée ?',
              a: 'Il ne cherche qu’à la racine du projet un `run.sh`, un `Cargo.toml` ou des scripts `package.json` utilisables, et ne lit que les fichiers enregistrés. Enregistrez tout, vérifiez que vous êtes dans le bon projet, ou lancez la commande à la main dans Terminix.',
            },
            {
              q: 'Puis-je enregistrer une commande et la lancer depuis le menu Exécuter ?',
              a: 'Oui — `Tâches du projet` enregistre des commandes par projet. Donnez un nom et une commande shell sur une ligne, vérifiez la commande dans la boîte de dialogue à chaque fois, puis confirmez pour l’exécuter dans Terminix.',
            },
            {
              q: 'Mon aperçu n’atteint pas le serveur de développement.',
              a: 'Vérifiez que le serveur tourne dans Terminix et affiche une adresse. Utilisez `http://localhost:<port>` pour un serveur sur ce téléphone ; pour un serveur sur un autre appareil, utilisez son adresse IP. Seuls HTTP et HTTPS fonctionnent.',
            },
          ],
        },
      ],
    },

    /* ── 07 ─────────────────────────────────────────────────────────────── */
    {
      id: 'git',
      short: 'Git',
      eyebrow: 'Chapitre 07',
      title: 'Git : cloner, committer, pousser et récupérer',
      lede: 'Kaody intègre une interface Git prudente au-dessus du vrai Git. Commencez avec les outils Linux et Git installés, connectez votre compte une fois, puis clonez, indexez, committez, poussez et récupérez depuis l’application.',
      figures: [
        {
          src: '/images/screenshots/git.jpeg',
          alt: 'Écran Comptes Git de Kaody montrant Connecter GitHub et les étapes de configuration SSH',
          caption: '`Comptes Git` (Paramètres → Contrôle de source) connecte GitHub en quelques touchers.',
        },
      ],
      blocks: [
        {
          kind: 'list',
          variant: 'dot',
          items: [
            'Installez les outils Linux (environ 40 Mo) et Git : ouvrez Terminix et lancez `pkg install git`.',
            'Ayez Internet la première fois, pour que Kaody puisse installer SSH et créer votre clé.',
            'Ouvrez `Contrôle de source` depuis le tiroir ou la palette de commandes, ou `Paramètres → Contrôle de source → Comptes Git`.',
          ],
        },
        {
          kind: 'steps',
          items: [
            {
              title: 'Lancer Connecter GitHub',
              text: 'Ouvrez `Comptes Git` (Paramètres → Contrôle de source, ou `Git : Connecter un compte` dans la palette) et touchez `Connecter GitHub`.',
            },
            {
              title: 'Copier le code court',
              text: 'Kaody affiche `Code : XXXX-XXXX`. Touchez `Copier et ouvrir GitHub` ; le navigateur ouvre github.com avec le code prêt à coller.',
            },
            {
              title: 'Autoriser sur GitHub',
              text: 'Collez le code sur GitHub et approuvez l’accès, puis revenez dans Kaody. Si le code a expiré, recommencez pour en obtenir un nouveau.',
            },
            {
              title: 'Suivre les étapes',
              text: '`Installation de SSH…`, `Génération de la clé…`, `Ajout de la clé à GitHub…`, `Réglage du nom et de l’e-mail…`, `Test de la connexion…`.',
            },
            {
              title: 'Vérifier le résultat',
              text: 'En cas de succès, vous voyez `✅ Connecté en tant que @votre-nom`.',
            },
            {
              title: 'Choisir votre identité de commit',
              text: 'Si Git avait déjà un nom et un e-mail, Kaody demande `Utiliser votre nom GitHub pour les commits ?` : choisissez `Utiliser GitHub` ou `Garder l’actuel`.',
            },
            {
              title: 'Utiliser SSH pour vos dépôts',
              text: 'La clé est maintenant sur le téléphone. Si un dépôt utilise encore un lien HTTPS, passez son origine en SSH (`Utiliser SSH`, ou `git remote set-url` dans Terminix).',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'tip',
          title: 'GitLab, Gitea, Codeberg et autres serveurs',
          text: 'Touchez `Configurer un autre serveur`, saisissez le serveur (par exemple `gitlab.com`) et votre utilisateur SSH, puis copiez ou partagez la clé publique et collez-la dans les réglages de clés SSH du serveur. Touchez `Tester la connexion` pour vérifier. Kaody affiche un résultat clair : connecté, clé absente, hors ligne, identité du serveur non reconnue (interception possible — rien n’a été envoyé), SSH non installé ou connexion refusée.',
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'key',
              title: 'GitHub exige un jeton en HTTPS',
              text: 'GitHub refuse les mots de passe de compte sur HTTPS. Créez un jeton d’accès personnel sur GitHub et utilisez-le comme mot de passe quand Git le demande dans Terminix.',
            },
            {
              icon: 'lock',
              title: 'Cache temporaire d’identifiants',
              text: '`Authentification Git` peut activer le cache d’identifiants Git pour un dépôt. Après une authentification dans Terminix, Git peut le réutiliser jusqu’à 8 heures (il peut expirer plus tôt et disparaît au redémarrage). Kaody n’enregistre jamais votre jeton.',
            },
            {
              icon: 'shield',
              title: 'Ce que Kaody conserve',
              text: 'Votre clé SSH privée ne quitte jamais le téléphone. L’accès GitHub est stocké chiffré et sert uniquement à ajouter ou retirer la clé de Kaody. `Déconnecter` retire la clé de GitHub ; le fichier de clé reste sur le téléphone.',
            },
          ],
        },
        {
          kind: 'steps',
          items: [
            {
              title: 'Démarrer un clone',
              text: 'Depuis le sélecteur ou la grille de projets, touchez `Cloner un dépôt`. Si Git manque, Kaody vous demande de l’installer d’abord.',
            },
            {
              title: 'Coller le lien HTTPS',
              text: 'Par exemple `https://github.com/proprietaire/projet`. N’incluez ni utilisateur, ni mot de passe, ni jeton, ni paramètre, ni fragment.',
            },
            {
              title: 'Régler les options avancées si besoin',
              text: 'Sous `Options avancées`, choisissez une branche ou un tag (`Voir les branches` liste les 100 premières) et, pour un dépôt HTTPS privé, `Utiliser le cache temporaire Git existant` après vous être authentifié une fois dans Terminix.',
            },
            {
              title: 'Cloner et attendre',
              text: 'Touchez `Cloner` et gardez Kaody ouvert ; vous pouvez masquer la fenêtre et revenir par `Cloner un dépôt`.',
            },
            {
              title: 'Ouvrir le projet',
              text: 'À la fin, touchez `Ouvrir le projet`. N’ouvrez et n’exécutez que du code fiable. La boîte de dialogue explique les erreurs courantes : espace, certificat, réseau, accès ou authentification, et délai dépassé (un dossier partiel peut rester).',
            },
          ],
        },
        {
          kind: 'table',
          head: ['Action', 'Ce qu’elle fait', 'Limites à connaître'],
          rows: [
            [
              '`Modifications` / `Historique`',
              'Liste les fichiers modifiés et l’historique des commits du dépôt actif.',
              'Git utilise les fichiers enregistrés ; les modifications non enregistrées ne sont ni affichées ni indexées.',
            ],
            [
              '`Indexer` / `Désindexer`',
              '`Indexer` correspond à `git add` pour un fichier enregistré ; `Désindexer` le retire de l’index.',
              'Indexer remplace tout instantané déjà indexé de ce fichier.',
            ],
            [
              '`Commit…`',
              'Commite l’index avec votre message. Les hooks et la signature s’exécutent selon la configuration.',
              'Seuls les fichiers indexés sont committés, un message est obligatoire, et Kaody indique `Commit créé · aucun push demandé`.',
            ],
            [
              '`Push…`',
              'Pousse le commit courant et son historique vers la branche distante suivie.',
              'Pas de force push, de tags, de sous-modules ni de fetch ; le serveur peut refuser une mise à jour non fast-forward.',
            ],
            [
              '`Pull…`',
              'Vérifie la branche amont (fetch uniquement), puis avance votre branche en fast-forward.',
              'Fast-forward uniquement : pas de fusion, rebase, stash ni mise à jour de sous-modules. Fermez les onglets concernés d’abord ; jusqu’à 30 commits entrants sont listés.',
            ],
            [
              '`Abandonner…`',
              'Restaure un fichier à sa version indexée.',
              'Supprime définitivement les modifications non indexées — lisez bien la confirmation.',
            ],
            [
              'Branches',
              'Crée ou change de branche locale quand l’arbre de travail est propre.',
              'Fermez d’abord les onglets du dépôt ; les fichiers non suivis bloquent le changement ; conflits et sous-modules se traitent dans Terminix.',
            ],
          ],
        },
        {
          kind: 'callout',
          variant: 'warn',
          title: 'L’invite de confiance',
          text: 'La première fois que vous ouvrez Contrôle de source pour un dépôt, Kaody demande `Faire confiance à ce dépôt Git ?` — Git lit la configuration du dépôt, et les filtres ou hooks peuvent exécuter du code. Choisissez `Faire confiance et ouvrir` ; la confiance mémorisée couvre aussi les modifications ultérieures de la configuration Git de ce dépôt. Vérifiez ou retirez les dépôts de confiance dans `Paramètres → Contrôle de source → Dépôts de confiance`.',
        },
        {
          kind: 'faq',
          items: [
            {
              q: 'Mon push demande un mot de passe ou échoue.',
              a: 'Utilisez un compte connecté en SSH, ou un jeton d’accès personnel en HTTPS. Si le serveur refuse le push, faites d’abord un pull : la branche distante a des commits que vous n’avez pas. Kaody ne force jamais le push ; résolvez les branches divergentes dans Terminix.',
            },
            {
              q: 'Pourquoi ma dernière modification manque-t-elle au commit ?',
              a: 'Enregistrez le fichier d’abord, puis touchez à nouveau `Indexer`. Git ne committe que l’instantané indexé : les fichiers non indexés et les tampons non enregistrés ne sont pas inclus.',
            },
            {
              q: 'Kaody peut-il résoudre les conflits ou mettre à jour les sous-modules ?',
              a: 'Pas dans la fenêtre Contrôle de source. Kaody refuse d’écraser les conflits ou les modifications de sous-modules ; terminez ces opérations dans Terminix et actualisez.',
            },
          ],
        },
      ],
    },

    /* ── 08 ─────────────────────────────────────────────────────────────── */
    {
      id: 'agents',
      short: 'Agents IA',
      eyebrow: 'Chapitre 08',
      title: 'Des agents de code IA dans votre projet',
      lede: 'Kaody exécute des agents IA gratuits en ligne de commande directement dans une session Terminix. OpenCode s’installe en un toucher ; Kilo Code et Cline installent automatiquement un environnement Debian complet. Claude Code est annoncé comme bientôt disponible.',
      blocks: [
        {
          kind: 'p',
          text: 'Ouvrez `Agents de code` depuis le menu `▶` ou la palette de commandes. Chaque carte affiche son statut : `Non installé`, `Installation… N %`, `Prêt`, `Mise à jour disponible`, `Indisponible sur cet appareil` ou `Outils Linux requis`. Les boutons s’adaptent : `Installer`, `Ouvrir`, `Mettre à jour`, `Désinstaller`, `Ouvrir dans le projet actuel`, `Ouvrir dans un autre dossier…`, `Modèles et confidentialité`.',
        },
        {
          kind: 'steps',
          items: [
            {
              title: 'Préparer les outils',
              text: 'Installez d’abord les outils Linux (environ 40 Mo). OpenCode nécessite aussi un téléphone ARM 64 bits (arm64) sous Android 9 ou plus récent.',
            },
            {
              title: 'Télécharger OpenCode',
              text: 'Ouvrez `Agents de code` → `Agent de code` et touchez `Télécharger OpenCode`. C’est un téléchargement facultatif d’environ 81 Mo ; Kaody vérifie un SHA-256 épinglé et l’extrait dans un dossier privé distinct, sans exécuter de script d’installation.',
            },
            {
              title: 'Enregistrer vos fichiers ouverts',
              text: 'L’agent voit les fichiers sur le disque, pas les tampons non enregistrés de l’éditeur.',
            },
            {
              title: 'Lancer l’agent',
              text: 'Touchez `Lancer l’agent` et choisissez le dossier du projet. L’agent ne peut pas utiliser tout votre `Dossier Kaody` ni tout le stockage partagé comme projet, car ils peuvent contenir des fichiers sans rapport.',
            },
            {
              title: 'Choisir un modèle',
              text: 'Dans la nouvelle session Terminix, OpenCode s’ouvre. Utilisez `/models` pour choisir un modèle gratuit disponible, ou `/connect` pour ajouter votre propre fournisseur. Kaody demande « Big Pickle » par défaut, mais OpenCode peut utiliser un modèle enregistré — vérifiez toujours le modèle sélectionné et son prix avant d’envoyer une demande.',
            },
            {
              title: 'Travailler et revenir',
              text: 'Demandez des modifications en langage naturel et vérifiez chaque édition de fichier et chaque commande. Quand OpenCode se ferme, la session affiche vos choix : `Entrée : relancer · s + Entrée : shell dans le projet · q + Entrée : fermer`. Revenez plus tard avec `Retour à la session de l’agent` dans le menu `▶` ou la palette.',
            },
          ],
        },
        {
          kind: 'table',
          head: ['Agent', 'Où il s’exécute', 'Taille et prérequis', 'Bon à savoir'],
          rows: [
            [
              '`OpenCode`',
              'Outils Linux de Kaody + une session Terminix',
              'Environ 81 Mo à télécharger ; arm64 + Android 9+ ; un peu d’espace libre',
              'Intégré ; modèles gratuits via `/models` ; version communautaire ; `Désinstaller` conserve ses réglages dans votre dossier personnel.',
            ],
            [
              '`Kilo Code`',
              'Un petit environnement Linux Debian (proot-distro) + Node.js 22',
              'Plusieurs centaines de Mo à télécharger, plus de 1 Go sur le disque ; arm64 + Android 9+ ; estimation exacte affichée avant l’installation',
              'Un toucher installe les outils Linux, proot-distro, Debian, curl/git/ripgrep, Node.js 22 et l’agent ; plus de 500 modèles.',
            ],
            [
              '`Cline`',
              'Le même environnement Linux Debian + Node.js 22',
              'Mêmes étapes que Kilo Code, avec un agent plus petit à télécharger',
              'Agent autonome qui modifie des fichiers et exécute des commandes.',
            ],
            [
              '`Claude Code`',
              '—',
              'Bientôt',
              'L’agent terminal d’Anthropic est annoncé comme `Bientôt`.',
            ],
          ],
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'download',
              title: 'L’installation est longue — restez à proximité',
              text: 'Kaody vérifie d’abord la compatibilité et l’espace libre (avec une marge de sécurité), recommande le Wi-Fi, affiche une notification et demande l’accès au stockage à la fin pour que l’agent accède à vos projets. Gardez Kaody ouvert ou en arrière-plan jusqu’à la fin. En cas d’échec, `Réessayer` reprend à la dernière étape terminée.',
            },
            {
              icon: 'refresh',
              title: 'Mettre à jour l’agent ou Linux',
              text: '`Mettre à jour l’agent` installe la dernière version depuis npm ; `Mettre à jour Linux` lance `apt upgrade` dans Debian et peut télécharger beaucoup de données. `Espace disque` indique la place occupée par Debian.',
            },
            {
              icon: 'terminal',
              title: 'Ouvrir un terminal Debian',
              text: '`Ouvrir un terminal Debian` ouvre une session Terminix dans Debian pour les commandes manuelles. Les projets vivent en dehors de Debian et ne sont pas touchés par ses mises à jour.',
            },
            {
              icon: 'x',
              title: 'Supprimer l’environnement Linux',
              text: '`Supprimer l’environnement Linux` supprime Debian, Node.js et les agents Kilo/Cline et libère l’espace affiché dans la boîte de dialogue. Vos projets ne sont pas touchés.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'warn',
          title: 'Confidentialité et contrôle',
          text: 'Un agent peut lire et envoyer le contenu de votre projet au fournisseur de modèle que vous choisissez, modifier des fichiers et exécuter des commandes shell. Ce n’est pas un bac à sable. Kaody demande l’accord pour les modifications et les commandes shell par défaut, mais les réglages, agents, extensions ou autorisations enregistrées d’OpenCode peuvent modifier cela. Vérifiez chaque action. Les modèles cloud gratuits nécessitent Internet, peuvent avoir des limites et changer, et peuvent conserver ou utiliser vos données pour l’entraînement. Sur un compte payant, d’autres modèles ou des tâches en arrière-plan peuvent coûter de l’argent. Les identifiants du fournisseur restent dans les fichiers privés d’OpenCode ; Kaody ne les stocke pas.',
        },
        {
          kind: 'faq',
          items: [
            {
              q: 'Quel modèle est utilisé, et est-il gratuit ?',
              a: 'Vérifiez dans l’agent : dans OpenCode, utilisez `/models`. Kaody demande « Big Pickle » par défaut, mais OpenCode peut utiliser un modèle enregistré ou propre à l’agent. Confirmez le modèle sélectionné et son prix avant d’envoyer une demande ; sur un compte payant, les tâches en arrière-plan ou d’autres modèles peuvent coûter de l’argent.',
            },
            {
              q: 'L’agent est « Indisponible sur cet appareil ». Pourquoi ?',
              a: 'OpenCode, Kilo Code et Cline nécessitent un téléphone arm64 et Android 9 ou plus récent, ainsi que les outils Linux. Libérez de l’espace ou utilisez un autre appareil si le vôtre ne correspond pas.',
            },
            {
              q: 'Désinstaller un agent supprime-t-il ses réglages ?',
              a: 'Non. Retirer un agent conserve ses réglages dans votre dossier personnel. Retirer tout l’environnement Linux supprime Debian et tout ce qui y est installé, mais pas vos projets.',
            },
          ],
        },
      ],
    },

    /* ── 09 ─────────────────────────────────────────────────────────────── */
    {
      id: 'reglages',
      short: 'Réglages',
      eyebrow: 'Chapitre 09',
      title: 'Réglages, thèmes et stockage',
      lede: 'Paramètres est un seul écran défilant, ouvert par `⋮` → `Paramètres` ou la palette de commandes. Ce chapitre présente chaque section et explique comment voir ce qui occupe votre stockage.',
      figures: [
        {
          src: '/images/screenshots/theme.jpeg',
          alt: 'Galerie de thèmes avec plusieurs thèmes de couleurs en cartes d’aperçu',
          caption: 'La galerie `Thèmes` prévisualise chaque thème avant de l’appliquer.',
        },
      ],
      blocks: [
        {
          kind: 'table',
          head: ['Section', 'Ce que vous pouvez régler'],
          rows: [
            [
              '`LANGUE ET AIDE`',
              '`Langue` (Langue du système, English, Français). Changer de langue recrée l’écran et demande d’enregistrer d’abord les fichiers ouverts. `Guide de démarrage` affiche le guide intégré en cinq points.',
            ],
            [
              '`APPARENCE`',
              'Galerie `Thèmes` (touchez pour parcourir), `Police de code` pour l’éditeur et Terminix (14 polices monospace), `Taille de police de l’éditeur` (9–26 sp), `Zoom de l’éditeur par pincement`, `Récupération des modifications` (copies privées non chiffrées ; les copies existantes restent si désactivée), `Numéros de ligne`, `Retour à la ligne`, `Minicarte`, `Largeur d’indentation` (2–8 espaces), `Indentation automatique`, `Vérification automatique de la syntaxe`, `Suggestions de code`, `Compléter les parenthèses`.',
            ],
            [
              '`CONTRÔLE DE SOURCE`',
              '`Comptes Git`, `Dépôts de confiance` (vérifier ou retirer la confiance mémorisée), `Authentification Git`.',
            ],
            [
              '`TERMINIX`',
              '`Taille de police` (7–32 sp), `Historique de Terminix` (1 000–20 000 lignes, s’applique aux nouvelles sessions), `Coloration des commandes Bash` (expérimental, nouvelles sessions Bash ; utilise ble.sh intégré), `Barre de touches supplémentaires`, `Défilement avec les touches de volume`, `Retour haptique`.',
            ],
            [
              '`SHELL ET ENVIRONNEMENT`',
              '`Environnement actif`, `Importer un préfixe .zip / .tar.gz (bin, lib, …) ou un shell statique`, `Chemin du shell personnalisé`, `Garder l’écran allumé`, `Réinitialiser l’environnement` (supprime le préfixe installé et revient au shell Android ; vos fichiers sont conservés).',
            ],
            [
              '`À PROPOS`',
              '`Version` de l’application, `Licences et mentions tierces`, `Conditions d’utilisation`, `Soutenir Kaody` (dons facultatifs), `Réinitialiser les paramètres` (les réglages de l’éditeur, de Terminix, de l’apparence et du shell reviennent aux valeurs par défaut ; l’espace de travail et l’installation sont conservés).',
            ],
          ],
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'storage',
              title: 'Voir où passe l’espace',
              text: 'Ouvrez `Gestion du stockage` depuis la palette de commandes. Elle affiche l’espace libre pour l’application et pour le volume du projet courant, puis estime chaque catégorie : projet courant, `Dossier personnel Kaody`, jusqu’à cinq projets récents, outils Linux et paquets installés, exécutable OpenCode, cache de l’application, fichiers temporaires de Terminix et copies des téléchargements.',
            },
            {
              icon: 'info',
              title: 'Bien lire les chiffres',
              text: 'Les tailles sont des estimations logiques, pas des blocs disque alloués. Les catégories se chevauchent : ne les additionnez pas. Les liens symboliques ne sont pas suivis, et les dossiers très volumineux ou inaccessibles peuvent être partiels. Des outils en cours d’exécution peuvent utiliser des fichiers temporaires.',
            },
            {
              icon: 'warn',
              title: 'Un seul nettoyage sûr',
              text: 'La seule suppression proposée est `Examiner le nettoyage · N fichiers · jusqu’à X` : des copies de téléchargement inchangées, nommées par l’application et âgées d’au moins sept jours au démarrage. Projets, outils installés, modèles et fichiers temporaires ne sont jamais touchés. Les téléchargements peuvent être refaits ; fermez d’abord les outils externes.',
            },
            {
              icon: 'search',
              title: 'Inspection des caches en lecture seule',
              text: '`Examiner les caches et dépendances courants` liste les caches npm, pip et Gradle, le cache personnel, et pour le projet courant `node_modules`, `target` et `.venv`. Rien n’est supprimé ; vérifiez l’outil avant de nettoyer à la main.',
            },
          ],
        },
        {
          kind: 'p',
          text: '`Récupération et diagnostic` (dans `⋮`) liste les copies locales de modifications non enregistrées et tout rapport de plantage. Rien n’est envoyé automatiquement. La `Récupération des modifications` est active par défaut ; les copies sont privées mais non chiffrées : enregistrez souvent et ne comptez pas sur elles comme sauvegarde.',
        },
        {
          kind: 'callout',
          variant: 'tip',
          title: 'À régler en premier',
          text: 'Essayez la `Taille de police de l’éditeur` et le zoom par pincement, activez la `Barre de touches supplémentaires` pour Échap/Ctrl/Tab, augmentez l’`Historique de Terminix` avant de longs journaux de compilation, et choisissez une `Police de code` et un `Thème` qui vous plaisent. Les changements s’appliquent immédiatement.',
        },
        {
          kind: 'faq',
          items: [
            {
              q: 'Réinitialiser les paramètres supprime-t-il mes fichiers ou mes outils ?',
              a: 'Non. `Réinitialiser les paramètres` restaure seulement les réglages de l’éditeur, de Terminix, de l’apparence et du shell. `Réinitialiser l’environnement` retire le préfixe Linux installé et conserve les fichiers de votre espace de travail.',
            },
            {
              q: 'Changer de langue fait-il perdre mon travail ?',
              a: 'L’écran est recréé, donc Kaody demande d’enregistrer les fichiers ouverts d’abord. Enregistrez-les avant de confirmer, ou annulez et enregistrez.',
            },
            {
              q: 'La Gestion du stockage est-elle sûre ?',
              a: 'Oui. Elle ne supprime jamais rien automatiquement ; la seule action de nettoyage liste les anciennes copies de téléchargement éligibles et demande confirmation. L’inspection des caches est en lecture seule.',
            },
          ],
        },
      ],
    },

    /* ── 10 ─────────────────────────────────────────────────────────────── */
    {
      id: 'securite',
      short: 'Sécurité et confidentialité',
      eyebrow: 'Chapitre 10',
      title: 'Confidentialité, autorisations et vérification de l’APK',
      lede: 'Kaody est propriétaire, gratuit et conçu pour garder votre code sur votre téléphone. Ce chapitre liste ce que l’application demande, ce qu’elle ne fait jamais, et comment vérifier que l’APK installé est le bon.',
      blocks: [
        {
          kind: 'p',
          text: 'Kaody n’a ni compte, ni publicité, ni traqueur tiers, ni télémétrie. Vos fichiers restent sur l’appareil. L’accès réseau n’a lieu que lorsque vous installez des paquets, utilisez Git, ouvrez un aperçu Web ou parlez à un fournisseur IA que vous avez choisi. Sur le site, les pages vues sont comptées avec Vercel Analytics sans cookie, et les clics de téléchargement n’enregistrent que la source du bouton, la version et l’heure dans Supabase — jamais de compte ni d’adresse IP.',
        },
        {
          kind: 'table',
          head: ['Autorisation', 'Pourquoi Kaody en a besoin'],
          rows: [
            [
              '`INTERNET`',
              'Télécharger les outils Linux et les paquets, cloner/pousser/récupérer avec Git, joindre les fournisseurs IA et charger les Aperçus Web.',
            ],
            ['`ACCESS_NETWORK_STATE`', 'Savoir si une connexion existe pour des erreurs claires.'],
            [
              '`FOREGROUND_SERVICE` / `FOREGROUND_SERVICE_DATA_SYNC`',
              'Garder les sessions Terminix et les téléchargements actifs avec une notification visible `Terminix actif en arrière-plan`.',
            ],
            [
              '`POST_NOTIFICATIONS`',
              'Afficher cette notification d’arrière-plan et ses actions `Garder le processeur actif` / `Autoriser la veille du processeur`.',
            ],
            ['`WAKE_LOCK`', 'Garder le processeur actif pendant qu’un shell tourne, uniquement si vous le choisissez.'],
            ['`VIBRATE`', 'Retour haptique facultatif sur les touches.'],
            [
              '`READ_EXTERNAL_STORAGE` / `WRITE_EXTERNAL_STORAGE`',
              'Lire et modifier les projets que vous choisissez dans `Stockage de l’appareil` (`/storage/emulated/0`).',
            ],
          ],
        },
        {
          kind: 'list',
          variant: 'cross',
          items: [
            'Aucun compte, inscription ou synchronisation cloud de vos fichiers.',
            'Aucune publicité, identifiant publicitaire, traqueur ni télémétrie.',
            'Aucun accès à la localisation, aux contacts, à la caméra, au micro ou aux SMS.',
            'Aucun envoi automatique de rapports de plantage ou de copies non enregistrées.',
            'Aucune mise à jour intégrée et aucune demande d’installer d’autres applications : vous autorisez les installations dans votre navigateur, pas dans Kaody.',
          ],
        },
        {
          kind: 'code',
          title: 'Vérifier votre APK',
          code: `# 1. Empreinte de l'APK téléchargé
sha256sum {{apk}}

# Empreinte SHA-256 attendue pour Kaody {{version}}
{{sha256}}

# 2. Certificat de signature (Android build-tools)
apksigner verify --print-certs {{apk}}

# Empreinte SHA-256 attendue du certificat (CN=Kaody, O=Powscrate)
{{cert}}`,
          caption:
            'Les mêmes valeurs sont publiées dans la [section Sécurité et confiance](/#security), à côté du fichier associé `{{apk}}.sha256` et du [rapport VirusTotal]({{virusTotal}}).',
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'download',
              title: 'Téléchargez uniquement depuis ce site',
              text: 'Un APK modifié ne peut pas conserver la même signature : la vérification détecte toute altération. Installez les mises à jour depuis le même endroit.',
            },
            {
              icon: 'shield',
              title: 'Vérifiez les dépôts de confiance',
              text: 'Les dépôts approuvés peuvent exécuter des filtres et hooks Git. Retirez la confiance devenue inutile dans `Paramètres → Contrôle de source → Dépôts de confiance`.',
            },
            {
              icon: 'key',
              title: 'Protégez vos clés',
              text: 'Votre clé SSH privée reste sur le téléphone ; l’accès GitHub est stocké chiffré et ne sert qu’à ajouter ou retirer la clé. Déconnectez un compte que vous n’utilisez plus.',
            },
            {
              icon: 'agent',
              title: 'Restez vigilant avec les agents',
              text: 'Les agents peuvent lire votre projet et en envoyer des parties à un fournisseur de modèle, modifier des fichiers et exécuter des commandes. Utilisez-les seulement dans des projets fiables et vérifiez leurs actions.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'info',
          title: 'Questions ou signalement de sécurité',
          text: 'Écrivez à [{{contact}}](mailto:{{contact}}). Indiquez la version de l’application (Paramètres → À propos) et, pour un problème de sécurité, autant de détails que vous pouvez partager sans risque.',
        },
      ],
    },

    /* ── 11 ─────────────────────────────────────────────────────────────── */
    {
      id: 'mises-a-jour',
      short: 'Mises à jour et aide',
      eyebrow: 'Chapitre 11',
      title: 'Mises à jour, sauvegardes et dépannage',
      lede: 'Comment mettre à jour Kaody sans rien perdre, comment protéger votre travail, et quoi essayer quand quelque chose refuse de se lancer.',
      blocks: [
        {
          kind: 'steps',
          items: [
            {
              title: 'Télécharger l’APK plus récent',
              text: 'Prenez le dernier APK sur ce site. Il n’y a pas de mise à jour intégrée.',
            },
            {
              title: 'L’installer par-dessus l’application existante',
              text: 'Comme la clé de signature est la même, Android conserve vos projets, vos réglages et vos outils installés. Ne désinstallez pas l’ancienne application d’abord.',
            },
            {
              title: 'Mettre à jour ce qui vit hors de l’APK',
              text: 'Quand vous le souhaitez : `pkg update` pour les paquets, `Mettre à jour l’agent` / `Mettre à jour Linux` pour Kilo Code et Cline, et `Comptes Git` si une clé demande attention.',
            },
          ],
        },
        {
          kind: 'list',
          variant: 'check',
          items: [
            'Gardez les vrais projets dans `Stockage de l’appareil` et/ou poussez-les vers un dépôt Git distant.',
            'Souvenez-vous de ce qui disparaît si vous désinstallez Kaody ou effacez ses données : `Dossier Kaody`, récupération Kaody, réglages enregistrés, outils Linux, agents installés et tâches de projet.',
            'Ne mettez pas de mots de passe ni de jetons dans `Tâches du projet` ; ils vivent dans un stockage privé mais non chiffré.',
            'Copiez de temps en temps ce qui compte hors du téléphone — un dépôt Git distant est la sauvegarde la plus simple.',
          ],
        },
        {
          kind: 'faq',
          items: [
            {
              q: 'Terminix affiche « Environnement non installé » ou pkg install échoue',
              a: 'Installez les outils Linux : touchez `Installer` dans Terminix, ou lancez `pkg bootstrap` dans une session. Vérifiez la connexion et l’espace libre, puis ouvrez une nouvelle session.',
            },
            {
              q: 'Une commande est « introuvable » après son installation',
              a: 'Ouvrez une nouvelle session Terminix avec `+`. Lancez ensuite `pkg doctor` ou `pkg doctor <commande>` pour voir pourquoi un binaire ne démarre pas.',
            },
            {
              q: 'pkg install nodejs git n’installe qu’une chose',
              a: 'Un seul paquet par commande : `pkg install nodejs`, puis `pkg install git`.',
            },
            {
              q: 'La vérification syntaxique, Cargo ou JS/TS ne fait rien',
              a: 'Ces fonctions utilisent les fichiers enregistrés et les outils installés, et les vérifications Rust/JS demandent la confiance du projet. Enregistrez le fichier, installez les outils nécessaires et ouvrez le panneau Problèmes pour voir `Statut et détails`. JSX n’est pas pris en charge par le vérificateur syntaxique ; utilisez le serveur JS/TS.',
            },
            {
              q: 'Un push ou un pull échoue dans Contrôle de source',
              a: 'Connectez un compte SSH ou utilisez un jeton en HTTPS. Si le serveur refuse un push, faites d’abord un pull (fast-forward uniquement) ; si les branches ont divergé, résolvez-le dans Terminix. Enregistrez et fermez les onglets concernés avant un pull, et rappelez-vous que Kaody ne force jamais le push.',
            },
            {
              q: 'L’Aperçu Web dit « Impossible de charger cette page »',
              a: 'Assurez-vous que le serveur de développement tourne encore dans Terminix, vérifiez l’adresse et le port, et rappelez-vous que `localhost` désigne ce téléphone. Seuls HTTP et HTTPS sont autorisés. Pour un autre appareil, utilisez son adresse IP.',
            },
            {
              q: 'Un agent de code refuse de s’installer ou de démarrer',
              a: 'Vérifiez que le téléphone est arm64 et sous Android 9 ou plus récent, installez les outils Linux, libérez de l’espace et gardez Kaody ouvert pendant l’installation. Si un téléchargement échoue, `Réessayer` reprend à la dernière étape terminée.',
            },
            {
              q: 'Le stockage est presque plein',
              a: 'Ouvrez `Gestion du stockage` depuis la palette de commandes : examinez les anciennes copies de téléchargement, inspectez les caches en lecture seule, ou retirez un environnement d’agent Linux inutilisé (`Supprimer l’environnement Linux` conserve vos projets). `Réinitialiser l’environnement` retire seulement le préfixe Linux installé.',
            },
            {
              q: 'Les longues compilations s’arrêtent quand je change d’application',
              a: 'Android peut arrêter le travail en arrière-plan. Gardez Kaody ouvert pour les tâches longues, utilisez l’action `Garder le processeur actif` de la notification, et désactivez l’optimisation de batterie pour Kaody dans les paramètres Android si votre appareil le permet.',
            },
            {
              q: 'J’ai fermé un fichier sans l’enregistrer',
              a: 'Ouvrez `⋮` → `Récupération et diagnostic` (ou `Récupérer les modifications…`) pour chercher une copie locale non enregistrée. Si la `Récupération des modifications` était désactivée, aucune copie n’existe. Les copies ne sont pas une sauvegarde.',
            },
            {
              q: 'Je dois changer la langue de l’application',
              a: 'Paramètres → `Langue` : choisissez Langue du système, English ou Français. Enregistrez d’abord les fichiers ouverts car l’écran est recréé.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'info',
          title: 'Toujours bloqué ?',
          text: 'Écrivez à [{{contact}}](mailto:{{contact}}) avec la version de l’application (Paramètres → À propos), le modèle de téléphone et la version d’Android, ce que vous avez essayé et le message exact affiché. N’envoyez jamais de mots de passe ni de clés privées.',
        },
      ],
    },

    /* ── 12 ─────────────────────────────────────────────────────────────── */
    {
      id: 'memo',
      short: 'Aide-mémoire',
      eyebrow: 'Chapitre 12',
      title: 'Aide-mémoire d’une page',
      lede: 'Les raccourcis, commandes et emplacements à garder sous la main. Mettez cette page en favori et revenez-y souvent.',
      blocks: [
        {
          kind: 'keys',
          items: [
            { keys: 'Ctrl+S', label: 'Enregistrer le fichier' },
            { keys: 'Ctrl+F', label: 'Rechercher dans le fichier' },
            { keys: 'Ctrl+G', label: 'Aller à la ligne' },
            { keys: 'Ctrl+/', label: 'Commenter / décommenter' },
            { keys: 'Ctrl+Z', label: 'Annuler' },
            { keys: 'Ctrl+Shift+Z / Ctrl+Y', label: 'Rétablir' },
            { keys: 'Ctrl+D', label: 'Dupliquer la ligne' },
            { keys: 'Tab / Shift+Tab', label: 'Indenter / désindenter' },
            { keys: 'Ctrl+P', label: 'Ouvrir un fichier rapidement' },
            { keys: 'Ctrl+Shift+P', label: 'Palette de commandes' },
            { keys: 'Ctrl+K', label: 'Aide-mémoire des raccourcis' },
            { keys: 'Ctrl+E', label: 'Éditeur / terminal' },
            { keys: 'Ctrl+R', label: 'Exécuter le fichier actif' },
            { keys: 'Ctrl+N', label: 'Nouveau fichier' },
            { keys: 'Ctrl+Shift+S', label: 'Tout enregistrer' },
            { keys: 'Ctrl+Shift+F', label: 'Rechercher dans le projet' },
            { keys: 'Ctrl+Shift+M', label: 'Problèmes' },
            { keys: 'Ctrl+Shift+O', label: 'Plan' },
            { keys: 'Ctrl+Shift+N', label: 'Nouvelle session Terminix' },
            { keys: 'Ctrl+Shift+E', label: 'Focus éditeur' },
            { keys: 'Ctrl+Shift+T', label: 'Focus terminal' },
            { keys: 'Ctrl+Alt+L', label: 'Changer de disposition' },
            { keys: 'Alt+Entrée', label: 'Suggérer du code' },
          ],
        },
        {
          kind: 'code',
          title: 'Aide-mémoire des commandes',
          code: `# Navigation
pwd
ls -la
cd projet

# Paquets (un seul par commande)
pkg update
pkg search python
pkg install python
pkg install nodejs
pkg install git
pkg list
pkg doctor

# Exécuter
node index.js
python main.py
cargo run
npm run dev
python -m http.server 8000

# Git
git status
git add .
git commit -m "message"
git pull
git push
git remote set-url origin git@github.com:utilisateur/depot.git`,
        },
        {
          kind: 'table',
          head: ['Je veux…', 'Où aller'],
          rows: [
            ['Exécuter un fichier, un projet, un aperçu ou un agent', 'Menu `▶` vert (barre du haut), ou palette de commandes.'],
            ['Trouver n’importe quelle action', '`Ctrl+Shift+P` ou l’icône palette.'],
            ['Ouvrir un fichier rapidement', '`Ctrl+P` ou `☰` → `Fichiers`.'],
            ['Changer de projet', 'Bouton dossier en haut du tiroir.'],
            ['Enregistrer / tout enregistrer', '`Ctrl+S` / `Ctrl+Shift+S`.'],
            ['Modifications et historique Git', 'Tiroir → `Contrôle de source`, ou palette → `Gestion de versions`.'],
            [
              'Thèmes, paquets, paramètres, stockage',
              'Menu `⋮`, ou la palette (`Changer de thème`, `Paquets`, `Paramètres`, `Gestion du stockage`).',
            ],
            ['Aide-mémoire des raccourcis', '`Ctrl+K`.'],
            ['Aide et récupération', 'Paramètres → `Guide de démarrage` ; `⋮` → `Récupération et diagnostic` ; ce guide.'],
          ],
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'help',
              title: 'Guide intégré',
              text: 'Paramètres → `Guide de démarrage` affiche le rappel en cinq points partout dans l’application.',
            },
            {
              icon: 'mail',
              title: 'Poser une question',
              text: 'Écrivez à [{{contact}}](mailto:{{contact}}) — retours et rapports de bogues sont bienvenus en français ou en anglais.',
            },
            {
              icon: 'shield',
              title: 'Consulter la page sécurité',
              text: 'La [section Sécurité et confiance](/#security) donne l’empreinte SHA-256, le certificat de signature et le rapport VirusTotal.',
            },
          ],
        },
        {
          kind: 'p',
          text: 'Vous connaissez maintenant toute la boucle : créer un projet, modifier et enregistrer, installer les outils une fois, exécuter ou prévisualiser votre code, committer et pousser, et faire appel à un agent IA quand c’est utile. Tout le reste est à une palette de commandes près.',
        },
      ],
    },
  ],

  cta: {
    eyebrow: 'Quand vous voulez',
    title: 'Installez Kaody et essayez par vous-même',
    sub: 'Gratuit, sans compte, {{fileSize}}. Installez l’APK, suivez le démarrage rapide et gardez ce guide ouvert sur votre téléphone pendant que vous apprenez.',
  },
};
