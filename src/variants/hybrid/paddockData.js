// PadDock: content for the homepage project card and the /paddock page.
// Source of truth is the project's README (github.com/fahad-22-5/paddock).

export const paddock = {
  name: 'PadDock',
  repo: 'https://github.com/fahad-22-5/paddock',
  tagline: 'Turn an iPad into a touch dock for your Windows PC.',
  short:
    'A small Python server on the PC and a full-screen web app on the tablet: live system stats, media and volume, app launchers, macros, a clipboard bridge and a touchpad, all over your own Wi-Fi. No Xcode, no App Store.',
  lede:
    "PadDock runs a small Python server on a Windows PC. The tablet opens it in Safari and adds it to the Home Screen, where it runs full screen like a native app. It's paired with a 6-digit code, served over a private HTTPS certificate the PC issues itself, and never leaves the local network.",
  stack: ['Python', 'FastAPI', 'Uvicorn', 'WebSockets', 'PWA', 'Vanilla JS', 'Windows APIs', 'PyInstaller'],
  specs: [
    { value: '10', label: 'Widgets on the dock' },
    { value: '0', label: 'App Store apps needed' },
    { value: 'LAN', label: 'Only · paired by code' },
    { value: '256-bit', label: 'Device tokens' },
  ],
};

export const paddockWidgets = [
  { code: 'SYS', title: 'System monitor', desc: 'Live CPU, RAM, NVIDIA GPU load and temperature, disks and network, with sparklines.' },
  { code: 'MED', title: 'Now playing', desc: 'Play, pause and skip for any app that reports to Windows: Spotify, browsers, Media Player. Sharp album art.' },
  { code: 'VOL', title: 'Volume mixer', desc: 'Master volume plus per-app sliders, straight from Windows Core Audio.' },
  { code: 'APP', title: 'App launcher', desc: 'Tiles for programs, folders, links and Start-menu apps, with their real icons.' },
  { code: 'KEY', title: 'Macros & snippets', desc: 'Keyboard shortcuts, text snippets and multi-step macros, fired with one tap.' },
  { code: 'CLP', title: 'Clipboard bridge', desc: 'Send text from the tablet to the PC clipboard, and pull the PC clipboard back.' },
  { code: 'CLK', title: 'Clock & weather', desc: 'A big clock with local weather from Open-Meteo, in your units.' },
  { code: 'NTE', title: 'Quick notes', desc: 'Jot something down on the tablet; it is saved on the PC.' },
  { code: 'PWR', title: 'Power actions', desc: 'Lock, sleep, restart or shut down the PC from the dock, with a window to cancel.' },
  { code: 'PAD', title: 'Touchpad', desc: 'Use the tablet as a trackpad and keyboard for the PC, with scroll momentum and drag.' },
];

export const paddockSteps = [
  { title: 'Run it on the PC', desc: 'Install PadDock-Setup.exe (no Python needed) or run it from source. It lives in the tray and shows an address, a QR code and a 6-digit pairing code.' },
  { title: 'Trust the certificate, once', desc: 'Scan the QR code. A plain-HTTP setup page hands the tablet a private certificate authority made on your PC, so keep-screen-on, offline start and the clipboard work over HTTPS.' },
  { title: 'Add it to the Home Screen', desc: 'Open https://paddock.local:8765 and add it to the Home Screen. It launches full screen, like an app, and finds the PC by name even when its IP changes.' },
  { title: 'Pair and dock', desc: 'Enter the 6-digit code. The tablet gets its own token, and the dock comes alive over a WebSocket.' },
];

export const paddockUx = [
  { title: 'Swipe between pages', desc: 'Pages of tiles you swipe through, with a tab bar of page names.' },
  { title: 'Edit mode', desc: 'Drag to reorder, resize tiles, move them between pages, add widgets and shortcuts. Saved to the PC.' },
  { title: 'Full screen', desc: 'Hides the tab bar and browser chrome; a handle with page dots brings it back.' },
  { title: 'Accent colour', desc: 'Pick an accent colour; it follows through every widget.' },
  { title: 'Reconnects by itself', desc: 'If the PC sleeps or the Wi-Fi drops, a banner shows and PadDock keeps reconnecting.' },
  { title: 'Fits any window', desc: 'Built for an iPad in landscape with 56-point touch targets; adapts to portrait, Split View and Stage Manager.' },
];

export const paddockConsole = [
  { title: 'Overview', desc: 'Status, uptime, connected devices, the pairing code with a QR code, and one-click restart.' },
  { title: 'Shortcuts', desc: 'Add installed apps, folders and files; record keyboard shortcuts; build snippets and multi-step macros; test them on the PC.' },
  { title: 'Pages', desc: 'A scaled-down dock preview: drag tiles to reorder, resize them and move them between pages.' },
  { title: 'Devices', desc: 'Every paired tablet, which are online, revoking access and issuing a new code.' },
  { title: 'Settings', desc: 'Accent, weather, album art, start at login, ports, listen address and HTTPS, with save and restart.' },
];

export const paddockGestures = [
  ['One finger', 'Move the pointer'],
  ['Tap', 'Left click'],
  ['Two-finger tap', 'Right click'],
  ['Two-finger drag', 'Scroll, with momentum'],
  ['Double-tap and drag', 'Drag: select text, move windows'],
  ['Keyboard button', 'Type on the PC from the tablet'],
];

export const paddockSecurity = [
  { title: 'LAN only', desc: 'Binds to the LAN address and loopback, and refuses anything that is not from a private range.' },
  { title: 'Paired by code', desc: 'A 6-digit code, rate-limited to 5 tries a minute, that rotates after every pairing.' },
  { title: 'Token on every request', desc: 'Each tablet gets a random 256-bit token; the PC keeps only its hash. HTTP calls and every WebSocket message carry it.' },
  { title: 'No arbitrary commands', desc: 'The tablet only ever sends an action id. Programs and shell commands run only if they are defined on the PC.' },
  { title: 'Console locked to the PC', desc: 'The management console answers 127.0.0.1 only, blocks DNS rebinding and cross-site requests, and needs a secret key.' },
  { title: 'Outside calls are optional', desc: 'Weather (Open-Meteo) and album art (iTunes Search) are the only outside services, and both can be turned off.' },
];

export const paddockArch = [
  { title: 'Server', lines: ['Python · FastAPI + Uvicorn', 'HTTP + WebSocket hub with topics', 'One module per feature', 'Local CA, mDNS name, tray icon'] },
  { title: 'Tablet app', lines: ['Plain ES modules, no build step', 'Service worker + web manifest', 'One file per widget, a registry', 'Wake lock, reconnect, edit mode'] },
  { title: 'Windows', lines: ['Core Audio for volume', 'System Media Transport Controls', 'Synthetic keys and pointer', 'PyInstaller app + installer'] },
];
