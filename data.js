// Single source of truth for the app list, shared by all design variants.
// free: true = free or has a significant free tier.
window.APPS = [
  {
    name: "Arc Browser", category: "Browser", logo: "arc-browser.webp", url: "https://arc.net/download", free: true,
    description: "A modern web browser with a unique user interface.",
    alternatives: [
      { name: "Safari", builtin: true, free: true, note: "Apple's default browser, optimized for macOS." },
      { name: "Google Chrome", url: "https://www.google.com/chrome/", free: true, note: "Popular, fast browser with a vast extension library." },
      { name: "Mozilla Firefox", url: "https://www.mozilla.org/en-US/firefox/new/", free: true, note: "Open-source browser focused on privacy and customization." },
      { name: "Brave Browser", url: "https://brave.com/download/", free: true, note: "Privacy-focused browser with built-in ad blocker." },
      { name: "Orion Browser", url: "https://browser.kagi.com/", free: true, note: "Fast WebKit browser with focus on privacy and performance." }
    ]
  },
  {
    name: "Raycast", category: "Launcher", logo: "raycast.png", url: "https://raycast.com/download", free: true,
    description: "An extendable application launcher and productivity tool.",
    alternatives: [
      { name: "Alfred", url: "https://www.alfredapp.com/", free: true, note: "Powerful launcher with workflows and clipboard history (paid features)." },
      { name: "LaunchBar", url: "https://obdev.at/products/launchbar/index.html", free: false, note: "Long-standing launcher with deep system integration (paid)." },
      { name: "Spotlight", builtin: true, free: true, note: "macOS's built-in search and launcher tool." },
      { name: "Ulauncher", url: "https://ulauncher.io/", free: true, note: "Extensible open-source launcher primarily for Linux, works on macOS." },
      { name: "Albert", url: "https://albertlauncher.github.io/", free: true, note: "Agnostic open-source launcher inspired by Alfred/Spotlight." }
    ]
  },
  {
    name: "Maccy", category: "Clipboard", logo: "maccy.png", url: "https://maccy.app/", free: true,
    description: "A lightweight clipboard manager.",
    alternatives: [
      { name: "CopyClip", url: "https://apps.apple.com/us/app/copyclip-clipboard-history/id595165994", free: true, note: "Simple clipboard history manager available on the App Store." },
      { name: "Flycut", url: "https://github.com/Flycut-App/Flycut", free: true, note: "Open-source clipboard manager based on Jumpcut." },
      { name: "Paste", url: "https://pasteapp.io/", free: true, note: "Feature-rich clipboard manager with syncing (subscription)." },
      { name: "Clipy", url: "https://clipy-app.com/", free: true, note: "Free clipboard extension app with snippet support." },
      { name: "Yippy", url: "http://yippy.en.softonic.com/mac", free: true, note: "Clipboard manager focusing on speed and ease of use." }
    ]
  },
  {
    name: "The Unarchiver", category: "Archives", logo: "unarchiver.png", url: "https://theunarchiver.com/", free: true,
    description: "A versatile file archive extraction tool.",
    alternatives: [
      { name: "Keka", url: "https://www.keka.io/en/download", free: true, note: "Free file archiver with support for compression and extraction." },
      { name: "StuffIt Expander", url: "https://my.smithmicro.com/stuffit-expander-mac.html", free: true, note: "Long-standing archive utility, primarily for .sitx files." },
      { name: "BetterZip", url: "https://betterzip.com/", free: false, note: "Powerful archive manager with preview and encryption (paid)." },
      { name: "Archive Utility", builtin: true, free: true, note: "macOS's built-in tool for handling common archive formats like .zip." },
      { name: "Commander One", url: "https://mac.eltima.com/file-manager.html", free: false, note: "Dual-pane file manager with built-in archive handling (paid)." }
    ]
  },
  {
    name: "HandBrake", category: "Video", logo: "handbrake.png", url: "https://handbrake.fr/downloads.php", free: true,
    description: "An open-source video transcoder/converter.",
    alternatives: [
      { name: "FFmpeg", url: "https://ffmpeg.org/download.html", free: true, note: "Powerful command-line tool for multimedia processing." },
      { name: "Shutter Encoder", url: "https://www.shutterencoder.com/", free: true, note: "Free professional video converter based on FFmpeg." },
      { name: "Media Converter", url: "https://apps.apple.com/us/app/media-converter-video-to-mp3/id1199137088", free: true, note: "Simple App Store tool for basic media conversions." },
      { name: "Adapter", url: "https://macroplant.com/adapter", free: true, note: "Free video, audio, and image converter with a simple interface." },
      { name: "Any Video Converter", url: "https://www.any-video-converter.com/en/free-video-converter-ultimate/", free: true, note: "Freemium video converter with broad format support." }
    ]
  },
  {
    name: "VLC Media Player", category: "Video", logo: "VLC.webp", url: "https://www.videolan.org/vlc/download.html", free: true,
    description: "A free and open-source cross-platform multimedia player.",
    alternatives: [
      { name: "IINA", url: "https://iina.io/", free: true, note: "Modern, open-source media player designed for macOS." },
      { name: "QuickTime Player", builtin: true, free: true, note: "Apple's default media player, good for common formats." },
      { name: "MPV", url: "https://mpv.io/", free: true, note: "Minimalist, highly configurable command-line based media player." },
      { name: "5KPlayer", url: "https://www.5kplayer.com/", free: true, note: "Free media player with AirPlay and DLNA streaming capabilities." },
      { name: "Elmedia Player", url: "https://mac.eltima.com/media-player.html", free: true, note: "Versatile media player with streaming options (free/paid versions)." }
    ]
  },
  {
    name: "AppCleaner", category: "System", logo: "appcleaner.webp", url: "https://freemacsoft.net/appcleaner/", free: true,
    description: "A utility for thoroughly uninstalling applications.",
    alternatives: [
      { name: "CleanMyMac X", url: "https://macpaw.com/cleanmymac", free: false, note: "Comprehensive Mac cleaning and optimization suite (paid)." },
      { name: "Hazel", url: "https://noodlesoft.com/", free: false, note: "Automation tool that can monitor folders and perform actions (paid)." },
      { name: "Uninstaller", url: "https://uninstaller.dev/", free: true, note: "Free and open-source app uninstaller focused on simplicity." },
      { name: "iTrash", url: "https://www.osxuninstaller.com/", free: false, note: "Dedicated uninstaller application (paid)." },
      { name: "AppDelete", url: "http://www.reggieashworth.com/appdelete", free: false, note: "Simple drag-and-drop uninstaller (paid)." }
    ]
  },
  {
    name: "Itsycal", category: "Menu Bar", logo: "itsycal.png", url: "https://www.mowglii.com/itsycal/", free: true,
    description: "A tiny menu bar calendar.",
    alternatives: [
      { name: "Menu Calendar Clock", url: "https://apps.apple.com/us/app/menu-calendar-clock/id403309483", free: true, note: "App Store calendar widget for the menu bar." },
      { name: "Day One", url: "https://dayoneapp.com/", free: true, note: "Journaling app that integrates calendar events (subscription)." },
      { name: "Fantastical", url: "https://flexibits.com/fantastical", free: true, note: "Powerful calendar app with natural language input (subscription)." },
      { name: "Calendar 366 II", url: "https://noteplan.app/calendar366ii", free: false, note: "Feature-rich menu bar calendar and planner (paid)." },
      { name: "Date & Time", builtin: true, free: true, note: "macOS's built-in date and time display in the menu bar." }
    ]
  },
  {
    name: "Hidden Bar", category: "Menu Bar", logo: "hiddenbar.jpg", url: "https://apps.apple.com/us/app/hidden-bar/id1452453066?mt=12", free: true,
    description: "A utility to hide menu bar icons.",
    alternatives: [
      { name: "Dozer", url: "https://github.com/Mortennn/Dozer", free: true, note: "Open-source alternative for hiding menu bar items." },
      { name: "Vanilla", url: "https://matthewpalmer.co.uk/vanilla/", free: true, note: "Simple free app to hide menu bar icons (pro version available)." },
      { name: "Bartender", url: "https://www.macbartender.com/", free: false, note: "Popular and feature-rich menu bar organizer (paid)." },
      { name: "Mountain", url: "https://appgineers.de/mountain/", free: false, note: "Utility to manage mounted volumes from the menu bar (paid)." },
      { name: "iStat Menus", url: "https://bjango.com/mac/istatmenus/", free: false, note: "System monitoring tool that lives in the menu bar (paid)." }
    ]
  },
  {
    name: "Notion", category: "Notes", logo: "notion.png", url: "https://www.notion.so/desktop", free: true,
    description: "An all-in-one workspace for notes, tasks, wikis, and databases (free plan).",
    alternatives: [
      { name: "Obsidian", url: "https://obsidian.md/", free: true, note: "Powerful knowledge base that works on local Markdown files." },
      { name: "Evernote", url: "https://evernote.com/download/", free: true, note: "Long-standing note-taking app with web clipper (subscription)." },
      { name: "Google Keep", url: "https://keep.google.com/", free: true, note: "Simple, cross-platform note-taking app by Google." },
      { name: "Microsoft OneNote", url: "https://www.microsoft.com/en-us/microsoft-365/onenote/digital-note-taking-app", free: true, note: "Freeform digital notebook from Microsoft." },
      { name: "Joplin", url: "https://joplinapp.org/", free: true, note: "Open-source note-taking and to-do app with sync options." }
    ]
  },
  {
    name: "Commander One", category: "Files", logo: "commanderone.png", url: "https://mac.eltima.com/file-manager.html", free: true,
    description: "Dual-pane file manager with archive handling and remote connections (Free/Pro).",
    alternatives: [
      { name: "Finder", builtin: true, free: true, note: "macOS's default file manager." },
      { name: "Path Finder", url: "https://cocoatech.com/", free: false, note: "Powerful, feature-rich Finder replacement (paid)." },
      { name: "ForkLift", url: "https://binarynights.com/", free: false, note: "Advanced dual-pane file manager and file transfer client (paid)." },
      { name: "Transmit", url: "https://panic.com/transmit/", free: false, note: "Excellent FTP/SFTP/Cloud client with local file management (paid)." },
      { name: "Double Commander", url: "https://doublecmd.sourceforge.io/", free: true, note: "Free, cross-platform dual-pane file manager." }
    ]
  },
  {
    name: "Pixea", category: "Images", logo: "pixea.png", url: "https://apps.apple.com/us/app/pixea/id1508983429", free: true,
    description: "Lightweight and fast image viewer from the App Store.",
    alternatives: [
      { name: "Preview", builtin: true, free: true, note: "macOS's versatile built-in tool for viewing images and PDFs." },
      { name: "XnView MP", url: "https://www.xnview.com/en/xnviewmp/", free: true, note: "Powerful free cross-platform image viewer, browser, and converter." },
      { name: "qView", url: "https://interversehq.com/qview/", free: true, note: "Minimalist, fast, and free image viewer." },
      { name: "ApolloOne", url: "https://apps.apple.com/us/app/apolloone-raw-powerhouse/id1044484650", free: true, note: "Fast RAW & photo viewer optimized for performance (Free/Paid)." },
      { name: "Photomator", url: "https://photomator.com/", free: false, note: "Advanced photo editor with file browsing capabilities (paid)." }
    ]
  },
  {
    name: "Shottr", category: "Screenshots", logo: "shottr.jpg", url: "https://shottr.cc/", free: true,
    description: "Fast, free screenshot tool with annotation, scrolling capture, and OCR.",
    alternatives: [
      { name: "Screenshot Utility", builtin: true, free: true, note: "Cmd+Shift+3/4/5 – built-in options for basic captures." },
      { name: "CleanShot X", url: "https://cleanshot.com/", free: false, note: "Feature-rich screenshot & screen recording tool (paid)." },
      { name: "Snagit", url: "https://www.techsmith.com/screen-capture.html", free: false, note: "Screen capture and recording software with editor (paid)." },
      { name: "Skitch", url: "https://evernote.com/products/skitch", free: true, note: "Simple screenshot annotation tool (less actively developed)." },
      { name: "Monosnap", url: "https://monosnap.com/", free: true, note: "Screenshot tool with cloud integration (Free/Paid)." }
    ]
  },
  {
    name: "Visual Studio Code", category: "Code", logo: "vscode.png", url: "https://code.visualstudio.com/", free: true,
    description: "A popular, free, and highly extensible code editor.",
    alternatives: [
      { name: "IntelliJ IDEA Community", url: "https://www.jetbrains.com/idea/", free: true, note: "Powerful Java IDE, Community edition is free." },
      { name: "Sublime Text", url: "https://www.sublimetext.com/", free: false, note: "Fast, sophisticated text editor (paid)." },
      { name: "Zed", url: "https://zed.dev/", free: true, note: "High-performance, multiplayer code editor." },
      { name: "Nova", url: "https://nova.app/", free: false, note: "Native Mac code editor by Panic (paid)." },
      { name: "Vim", url: "https://www.vim.org/", free: true, note: "Highly configurable terminal-based text editor." }
    ]
  },
  {
    name: "Transmission", category: "Torrents", logo: "transmission.png", url: "https://transmissionbt.com/", free: true,
    description: "Simple, free, open-source BitTorrent client known for its native Mac feel.",
    alternatives: [
      { name: "qBittorrent", url: "https://www.qbittorrent.org/", free: true, note: "Free, open-source client with built-in search and web UI." },
      { name: "Deluge", url: "https://deluge-torrent.org/", free: true, note: "Free, open-source, highly customizable client-server model." },
      { name: "WebTorrent Desktop", url: "https://webtorrent.io/desktop/", free: true, note: "Free client focused on streaming torrents instantly." },
      { name: "Folx", url: "https://mac.eltima.com/torrent-client.html", free: true, note: "Download manager with torrent support (Free/Pro)." },
      { name: "libtorrent", url: "https://libtorrent.org/", free: true, note: "The underlying C++ library used by many clients (for developers)." }
    ]
  }
];
