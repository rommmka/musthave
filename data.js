// Single source of truth for the app list.
// free: true = free or has a significant free tier.
// Links last checked: 2026-12-02.
window.APPS = [
  {
    name: "Zen Browser", category: "Browser", logo: "zen.png", url: "https://zen-browser.app/", free: true,
    description: "Open-source, Firefox-based browser with vertical tabs, workspaces and split view — calm, fast and private.",
    alternatives: [
      { name: "Safari", builtin: true, free: true, note: "Apple's default browser, fastest and most battery-friendly on macOS." },
      { name: "Google Chrome", url: "https://www.google.com/chrome/", free: true, note: "Popular, fast browser with a vast extension library." },
      { name: "Mozilla Firefox", url: "https://www.firefox.com/", free: true, note: "Open-source browser focused on privacy and customization." },
      { name: "Brave Browser", url: "https://brave.com/download/", free: true, note: "Privacy-focused Chromium browser with built-in ad blocker." },
      { name: "Orion Browser", url: "https://kagi.com/orion/", free: true, note: "Native WebKit browser by Kagi that supports Chrome and Firefox extensions." },
      { name: "Arc Browser", url: "https://arc.net/", free: true, note: "Pioneered the sidebar-tabs layout; still works but no longer gets new features." },
      { name: "Dia", url: "https://www.diabrowser.com/", free: true, note: "AI-first browser from the team behind Arc." }
    ]
  },
  {
    name: "Raycast", category: "Launcher", logo: "raycast.png", url: "https://www.raycast.com/", free: true,
    description: "An extendable launcher with clipboard history, window management, snippets and hundreds of extensions.",
    alternatives: [
      { name: "Spotlight", builtin: true, free: true, note: "macOS's built-in launcher — much more capable since macOS Tahoe." },
      { name: "Alfred", url: "https://www.alfredapp.com/", free: true, note: "Powerful launcher with workflows; Powerpack is paid." },
      { name: "Sol", url: "https://sol.ospfranco.com/", free: true, note: "Fast, open-source launcher with minimal configuration." },
      { name: "LaunchBar", url: "https://obdev.at/products/launchbar/index.html", free: false, note: "Long-standing launcher with deep system integration (paid)." },
      { name: "Quicksilver", url: "https://qsapp.com/", free: true, note: "Classic open-source launcher, still maintained." }
    ]
  },
  {
    name: "Rectangle", category: "Windows", logo: "rectangle.png", url: "https://rectangleapp.com/", free: true,
    description: "Snap windows to halves, thirds and corners with keyboard shortcuts or by dragging (Pro is paid).",
    alternatives: [
      { name: "Window tiling", builtin: true, free: true, note: "Built into macOS since Sequoia: drag to edges or use Window ▸ Move & Resize." },
      { name: "Loop", url: "https://github.com/MrKai77/Loop", free: true, note: "Open-source window manager driven by a radial menu." },
      { name: "AeroSpace", url: "https://github.com/nikitabobko/AeroSpace", free: true, note: "i3-style tiling window manager for keyboard power users." },
      { name: "Magnet", url: "https://magnet.crowdcafe.com/", free: false, note: "Simple, popular window snapping (paid)." },
      { name: "Moom", url: "https://manytricks.com/moom/", free: false, note: "Flexible window layouts and saved arrangements (paid)." }
    ]
  },
  {
    name: "Maccy", category: "Clipboard", logo: "maccy.png", url: "https://maccy.app/", free: true,
    description: "A lightweight, keyboard-first clipboard manager. Free from GitHub or Homebrew, paid on the App Store.",
    alternatives: [
      { name: "Paste", url: "https://pasteapp.io/", free: false, note: "Feature-rich clipboard manager with iCloud sync (subscription)." },
      { name: "Pastebot", url: "https://tapbots.com/pastebot/", free: false, note: "Polished clipboard manager with filters and sequential paste (paid)." },
      { name: "Clipy", url: "https://clipy-app.com/", free: true, note: "Open-source clipboard extension with snippet support." },
      { name: "Flycut", url: "https://github.com/TermiT/Flycut", free: true, note: "Simple open-source clipboard manager for developers." },
      { name: "CopyClip", url: "https://apps.apple.com/us/app/copyclip-clipboard-history/id595191960", free: true, note: "Simple clipboard history in the menu bar, from the App Store." }
    ]
  },
  {
    name: "The Unarchiver", category: "Archives", logo: "unarchiver.png", url: "https://theunarchiver.com/", free: true,
    description: "Opens almost any archive format: RAR, 7z, tar, ISO and many more.",
    alternatives: [
      { name: "Keka", url: "https://www.keka.io/en/download", free: true, note: "Archiver that can also create 7z, zip and other archives (free download, paid on App Store)." },
      { name: "Archive Utility", builtin: true, free: true, note: "macOS's built-in tool for zip and other common formats." },
      { name: "PeaZip", url: "https://peazip.github.io/", free: true, note: "Open-source archiver supporting 200+ formats." },
      { name: "BetterZip", url: "https://macitbetter.com/", free: false, note: "Archive manager with preview, editing and encryption (paid)." },
      { name: "Archiver", url: "https://archiverapp.com/", free: false, note: "Friendly archiver that can split, convert and preview archives (paid)." }
    ]
  },
  {
    name: "HandBrake", category: "Video", logo: "handbrake.png", url: "https://handbrake.fr/downloads.php", free: true,
    description: "An open-source video transcoder with presets for every device.",
    alternatives: [
      { name: "FFmpeg", url: "https://ffmpeg.org/download.html", free: true, note: "Powerful command-line tool for any media processing." },
      { name: "Shutter Encoder", url: "https://www.shutterencoder.com/", free: true, note: "Free professional converter built on FFmpeg." },
      { name: "Smart Converter", url: "https://apps.apple.com/us/app/smart-converter/id447513724", free: true, note: "Drag-and-drop video converter from the App Store." },
      { name: "Permute", url: "https://software.charliemonroe.net/permute/", free: false, note: "Native, easy media converter for video, audio and images (paid)." },
      { name: "Compressor", url: "https://apps.apple.com/us/app/compressor/id424390742", free: false, note: "Apple's pro encoding tool, pairs with Final Cut Pro (paid)." }
    ]
  },
  {
    name: "VLC Media Player", category: "Video", logo: "VLC.webp", url: "https://www.videolan.org/vlc/", free: true,
    description: "A free and open-source player that plays practically any file.",
    alternatives: [
      { name: "IINA", url: "https://iina.io/", free: true, note: "Modern, open-source player designed for macOS." },
      { name: "QuickTime Player", builtin: true, free: true, note: "Apple's default player, good for common formats." },
      { name: "mpv", url: "https://mpv.io/", free: true, note: "Minimalist, highly configurable player." },
      { name: "Infuse", url: "https://firecore.com/infuse", free: true, note: "Beautiful player for local files and media servers (Pro is paid)." },
      { name: "Elmedia Player", url: "https://mac.eltima.com/video-player.html", free: true, note: "Player with AirPlay and streaming options (free/paid versions)." }
    ]
  },
  {
    name: "AppCleaner", category: "System", logo: "appcleaner.webp", url: "https://freemacsoft.net/appcleaner/", free: true,
    description: "Drag an app in to remove it together with its leftover files.",
    alternatives: [
      { name: "Pearcleaner", url: "https://github.com/alienator88/Pearcleaner", free: true, note: "Open-source uninstaller that also finds orphaned files." },
      { name: "App Cleaner & Uninstaller", url: "https://nektony.com/mac-app-cleaner", free: true, note: "Uninstaller with extensions and startup items manager (Pro is paid)." },
      { name: "TrashMe", url: "https://www.jibapps.com/apps/trashme3/", free: false, note: "Uninstaller and cleaner with orphan search (paid)." },
      { name: "CleanMyMac", url: "https://macpaw.com/cleanmymac", free: false, note: "All-in-one Mac cleaning and maintenance suite (subscription)." },
      { name: "Hazel", url: "https://www.noodlesoft.com/", free: false, note: "Folder automation; its App Sweep cleans up after deleted apps (paid)." }
    ]
  },
  {
    name: "Stats", category: "System", logo: "stats.svg", url: "https://github.com/exelban/stats", free: true,
    description: "Open-source system monitor in the menu bar: CPU, GPU, memory, disk, network, battery and sensors.",
    alternatives: [
      { name: "Activity Monitor", builtin: true, free: true, note: "macOS's built-in process and resource monitor." },
      { name: "iStat Menus", url: "https://bjango.com/mac/istatmenus/", free: false, note: "The most detailed menu bar system monitor (paid)." },
      { name: "TG Pro", url: "https://www.tunabellysoftware.com/tgpro/", free: false, note: "Temperatures, fans and battery health monitoring (paid)." },
      { name: "Sensei", url: "https://cindori.com/sensei", free: false, note: "System monitor with disk, battery and cleanup tools (subscription)." }
    ]
  },
  {
    name: "KeepingYouAwake", category: "Keep Awake", logo: "keepingyouawake.svg", url: "https://keepingyouawake.app/", free: true,
    description: "One click in the menu bar keeps your Mac from sleeping — for a set time or until the battery runs low.",
    alternatives: [
      { name: "caffeinate", builtin: true, free: true, note: "Built-in Terminal command: run caffeinate -d to keep the display awake." },
      { name: "Amphetamine", url: "https://apps.apple.com/us/app/amphetamine/id937984704", free: true, note: "Powerful triggers for apps, Wi-Fi, displays and more (not updated since 2023)." },
      { name: "Lungo", url: "https://sindresorhus.com/lungo", free: false, note: "Minimal, polished keep-awake app by Sindre Sorhus (paid)." },
      { name: "Caffeinated", url: "https://apps.apple.com/us/app/caffeinated-anti-sleep-app/id1362171212", free: false, note: "Anti-sleep app with timers and keyboard shortcuts (paid)." }
    ]
  },
  {
    name: "Itsycal", category: "Menu Bar", logo: "itsycal.png", url: "https://www.mowglii.com/itsycal/", free: true,
    description: "A tiny menu bar calendar.",
    alternatives: [
      { name: "Calendr", url: "https://github.com/pakerwreah/Calendr", free: true, note: "Open-source menu bar calendar with events and reminders." },
      { name: "MeetingBar", url: "https://github.com/leits/MeetingBar", free: true, note: "Shows your next meeting and joins calls in one click." },
      { name: "Dato", url: "https://sindresorhus.com/dato", free: false, note: "Menu bar calendar with world clocks and meeting links (paid)." },
      { name: "Fantastical", url: "https://flexibits.com/fantastical", free: true, note: "Powerful calendar with natural-language input (premium is subscription)." },
      { name: "Calendar", builtin: true, free: true, note: "Click the clock in the menu bar to see today's events in Notification Center." }
    ]
  },
  {
    name: "Hidden Bar", category: "Menu Bar", logo: "hiddenbar.jpg", url: "https://apps.apple.com/us/app/hidden-bar/id1452453066?mt=12", free: true,
    description: "Hides menu bar icons you don't need to see all the time.",
    alternatives: [
      { name: "Ice", url: "https://github.com/jordanbaird/Ice", free: true, note: "Open-source menu bar manager with hidden sections and search." },
      { name: "Bartender", url: "https://www.macbartender.com/", free: false, note: "The most feature-rich menu bar organizer (paid)." },
      { name: "Barbee", url: "https://apps.apple.com/us/app/barbee-hide-menu-bar-items/id1548711022", free: true, note: "Simple menu bar hider from the App Store." }
    ]
  },
  {
    name: "Notion", category: "Notes", logo: "notion.png", url: "https://www.notion.com/desktop", free: true,
    description: "An all-in-one workspace for notes, tasks, wikis and databases (free plan).",
    alternatives: [
      { name: "Obsidian", url: "https://obsidian.md/", free: true, note: "Powerful knowledge base on local Markdown files." },
      { name: "Apple Notes", builtin: true, free: true, note: "Built-in notes with iCloud sync, folders, tags and checklists." },
      { name: "Bear", url: "https://bear.app/", free: true, note: "Beautiful Markdown notes app for Apple devices (Pro is subscription)." },
      { name: "Joplin", url: "https://joplinapp.org/", free: true, note: "Open-source notes and to-dos with end-to-end encrypted sync." },
      { name: "Microsoft OneNote", url: "https://www.microsoft.com/en-us/microsoft-365/onenote/digital-note-taking-app", free: true, note: "Freeform digital notebook from Microsoft." },
      { name: "Evernote", url: "https://evernote.com/download", free: true, note: "Long-standing notes app with web clipper (limited free plan)." }
    ]
  },
  {
    name: "Commander One", category: "Files", logo: "commanderone.png", url: "https://mac.eltima.com/file-manager.html", free: true,
    description: "Dual-pane file manager with archive handling and remote connections (Free/Pro).",
    alternatives: [
      { name: "Finder", builtin: true, free: true, note: "macOS's default file manager." },
      { name: "ForkLift", url: "https://binarynights.com/", free: false, note: "Dual-pane file manager and file transfer client (paid)." },
      { name: "Path Finder", url: "https://cocoatech.io/", free: false, note: "Feature-rich Finder replacement (paid)." },
      { name: "Transmit", url: "https://panic.com/transmit/", free: false, note: "Excellent FTP/SFTP/cloud client (paid)." },
      { name: "Double Commander", url: "https://doublecmd.sourceforge.io/", free: true, note: "Free, cross-platform dual-pane file manager." }
    ]
  },
  {
    name: "Pixea", category: "Images", logo: "pixea.png", url: "https://apps.apple.com/us/app/pixea/id1507782672", free: true,
    description: "Lightweight and fast image viewer from the App Store.",
    alternatives: [
      { name: "Preview", builtin: true, free: true, note: "macOS's built-in viewer for images and PDFs." },
      { name: "XnView MP", url: "https://www.xnview.com/en/xnviewmp/", free: true, note: "Free image viewer, browser and batch converter (free for personal use)." },
      { name: "qView", url: "https://interversehq.com/qview/", free: true, note: "Minimalist, fast, open-source image viewer." },
      { name: "ApolloOne", url: "https://apps.apple.com/us/app/apolloone-photo-video-viewer/id1044484672", free: true, note: "Fast RAW, photo and video viewer (Free/Paid)." },
      { name: "Photomator", url: "https://www.pixelmator.com/photomator/", free: false, note: "Photo editor with library browsing, now part of Apple (subscription)." }
    ]
  },
  {
    name: "Shottr", category: "Screenshots", logo: "shottr.jpg", url: "https://shottr.cc/", free: true,
    description: "Fast screenshot tool with annotation, scrolling capture and OCR.",
    alternatives: [
      { name: "Screenshot", builtin: true, free: true, note: "Cmd+Shift+3/4/5 — built-in capture and screen recording." },
      { name: "CleanShot X", url: "https://cleanshot.com/", free: false, note: "Feature-rich screenshot and screen recording tool (paid)." },
      { name: "Flameshot", url: "https://flameshot.org/", free: true, note: "Open-source screenshot tool with in-place annotation." },
      { name: "Monosnap", url: "https://monosnap.ai/", free: true, note: "Screenshots and recordings with cloud upload (Free/Paid)." },
      { name: "Snagit", url: "https://www.techsmith.com/snagit/", free: false, note: "Screen capture and recording with a powerful editor (paid)." }
    ]
  },
  {
    name: "Visual Studio Code", category: "Code", logo: "vscode.png", url: "https://code.visualstudio.com/", free: true,
    description: "A popular, free and highly extensible code editor.",
    alternatives: [
      { name: "Zed", url: "https://zed.dev/", free: true, note: "High-performance, open-source editor with AI and collaboration." },
      { name: "Cursor", url: "https://cursor.com/", free: true, note: "AI-first editor based on VS Code (Pro is subscription)." },
      { name: "Sublime Text", url: "https://www.sublimetext.com/", free: false, note: "Fast, sophisticated text editor (paid, unlimited evaluation)." },
      { name: "Nova", url: "https://nova.app/", free: false, note: "Native Mac code editor by Panic (paid)." },
      { name: "Neovim", url: "https://neovim.io/", free: true, note: "Modern, extensible Vim for the terminal." }
    ]
  },
  {
    name: "Ghostty", category: "Terminal", logo: "ghostty.png", url: "https://ghostty.org/", free: true,
    description: "Fast, native, GPU-accelerated terminal with sensible defaults and tabs and splits out of the box.",
    alternatives: [
      { name: "Terminal", builtin: true, free: true, note: "macOS's built-in terminal app." },
      { name: "iTerm2", url: "https://iterm2.com/", free: true, note: "Feature-packed classic Mac terminal with split panes and profiles." },
      { name: "Warp", url: "https://www.warp.dev/", free: true, note: "Modern terminal with blocks and AI assistance (paid tiers)." },
      { name: "kitty", url: "https://sw.kovidgoyal.net/kitty/", free: true, note: "GPU-based terminal, scriptable and very fast." },
      { name: "WezTerm", url: "https://wezterm.org/", free: true, note: "Cross-platform GPU terminal configured with Lua." }
    ]
  },
  {
    name: "Bitwarden", category: "Passwords", logo: "bitwarden.png", url: "https://bitwarden.com/download/", free: true,
    description: "Open-source password manager with unlimited devices on the free plan.",
    alternatives: [
      { name: "Passwords", builtin: true, free: true, note: "Apple's built-in password manager with iCloud Keychain sync." },
      { name: "1Password", url: "https://1password.com/", free: false, note: "Polished password manager for individuals and teams (subscription)." },
      { name: "Proton Pass", url: "https://proton.me/pass/download", free: true, note: "End-to-end encrypted passwords with email aliases (paid tiers)." },
      { name: "KeePassXC", url: "https://keepassxc.org/", free: true, note: "Open-source, offline password database." }
    ]
  },
  {
    name: "Transmission", category: "Torrents", logo: "transmission.png", url: "https://transmissionbt.com/", free: true,
    description: "Simple, open-source BitTorrent client with a native Mac feel.",
    alternatives: [
      { name: "qBittorrent", url: "https://www.qbittorrent.org/", free: true, note: "Open-source client with built-in search and web UI." },
      { name: "WebTorrent Desktop", url: "https://webtorrent.io/desktop/", free: true, note: "Streams torrents instantly while downloading." },
      { name: "BiglyBT", url: "https://www.biglybt.com/", free: true, note: "Feature-packed open-source client, no ads." },
      { name: "Folx", url: "https://mac.eltima.com/torrent-client.html", free: true, note: "Download manager with torrent support (Free/Pro)." }
    ]
  }
];
