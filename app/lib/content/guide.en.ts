import type { GuideContent } from './guide';

export const guideEn: GuideContent = {
  meta: {
    title: 'Complete guide',
    description:
      'Learn Kaody step by step: install the APK, create a project, master the editor, Terminix, packages, Run and Web preview, Git over SSH, AI coding agents, settings, updates and troubleshooting.',
  },

  hero: {
    breadcrumbAria: 'Breadcrumb',
    breadcrumbHome: 'Home',
    breadcrumbCurrent: 'Guide',
    eyebrow: 'User guide · v{{version}}',
    title: 'The complete',
    titleAccent: 'Kaody guide',
    lede: 'Everything you need to go from your first launch to a real project: installation, files, the editor, the Terminix terminal, packages, Git, AI coding agents, settings and fixes for common problems. No prior Android terminal experience required.',
    chips: ['12 chapters', 'Android {{minAndroid}}+', '{{fileSize}} APK', 'Editor works offline'],
    secondaryCta: 'Start with the quick start',
    screenshotSrc: '/images/screenshots/editor.jpeg',
    screenshotAlt:
      'Kaody editor showing a JavaScript file with the file drawer, status bar and run button',
  },

  start: {
    eyebrow: 'Start here',
    title: 'Four steps to get going',
    sub: 'Short on time? Do these four things, then come back to the chapter you need.',
    items: [
      {
        href: '#installation',
        label: 'Install',
        title: 'Install the APK',
        text: 'Download `{{apk}}`, allow installs from your browser, and verify the checksum if you want.',
      },
      {
        href: '#projets',
        label: 'Create',
        title: 'Create a project',
        text: 'Pick a template or open an existing folder, then tap a file in the drawer.',
      },
      {
        href: '#terminal',
        label: 'Tools',
        title: 'Install Linux tools',
        text: 'Open Terminix, install the ~40 MB userland, then add Node.js, Python or Git with `pkg`.',
      },
      {
        href: '#execution',
        label: 'Run',
        title: 'Run your code',
        text: 'Tap `▶`, choose `Run current file` or `Web preview`, review the command, then confirm.',
      },
    ],
  },

  toc: {
    title: 'On this page',
    mobileTitle: 'Table of contents',
    mobileHint: '12 chapters — tap to open',
    backToTop: 'Back to top',
  },

  copy: {
    copy: 'Copy',
    copied: 'Copied',
  },

  sections: [
    /* ── 01 ─────────────────────────────────────────────────────────────── */
    {
      id: 'demarrage',
      short: 'Quick start',
      eyebrow: 'Chapter 01',
      title: 'Five minutes to your first run',
      lede: 'This chapter is the shortest path from a fresh install to running code. Each step links to the full chapter later in the guide.',
      blocks: [
        {
          kind: 'steps',
          items: [
            {
              title: 'Install Kaody',
              text: 'Download `{{apk}}` ({{fileSize}}, Android {{minAndroid}}+), allow your browser to install unknown apps, and open the file. Details in [Installation](#installation).',
            },
            {
              title: 'Get through the welcome screens',
              text: 'Kaody introduces the editor, Terminix, packages and Git, then offers to **install Linux tools** (about 40 MB). Say `Install now` if you have Wi-Fi, or `Skip for now` and install them later. Finish with `Get started`.',
            },
            {
              title: 'Create or open a project',
              text: 'Choose `Create a new project…`, pick a template, name it and choose where it lives. `Device storage` is shared with other apps; `Kaody home` is private to Kaody. See [Projects and files](#projets).',
            },
            {
              title: 'Open a file and make an edit',
              text: 'Tap `☰` to open the drawer, then tap a file. Make a change and save with `Ctrl+S` or the save button. Watch the `Ln / Col` indicator to know where you are.',
            },
            {
              title: 'Run it',
              text: 'Tap the green `▶` button and choose `Run current file` (or `Run project`). Kaody shows the exact command first: check it, then tap `Run in Terminix`. Output appears in a new Terminix session.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'tip',
          title: 'The one package rule to remember',
          text: 'After Linux tools are installed, open Terminix and run `pkg update`, then `pkg install git`, `pkg install nodejs` or `pkg install python`. **One package per command** — `pkg install nodejs git` only installs the last name.',
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'terminal',
              title: 'Top bar',
              text: '`☰` opens the file drawer; the green `▶` is the Run menu; the palette icon opens the command palette; `⋮` holds Save, New project, Themes, Packages, Settings and more.',
            },
            {
              icon: 'layers',
              title: 'Mode strip',
              text: 'Switch between `Editor`, `Split` and `Terminix`. `Ctrl+E` toggles the editor and terminal when the terminal has focus.',
            },
            {
              icon: 'keyboard',
              title: 'Command palette',
              text: '`Ctrl+Shift+P` (or the palette icon) lists every action: run, preview, Git, terminals, themes, storage, packages. `Ctrl+P` opens files.',
            },
            {
              icon: 'folder',
              title: 'Drawer & project switch',
              text: 'The drawer holds `Files`, `Search` and `Source Control`. The folder button at its top switches projects without closing your open tabs.',
            },
          ],
        },
        {
          kind: 'list',
          variant: 'check',
          items: [
            'Kaody opens on a project you created or opened.',
            'You saved a file and can see it in Terminix with `ls`.',
            'You know where the `▶` button and the command palette are.',
          ],
        },
      ],
    },

    /* ── 02 ─────────────────────────────────────────────────────────────── */
    {
      id: 'installation',
      short: 'Installation',
      eyebrow: 'Chapter 02',
      title: 'Install Kaody and verify the APK',
      lede: 'Kaody is distributed as a direct APK while the Google Play release is being prepared. Installation takes about a minute; Android will warn you because the app does not come from the Play Store.',
      figures: [
        {
          src: '/images/screenshots/onboard_first_screen.jpeg',
          alt: 'Welcome to Kaody onboarding screen listing the editor, terminal, packages and Git',
          caption: 'The first screen after installing: `Welcome to Kaody`.',
        },
      ],
      blocks: [
        {
          kind: 'table',
          head: ['Requirement', 'What you need'],
          rows: [
            ['Android', 'Android {{minAndroid}} (Oreo) or newer.'],
            ['Download', '{{fileSize}} (`{{apk}}`), downloaded straight from this site.'],
            [
              'Architecture',
              'The editor, terminal and packages work on any supported phone. OpenCode, Kilo Code and Cline require a 64-bit ARM (arm64) phone and Android 9 or newer.',
            ],
            [
              'Account & network',
              'No account. The editor and terminal work offline; internet is needed for downloads, packages, Git, previews and AI agents.',
            ],
          ],
        },
        {
          kind: 'steps',
          items: [
            {
              title: 'Download the APK',
              text: 'Tap `Download APK` on this site. The file `{{apk}}` saves to your Downloads folder.',
            },
            {
              title: 'Allow installs from your browser',
              text: 'Open the downloaded file. When Android asks, go to Settings → Install unknown apps and allow your browser, then go back and tap `Install`.',
            },
            {
              title: 'Pass the Play Protect prompt',
              text: 'Android may warn that the app is unknown or not scanned. Choose `More details` → `Install anyway` if you trust the source. This warning is about distribution, not a virus report: see [Security and privacy](#securite).',
            },
            {
              title: 'Open Kaody and finish the welcome screens',
              text: 'The flow is: `Welcome to Kaody` → features → `Install Linux tools` (about 40 MB, includes bash, coreutils, Node.js, Python, Rust and Git) → `Create your first project` → gestures and shortcuts → `Get started`. You can skip the tools and the project and do both later.',
            },
          ],
        },
        {
          kind: 'code',
          title: 'Verify the download',
          code: `# Linux, macOS or WSL
sha256sum {{apk}}

# Windows (PowerShell)
Get-FileHash {{apk}} -Algorithm SHA256

# Expected SHA-256 for Kaody {{version}}
{{sha256}}`,
          caption:
            'The same hash is published in the [Security & trust section](/#security) with the sidecar file `{{apk}}.sha256` and the VirusTotal report.',
        },
        {
          kind: 'callout',
          variant: 'warn',
          title: 'Why Android shows a warning',
          text: 'Android shows a Play Protect prompt for every app installed outside the Play Store. It is a reputation warning, not a virus detection. Kaody is signed by Powscrate, asks only for the permissions a terminal needs, and contains no ads, trackers or telemetry. The SHA-256 and VirusTotal report let you verify the exact file before installing.',
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'spark',
              title: 'Welcome screens',
              text: 'A short tour of the editor, terminal, packages and Git. You can skip it; nothing is locked behind it.',
            },
            {
              icon: 'package',
              title: 'Linux tools',
              text: 'A one-time download of about 40 MB that unlocks bash, `pkg`, Git, Node.js, Python and Rust. Choose `Install now` or `Skip for now`: without it, Terminix still offers a basic Android shell.',
            },
            {
              icon: 'folder',
              title: 'First project',
              text: 'Pick a template such as `Node Script` or `Static Site`; each includes a `run.sh` that checks the tools it needs.',
            },
            {
              icon: 'keyboard',
              title: 'Gestures & shortcuts',
              text: 'A quick reminder of the gestures and `Ctrl+K`. You can reopen the shortcuts sheet at any time.',
            },
          ],
        },
        {
          kind: 'table',
          head: ['Location', 'Where it lives', 'Survives uninstall?', 'Best for'],
          rows: [
            [
              '`Kaody home`',
              '`files/home` inside the app (private)',
              'No — removed with app data',
              'Quick tests, scratch files, projects pushed to Git',
            ],
            [
              '`Device storage`',
              '`/storage/emulated/0` (shared with other apps)',
              'Yes — the files stay on the phone',
              'Real projects, backups, code you keep across installs',
            ],
          ],
          caption:
            'You choose this when you create a project, or switch later with the folder button at the top of the drawer.',
        },
        {
          kind: 'callout',
          variant: 'info',
          title: 'How updates work',
          text: 'Kaody {{version}} has no built-in updater. To update, download the newer APK from this site and install it **over** the existing app. As long as it is signed with the same key, Android keeps your projects, settings and installed Linux tools. Do not uninstall first. See [Updates and troubleshooting](#mises-a-jour).',
        },
        {
          kind: 'faq',
          items: [
            {
              q: 'Do I need root?',
              a: 'No. Kaody runs inside its own app storage as an unprivileged user. Nothing needs a rooted phone.',
            },
            {
              q: 'Does Kaody work offline?',
              a: 'The editor and the terminal work offline. Installing packages, cloning or pushing Git, AI agents and previews of network pages need an internet connection.',
            },
            {
              q: 'Is this the same app that will reach Google Play?',
              a: 'Yes. While the Play Store release is prepared, the APK here is the official build. Updates arrive the same way: install the newer APK over the old one.',
            },
          ],
        },
      ],
    },

    /* ── 03 ─────────────────────────────────────────────────────────────── */
    {
      id: 'projets',
      short: 'Projects & files',
      eyebrow: 'Chapter 03',
      title: 'Projects, files and backups',
      lede: 'In Kaody, a project is simply a folder. Create one from a template, open an existing folder, or clone a Git repository — and switch between them at any time without losing your open tabs.',
      blocks: [
        {
          kind: 'p',
          text: 'When Kaody opens it shows the project chooser: `Continue: name` returns to the current folder, `Open existing project…` browses for a folder, `Create a new project…` starts from a template, and `Clone repository` clones from Git. Inside the app, tap the folder button at the top of the drawer to return to this screen.',
        },
        {
          kind: 'steps',
          items: [
            {
              title: 'Open the project menu',
              text: 'Tap the folder button at the top of the drawer (or `⋮` → `New project…`) and choose `Create a new project…`.',
            },
            {
              title: 'Pick a template',
              text: 'Templates create starter files and a README; the README explains how to run the project.',
            },
            {
              title: 'Name it and choose a location',
              text: 'Enter the project name, then answer `Where should the project be created?`: `Kaody home` or `Device storage`.',
            },
            {
              title: 'Start coding',
              text: 'A new Terminix session opens in the project folder and the files appear in the drawer. Tap a file to edit it.',
            },
          ],
        },
        {
          kind: 'table',
          head: ['Template', 'Files created', 'Linux tools needed?', 'How to run'],
          rows: [
            ['`Empty`', 'A folder with a README', 'No', 'Anything you add'],
            ['`Node Script`', '`index.js`, `package.json`', 'Yes — Node.js', '`▶` → `Run project` or `node index.js`'],
            ['`Python Script`', '`main.py`', 'Yes — Python', '`▶` → `Run project` or `python main.py`'],
            ['`Rust Binary`', '`Cargo.toml`, `src/main.rs`', 'Yes — Rust / Cargo', '`▶` → `Run project` (Cargo run)'],
            [
              '`Static Site`',
              '`index.html`, `style.css`, `script.js`',
              'No',
              'Open `index.html` in a browser, or serve the folder for `Web preview`',
            ],
            [
              '`React / Vite`',
              '`package.json`, `vite.config.js`, `src/App.jsx`',
              'Yes — Node.js',
              '`npm install`, then `npm run dev` and `Web preview`',
            ],
          ],
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'file',
              title: 'New file / folder',
              text: 'Use the drawer buttons to create a file or folder inside the current project, then give it a name.',
            },
            {
              icon: 'wrench',
              title: 'Rename, copy, move',
              text: 'Use the file menu. Copying and moving works on saved regular files up to 16 MiB and never intentionally overwrites an existing file.',
            },
            {
              icon: 'refresh',
              title: 'Delete with recovery',
              text: 'Deleting moves a file to Kaody recovery instead of erasing it at once: up to 30 files of 16 MiB each. Empty folders are deleted permanently.',
            },
            {
              icon: 'info',
              title: 'File details',
              text: 'Check the encoding (UTF-8, with or without BOM), line endings (LF, CRLF, CR), final newline and read-only state of the current buffer.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'warn',
          title: 'Recovery is not a backup',
          text: 'Kaody recovery lives in app-private storage and is lost if you uninstall Kaody or clear its data. Copy important files to `Device storage`, push them to Git, or keep another copy elsewhere.',
        },
        {
          kind: 'list',
          variant: 'check',
          items: [
            'A file larger than 4 MiB opens read-only so the editor stays responsive.',
            'If a file changes on disk while its tab is open, Kaody shows a banner: `Review` or `Reload from disk`. Reloading is blocked while the tab has unsaved changes.',
            'If a file is not valid UTF-8, Kaody offers to open it as Latin-1 (`Open as Latin-1`).',
            'Searching (`Search` in the drawer) scans the current project and reports `N matches · N files searched`, with `limit reached` or skipped counts when limits apply.',
            'In a file, `Ctrl+F` opens find and replace with match case, whole word and regular expression options.',
          ],
        },
        {
          kind: 'p',
          text: 'Save regularly with `Ctrl+S` or the save button. The saved file on disk is what Git, checks and runs use; `Unsaved edit recovery` only keeps private recovery snapshots (see [Settings, themes and storage](#reglages)).',
        },
        {
          kind: 'faq',
          items: [
            {
              q: 'Where should I keep a project I care about?',
              a: 'In `Device storage` (shared storage) and/or in a Git repository pushed to a remote. `Kaody home` is private to the app and disappears when app data is removed.',
            },
            {
              q: 'Can I work on several projects at once?',
              a: 'Yes. Switching projects keeps your open tabs. Use the folder button at the top of the drawer to move between folders.',
            },
          ],
        },
      ],
    },

    /* ── 04 ─────────────────────────────────────────────────────────────── */
    {
      id: 'editeur',
      short: 'Editor',
      eyebrow: 'Chapter 04',
      title: 'The code editor',
      lede: 'The editor is built for small screens but behaves like a desktop one: syntax highlighting, bracket completion, suggestions, a command palette, find and replace, formatting, diagnostics and a full keyboard shortcuts sheet.',
      figures: [
        {
          src: '/images/screenshots/editor.jpeg',
          alt: 'Editor showing a JavaScript file with line numbers, minimap, tabs and status bar',
          caption: 'Editing a file with tabs, the minimap and the status bar.',
        },
        {
          src: '/images/screenshots/command_palette.jpeg',
          alt: 'Command palette listing actions such as run, Git, themes and settings',
          caption: 'The command palette (`Ctrl+Shift+P`) lists every action.',
        },
      ],
      blocks: [
        {
          kind: 'p',
          text: 'Tap a file in the drawer to open it. Tabs run along the top of the editor; the status bar shows the language, `Ln x, Col y`, encoding, line endings and the active runtime or shell. The minimap on the right edge gives you an overview of the file.',
        },
        {
          kind: 'keys',
          items: [
            { keys: 'Ctrl+S', label: 'Save file' },
            { keys: 'Ctrl+F', label: 'Find and replace in file' },
            { keys: 'Ctrl+G', label: 'Go to line' },
            { keys: 'Ctrl+/', label: 'Toggle comment' },
            { keys: 'Ctrl+Z', label: 'Undo' },
            { keys: 'Ctrl+Shift+Z / Ctrl+Y', label: 'Redo' },
            { keys: 'Ctrl+D', label: 'Duplicate line' },
            { keys: 'Tab / Shift+Tab', label: 'Indent / outdent' },
            { keys: 'Ctrl+P', label: 'Quick open file' },
            { keys: 'Ctrl+Shift+P', label: 'Command palette' },
            { keys: 'Ctrl+K', label: 'Keyboard shortcuts sheet' },
            { keys: 'Ctrl+E', label: 'Toggle editor / terminal' },
          ],
        },
        {
          kind: 'p',
          text: 'More shortcuts, listed in the palette: `Ctrl+R` run current file, `Ctrl+N` new file, `Ctrl+Shift+S` save all, `Ctrl+Shift+F` find in project, `Ctrl+Shift+N` new Terminix session, `Ctrl+Shift+M` problems, `Ctrl+Shift+O` outline, `Ctrl+Shift+E` / `Ctrl+Shift+T` focus editor / terminal, `Ctrl+Alt+L` cycle layout, `Alt+Enter` suggest code, `F12` go to JS/TS definition. Open the full list any time with `Ctrl+K`.',
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'warn',
              title: 'Auto-check syntax',
              text: 'After you pause typing, Kaody checks the buffer locally and lists problems in `Problems`. Supported languages: Python, JavaScript, JSON, Bash, Rust and Go. Some checks need Linux tools.',
            },
            {
              icon: 'spark',
              title: 'JS/TS intelligence',
              text: 'For JavaScript and TypeScript projects, start the language server from `Manage JS/TS tools`: errors, `Go to definition` and the `Document outline`. It runs on saved project files.',
            },
            {
              icon: 'wrench',
              title: 'Rust check',
              text: 'In a trusted Rust project, `Run Cargo…` runs `cargo metadata` and `cargo check` on saved files. It can download dependencies and write `Cargo.lock` and `target/`.',
            },
            {
              icon: 'sliders',
              title: 'Format document',
              text: 'Formats the current document with the bundled Prettier or an installed formatter. `Undo` reverts the result.',
            },
            {
              icon: 'copy',
              title: 'Emmet abbreviations',
              text: 'Type an Emmet abbreviation in HTML or CSS and expand it from the suggestions. Emmet needs Node.js installed.',
            },
            {
              icon: 'search',
              title: 'Find, replace, outline',
              text: 'Find and replace in the file, `Go to line`, `Go to symbol` and the `Document outline`. Project search lives in the drawer.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'warn',
          title: 'Save before checks and runs',
          text: 'Syntax checks, Cargo checks, the JS/TS server, Git and coding agents all read the file on disk, not unsaved buffer text. Save first.',
        },
        {
          kind: 'table',
          head: ['Situation', 'What Kaody does'],
          rows: [
            ['File larger than 4 MiB', 'Opens read-only.'],
            [
              'File changed outside Kaody',
              'Shows a banner at the top: `Review` or `Reload from disk`. Reloading is refused while the tab has unsaved changes.',
            ],
            ['Non-UTF-8 file', 'Offers `Open as Latin-1`.'],
            [
              'Unsaved edit recovery',
              'Private, unencrypted snapshots kept in app storage. Turn it off in Settings; existing copies stay.',
            ],
            [
              'Project not trusted for Cargo or JS/TS',
              'Asks for trust first and explains that the tools run project code.',
            ],
          ],
        },
        {
          kind: 'faq',
          items: [
            {
              q: 'Why is my file read-only?',
              a: 'Most likely it is larger than 4 MiB (the editor opens such files read-only), or it lives in a location you cannot write to. Check `File details` for the current state.',
            },
            {
              q: 'Why do I see no problems in the Problems panel?',
              a: 'Auto-check only supports Python, JavaScript, JSON, Bash, Rust and Go, and some checks need the matching Linux tools. Open `Check status & details` in the Problems panel to see what actually ran.',
            },
            {
              q: 'How do I close the keyboard shortcuts sheet?',
              a: 'Tap outside it or press Back. Open it again at any time with `Ctrl+K`.',
            },
          ],
        },
      ],
    },

    /* ── 05 ─────────────────────────────────────────────────────────────── */
    {
      id: 'terminal',
      short: 'Terminix & packages',
      eyebrow: 'Chapter 05',
      title: 'Terminix, the real Linux terminal',
      lede: 'Terminix is the name of the terminal pane inside Kaody. It is a real PTY shell: sessions, tabs, job control, colours and the Linux tools you install — with no root required.',
      figures: [
        {
          src: '/images/screenshots/terminal.jpeg',
          alt: 'Terminix terminal with session tabs and a shell prompt',
          caption: 'Terminix: several sessions, a real shell and the extra keys bar.',
        },
        {
          src: '/images/screenshots/packages.jpeg',
          alt: 'Packages screen with search and an Install button',
          caption: 'The `Packages` screen offers the same installs without typing commands.',
        },
      ],
      blocks: [
        {
          kind: 'p',
          text: 'Open Terminix from the mode strip or with `Ctrl+E`. The strip switches between `Editor`, `Split` and `Terminix`. Each shell is a tab: `shell 1`, `shell 2`, and `+` for a new session. A dot shows when a session is busy; long-press a tab to rename it or close it. Closing asks for confirmation because it stops the shell and can interrupt OpenCode or other running work.',
        },
        {
          kind: 'steps',
          items: [
            {
              title: 'Open Terminix',
              text: 'If you skipped Linux tools, you will see `Runtime not installed`: tap `Install runtime` and wait (about 40 MB), or tap `Use basic shell` to continue with the minimal Android shell.',
            },
            {
              title: 'Open a fresh session',
              text: 'Wait for the install to finish, then open a new session with `+` so the new tools are on the path.',
            },
            {
              title: 'Look around',
              text: 'Try `pwd` (where am I?), `ls` (what is here?) and `cd my-project` (go into a folder).',
            },
            {
              title: 'Refresh the package index',
              text: 'Run `pkg update` once before installing anything.',
            },
            {
              title: 'Install tools one at a time',
              text: 'Run `pkg install nodejs`, then `pkg install python`, then `pkg install git`, and open a new session again when done.',
            },
          ],
        },
        {
          kind: 'code',
          title: 'Everyday commands',
          code: `# Where am I, what is here?
pwd
ls -la
cd my-project

# Packages — one package per pkg install command
pkg update
pkg search node
pkg install nodejs
pkg install python
pkg install git

# Check what you installed
node --version
python --version
git --version

# Start a local server for Web preview
python -m http.server 8000
npm run dev`,
          caption: 'Type commands exactly as shown; lines starting with `#` are comments.',
        },
        {
          kind: 'table',
          head: ['Command', 'What it does'],
          rows: [
            [
              '`pkg install <name|url|path>`',
              'Installs a repository package, an archive URL, or a local archive (`.zip`, `.tar.gz`, `.deb`) built for Kaody’s prefix.',
            ],
            ['`pkg reinstall <name>`', 'Downloads and repairs an installed package.'],
            ['`pkg remove <name>`', 'Removes a package installed from a repository.'],
            ['`pkg list`', 'Lists installed packages and helpers.'],
            ['`pkg search <text>`', 'Searches the repository index.'],
            ['`pkg update`', 'Refreshes the repository index.'],
            ['`pkg repo [url]`', 'Shows or changes the package repository.'],
            [
              '`pkg doctor [file]`',
              'Explains why a binary does not run. The `Packages` screen also has `Package Doctor`.',
            ],
            ['`pkg bootstrap`', 'Installs the Linux userland (about 40 MB) if it is missing.'],
          ],
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'layers',
              title: 'Sessions',
              text: 'One tab per shell (`+` for a new session, `Ctrl+Shift+N` from the palette). Closing a tab stops its shell, but child processes may keep running and the session cannot be recovered.',
            },
            {
              icon: 'keyboard',
              title: 'Keys & gestures',
              text: 'The extra keys bar above the keyboard has Esc, Ctrl, Tab, arrows and symbols; Ctrl and Alt stay pressed for one key. Pinch to change font size (7–32 sp), long-press for copy, select and search, and use the bottom bar for paste, search, interrupt (`Ctrl+C`) and new session.',
            },
            {
              icon: 'file',
              title: 'Links & files',
              text: 'Tap a URL to open it, or a file location such as `src/app.js:12` to open that line in the editor. Only readable text files inside the selected workspace open this way.',
            },
            {
              icon: 'terminal',
              title: 'History & display',
              text: 'History keeps 1,000–20,000 lines for new sessions (Settings → Terminix). Optional: volume keys scroll, haptic feedback, and experimental Bash highlighting for new Bash sessions.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'tip',
          title: 'Install once, then open a new session',
          text: 'A newly installed command only appears in new Terminix sessions. If `node` or `git` is “not found” right after installing it, open a new session with `+`.',
        },
        {
          kind: 'callout',
          variant: 'warn',
          title: 'Long jobs and the background',
          text: 'Keep Kaody open during long installs and builds. When a shell runs in the background, a notification appears (`Terminix running in the background`) with `Keep CPU awake` or `Allow CPU sleep`. Android can still stop the app to save battery.',
        },
        {
          kind: 'faq',
          items: [
            {
              q: 'Why does `pkg install nodejs git` only install Git?',
              a: 'The `pkg` script accepts a single package per call. Run `pkg install nodejs` and then `pkg install git` as two separate commands.',
            },
            {
              q: 'A command is “not found” after I installed it. What now?',
              a: 'Open a new Terminix session (`+`). If it still fails, run `pkg doctor` or `pkg doctor <command>` in a new session, and check that the Linux tools are installed.',
            },
            {
              q: 'Can I use the Packages screen instead of typing pkg?',
              a: 'Yes. `⋮` → `Packages` (or the command palette) lets you search and install with a button, shows installed status and runs `Package Doctor`. If it says `One-time setup needed`, tap `Set up Linux tools` first.',
            },
          ],
        },
      ],
    },

    /* ── 06 ─────────────────────────────────────────────────────────────── */
    {
      id: 'execution',
      short: 'Run & preview',
      eyebrow: 'Chapter 06',
      title: 'Run code and preview websites',
      lede: 'The Run button never runs anything silently: it shows the file, project or command first, asks you to confirm, then runs it in a new Terminix session. Web preview opens a running web server inside Kaody.',
      blocks: [
        {
          kind: 'p',
          text: 'Tap the green `▶` button to open the `Run` menu. It contains `Run current file`, `Run project`, `Project tasks`, `Web preview`, `Coding agent`, `Return to agent session`, `Open files changed on disk` and `Project overview`. The same actions are in the command palette.',
        },
        {
          kind: 'steps',
          items: [
            {
              title: 'Open the file you want to run',
              text: '`Run current file` saves the active edit buffer first; other unsaved files stay unsaved.',
            },
            {
              title: 'Choose Run current file',
              text: 'Tap `▶` → `Run current file`. Kaody shows the file and the exact command it will use.',
            },
            {
              title: 'Confirm and watch the output',
              text: 'Check the command, then tap `Run in Terminix`. Output appears in a new Terminix session. If there is no single-file runner for that language, Kaody tells you to use Terminix or `Run project` instead.',
            },
            {
              title: 'Stop the program',
              text: 'Use `Ctrl+C` in Terminix or the interrupt button. `Ctrl+C` asks the program to stop, but child processes it started may keep running.',
            },
          ],
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'file',
              title: 'Project files',
              text: '`Run project` looks at the project root for a `run.sh` script, `Cargo.toml` (Cargo run) or scripts in `package.json`. If none exist, use Terminix for other commands.',
            },
            {
              icon: 'package',
              title: 'Project tasks',
              text: '`Project tasks` stores your own named shell commands per project. They are private but unencrypted, so never store passwords or tokens in them. Every task is shown for review before running.',
            },
            {
              icon: 'search',
              title: 'Project overview',
              text: '`Project overview` shows detected project markers, tools found or missing, run options and shortcuts to Git, diagnostics and checks.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'warn',
          title: 'Running code is never risk-free',
          text: 'Only run code you trust. Programs and build scripts can change files and use the network. Project runs use saved files only; no editor tab is saved automatically. `Ctrl+C` may not stop every child process.',
        },
        {
          kind: 'steps',
          items: [
            {
              title: 'Start your server in Terminix',
              text: 'Run for example `python -m http.server 8000` or `npm run dev`, and keep it running in its session.',
            },
            {
              title: 'Open Web preview',
              text: 'Tap `▶` → `Web preview`, then enter the address printed by the server, such as `http://localhost:8000` or `http://localhost:5173`.',
            },
            {
              title: 'Use the preview toolbar',
              text: 'Back, forward, reload, the address bar (`Go to address`), phone/desktop view, rotation lock, `Open in browser` and full screen.',
            },
            {
              title: 'Switch views carefully',
              text: 'Changing between phone and desktop view reloads the page and may discard form changes, so Kaody asks first. In full screen, press Back to show the controls again.',
            },
            {
              title: 'Preview from another device',
              text: 'Use the phone’s Wi-Fi IP address instead of `localhost`. `localhost` always means this phone.',
            },
          ],
        },
        {
          kind: 'list',
          variant: 'check',
          items: [
            'Kaody never starts the server for you; the address must be served by something you launched.',
            'Only HTTP and HTTPS addresses work, without credentials in the URL.',
            'HTTP is not encrypted. Avoid entering secrets on pages you preview over plain HTTP.',
            'If a page will not load, check that the server is still running, that the address and port are right, and that network devices are reachable.',
          ],
        },
        {
          kind: 'faq',
          items: [
            {
              q: 'Why does Run project say no run options were found?',
              a: 'It only looks at the project root for `run.sh`, `Cargo.toml` or usable `package.json` scripts, and reads saved files only. Save everything, check you are in the right project, or run the command manually in Terminix.',
            },
            {
              q: 'Can I save a command and run it from the Run menu?',
              a: 'Yes — `Project tasks` saves per-project commands. Add a name and a single-line shell command, review the command dialog each time, and confirm to run it in Terminix.',
            },
            {
              q: 'My preview cannot reach the dev server.',
              a: 'Confirm the server is running in Terminix and prints an address. Use `http://localhost:<port>` for a server on this phone; for a server on another device use its IP address. Only HTTP and HTTPS work.',
            },
          ],
        },
      ],
    },

    /* ── 07 ─────────────────────────────────────────────────────────────── */
    {
      id: 'git',
      short: 'Git',
      eyebrow: 'Chapter 07',
      title: 'Git: clone, commit, push and pull',
      lede: 'Kaody includes a careful Git interface on top of real Git. Start with Linux tools and Git installed, connect your account once, then clone, stage, commit, push and pull from the app.',
      figures: [
        {
          src: '/images/screenshots/git.jpeg',
          alt: 'Git accounts screen in Kaody showing Connect GitHub and the SSH setup steps',
          caption: '`Git accounts` (Settings → Source Control) connects GitHub in a few taps.',
        },
      ],
      blocks: [
        {
          kind: 'list',
          variant: 'dot',
          items: [
            'Install the Linux tools (about 40 MB) and Git: open Terminix and run `pkg install git`.',
            'Have internet access the first time, so Kaody can install SSH and create your key.',
            'Open `Source Control` from the drawer or command palette, or open `Settings → Source Control → Git accounts`.',
          ],
        },
        {
          kind: 'steps',
          items: [
            {
              title: 'Start Connect GitHub',
              text: 'Open `Git accounts` (Settings → Source Control, or `Git: Connect account` in the palette) and tap `Connect GitHub`.',
            },
            {
              title: 'Copy the short code',
              text: 'Kaody shows `Code: XXXX-XXXX`. Tap `Copy & open GitHub`; the browser opens github.com with the code ready to paste.',
            },
            {
              title: 'Authorize on GitHub',
              text: 'Paste the code on GitHub and approve access, then come back to Kaody. If the code expires, start again to get a new one.',
            },
            {
              title: 'Watch the setup steps',
              text: '`Installing SSH…`, `Generating key…`, `Adding key to GitHub…`, `Setting name & email…`, `Testing connection…`.',
            },
            {
              title: 'Check the result',
              text: 'When it succeeds you see `✅ Connected as @your-name`.',
            },
            {
              title: 'Choose your commit identity',
              text: 'If Git already had a name and email, Kaody asks `Use your GitHub name for commits?`: choose `Use GitHub’s` or `Keep current`.',
            },
            {
              title: 'Use SSH for your repositories',
              text: 'The key is now on the phone. If a repository still uses an HTTPS link, switch its origin to SSH (`Switch this repo to SSH`, or `git remote set-url` in Terminix).',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'tip',
          title: 'GitLab, Gitea, Codeberg and other servers',
          text: 'Tap `Set up another server`, enter the server name (for example `gitlab.com`) and your SSH user, then copy or share the public key and paste it into the server’s SSH key settings. Tap `Test connection` to check. Kaody reports a clear result: connected, key missing, offline, host key mismatch (possible interception — nothing was sent), SSH not installed, or connection refused.',
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'key',
              title: 'GitHub wants a token on HTTPS',
              text: 'GitHub rejects account passwords over HTTPS. Create a personal access token on GitHub and use it as the password when Git asks in Terminix.',
            },
            {
              icon: 'lock',
              title: 'Temporary credential cache',
              text: '`Git authentication` can enable Git’s credential cache for one repository. After you authenticate once in Terminix, Git can reuse it for up to 8 hours (it may end sooner and is lost on restart). Kaody never stores your token.',
            },
            {
              icon: 'shield',
              title: 'What Kaody keeps',
              text: 'Your SSH private key never leaves the phone. GitHub access is stored encrypted and only used to add or remove Kaody’s key. `Disconnect` removes the key from GitHub; the key file stays on the phone.',
            },
          ],
        },
        {
          kind: 'steps',
          items: [
            {
              title: 'Start a clone',
              text: 'From the project chooser or project grid tap `Clone repository`. If Git is missing, Kaody asks you to install it first.',
            },
            {
              title: 'Paste the HTTPS link',
              text: 'For example `https://github.com/owner/project`. Do not include a username, password, token, query or fragment.',
            },
            {
              title: 'Set advanced options if needed',
              text: 'Under `Advanced options`, pick a branch or tag (`Browse branches` lists the first 100) and, for private HTTPS repositories, `Use existing temporary Git credential cache` after authenticating once in Terminix.',
            },
            {
              title: 'Clone and wait',
              text: 'Tap `Clone` and keep Kaody open; you can hide the window and come back from `Clone repository`.',
            },
            {
              title: 'Open the project',
              text: 'When it finishes, tap `Open project`. Only open and run code you trust. The dialog explains common errors: space, certificate, network, access or authentication, and timeout (a partial folder may remain).',
            },
          ],
        },
        {
          kind: 'table',
          head: ['Action', 'What it does', 'Limits to know'],
          rows: [
            [
              '`Changes` / `History`',
              'Lists changed files and commit history for the active repository.',
              'Git uses saved files; unsaved editor changes are not shown or staged.',
            ],
            [
              '`Stage` / `Unstage`',
              '`Stage` is `git add` for a saved file; `Unstage` takes it out of the index.',
              'Staging replaces any earlier staged snapshot of that file.',
            ],
            [
              '`Commit…`',
              'Commits the staged index with your message. Hooks and signing run as configured.',
              'Only staged files are committed, a message is required, and Kaody reports `Commit created · no push requested`.',
            ],
            [
              '`Push…`',
              'Pushes the current commit and its history to the tracked remote branch.',
              'No force push, tags, submodules or fetch; the server can refuse non-fast-forward updates.',
            ],
            [
              '`Pull…`',
              'Checks the upstream (fetch only), then fast-forwards your branch.',
              'Fast-forward only: no merge, rebase, stash or submodule update. Close affected tabs first; up to 30 incoming commits are listed.',
            ],
            [
              '`Discard…`',
              'Restores a file to its staged version.',
              'Permanently deletes unstaged changes — read the confirmation carefully.',
            ],
            [
              'Branches',
              'Creates or switches local branches when the working tree is clean.',
              'Close repository tabs first; untracked changes block switching; conflicts and submodules are handled in Terminix.',
            ],
          ],
        },
        {
          kind: 'callout',
          variant: 'warn',
          title: 'The trust prompt',
          text: 'The first time you open Source Control for a repository, Kaody asks `Trust this Git repository?` — Git reads repository configuration, and filters or hooks can run code. Choose `Trust & open`; remembered trust also covers later changes to that repository’s Git configuration. Review or remove trusted repositories in `Settings → Source Control → Trusted repositories`.',
        },
        {
          kind: 'faq',
          items: [
            {
              q: 'My push asks for a password or fails.',
              a: 'Use an SSH-connected account, or a personal access token over HTTPS. If the server refuses the push, pull first: the remote branch has commits you do not have. Kaody never force-pushes; resolve diverged branches in Terminix.',
            },
            {
              q: 'Why is my latest edit missing from the commit?',
              a: 'Save the file first, then tap `Stage` again. Git only commits the staged snapshot: unstaged files and unsaved buffers are not included.',
            },
            {
              q: 'Can Kaody resolve conflicts or update submodules?',
              a: 'Not in the Source Control window. Kaody refuses to overwrite conflicts or submodule changes; finish those operations in Terminix and refresh.',
            },
          ],
        },
      ],
    },

    /* ── 08 ─────────────────────────────────────────────────────────────── */
    {
      id: 'agents',
      short: 'AI agents',
      eyebrow: 'Chapter 08',
      title: 'AI coding agents inside your project',
      lede: 'Kaody runs free terminal AI agents right in a Terminix session. OpenCode installs in one tap; Kilo Code and Cline set up a full Debian environment automatically. Claude Code is announced as coming soon.',
      blocks: [
        {
          kind: 'p',
          text: 'Open `Coding agents` from the `▶` menu or the command palette. Each card shows its status: `Not installed`, `Installing… N%`, `Ready`, `Update available`, `Not available on this device` or `Needs Linux tools`. Buttons adapt to the state: `Install`, `Open`, `Update`, `Uninstall`, `Open in current project`, `Open in another folder…`, `Models and privacy`.',
        },
        {
          kind: 'steps',
          items: [
            {
              title: 'Prepare the tools',
              text: 'Install the Linux tools first (about 40 MB). OpenCode also needs a 64-bit ARM (arm64) phone running Android 9 or newer.',
            },
            {
              title: 'Download OpenCode',
              text: 'Open `Coding agents` → `Coding agent` and tap `Download OpenCode`. It is an optional download of about 81 MB; Kaody verifies a pinned SHA-256 and extracts it into its own app-private folder. No install script runs.',
            },
            {
              title: 'Save your open files',
              text: 'The agent sees files on disk, not unsaved editor buffers.',
            },
            {
              title: 'Start the agent',
              text: 'Tap `Start agent` and choose the project folder. The agent cannot use your entire `Kaody home` or shared storage as its project, because they may contain unrelated files.',
            },
            {
              title: 'Pick a model',
              text: 'In the new Terminix session, OpenCode opens. Use `/models` to choose an available free model, or `/connect` to add your own provider. Kaody requests “Big Pickle” by default, but OpenCode may use a saved model — always check the selected model and its price before sending a request.',
            },
            {
              title: 'Work and come back',
              text: 'Ask for changes in plain language and review each file edit and command. When OpenCode exits, the session shows your choices: `Enter: restart · s + Enter: shell in project · q + Enter: close`. Return later with `Return to agent session` in the `▶` menu or palette.',
            },
          ],
        },
        {
          kind: 'table',
          head: ['Agent', 'Where it runs', 'Size and requirements', 'Good to know'],
          rows: [
            [
              '`OpenCode`',
              'Kaody Linux tools + a Terminix session',
              'About 81 MB download; arm64 + Android 9+; some free space',
              'Built in; free models via `/models`; community build; `Uninstall` keeps its settings in your home folder.',
            ],
            [
              '`Kilo Code`',
              'A small Debian Linux environment (proot-distro) + Node.js 22',
              'Several hundred MB download, over 1 GB on disk; arm64 + Android 9+; exact estimate shown before install',
              'One tap installs Linux tools, proot-distro, Debian, curl/git/ripgrep, Node.js 22 and the agent; 500+ models.',
            ],
            [
              '`Cline`',
              'Same Debian Linux environment + Node.js 22',
              'Same steps as Kilo Code, with a smaller agent download',
              'Autonomous agent that edits files and runs commands.',
            ],
            [
              '`Claude Code`',
              '—',
              'Coming soon',
              'Anthropic’s terminal agent is listed as `Coming soon`.',
            ],
          ],
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'download',
              title: 'The install is long — stay close',
              text: 'Kaody checks compatibility and free space first (with a safety margin), recommends Wi-Fi, shows a notification and asks for storage access at the end so the agent can reach your projects. Keep Kaody open or in the background until it finishes. If it fails, `Retry` resumes from the last completed step.',
            },
            {
              icon: 'refresh',
              title: 'Update the agent or Linux',
              text: '`Update agent` installs the latest version from npm; `Update Linux` runs `apt upgrade` in Debian and can download a lot of data. `Disk usage` shows how much space Debian uses.',
            },
            {
              icon: 'terminal',
              title: 'Open a Debian shell',
              text: '`Open Debian shell` opens a Terminix session inside Debian for manual commands. Projects live outside Debian and are not touched by its updates.',
            },
            {
              icon: 'x',
              title: 'Remove the Linux environment',
              text: '`Remove Linux environment` deletes Debian, Node.js and the Kilo/Cline agents and frees the space shown in the dialog. Your projects are untouched.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'warn',
          title: 'Privacy and control',
          text: 'An agent can read and send your project content to the model provider you choose, edit files and run shell commands. It is not a sandbox. Kaody asks approval for edits and shell commands by default, but OpenCode settings, agents, extensions or saved permissions can change that. Review every action. Free cloud models need internet, can have limits and may change, and free models may retain or use data for training. On paid accounts, other models or background tasks can cost money. Provider credentials stay in OpenCode’s own private files; Kaody does not store them.',
        },
        {
          kind: 'faq',
          items: [
            {
              q: 'Which model is being used, and is it free?',
              a: 'Check inside the agent: in OpenCode use `/models`. Kaody requests “Big Pickle” by default, but OpenCode may use a saved or agent-specific model. Confirm the selected model and price before sending a request; on a paid account, background tasks or other models can cost money.',
            },
            {
              q: 'The agent is “Not available on this device”. Why?',
              a: 'OpenCode, Kilo Code and Cline need an arm64 phone and Android 9 or newer, and they need the Linux tools. Free some space or use another device if yours does not match.',
            },
            {
              q: 'Does uninstalling an agent delete its settings?',
              a: 'No. Removing an agent keeps its settings in your home folder. Removing the whole Linux environment deletes Debian and everything installed inside it, but not your projects.',
            },
          ],
        },
      ],
    },

    /* ── 09 ─────────────────────────────────────────────────────────────── */
    {
      id: 'reglages',
      short: 'Settings',
      eyebrow: 'Chapter 09',
      title: 'Settings, themes and storage',
      lede: 'Settings is a single scrollable screen, opened from `⋮` → `Settings` or the command palette. This chapter maps every section and shows how to see what uses your storage.',
      figures: [
        {
          src: '/images/screenshots/theme.jpeg',
          alt: 'Theme gallery with several colour themes shown as preview cards',
          caption: 'The `Theme` gallery previews every theme before you apply it.',
        },
      ],
      blocks: [
        {
          kind: 'table',
          head: ['Section', 'What you can change'],
          rows: [
            [
              '`LANGUAGE & HELP`',
              '`Language` (System default, English, Français). Changing the language recreates the screen and asks you to save open files first. `Quick start` shows the in-app five-point guide.',
            ],
            [
              '`APPEARANCE`',
              '`Theme` gallery (tap to browse), `Coding font` for the editor and Terminix (14 monospace fonts), `Editor font size` (9–26 sp), `Pinch to zoom editor`, `Unsaved edit recovery` (unencrypted private snapshots; existing copies stay if disabled), `Line numbers`, `Word wrap`, `Minimap`, `Indent width` (2–8 spaces), `Auto-indent`, `Auto-check syntax`, `Code suggestions`, `Autocomplete brackets`.',
            ],
            [
              '`SOURCE CONTROL`',
              '`Git accounts`, `Trusted repositories` (review or remove remembered trust), `Git authentication`.',
            ],
            [
              '`TERMINIX`',
              '`Terminix font size` (7–32 sp), `Scrollback` (1,000–20,000 lines, applies to new sessions), `Bash command highlighting` (experimental, new Bash sessions; uses bundled ble.sh), `Extra keys bar`, `Volume keys scroll`, `Haptic feedback`.',
            ],
            [
              '`SHELL & RUNTIME`',
              '`Active runtime`, `Import a .zip / .tar.gz prefix (bin, lib, …) or a static shell binary`, `Custom shell path`, `Keep screen awake`, `Reset runtime` (removes the installed prefix and returns to the Android shell; your files are kept).',
            ],
            [
              '`ABOUT`',
              'App `Version`, `Licences & third-party notices`, `Terms of use`, `Support Kaody` (optional donations), `Reset settings` (editor, Terminix, appearance and shell settings return to defaults; workspace and installation are kept).',
            ],
          ],
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'storage',
              title: 'See where space goes',
              text: 'Open `Storage manager` from the command palette. It shows free space for the app and for the current project volume, then estimates each category: current project, `Kaody home`, up to five recent projects, Linux tools and packages, OpenCode executable, app cache, Terminix temporary files and app download copies.',
            },
            {
              icon: 'info',
              title: 'Read the numbers correctly',
              text: 'Sizes are logical estimates, not allocated disk blocks. Categories overlap, so do not add them up. Symlinks are not followed, and very large or inaccessible folders may be partial. Running tools may be using temporary files.',
            },
            {
              icon: 'warn',
              title: 'One safe cleanup',
              text: 'The only deletion offered is `Review old download cleanup`: unchanged, app-named download copies at least seven days old that were present at startup. Projects, installed tools, templates and temp files are never touched. Downloads can be fetched again; close external tools first.',
            },
            {
              icon: 'search',
              title: 'Read-only cache inspection',
              text: '`Inspect common caches and project dependencies` lists npm, pip and Gradle caches, the home cache, and for the current project `node_modules`, `target` and `.venv`. Nothing is deleted; check the tool before clearing anything manually.',
            },
          ],
        },
        {
          kind: 'p',
          text: '`Recovery & diagnostics` (from `⋮`) lists local unsaved-edit snapshots and any crash report. Nothing is uploaded automatically. `Unsaved edit recovery` is on by default; snapshots are private but not encrypted, so save files regularly and do not rely on them as a backup.',
        },
        {
          kind: 'callout',
          variant: 'tip',
          title: 'Tune these first',
          text: 'Try `Editor font size` plus pinch-to-zoom, turn on `Extra keys bar` for Esc/Ctrl/Tab, raise `Scrollback` before long build logs, and pick a `Coding font` and `Theme` you like. Changes apply immediately.',
        },
        {
          kind: 'faq',
          items: [
            {
              q: 'Will resetting settings delete my files or tools?',
              a: 'No. `Reset settings` only restores editor, Terminix, appearance and shell defaults. `Reset runtime` removes the installed Linux prefix and keeps your workspace files.',
            },
            {
              q: 'Does changing the language lose my work?',
              a: 'The screen is recreated, so Kaody asks you to save open files first. Save them before confirming, or cancel and save.',
            },
            {
              q: 'Is the storage manager safe to use?',
              a: 'Yes. It never deletes anything automatically; the one cleanup action lists eligible old download copies and asks for confirmation. Cache inspection is read-only.',
            },
          ],
        },
      ],
    },

    /* ── 10 ─────────────────────────────────────────────────────────────── */
    {
      id: 'securite',
      short: 'Security & privacy',
      eyebrow: 'Chapter 10',
      title: 'Privacy, permissions and verifying the APK',
      lede: 'Kaody is proprietary, free, and built to keep your code on your phone. This chapter lists what the app asks for, what it never does, and how to check that the APK you installed is the real one.',
      blocks: [
        {
          kind: 'p',
          text: 'Kaody has no account, no ads, no third-party trackers and no telemetry. Your files stay on the device. Network access happens only when you install packages, use Git, open web previews or talk to an AI provider you chose. On the website, page views are counted with cookieless Vercel Analytics, and download clicks store only the button source, version and time in Supabase — never an account or IP address.',
        },
        {
          kind: 'table',
          head: ['Permission', 'Why Kaody needs it'],
          rows: [
            [
              '`INTERNET`',
              'Download Linux tools and packages, clone/push/pull Git, reach AI providers and load Web previews.',
            ],
            ['`ACCESS_NETWORK_STATE`', 'Know whether a connection exists so errors are clear.'],
            [
              '`FOREGROUND_SERVICE` / `FOREGROUND_SERVICE_DATA_SYNC`',
              'Keep Terminix sessions and downloads running with a visible `Terminix running in the background` notification.',
            ],
            [
              '`POST_NOTIFICATIONS`',
              'Show that background notification and its `Keep CPU awake` / `Allow CPU sleep` actions.',
            ],
            ['`WAKE_LOCK`', 'Keep the CPU awake while a shell is running, only when you choose it.'],
            ['`VIBRATE`', 'Optional haptic feedback on key taps.'],
            [
              '`READ_EXTERNAL_STORAGE` / `WRITE_EXTERNAL_STORAGE`',
              'Read and edit projects you choose in `Device storage` (`/storage/emulated/0`).',
            ],
          ],
        },
        {
          kind: 'list',
          variant: 'cross',
          items: [
            'No account, sign-up or cloud sync of your files.',
            'No ads, advertising IDs, trackers or telemetry.',
            'No location, contacts, camera, microphone or SMS access.',
            'No automatic upload of crash reports or unsaved snapshots.',
            'No in-app self-update and no request to install other apps: you allow installs in your browser, not in Kaody.',
          ],
        },
        {
          kind: 'code',
          title: 'Verify your APK',
          code: `# 1. Checksum of the downloaded APK
sha256sum {{apk}}

# Expected SHA-256 for Kaody {{version}}
{{sha256}}

# 2. Signing certificate (Android build-tools)
apksigner verify --print-certs {{apk}}

# Expected certificate SHA-256 (CN=Kaody, O=Powscrate)
{{cert}}`,
          caption:
            'The same values are published in the [Security & trust section](/#security), next to the sidecar file `{{apk}}.sha256` and the [VirusTotal report]({{virusTotal}}).',
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'download',
              title: 'Download only from this site',
              text: 'A modified APK cannot keep the same signature, so verification catches tampering. Install updates from the same place.',
            },
            {
              icon: 'shield',
              title: 'Review trusted repositories',
              text: 'Trusted repos can run Git filters and hooks. Remove trust you no longer need in `Settings → Source Control → Trusted repositories`.',
            },
            {
              icon: 'key',
              title: 'Protect your keys',
              text: 'Your SSH private key stays on the phone; GitHub access is stored encrypted and only used to add or remove the key. Disconnect an account you no longer use.',
            },
            {
              icon: 'agent',
              title: 'Stay alert with agents',
              text: 'Agents can read your project and send parts of it to a model provider, edit files and run commands. Use them only in projects you trust, and review their actions.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'info',
          title: 'Questions or security reports',
          text: 'Write to [{{contact}}](mailto:{{contact}}). Include the app version (Settings → About) and, for a security concern, as much detail as you can share safely.',
        },
      ],
    },

    /* ── 11 ─────────────────────────────────────────────────────────────── */
    {
      id: 'mises-a-jour',
      short: 'Updates & help',
      eyebrow: 'Chapter 11',
      title: 'Updates, backups and troubleshooting',
      lede: 'How to update Kaody without losing anything, how to protect your work, and what to try when something refuses to run.',
      blocks: [
        {
          kind: 'steps',
          items: [
            {
              title: 'Download the newer APK',
              text: 'Get the latest APK from this site. There is no in-app updater.',
            },
            {
              title: 'Install it over the existing app',
              text: 'Because the signing key is the same, Android keeps your projects, settings and installed tools. Do not uninstall the old app first.',
            },
            {
              title: 'Update what lives outside the APK',
              text: 'When you want to: `pkg update` for packages, `Update agent` / `Update Linux` for Kilo Code and Cline, and `Git accounts` if a key needs attention.',
            },
          ],
        },
        {
          kind: 'list',
          variant: 'check',
          items: [
            'Keep real projects in `Device storage` and/or push them to a Git remote.',
            'Remember what is removed when you uninstall Kaody or clear app data: `Kaody home`, Kaody recovery, saved settings, Linux tools, installed agents and project tasks.',
            'Do not store passwords or tokens in `Project tasks`; they live in private but unencrypted storage.',
            'Copy anything precious out of the phone from time to time — a Git remote is the easiest backup.',
          ],
        },
        {
          kind: 'faq',
          items: [
            {
              q: 'Terminix says “Runtime not installed” or pkg install fails',
              a: 'Install the Linux tools: tap `Install runtime` in Terminix, or run `pkg bootstrap` in a session. Check your connection and free space, then open a new session.',
            },
            {
              q: 'A command is “not found” after installing it',
              a: 'Open a new Terminix session with `+`. Then run `pkg doctor` or `pkg doctor <command>` to see why a binary cannot start.',
            },
            {
              q: 'pkg install nodejs git only installs one thing',
              a: 'Use one package per command: `pkg install nodejs`, then `pkg install git`.',
            },
            {
              q: 'Syntax check, Cargo check or JS/TS does nothing',
              a: 'These features use saved files and installed tools, and Rust/JS checks need project trust. Save the file, install the needed tools, and open the Problems panel to see `Check status & details`. JSX is not supported by the syntax checker; use the JS/TS server instead.',
            },
            {
              q: 'Push or pull fails in Source Control',
              a: 'Connect an SSH account or use a token over HTTPS. If the server refuses a push, pull first (fast-forward only); if branches have diverged, resolve them in Terminix. Save and close affected tabs before a pull, and remember Kaody never force-pushes.',
            },
            {
              q: 'Web preview says “Could not load this page”',
              a: 'Make sure the dev server is still running in Terminix, check the address and port, and remember `localhost` means this phone. Only HTTP and HTTPS are allowed. For another device use its IP address.',
            },
            {
              q: 'A coding agent will not install or start',
              a: 'Check the phone is arm64 and runs Android 9 or newer, install the Linux tools, free some space, and keep Kaody open during the install. If a download fails, retry resumes from the last completed step.',
            },
            {
              q: 'Storage is almost full',
              a: 'Open `Storage manager` from the command palette: review old download copies, inspect caches read-only, or remove an unused Linux agent environment (`Remove Linux environment` keeps your projects). `Reset runtime` removes only the installed Linux prefix.',
            },
            {
              q: 'Long builds stop when I switch apps',
              a: 'Android can stop background work. Keep Kaody open for long jobs, use the notification’s `Keep CPU awake` action, and disable battery optimisation for Kaody in Android settings if your device allows it.',
            },
            {
              q: 'I closed a file without saving',
              a: 'Open `⋮` → `Recovery & diagnostics` (or `Recover edits`) to look for a local unsaved snapshot. If `Unsaved edit recovery` was off, no snapshot exists. Snapshots are not a backup.',
            },
            {
              q: 'I need to change the language of the app',
              a: 'Settings → `Language`: choose System default, English or Français. Save open files first because the screen is recreated.',
            },
          ],
        },
        {
          kind: 'callout',
          variant: 'info',
          title: 'Still stuck?',
          text: 'Email [{{contact}}](mailto:{{contact}}) with your app version (Settings → About), your phone model and Android version, what you tried, and the exact message you saw. Never send passwords or private keys.',
        },
      ],
    },

    /* ── 12 ─────────────────────────────────────────────────────────────── */
    {
      id: 'memo',
      short: 'Cheat sheet',
      eyebrow: 'Chapter 12',
      title: 'One-page cheat sheet',
      lede: 'The shortcuts, commands and locations worth keeping under your thumb. Bookmark this page and come back to it often.',
      blocks: [
        {
          kind: 'keys',
          items: [
            { keys: 'Ctrl+S', label: 'Save file' },
            { keys: 'Ctrl+F', label: 'Find in file' },
            { keys: 'Ctrl+G', label: 'Go to line' },
            { keys: 'Ctrl+/', label: 'Comment / uncomment' },
            { keys: 'Ctrl+Z', label: 'Undo' },
            { keys: 'Ctrl+Shift+Z / Ctrl+Y', label: 'Redo' },
            { keys: 'Ctrl+D', label: 'Duplicate line' },
            { keys: 'Tab / Shift+Tab', label: 'Indent / outdent' },
            { keys: 'Ctrl+P', label: 'Quick open file' },
            { keys: 'Ctrl+Shift+P', label: 'Command palette' },
            { keys: 'Ctrl+K', label: 'Shortcuts sheet' },
            { keys: 'Ctrl+E', label: 'Editor / terminal' },
            { keys: 'Ctrl+R', label: 'Run current file' },
            { keys: 'Ctrl+N', label: 'New file' },
            { keys: 'Ctrl+Shift+S', label: 'Save all' },
            { keys: 'Ctrl+Shift+F', label: 'Find in project' },
            { keys: 'Ctrl+Shift+M', label: 'Problems' },
            { keys: 'Ctrl+Shift+O', label: 'Outline' },
            { keys: 'Ctrl+Shift+N', label: 'New Terminix session' },
            { keys: 'Ctrl+Shift+E', label: 'Focus editor' },
            { keys: 'Ctrl+Shift+T', label: 'Focus terminal' },
            { keys: 'Ctrl+Alt+L', label: 'Cycle layout' },
            { keys: 'Alt+Enter', label: 'Suggest code' },
          ],
        },
        {
          kind: 'code',
          title: 'Command cheat sheet',
          code: `# Navigation
pwd
ls -la
cd project

# Packages (one per command)
pkg update
pkg search python
pkg install python
pkg install nodejs
pkg install git
pkg list
pkg doctor

# Run things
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
git remote set-url origin git@github.com:user/repo.git`,
        },
        {
          kind: 'table',
          head: ['I want to…', 'Where to go'],
          rows: [
            ['Run a file, a project, a preview or an agent', 'Green `▶` menu (top bar), or the command palette.'],
            ['Find any action', '`Ctrl+Shift+P` or the palette icon.'],
            ['Open a file quickly', '`Ctrl+P` or `☰` → `Files`.'],
            ['Switch project', 'Folder button at the top of the drawer.'],
            ['Save / save all', '`Ctrl+S` / `Ctrl+Shift+S`.'],
            ['Git changes and history', 'Drawer → `Source Control`, or palette → `Source control`.'],
            [
              'Themes, packages, settings, storage',
              '`⋮` menu, or the palette (`Change theme`, `Packages`, `Settings`, `Storage manager`).',
            ],
            ['Shortcut sheet', '`Ctrl+K`.'],
            ['Help and recovery', 'Settings → `Quick start`; `⋮` → `Recovery & diagnostics`; this guide.'],
          ],
        },
        {
          kind: 'cards',
          items: [
            {
              icon: 'help',
              title: 'In-app quick start',
              text: 'Settings → `Quick start` shows the five-point reminder anywhere in the app.',
            },
            {
              icon: 'mail',
              title: 'Ask a question',
              text: 'Write to [{{contact}}](mailto:{{contact}}) — feedback and bug reports are welcome in English or French.',
            },
            {
              icon: 'shield',
              title: 'Check the security page',
              text: 'The [Security & trust section](/#security) lists the SHA-256, signing certificate and VirusTotal report.',
            },
          ],
        },
        {
          kind: 'p',
          text: 'You now know the whole loop: create a project, edit and save, install tools once, run or preview your code, commit and push, and bring in an AI agent when it helps. Everything else is one command palette away.',
        },
      ],
    },
  ],

  cta: {
    eyebrow: 'Ready when you are',
    title: 'Install Kaody and try it yourself',
    sub: 'Free, no account, {{fileSize}}. Install the APK, follow the quick start, and keep this guide open on your phone while you learn.',
  },
};
