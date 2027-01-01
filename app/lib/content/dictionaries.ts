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
      'A free Android app with a pro code editor, a real Linux terminal and free AI coding agents. Download the Kaody 1.0 APK — 5.6 MB, Android 8.0+.',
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
    copyCert: 'Copy signing certificate SHA-256',
    external: ' (opens in a new tab)',
    terminalDemo: 'Animated demo of the Kaody terminal',
  },

  nav: {
    features: 'Features',
    git: 'Git',
    agents: 'Agents',
    screens: 'Screenshots',
    install: 'Install',
    security: 'Security',
    faq: 'FAQ',
    support: 'Support',
    guide: 'Guide',
    download: 'Download',
  },

  hero: {
    badge: 'v1.0.0 — first stable release',
    typed: 'Kaody',
    headLine1: 'Code anywhere.',
    headLine2: 'For real.',
    tagline: 'Your code. Your space.',
    sub: 'A pro code editor, a real Linux terminal and free AI coding agents — on your Android phone.',
    download: 'Download APK',
    downloads: 'people have already downloaded Kaody',
    trust: ['Free', 'No account', 'Android 8.0+', '5.6 MB'],
    terminalAria: 'Animated terminal: install Node.js and Git, then clone a repository over SSH',
  },

  terminal: {
    title: 'kaody — zsh — 80×24',
    lines: [
      { kind: 'cmd', text: 'pkg install nodejs git' },
      { kind: 'ok', text: 'nodejs, git installed' },
      { kind: 'cmd', text: 'node -v' },
      { kind: 'out', text: 'v22.11.0' },
      { kind: 'cmd', text: 'git clone git@github.com:you/app.git' },
      { kind: 'out', text: "Cloning into 'app'…" },
      { kind: 'ok', text: 'Connected with SSH — no tokens' },
      { kind: 'cmd', text: 'ls app' },
      { kind: 'out', text: 'README.md  package.json  src/' },
    ],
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
        desc: 'OpenCode is built in; Kilo Code and Cline install in one tap — no setup, no config files. Claude Code is on the way.',
        points: ['OpenCode', 'Kilo Code', 'Cline'],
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
    title: 'Free coding agents, already in the box',
    sub: 'No API keys to hunt for, no second app. OpenCode is built in; Kilo Code and Cline install automatically in one tap — Kaody sets up a Debian environment and Node.js for you. Describe the change and watch it work in the shared workspace.',
    available: 'Available',
    free: 'Free',
    soon: 'Coming soon',
    cards: [
      {
        id: 'opencode',
        soon: false,
        name: 'OpenCode',
        tagline: 'Open-source terminal agent',
        desc: 'Built into Kaody and ready on first launch. Reads your files, plans, edits and explains — with free models included.',
        features: ['Built in, one tap', 'Free models included', 'Runs in your workspace'],
        cta: 'Included in 1.0',
      },
      {
        id: 'kilo',
        soon: false,
        name: 'Kilo Code',
        tagline: 'Open-source coding agent',
        desc: 'Hundreds of models, free ones included. Runs in a Debian environment that Kaody installs automatically.',
        features: ['Many models, some free', 'Auto-installed Debian env', 'One-tap install'],
        cta: 'One-tap install',
      },
      {
        id: 'cline',
        soon: false,
        name: 'Cline',
        tagline: 'Autonomous coding agent',
        desc: 'Plans first, then acts: reads the project, proposes changes, edits files and runs commands with your approval.',
        features: ['Plan / Act modes', 'Auto-installed Debian env', 'One-tap install'],
        cta: 'One-tap install',
      },
      {
        id: 'claude',
        soon: true,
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
      { file: 'onboard_first_screen', label: 'Onboarding' },
      { file: 'editor', label: 'Editor' },
      { file: 'terminal', label: 'Terminal' },
      { file: 'side', label: 'Files & sessions' },
      { file: 'git', label: 'Connect Github' },
      { file: 'command_palette', label: 'Command palette' },
      { file: 'packages', label: 'Packages' },
      { file: 'theme', label: '+50 Themes' },
    ],
    swipe: 'Swipe to browse',
  },

  install: {
    eyebrow: 'Install',
    title: 'Three steps, about a minute',
    sub: 'Kaody ships as a direct APK while the Google Play release is in the works. To update later, download the newer APK and install it over this one — your projects and settings are kept.',
    steps: [
      {
        title: 'Download the APK',
        desc: 'Tap Download: kaody-1.0.0.apk downloads directly from this site. If your browser asks whether to keep the file, keep it.',
      },
      {
        title: 'Allow installs from your browser',
        desc: 'When Android asks, open Settings → Install unknown apps and allow your browser. This is the standard Android flow for direct downloads.',
      },
      {
        title: 'Open Kaody and pick a project',
        desc: 'Walk through the welcome screens: install the optional Linux tools (about 40 MB) or choose Later, then create a project — ideally in device storage. Done.',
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
    reqs: ['Android 8.0 (Oreo) or newer', 'arm64 device recommended', '5.6 MB download'],
  },

  security: {
    eyebrow: 'Security & trust',
    title: 'Safe to install. Easy to check.',
    sub: 'No ads, no trackers, no hidden data collection. Every claim below can be verified against the APK you download.',
    scan: {
      kicker: 'VirusTotal · public report',
      title: 'Scanned by 70+ antivirus engines',
      body: 'The exact 1.0.0 APK is checked on VirusTotal, and the report is tied to its SHA-256. Anyone can read it, no account needed.',
      cta: 'View the VirusTotal report',
    },
    signed: {
      kicker: 'Digital signature',
      title: 'Signed by Powscrate',
      body: 'The release is signed with a 4096-bit RSA key (APK Signature Scheme v2). Future updates will carry the same signature.',
      signerLabel: 'Signer',
      signer: 'CN=Kaody · O=Powscrate',
      certLabel: 'Certificate SHA-256',
      copy: 'Copy',
      copied: 'Copied',
    },
    privacy: {
      kicker: 'No tracking',
      title: 'No ads. No trackers.',
      points: [
        'No advertising or analytics SDK inside the app',
        'No crash reporter, no Kaody account, no telemetry server',
        'Your files stay on your phone; agents only reach the provider you choose',
      ],
      libs: 'Only bundled libraries: AndroidX, Material, xz and the Termux terminal components.',
    },
    permissions: {
      kicker: 'Android permissions',
      title: 'Only what a terminal needs',
      rows: [
        { perm: 'Internet · Network state', why: 'For git, curl, pkg and the AI provider you choose.' },
        { perm: 'Storage (read / write)', why: 'For your project files and the Linux home folder.' },
        { perm: 'Foreground service · Notifications', why: 'Keeps long commands and installs running in the background.' },
        { perm: 'Wake lock · Vibrate', why: 'Stops the phone sleeping during builds; haptic feedback.' },
      ],
      neverTitle: 'Never requested',
      never: ['Location', 'Camera', 'Microphone', 'Contacts', 'SMS', 'Phone calls', 'Accessibility', 'Installing other apps'],
    },
    verify: {
      kicker: 'Check it yourself',
      title: 'Verify the APK in two commands',
      desc: 'On your computer, compare the file hash and the signer certificate with the values below.',
      download: 'Download the .sha256 file',
      expectedSha: 'Expected SHA-256',
      expectedCert: 'Expected certificate SHA-256',
    },
    warning: {
      title: 'Why Android warns before installing',
      body: 'Play Protect warns for any app installed outside the Play Store. It is a reputation warning for unknown downloads, not a virus detection — verify the hash and signature above before you install.',
    },
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Questions, answered',
    items: [
      {
        q: 'Is it free?',
        a: 'Yes, Kaody is free — no ads, no trial and no account. The built-in OpenCode agent and the one-tap Kilo Code and Cline agents can all be used with free models.',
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
        q: 'Is Kaody safe? Why does Android warn me?',
        a: 'Kaody contains no ads, trackers or telemetry, asks only for the permissions a terminal needs, and is signed by Powscrate. Android shows a Play Protect warning for any app installed outside the Play Store — that is a reputation warning, not a virus detection. The SHA-256, signing certificate and VirusTotal report in the Security section let you verify the APK before installing.',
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
        q: 'Which AI agents are included?',
        a: 'OpenCode is built in. Kilo Code and Cline install automatically in one tap: Kaody sets up a Debian environment and Node.js for you. Claude Code will come in a later release.',
      },
      {
        q: 'Does it work offline?',
        a: 'The editor and terminal work fully offline. AI agents and package installs need an internet connection, since they reach a model provider and a package repository.',
      },
      {
        q: 'How can I send feedback?',
        a: 'Email tantelygasikara@gmail.com — bug reports, feature ideas and questions are all welcome. There is no account or form in between.',
      },
      {
        q: 'Is there a full guide?',
        a: 'Yes. The complete step-by-step guide covers installation, projects, the editor, Terminix, packages, running code and web preview, Git over SSH, AI agents, settings, updates and troubleshooting — at kaody.vercel.app/guide.',
      },
    ],
  },

  support: {
    eyebrow: 'Support Kaody',
    title: 'Keep it free',
    sub: 'Kaody is free and will stay free. If it saves you time, you can help cover its development — no account, no subscription, no obligation.',
    mvola: {
      title: 'Mvola',
      hint: 'Number and account holder',
      note: 'Fastest from a Malagasy number. Add “Kaody” as the reason.',
      numberLabel: 'Number',
      holderLabel: 'Account holder',
      copy: 'Copy number',
      copied: 'Copied',
    },
    bank: {
      title: 'Bank transfer',
      hint: 'IBAN, BIC and account details',
      note: 'For larger or international transfers. Transfer fees are paid by the sender.',
      holderLabel: 'Account holder',
      bankLabel: 'Bank',
      branchLabel: 'Branch',
      ibanLabel: 'IBAN',
      accountLabel: 'Account / RIB',
      bicLabel: 'BIC (SWIFT)',
      currencyLabel: 'Currency',
      copy: 'Copy IBAN',
      copied: 'Copied',
    },
    question: 'Questions about donations or licensing?',
    show: 'Details',
    hide: 'Close',
  },

  cta: {
    title: 'Download Kaody 1.0',
    sub: 'Free, no account. Your code stays on your phone.',
    button: 'Download Kaody 1.0',
    meta: 'v1.0.0 · 5.6 MB · Android 8.0+ · Direct download',
  },

  footer: {
    tagline: 'Your code. Your space.',
    product: 'Product',
    resources: 'Resources',
    legal: 'Legal',
    contact: 'Feedback & contact',
    links: {
      features: 'Features',
      screens: 'Screenshots',
      install: 'Install',
      guide: 'Guide',
      faq: 'FAQ',
      download: 'Download APK',
      licenses: 'Licenses & credits',
      security: 'Security',
      privacy: 'Privacy',
      terms: 'Terms of use',
      support: 'Support Kaody',
    },
    licensesTitle: 'Licenses & credits',
    licensesBody:
      'Kaody is proprietary software. It includes open-source components from the Termux, CodeMirror, OpenCode, Debian and Linux communities, with JetBrains Mono, Inter and the Solarized colour schemes; full third-party notices ship inside the app (Settings → About → Licences). OpenCode, Kilo Code, Cline, Claude and their logos are trademarks of their respective owners.',
    privacyTitle: 'Privacy',
    privacyBody:
      'No advertising cookies and no third-party trackers. Page views are counted anonymously with Vercel Analytics (cookieless, aggregate only). APK download clicks are counted in Supabase — only the button source, version and time are stored, never an account or IP address. The app keeps your files on your device; AI agents only reach the provider you choose.',
    termsTitle: 'Terms of use',
    termsBody:
      'Kaody is proprietary software © 2026 Powscrate. You may install and use it on devices you own or control, for personal use. You may not resell, redistribute, modify, reverse engineer or repackage it, or remove its notices. Open-source components keep their own licences (see Licences & credits). The app is provided "as is", without warranty, and liability is limited to the extent the law allows. These terms are governed by the law of Madagascar. Questions: tantelygasikara@gmail.com.',
    notFound: 'Page not found',
    copyright: (year: number) => `© ${year} Kaody. All rights reserved.`,
    thirdParty: 'Includes open-source components (see in-app credits).',
    trademarks: 'Agent logos are trademarks of their respective owners.',
    builtWith: 'VITA MALAGASY',
  },
};

/** French translation — mirrors the English shape exactly. */
const fr: Dictionary = {
  meta: {
    title: 'Kaody — Éditeur de code, terminal Linux et agents IA pour Android',
    description:
      'Une app Android gratuite : éditeur de code pro, vrai terminal Linux et agents IA gratuits. Téléchargez l’APK Kaody 1.0 — 5.6 Mo, Android 8.0+.',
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
    copyCert: 'Copier l’empreinte SHA-256 du certificat de signature',
    external: ' (s’ouvre dans un nouvel onglet)',
    terminalDemo: 'Démo animée du terminal de Kaody',
  },

  nav: {
    features: 'Fonctions',
    git: 'Git',
    agents: 'Agents',
    screens: 'Captures',
    install: 'Installer',
    security: 'Sécurité',
    faq: 'FAQ',
    support: 'Soutenir',
    guide: 'Guide',
    download: 'Télécharger',
  },

  hero: {
    badge: 'v1.0.0 — première version stable',
    typed: 'Kaody',
    headLine1: 'Codez partout.',
    headLine2: 'Pour de vrai.',
    tagline: 'Votre code. Votre espace.',
    sub: 'Un éditeur de code pro, un vrai terminal Linux et des agents IA gratuits — sur votre téléphone Android.',
    download: 'Télécharger l’APK',
    downloads: 'personnes ont déjà téléchargé Kaody',
    trust: ['Gratuit', 'Sans compte', 'Android 8.0+', '5.6 Mo'],
    terminalAria: 'Terminal animé : installation de Node.js et Git, puis clonage d’un dépôt en SSH',
  },

  terminal: {
    title: 'kaody — zsh — 80×24',
    lines: [
      { kind: 'cmd', text: 'pkg install nodejs git' },
      { kind: 'ok', text: 'nodejs, git installés' },
      { kind: 'cmd', text: 'node -v' },
      { kind: 'out', text: 'v22.11.0' },
      { kind: 'cmd', text: 'git clone git@github.com:you/app.git' },
      { kind: 'out', text: "Clonage dans 'app'…" },
      { kind: 'ok', text: 'Connecté avec SSH — sans token' },
      { kind: 'cmd', text: 'ls app' },
      { kind: 'out', text: 'README.md  package.json  src/' },
    ],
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
        desc: 'OpenCode est intégré ; Kilo Code et Cline s’installent en un geste — zéro configuration. Claude Code arrive bientôt.',
        points: ['OpenCode', 'Kilo Code', 'Cline'],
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
    title: 'Des agents de code gratuits, déjà inclus',
    sub: 'Pas de clé API à chercher, pas de seconde app. OpenCode est intégré ; Kilo Code et Cline s’installent automatiquement en un geste — Kaody prépare pour vous un environnement Debian et Node.js. Décrivez le changement, regardez-le travailler dans l’espace partagé.',
    available: 'Disponible',
    free: 'Gratuit',
    soon: 'Bientôt',
    cards: [
      {
        id: 'opencode',
        soon: false,
        name: 'OpenCode',
        tagline: 'Agent de terminal open source',
        desc: 'Intégré à Kaody et prêt au premier lancement. Il lit vos fichiers, planifie, modifie et explique — modèles gratuits inclus.',
        features: ['Intégré, un geste', 'Modèles gratuits inclus', 'Dans votre espace'],
        cta: 'Inclus dans la 1.0',
      },
      {
        id: 'kilo',
        soon: false,
        name: 'Kilo Code',
        tagline: 'Agent de code open source',
        desc: 'Des centaines de modèles, dont des gratuits. Tourne dans un environnement Debian que Kaody installe automatiquement.',
        features: ['Nombreux modèles, dont gratuits', 'Debian installé auto', 'Installation en un geste'],
        cta: 'Installation en un geste',
      },
      {
        id: 'cline',
        soon: false,
        name: 'Cline',
        tagline: 'Agent de code autonome',
        desc: 'Il planifie puis agit : lit le projet, propose des changements, modifie les fichiers et lance des commandes avec votre accord.',
        features: ['Modes Plan / Act', 'Debian installé auto', 'Installation en un geste'],
        cta: 'Installation en un geste',
      },
      {
        id: 'claude',
        soon: true,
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
      { file: 'onboard_first_screen', label: 'Onboard' },
      { file: 'editor', label: 'Éditeur' },
      { file: 'terminal', label: 'Terminal' },
      { file: 'side', label: 'Fichiers et sessions' },
      { file: 'git', label: 'Connecter Github' },
      { file: 'command_palette', label: 'Palette de commandes' },
      { file: 'packages', label: 'Paquets' },
      { file: 'theme', label: '+50 Thèmes' },
    ],
    swipe: 'Glissez pour parcourir',
  },

  install: {
    eyebrow: 'Installer',
    title: 'Trois étapes, une minute',
    sub: 'Kaody est distribué en APK direct en attendant Google Play. Pour mettre à jour plus tard, téléchargez l’APK plus récent et installez-le par-dessus celui-ci — vos projets et réglages sont conservés.',
    steps: [
      {
        title: 'Téléchargez l’APK',
        desc: 'Touchez Télécharger : kaody-1.0.0.apk se télécharge directement depuis ce site. Si le navigateur demande de garder le fichier, gardez-le.',
      },
      {
        title: 'Autorisez l’installation depuis le navigateur',
        desc: 'Quand Android le demande, ouvrez Paramètres → Installer des applis inconnues et autorisez votre navigateur. C’est le parcours standard d’un téléchargement direct.',
      },
      {
        title: 'Ouvrez Kaody et choisissez un projet',
        desc: 'Passez les écrans de bienvenue : installez les outils Linux facultatifs (environ 40 Mo) ou choisissez Plus tard, puis créez un projet — de préférence dans le stockage de l’appareil. C’est fini.',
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
    reqs: ['Android 8.0 (Oreo) ou plus récent', 'Appareil arm64 recommandé', 'Téléchargement de 5.6 Mo'],
  },

  security: {
    eyebrow: 'Sécurité et confiance',
    title: 'Sûre à installer. Facile à vérifier.',
    sub: 'Pas de pub, pas de traqueur, aucune collecte cachée. Tout ce qui suit se vérifie sur l’APK que vous téléchargez.',
    scan: {
      kicker: 'VirusTotal · rapport public',
      title: 'Analysé par plus de 70 moteurs antivirus',
      body: 'L’APK 1.0.0 exact est analysé sur VirusTotal et le rapport est lié à son SHA-256. Tout le monde peut le consulter, sans compte.',
      cta: 'Voir le rapport VirusTotal',
    },
    signed: {
      kicker: 'Signature numérique',
      title: 'Signé par Powscrate',
      body: 'La version est signée avec une clé RSA 4096 bits (schéma de signature APK v2). Les prochaines mises à jour porteront la même signature.',
      signerLabel: 'Signataire',
      signer: 'CN=Kaody · O=Powscrate',
      certLabel: 'SHA-256 du certificat',
      copy: 'Copier',
      copied: 'Copié',
    },
    privacy: {
      kicker: 'Aucun pistage',
      title: 'Pas de pub. Pas de traqueur.',
      points: [
        'Aucun SDK publicitaire ou d’analyse dans l’app',
        'Aucun rapporteur de crash, aucun compte Kaody, aucun serveur de télémétrie',
        'Vos fichiers restent sur votre téléphone ; les agents ne joignent que le fournisseur que vous choisissez',
      ],
      libs: 'Seules bibliothèques embarquées : AndroidX, Material, xz et les composants du terminal Termux.',
    },
    permissions: {
      kicker: 'Permissions Android',
      title: 'Seulement ce qu’il faut à un terminal',
      rows: [
        { perm: 'Internet · État du réseau', why: 'Pour git, curl, pkg et le fournisseur IA que vous choisissez.' },
        { perm: 'Stockage (lecture / écriture)', why: 'Pour vos fichiers de projet et le dossier personnel Linux.' },
        { perm: 'Service en arrière-plan · Notifications', why: 'Pour garder les commandes longues et les installations actives.' },
        { perm: 'Wake lock · Vibreur', why: 'Empêche le téléphone de dormir pendant les builds ; retour haptique.' },
      ],
      neverTitle: 'Jamais demandées',
      never: ['Localisation', 'Caméra', 'Micro', 'Contacts', 'SMS', 'Appels', 'Accessibilité', 'Installer d’autres apps'],
    },
    verify: {
      kicker: 'Vérifiez vous-même',
      title: 'Vérifiez l’APK en deux commandes',
      desc: 'Sur votre ordinateur, comparez l’empreinte du fichier et le certificat du signataire avec les valeurs ci-dessous.',
      download: 'Télécharger le fichier .sha256',
      expectedSha: 'SHA-256 attendu',
      expectedCert: 'SHA-256 du certificat attendu',
    },
    warning: {
      title: 'Pourquoi Android prévient avant l’installation',
      body: 'Play Protect prévient pour toute app installée hors du Play Store. C’est un avertissement de réputation lié à un téléchargement inconnu, pas un résultat de virus — vérifiez l’empreinte et la signature ci-dessus avant d’installer.',
    },
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Les questions fréquentes',
    items: [
      {
        q: 'C’est gratuit ?',
        a: 'Oui, Kaody est gratuit — sans pub, sans essai et sans compte. L’agent OpenCode intégré et les agents Kilo Code et Cline (installés en un geste) s’utilisent avec des modèles gratuits.',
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
        q: 'Kaody est-elle sûre ? Pourquoi Android m’avertit-il ?',
        a: 'Kaody ne contient ni pub, ni traqueur, ni télémétrie, ne demande que les permissions nécessaires à un terminal et est signée par Powscrate. Android affiche un avertissement Play Protect pour toute app installée hors du Play Store — c’est un avertissement de réputation, pas une détection de virus. Le SHA-256, le certificat de signature et le rapport VirusTotal de la section Sécurité permettent de vérifier l’APK avant de l’installer.',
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
        q: 'Quels agents IA sont inclus ?',
        a: 'OpenCode est intégré. Kilo Code et Cline s’installent automatiquement en un geste : Kaody prépare pour vous un environnement Debian et Node.js. Claude Code arrivera dans une prochaine version.',
      },
      {
        q: 'Ça marche hors ligne ?',
        a: 'L’éditeur et le terminal fonctionnent entièrement hors ligne. Les agents IA et l’installation de paquets nécessitent une connexion, car ils joignent un fournisseur de modèle et un dépôt de paquets.',
      },
      {
        q: 'Comment envoyer un retour ?',
        a: 'Écrivez à tantelygasikara@gmail.com — rapports de bugs, idées de fonctionnalités et questions sont les bienvenus. Ni compte ni formulaire intermédiaire.',
      },
      {
        q: 'Existe-t-il un guide complet ?',
        a: 'Oui. Le guide complet pas à pas couvre l’installation, les projets, l’éditeur, Terminix, les paquets, l’exécution et l’aperçu Web, Git en SSH, les agents IA, les réglages, les mises à jour et le dépannage — sur kaody.vercel.app/guide.',
      },
    ],
  },

  support: {
    eyebrow: 'Soutenir Kaody',
    title: 'Garder Kaody gratuit',
    sub: 'Kaody est gratuit et le restera. Si l’app vous fait gagner du temps, vous pouvez aider à couvrir son développement — sans compte, sans abonnement, sans obligation.',
    mvola: {
      title: 'Mvola',
      hint: 'Numéro et titulaire',
      note: 'Le plus rapide depuis un numéro malgache. Indiquez « Kaody » comme motif.',
      numberLabel: 'Numéro',
      holderLabel: 'Titulaire',
      copy: 'Copier le numéro',
      copied: 'Copié',
    },
    bank: {
      title: 'Virement bancaire',
      hint: 'IBAN, BIC et coordonnées du compte',
      note: 'Pour les montants plus importants ou depuis l’étranger. Les frais sont à la charge de l’expéditeur.',
      holderLabel: 'Titulaire',
      bankLabel: 'Banque',
      branchLabel: 'Agence',
      ibanLabel: 'IBAN',
      accountLabel: 'Compte / RIB',
      bicLabel: 'BIC (SWIFT)',
      currencyLabel: 'Devise',
      copy: 'Copier l’IBAN',
      copied: 'Copié',
    },
    question: 'Une question sur les dons ou les licences ?',
    show: 'Détails',
    hide: 'Fermer',
  },

  cta: {
    title: 'Télécharger Kaody 1.0',
    sub: 'Gratuit, sans compte. Votre code reste sur votre téléphone.',
    button: 'Télécharger Kaody 1.0',
    meta: 'v1.0.0 · 5.6 Mo · Android 8.0+ · Téléchargement direct',
  },

  footer: {
    tagline: 'Votre code. Votre espace.',
    product: 'Produit',
    resources: 'Ressources',
    legal: 'Légal',
    contact: 'Contact et retours',
    links: {
      features: 'Fonctions',
      screens: 'Captures',
      install: 'Installer',
      guide: 'Guide',
      faq: 'FAQ',
      download: 'Télécharger l’APK',
      licenses: 'Licences et crédits',
      security: 'Sécurité',
      privacy: 'Confidentialité',
      terms: 'Conditions d’utilisation',
      support: 'Soutenir Kaody',
    },
    licensesTitle: 'Licences et crédits',
    licensesBody:
      'Kaody est un logiciel propriétaire. Il inclut des composants open source des communautés Termux, CodeMirror, OpenCode, Debian et Linux, avec JetBrains Mono, Inter et les palettes Solarized ; les mentions complètes sont incluses dans l’app (Réglages → À propos → Licences). OpenCode, Kilo Code, Cline, Claude et leurs logos sont des marques de leurs propriétaires respectifs.',
    privacyTitle: 'Confidentialité',
    privacyBody:
      'Aucun cookie publicitaire et aucun traqueur tiers. Les pages vues sont comptées anonymement avec Vercel Analytics (sans cookie, en agrégé). Les clics de téléchargement de l’APK sont comptés dans Supabase — seuls la source du bouton, la version et l’heure sont enregistrées, jamais un compte ni une adresse IP. L’app conserve vos fichiers sur votre appareil ; les agents IA ne joignent que le fournisseur que vous choisissez.',
    termsTitle: 'Conditions d’utilisation',
    termsBody:
      'Kaody est un logiciel propriétaire © 2026 Powscrate. Vous pouvez l’installer et l’utiliser sur les appareils que vous possédez ou contrôlez, pour un usage personnel. Vous ne pouvez pas le revendre, le redistribuer, le modifier, le désosser ni le réempaqueter, ni supprimer ses mentions. Les composants open source conservent leurs propres licences (voir Licences et crédits). L’application est fournie « en l’état », sans garantie, et la responsabilité est limitée dans la mesure permise par le droit. Ces conditions sont régies par le droit de Madagascar. Questions : tantelygasikara@gmail.com.',
    notFound: 'Page introuvable',
    copyright: (year: number) => `© ${year} Kaody. Tous droits réservés.`,
    thirdParty: 'Inclut des composants open source (voir les crédits dans l’app).',
    trademarks: 'Les logos des agents sont des marques de leurs propriétaires respectifs.',
    builtWith: 'VITA MALAGASY',
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, fr };
export type Dictionary = typeof en;
