/**
 * All user-facing copy lives here. `en` is the source of truth; `fr` must
 * implement the same shape (TypeScript enforces it).
 *
 * `en` is deliberately not `as const`: values widen to `string`, so translations
 * only need the same structure, not the same literals.
 */

export const locales = ['en', 'fr'] as const;
export type Locale = (typeof locales)[number];

const en = {
  meta: {
    title: 'Kaody — Code editor, Linux terminal & AI agents for Android',
    description:
      'A free, open-source Android app with a pro code editor, a real Linux terminal and free AI coding agents. Download the Kaody 1.0 APK — ~9 MB, Android 8.0+.',
  },

  a11y: {
    skip: 'Skip to content',
    mainNav: 'Main',
    mobileNav: 'Mobile menu',
    language: 'Language',
    close: 'Close',
    menu: 'Open menu',
    screenshot: (label: string) => `Kaody 1.0 — ${label} screen`,
    carousel: 'App screenshots',
    prev: 'Previous screenshot',
    next: 'Next screenshot',
    copy: 'Copy SHA-256 checksum',
    copied: 'Checksum copied to clipboard',
    external: ' (opens in a new tab)',
    terminalDemo: 'Animated demo of the Kaody terminal',
  },

  nav: {
    features: 'Features',
    git: 'Git',
    agents: 'Agents',
    screens: 'Screenshots',
    install: 'Install',
    faq: 'FAQ',
    download: 'Download',
    github: 'GitHub',
  },

  hero: {
    badge: 'v1.0.0 — first stable release',
    typed: 'Kaody',
    headLine1: 'Code anywhere.',
    headLine2: 'For real.',
    tagline: 'Your code. Your space.',
    sub: 'A pro code editor, a real Linux terminal and free AI coding agents — on your Android phone.',
    download: 'Download APK',
    github: 'View on GitHub',
    trust: ['Free', 'Open source (GPL-3.0)', 'Android 8.0+', '~9 MB'],
    terminalAria: 'Animated terminal: install tools, clone a repository and launch an AI agent',
  },

  terminal: {
    title: 'kaody — zsh — 80×24',
    lines: [
      { kind: 'cmd', text: 'pkg install nodejs git' },
      { kind: 'out', text: 'Resolving packages… done' },
      { kind: 'ok', text: 'nodejs 24.9.0 · git 2.56.1 installed' },
      { kind: 'cmd', text: 'git clone git@github.com:you/app.git' },
      { kind: 'out', text: 'Cloning into app… done. 128 objects, 1.4 MiB' },
      { kind: 'ok', text: 'Connected to GitHub with SSH — no tokens' },
      { kind: 'cmd', text: 'cd app && opencode' },
      { kind: 'agent', text: 'agent  ›  add the dark mode toggle to settings' },
      { kind: 'agentDim', text: 'plan   ›  read lib/settings.ts → patch 3 files' },
      { kind: 'agentDim', text: 'write  ›  feat(theme): dark toggle  +64 −2' },
      { kind: 'ok', text: 'done in 11s — 0 credits spent' },
    ],
    input: 'ask the agent…',
    agentTitle: 'opencode',
    agentModel: 'free model',
    status: 'connected',
  },

  trust: {
    label: 'Works with what you already use',
    items: ['JavaScript', 'TypeScript', 'Python', 'Rust', 'Go', 'Bash', 'HTML / CSS', 'Node.js', 'Git'],
  },

  features: {
    eyebrow: 'What you get',
    title: 'A real dev box in your pocket',
    sub: 'Not a sandbox toy. The editor, the shell and the agent share one workspace on your phone — the same files your tools see.',
    items: [
      {
        icon: 'editor',
        title: 'A real code editor',
        desc: 'Syntax highlighting, autocomplete, regex find & replace, minimap, word-level undo, autosave, Emmet and Prettier formatting.',
        points: ['Regex search', 'Autosave', 'Prettier'],
      },
      {
        icon: 'terminal',
        title: 'A real Linux terminal',
        desc: 'Full keyboard support, customizable extra keys, copy & paste, scrollback search, multiple sessions and package installs with pkg.',
        points: ['Multi-session', 'Extra keys', 'pkg'],
      },
      {
        icon: 'spark',
        title: 'Free AI agents',
        desc: 'OpenCode is built in and opens in one tap — no setup, no config files. More agents are on the way, including Claude Code.',
        points: ['OpenCode', 'One tap', 'No setup'],
      },
      {
        icon: 'git',
        title: 'Git made easy',
        desc: '“Connect GitHub” in three taps: your SSH key is created and added for you. No tokens to paste. GitLab, Codeberg and any server work too.',
        points: ['SSH keys', '3 taps', 'Any host'],
      },
      {
        icon: 'split',
        title: 'Split view',
        desc: 'Editor and terminal side by side, plus a live preview of your HTML and JS projects without leaving the app.',
        points: ['Side by side', 'Live preview', 'Drag panes'],
      },
      {
        icon: 'palette',
        title: 'Beautiful & yours',
        desc: 'Many dark and light themes, real coding fonts like JetBrains Mono and Fira Code, English and French, accessible by design.',
        points: ['Themes', 'Fonts', 'EN / FR'],
      },
    ],
  },

  git: {
    eyebrow: 'Git in 3 taps',
    title: 'From zero to pushing, without pasting a token',
    sub: 'Kaody generates an SSH key on your device, walks you through adding it to your account and verifies the connection. You never touch ~/.ssh or a token page.',
    steps: [
      {
        title: 'Tap Connect GitHub',
        desc: 'Open Git accounts and pick your host — GitHub, GitLab, Codeberg or any SSH server.',
        code: 'git connect github',
      },
      {
        title: 'Approve the code',
        desc: 'A one-time code opens on github.com. Confirm in your browser — the key is added for you.',
        code: 'ABCD-1234',
      },
      {
        title: 'Connected as @you',
        desc: 'Clone, commit, pull and push from the terminal or the app. Done.',
        code: 'ssh -T git@github.com',
      },
    ],
    note: 'Works with GitHub, GitLab, Codeberg and any SSH server',
    connected: 'Connected',
  },

  agents: {
    eyebrow: 'AI agents',
    title: 'Coding agents, already in the box',
    sub: 'No API keys to hunt for, no Node setup, no second app. Tap the agent, describe the change, watch it work in the shared workspace.',
    available: 'Available',
    free: 'Free',
    soon: 'Coming soon',
    cards: [
      {
        name: 'OpenCode',
        tagline: 'Open-source terminal agent',
        desc: 'Built into Kaody and ready on first launch. Reads your files, plans, edits and explains — inside the terminal you already have.',
        features: ['One tap to start', 'Free model included', 'Runs in your workspace'],
        cta: 'Included in 1.0',
      },
      {
        name: 'Claude Code',
        tagline: 'Anthropic’s coding agent',
        desc: 'Arriving in a later release with the same one-tap flow. Bring your own Anthropic account when it lands.',
        features: ['Same terminal, same files', 'One-tap launch', 'Announcement to come'],
        cta: 'On the roadmap',
      },
    ],
    mockTitle: 'opencode — app/',
    mockModel: 'free model',
    mockPrompt: 'fix the focus ring on the download button',
    mockThinking: 'reading components/DownloadButton.tsx',
    mockDiff: [
      { op: 'del', text: '<button className="btn">' },
      { op: 'add', text: '<button className="btn focus-visible:ring">' },
    ],
    mockOk: '1 file changed — review or keep',
    mockHint: 'type a message…',
  },

  screens: {
    eyebrow: 'Screenshots',
    title: 'Take a look around',
    sub: 'Straight from a 6-inch phone: the editor, the shell, split view, Git, agents and themes.',
    slides: [
      { file: 'editor', label: 'Editor' },
      { file: 'terminal', label: 'Terminal' },
      { file: 'side', label: 'Files & sessions' },
      { file: 'command_palette', label: 'Command palette' },
      { file: 'packages', label: 'Packages' },
      { file: 'theme', label: 'Themes' },
    ],
    swipe: 'Swipe to browse',
  },

  install: {
    eyebrow: 'Install',
    title: 'Three steps, about a minute',
    sub: 'Kaody ships as a direct APK while the Google Play release is in the works. You install it once, then updates come from the app.',
    steps: [
      {
        title: 'Download the APK',
        desc: 'Grab kaody-1.0.0.apk from this page. Your browser asks whether to keep the file — keep it.',
      },
      {
        title: 'Allow installs from your browser',
        desc: 'When Android asks, open Settings → Install unknown apps and allow your browser. This is the standard Android flow for direct downloads.',
      },
      {
        title: 'Open Kaody and pick a project',
        desc: 'First launch takes a few seconds to set up the Linux userland, then create a project in device storage. Done.',
      },
    ],
    download: 'Download APK',
    checksum: {
      title: 'Verify your download',
      label: 'SHA-256',
      copy: 'Copy',
      copied: 'Copied',
      placeholder:
        'Placeholder checksum — the real SHA-256 appears here once the signed 1.0.0 APK is published.',
      hint: 'Compare with sha256sum kaody-1.0.0.apk on your computer before installing.',
    },
    reqTitle: 'Requirements',
    reqs: ['Android 8.0 (Oreo) or newer', 'arm64 device recommended', '~9 MB download'],
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Questions, answered',
    items: [
      {
        q: 'Is it free?',
        a: 'Yes. Kaody is free, with no ads, no trial and no account. The source is on GitHub under GPL-3.0, so you can inspect it, build it or fork it.',
      },
      {
        q: 'Does it need root?',
        a: 'No. The Linux environment runs as an unprivileged user inside the app’s own storage. Everything works on a stock, non-rooted phone.',
      },
      {
        q: 'Is it on Google Play?',
        a: 'Not yet. Kaody 1.0 is distributed as a direct APK download. Play Store distribution is being prepared; the APK here is the same build.',
      },
      {
        q: 'Is my code private?',
        a: 'Your files stay on your phone. There is no Kaody account and no analytics on your code. AI agents only contact the provider you choose, and only with the context you send them.',
      },
      {
        q: 'Which languages does it support?',
        a: 'The editor highlights JavaScript, TypeScript, Python, Rust, Go, HTML, CSS, Markdown and more. In the terminal you can install Node.js, Python, Rust and many other tools with a single pkg command.',
      },
      {
        q: 'Does it work offline?',
        a: 'The editor and terminal work fully offline. AI agents and package installs need an internet connection, since they reach a model provider and a package repository.',
      },
    ],
  },

  cta: {
    title: 'Download Kaody 1.0',
    sub: 'Free and open source. Your code stays on your phone.',
    button: 'Download Kaody 1.0',
    github: 'Star on GitHub',
    meta: 'v1.0.0 · ~9 MB · Android 8.0+ · GPL-3.0',
  },

  footer: {
    tagline: 'Your code. Your space.',
    product: 'Product',
    resources: 'Resources',
    legal: 'Legal',
    links: {
      features: 'Features',
      screens: 'Screenshots',
      install: 'Install',
      faq: 'FAQ',
      github: 'GitHub',
      repo: 'Source code',
      releases: 'Releases',
      licenses: 'Licenses & credits',
      privacy: 'Privacy',
      license: 'GPL-3.0 licence',
    },
    licensesTitle: 'Licenses & credits',
    licensesBody:
      'Kaody is released under the GNU General Public License v3.0. It is built on the work of the Termux, CodeMirror, OpenCode and open-source Linux communities, with JetBrains Mono, Inter and the Solarized colour schemes. Full third-party notices ship inside the APK (Settings → About → Licences).',
    privacyTitle: 'Privacy',
    privacyBody:
      'This website uses no cookies, trackers or third-party analytics. The app keeps your files on your device; AI agents only reach the provider you choose.',
    notFound: 'Page not found',
    copyright: (year: number) => `© ${year} Kaody. Free software under GPL-3.0.`,
    builtWith: 'Built with Next.js · Served as a static site',
  },
};

/** French translation — mirrors the English shape exactly. */
const fr: Dictionary = {
  meta: {
    title: 'Kaody — Éditeur de code, terminal Linux et agents IA pour Android',
    description:
      'Une app Android gratuite et open source : éditeur de code pro, vrai terminal Linux et agents IA gratuits. Téléchargez l’APK Kaody 1.0 — ~9 Mo, Android 8.0+.',
  },

  a11y: {
    skip: 'Aller au contenu',
    mainNav: 'Navigation principale',
    mobileNav: 'Menu mobile',
    language: 'Langue',
    close: 'Fermer',
    menu: 'Ouvrir le menu',
    screenshot: (label: string) => `Kaody 1.0 — écran ${label}`,
    carousel: 'Captures d’écran de l’app',
    prev: 'Capture précédente',
    next: 'Capture suivante',
    copy: 'Copier la somme de contrôle SHA-256',
    copied: 'Somme de contrôle copiée',
    external: ' (s’ouvre dans un nouvel onglet)',
    terminalDemo: 'Démo animée du terminal de Kaody',
  },

  nav: {
    features: 'Fonctions',
    git: 'Git',
    agents: 'Agents',
    screens: 'Captures',
    install: 'Installer',
    faq: 'FAQ',
    download: 'Télécharger',
    github: 'GitHub',
  },

  hero: {
    badge: 'v1.0.0 — première version stable',
    typed: 'Kaody',
    headLine1: 'Codez partout.',
    headLine2: 'Pour de vrai.',
    tagline: 'Votre code. Votre espace.',
    sub: 'Un éditeur de code pro, un vrai terminal Linux et des agents IA gratuits — sur votre téléphone Android.',
    download: 'Télécharger l’APK',
    github: 'Voir sur GitHub',
    trust: ['Gratuit', 'Open source (GPL-3.0)', 'Android 8.0+', '~9 Mo'],
    terminalAria: 'Terminal animé : installation d’outils, clonage d’un dépôt et lancement d’un agent IA',
  },

  terminal: {
    title: 'kaody — zsh — 80×24',
    lines: [
      { kind: 'cmd', text: 'pkg install nodejs git' },
      { kind: 'out', text: 'Résolution des paquets… terminé' },
      { kind: 'ok', text: 'nodejs 24.9.0 · git 2.56.1 installés' },
      { kind: 'cmd', text: 'git clone git@github.com:you/app.git' },
      { kind: 'out', text: 'Clonage dans app… terminé. 128 objets, 1,4 Mio' },
      { kind: 'ok', text: 'Connecté à GitHub avec SSH — sans token' },
      { kind: 'cmd', text: 'cd app && opencode' },
      { kind: 'agent', text: 'agent  ›  ajoute le mode sombre dans les réglages' },
      { kind: 'agentDim', text: 'plan   ›  lire lib/settings.ts → modifier 3 fichiers' },
      { kind: 'agentDim', text: 'write  ›  feat(theme): bascule sombre  +64 −2' },
      { kind: 'ok', text: 'terminé en 11 s — 0 crédit utilisé' },
    ],
    input: 'demandez à l’agent…',
    agentTitle: 'opencode',
    agentModel: 'modèle gratuit',
    status: 'connecté',
  },

  trust: {
    label: 'Compatible avec vos outils',
    items: ['JavaScript', 'TypeScript', 'Python', 'Rust', 'Go', 'Bash', 'HTML / CSS', 'Node.js', 'Git'],
  },

  features: {
    eyebrow: 'Ce que vous obtenez',
    title: 'Une vraie machine de dev dans la poche',
    sub: 'Pas un bac à sable de démo. L’éditeur, le shell et l’agent partagent un seul espace de travail sur votre téléphone — les mêmes fichiers que voient vos outils.',
    items: [
      {
        icon: 'editor',
        title: 'Un vrai éditeur de code',
        desc: 'Coloration syntaxique, autocomplétion, rechercher/remplacer par regex, minimap, annulation par mot, sauvegarde auto, Emmet et formatage Prettier.',
        points: ['Regex', 'Sauvegarde auto', 'Prettier'],
      },
      {
        icon: 'terminal',
        title: 'Un vrai terminal Linux',
        desc: 'Clavier complet, touches supplémentaires personnalisables, copier/coller, recherche dans l’historique, sessions multiples et installation de paquets avec pkg.',
        points: ['Multi-sessions', 'Touches +', 'pkg'],
      },
      {
        icon: 'spark',
        title: 'Agents IA gratuits',
        desc: 'OpenCode est intégré et se lance en un geste — zéro configuration. D’autres agents arrivent, dont Claude Code.',
        points: ['OpenCode', 'Un geste', 'Zéro config'],
      },
      {
        icon: 'git',
        title: 'Git sans friction',
        desc: '« Connecter GitHub » en trois gestes : votre clé SSH est créée et ajoutée pour vous. Aucun token à coller. GitLab, Codeberg et tout serveur fonctionnent aussi.',
        points: ['Clés SSH', '3 gestes', 'Tout serveur'],
      },
      {
        icon: 'split',
        title: 'Vue partagée',
        desc: 'Éditeur et terminal côte à côte, plus un aperçu en direct de vos projets HTML et JS sans quitter l’app.',
        points: ['Côte à côte', 'Aperçu live', 'Panneaux'],
      },
      {
        icon: 'palette',
        title: 'Beau et à vous',
        desc: 'De nombreux thèmes sombres et clairs, de vraies polices de code comme JetBrains Mono et Fira Code, anglais et français, accessible par défaut.',
        points: ['Thèmes', 'Polices', 'EN / FR'],
      },
    ],
  },

  git: {
    eyebrow: 'Git en 3 gestes',
    title: 'De zéro à ton premier push, sans coller un token',
    sub: 'Kaody génère une clé SSH sur votre appareil, vous guide pour l’ajouter à votre compte et vérifie la connexion. Vous ne touchez jamais à ~/.ssh ni à une page de token.',
    steps: [
      {
        title: 'Touchez Connecter GitHub',
        desc: 'Ouvrez Comptes Git et choisissez votre hébergeur — GitHub, GitLab, Codeberg ou tout serveur SSH.',
        code: 'git connect github',
      },
      {
        title: 'Approuvez le code',
        desc: 'Un code à usage unique s’ouvre sur github.com. Confirmez dans le navigateur — la clé est ajoutée pour vous.',
        code: 'ABCD-1234',
      },
      {
        title: 'Connecté en tant que @you',
        desc: 'Clonez, commitez, tirez et poussez depuis le terminal ou l’app. C’est fait.',
        code: 'ssh -T git@github.com',
      },
    ],
    note: 'Compatible GitHub, GitLab, Codeberg et tout serveur SSH',
    connected: 'Connecté',
  },

  agents: {
    eyebrow: 'Agents IA',
    title: 'Des agents de code, déjà inclus',
    sub: 'Pas de clé API à chercher, pas d’installation Node, pas de seconde app. Touchez l’agent, décrivez le changement, regardez-le travailler dans l’espace partagé.',
    available: 'Disponible',
    free: 'Gratuit',
    soon: 'Bientôt',
    cards: [
      {
        name: 'OpenCode',
        tagline: 'Agent de terminal open source',
        desc: 'Intégré à Kaody et prêt au premier lancement. Il lit vos fichiers, planifie, modifie et explique — dans le terminal que vous avez déjà.',
        features: ['Un geste pour lancer', 'Modèle gratuit inclus', 'Dans votre espace'],
        cta: 'Inclus dans la 1.0',
      },
      {
        name: 'Claude Code',
        tagline: 'L’agent d’Anthropic',
        desc: 'Prévu dans une prochaine version, avec le même lancement en un geste. Votre compte Anthropic dès sa sortie.',
        features: ['Même terminal, mêmes fichiers', 'Lancement en un geste', 'Annonce à venir'],
        cta: 'Sur la feuille de route',
      },
    ],
    mockTitle: 'opencode — app/',
    mockModel: 'modèle gratuit',
    mockPrompt: 'corrige le focus du bouton de téléchargement',
    mockThinking: 'lecture de components/DownloadButton.tsx',
    mockDiff: [
      { op: 'del', text: '<button className="btn">' },
      { op: 'add', text: '<button className="btn focus-visible:ring">' },
    ],
    mockOk: '1 fichier modifié — à relire ou à garder',
    mockHint: 'écrivez un message…',
  },

  screens: {
    eyebrow: 'Captures',
    title: 'Jetez un œil',
    sub: 'Directement depuis un téléphone de 6 pouces : l’éditeur, le shell, la vue partagée, Git, les agents et les thèmes.',
    slides: [
      { file: 'editor', label: 'Éditeur' },
      { file: 'terminal', label: 'Terminal' },
      { file: 'side', label: 'Fichiers et sessions' },
      { file: 'command_palette', label: 'Palette de commandes' },
      { file: 'packages', label: 'Paquets' },
      { file: 'theme', label: 'Thèmes' },
    ],
    swipe: 'Glissez pour parcourir',
  },

  install: {
    eyebrow: 'Installer',
    title: 'Trois étapes, une minute',
    sub: 'Kaody est distribué en APK direct en attendant Google Play. Vous l’installez une fois, les mises à jour viennent ensuite de l’app.',
    steps: [
      {
        title: 'Téléchargez l’APK',
        desc: 'Récupérez kaody-1.0.0.apk sur cette page. Votre navigateur vous demande de garder le fichier — gardez-le.',
      },
      {
        title: 'Autorisez l’installation depuis le navigateur',
        desc: 'Quand Android le demande, ouvrez Paramètres → Installer des applis inconnues et autorisez votre navigateur. C’est le parcours standard d’un téléchargement direct.',
      },
      {
        title: 'Ouvrez Kaody et choisissez un projet',
        desc: 'Le premier lancement prépare l’environnement Linux en quelques secondes, puis créez un projet dans le stockage de l’appareil. C’est fini.',
      },
    ],
    download: 'Télécharger l’APK',
    checksum: {
      title: 'Vérifiez votre téléchargement',
      label: 'SHA-256',
      copy: 'Copier',
      copied: 'Copié',
      placeholder:
        'Somme de contrôle provisoire — la vraie valeur SHA-256 apparaîtra ici dès la publication de l’APK 1.0.0 signé.',
      hint: 'Comparez avec sha256sum kaody-1.0.0.apk sur votre ordinateur avant d’installer.',
    },
    reqTitle: 'Prérequis',
    reqs: ['Android 8.0 (Oreo) ou plus récent', 'Appareil arm64 recommandé', 'Téléchargement d’environ 9 Mo'],
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Les questions fréquentes',
    items: [
      {
        q: 'C’est gratuit ?',
        a: 'Oui. Kaody est gratuit, sans pub, sans essai et sans compte. Le code source est sur GitHub sous GPL-3.0 : vous pouvez l’inspecter, le compiler ou le forker.',
      },
      {
        q: 'Faut-il le root ?',
        a: 'Non. L’environnement Linux tourne sans privilèges dans le stockage de l’app. Tout fonctionne sur un téléphone standard, non rooté.',
      },
      {
        q: 'Est-ce sur Google Play ?',
        a: 'Pas encore. Kaody 1.0 est distribué en APK direct. La publication sur le Play Store est en préparation ; l’APK ici est la même version.',
      },
      {
        q: 'Mon code reste-t-il privé ?',
        a: 'Vos fichiers restent sur votre téléphone. Aucun compte Kaody, aucune analyse de votre code. Les agents IA ne contactent que le fournisseur que vous choisissez, avec le contexte que vous leur envoyez.',
      },
      {
        q: 'Quels langages sont pris en charge ?',
        a: 'L’éditeur colore JavaScript, TypeScript, Python, Rust, Go, HTML, CSS, Markdown et plus encore. Dans le terminal, vous installez Node.js, Python, Rust et de nombreux autres outils avec une seule commande pkg.',
      },
      {
        q: 'Ça marche hors ligne ?',
        a: 'L’éditeur et le terminal fonctionnent entièrement hors ligne. Les agents IA et l’installation de paquets nécessitent une connexion, car ils joignent un fournisseur de modèle et un dépôt de paquets.',
      },
    ],
  },

  cta: {
    title: 'Télécharger Kaody 1.0',
    sub: 'Gratuit et open source. Votre code reste sur votre téléphone.',
    button: 'Télécharger Kaody 1.0',
    github: 'Star sur GitHub',
    meta: 'v1.0.0 · ~9 Mo · Android 8.0+ · GPL-3.0',
  },

  footer: {
    tagline: 'Votre code. Votre espace.',
    product: 'Produit',
    resources: 'Ressources',
    legal: 'Légal',
    links: {
      features: 'Fonctions',
      screens: 'Captures',
      install: 'Installer',
      faq: 'FAQ',
      github: 'GitHub',
      repo: 'Code source',
      releases: 'Versions',
      licenses: 'Licences et crédits',
      privacy: 'Confidentialité',
      license: 'Licence GPL-3.0',
    },
    licensesTitle: 'Licences et crédits',
    licensesBody:
      'Kaody est publié sous licence GNU General Public License v3.0. Il s’appuie sur le travail des communautés Termux, CodeMirror, OpenCode et Linux libre, avec JetBrains Mono, Inter et les palettes Solarized. Les mentions complètes sont incluses dans l’APK (Réglages → À propos → Licences).',
    privacyTitle: 'Confidentialité',
    privacyBody:
      'Ce site n’utilise ni cookie, ni traqueur, ni outil d’analyse tiers. L’app conserve vos fichiers sur votre appareil ; les agents IA ne joignent que le fournisseur que vous choisissez.',
    notFound: 'Page introuvable',
    copyright: (year: number) => `© ${year} Kaody. Logiciel libre sous GPL-3.0.`,
    builtWith: 'Réalisé avec Next.js · Hébergé en statique',
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, fr };
export type Dictionary = typeof en;
