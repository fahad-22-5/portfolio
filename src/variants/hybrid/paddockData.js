// PadDock: content for the homepage project card and the /paddock product page.
// Screenshots in public/images/paddock are the real PadDock app rendered with demo data.

export const paddock = {
  name: 'PadDock',
  repo: 'https://github.com/fahad-22-5/paddock',
  tagline: 'Your PC’s control panel, on your tablet.',
  short:
    'Turns a tablet into a touch dock for my Windows PC: live stats, music and volume, one-tap shortcuts, notes and a touchpad. Made for the tablet on my desk, it works on any device with a browser, with no app to install.',
  lede:
    'PadDock turns the tablet on your desk into a touch screen for your Windows PC. Check how your PC is doing, control your music, launch apps and fire shortcuts with a tap, without ever reaching for the keyboard. It’s made for a tablet beside your monitor, but it works on any device with a browser: phone, laptop or another PC.',
  stack: ['Python', 'FastAPI', 'WebSockets', 'PWA', 'Vanilla JS', 'Windows APIs'],
  shots: {
    home: { src: '/images/paddock/home.jpg', alt: 'PadDock home page: a big clock with weather, the song playing in Spotify, and live CPU, memory, GPU and network graphs.' },
  },
  highlights: [
    { value: '1 tap', label: 'To mute a call, lock the PC or paste your signature' },
    { value: 'Any', label: 'Device with a browser: tablet, phone or laptop' },
    { value: '10', label: 'Widgets to mix and match' },
  ],
};

// Alternating screenshot + copy sections.
export const paddockShowcase = [
  {
    id: 'glance',
    kicker: 'Home',
    title: 'Everything at a glance.',
    text: 'A big clock with the weather, whatever is playing, and how hard your PC is working, all on one screen that stays on beside your monitor.',
    points: ['Clock and 4-day forecast', 'Now playing with album art', 'Live CPU, memory, GPU and network'],
    img: '/images/paddock/home.jpg',
    alt: 'PadDock home page with clock, weather, now playing and live system graphs.',
  },
  {
    id: 'media',
    kicker: 'Media',
    title: 'Music and volume, under your thumb.',
    text: 'Play, pause and skip in Spotify, YouTube in the browser or any other player. Turn the whole PC down, or just the one app that is too loud.',
    points: ['Works with any app that plays media', 'Volume for each app on its own', 'Mute a noisy app with one tap'],
    img: '/images/paddock/media.jpg',
    alt: 'PadDock media page: a large now-playing card next to a volume mixer with sliders for Spotify, Chrome, Discord and Teams.',
  },
  {
    id: 'shortcuts',
    kicker: 'Shortcuts',
    title: 'One tap does the boring stuff.',
    text: 'Turn the shortcuts you use every day into buttons: mute your call, take a screenshot, show the desktop, paste your signature. Text you copy flows between your device and the PC.',
    points: ['Buttons for apps, websites and folders', 'Keyboard shortcuts and typed text', 'A shared clipboard with the PC'],
    img: '/images/paddock/shortcuts.jpg',
    alt: 'PadDock shortcuts page: buttons for Mute Teams, Screenshot, Show desktop, Emoji, Copy, Paste and Lock PC, with a clipboard panel.',
  },
  {
    id: 'desk',
    kicker: 'Desk',
    title: 'A notepad and a power button.',
    text: 'Jot down a to-do list that is saved on your PC, and lock, sleep, restart or shut it down from across the room. Restart and shut down give you a moment to cancel.',
    points: ['Notes that sync to the PC', 'Lock, sleep, restart, shut down', 'Send text straight to the PC'],
    img: '/images/paddock/desk.jpg',
    alt: 'PadDock desk page: a notes panel with a to-do list, power buttons and a clipboard panel.',
  },
  {
    id: 'touchpad',
    kicker: 'Touchpad',
    title: 'And when you need a mouse.',
    text: 'The whole screen becomes a trackpad for the PC: tap to click, two fingers to scroll, double-tap and drag to move windows, plus a keyboard for typing.',
    points: ['Tap, right-click, scroll and drag', 'Adjustable pointer speed', 'Type on the PC from your device'],
    img: '/images/paddock/touchpad.jpg',
    alt: 'PadDock touchpad page: a large touch area with Left, Right, speed and keyboard controls.',
  },
];

export const paddockPerks = [
  { title: 'Swipe between pages', desc: 'Home, Media, Shortcuts, Desk: as many pages as you like.' },
  { title: 'Arrange it your way', desc: 'Drag tiles around, resize them and add new ones in edit mode.' },
  { title: 'Your colour', desc: 'Pick an accent colour and the whole dock follows.' },
  { title: 'Full screen', desc: 'Hide everything but your tiles, like a real control panel.' },
  { title: 'Stays awake', desc: 'The screen stays on while the dock is open.' },
  { title: 'Reconnects by itself', desc: 'PC asleep or Wi-Fi dropped? It picks up again on its own.' },
];

export const paddockSteps = [
  { title: 'Install it on your PC', desc: 'Run the installer. PadDock sits quietly in the tray and shows a QR code.' },
  { title: 'Scan the code on your device', desc: 'Scan the QR code with your tablet, phone or laptop. Add PadDock to the Home Screen and it opens full screen, like an app.' },
  { title: 'Enter the 6-digit code', desc: 'Type the code shown on your PC, and your dock is live.' },
];

export const paddockPrivacy = [
  { title: 'Stays on your Wi-Fi', desc: 'Your device talks straight to your PC. Nothing goes through the cloud.' },
  { title: 'Only devices you pair', desc: 'A device needs the code shown on your PC, and you can remove it any time.' },
  { title: 'Only what you set up', desc: 'Paired devices can only run the shortcuts you created. It can never run anything else on your PC.' },
];
