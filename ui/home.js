// Home screen shown inside the phone (srcdoc), so agents can snapshot and tap it like any app.
// Icons are original drawings in the style of iOS / Android, not Apple or Google artwork.

const G = (body, vb = '0 0 24 24') => `<svg viewBox="${vb}" width="100%" height="100%">${body}</svg>`;

function systemApps(now) {
  const day = now.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
  const h = (now.getHours() % 12) * 30 + now.getMinutes() * 0.5;
  const m = now.getMinutes() * 6;
  return {
    browser: { name: 'Browser', bg: 'linear-gradient(180deg,#5ac8fa,#1e6ff1)', glyph: G('<circle cx="12" cy="12" r="8.5" fill="none" stroke="#fff" stroke-width="1.4"/><path d="M15.8 8.2 13 13l-4.8 2.8L11 11z" fill="#fff"/><path d="M15.8 8.2 11 11l2 2z" fill="#ff453a"/>') },
    messages: { name: 'Messages', bg: 'linear-gradient(180deg,#5df777,#0fbd2c)', glyph: G('<path d="M12 5c4.4 0 8 2.9 8 6.4s-3.6 6.4-8 6.4c-.9 0-1.7-.1-2.5-.3L6 19l.9-3.1C5.1 14.7 4 13.1 4 11.4 4 7.9 7.6 5 12 5Z" fill="#fff"/>') },
    phone: { name: 'Phone', bg: 'linear-gradient(180deg,#5df777,#0fbd2c)', glyph: G('<path d="M8.2 4.5 9.9 8c.2.4.1.9-.2 1.2l-1.2 1.1a9.4 9.4 0 0 0 5.2 5.2l1.1-1.2c.3-.3.8-.4 1.2-.2l3.5 1.7c.4.2.6.7.5 1.1l-.5 2.1c-.1.5-.6.8-1.1.8C11 19.6 4.4 13 4.2 5.6c0-.5.3-1 .8-1.1l2.1-.5c.4-.1.9.1 1.1.5Z" fill="#fff"/>') },
    camera: { name: 'Camera', bg: 'linear-gradient(180deg,#d6d6db,#8e8e93)', glyph: G('<rect x="3.5" y="7" width="17" height="11.5" rx="2.5" fill="#2c2c2e"/><path d="M8.5 7 10 5h4l1.5 2z" fill="#2c2c2e"/><circle cx="12" cy="12.7" r="3.6" fill="#48484a" stroke="#8e8e93" stroke-width="1"/><circle cx="12" cy="12.7" r="1.6" fill="#1c3d5a"/><circle cx="17.6" cy="9.4" r=".8" fill="#ffd60a"/>') },
    photos: { name: 'Photos', bg: '#fff', glyph: G('<circle cx="16.5" cy="7.5" r="2.4" fill="#ff9f0a"/><path d="M3 19l5.5-7 3.5 4.3 2.5-2.8L21 19z" fill="#30d158"/><path d="M3 19l5.5-7 3.5 4.3" fill="#0a84ff" opacity=".85"/>') },
    mail: { name: 'Mail', bg: 'linear-gradient(180deg,#5ac8fa,#1e6ff1)', glyph: G('<rect x="3.5" y="6" width="17" height="12" rx="2" fill="#fff"/><path d="m4 7 8 6 8-6" fill="none" stroke="#1e6ff1" stroke-width="1.4"/>') },
    maps: { name: 'Maps', bg: 'linear-gradient(135deg,#c8f1c2 0 45%,#f6f2e8 45% 60%,#a6d8ff 60%)', glyph: G('<path d="M4 16 20 6" stroke="#fff" stroke-width="2.2"/><path d="M12 4.5a4 4 0 0 1 4 4c0 3-4 7-4 7s-4-4-4-7a4 4 0 0 1 4-4Z" fill="#ff3b30"/><circle cx="12" cy="8.5" r="1.5" fill="#fff"/>') },
    calendar: { name: 'Calendar', bg: '#fff', glyph: `<div class="cal"><b>${day}</b><span>${now.getDate()}</span></div>` },
    clock: { name: 'Clock', bg: '#000', glyph: G(`<circle cx="12" cy="12" r="8.8" fill="#fff"/><path d="M12 12V7.2" stroke="#000" stroke-width="1.5" stroke-linecap="round" transform="rotate(${h} 12 12)"/><path d="M12 12V4.8" stroke="#000" stroke-width="1" stroke-linecap="round" transform="rotate(${m} 12 12)"/><circle cx="12" cy="12" r="1" fill="#ff9f0a"/>`) },
    weather: { name: 'Weather', bg: 'linear-gradient(180deg,#4aa3ff,#1b5fd1)', glyph: G('<circle cx="9" cy="9" r="3.6" fill="#ffd60a"/><path d="M8.5 18.5a3.5 3.5 0 0 1 0-7 4.5 4.5 0 0 1 8.6 1.4 2.8 2.8 0 0 1-.6 5.6z" fill="#fff"/>') },
    notes: { name: 'Notes', bg: 'linear-gradient(180deg,#ffd60a 0 26%,#fff 26%)', glyph: G('<path d="M5 11h14M5 14.5h14M5 18h9" stroke="#d1d1d6" stroke-width="1.1"/>') },
    music: { name: 'Music', bg: 'linear-gradient(180deg,#ff5f6d,#ff2d55)', glyph: G('<path d="M10 16.5V6.8l8-1.8v9.8" fill="none" stroke="#fff" stroke-width="1.6"/><ellipse cx="8.2" cy="16.6" rx="2.2" ry="1.8" fill="#fff"/><ellipse cx="16.2" cy="14.8" rx="2.2" ry="1.8" fill="#fff"/>') },
    settings: { name: 'Settings', bg: 'linear-gradient(180deg,#aeaeb2,#636366)', glyph: G('<circle cx="12" cy="12" r="6.5" fill="none" stroke="#e5e5ea" stroke-width="3" stroke-dasharray="2.2 1.2"/><circle cx="12" cy="12" r="4.6" fill="#8e8e93" stroke="#e5e5ea" stroke-width="1.3"/><circle cx="12" cy="12" r="1.6" fill="#e5e5ea"/>') },
    files: { name: 'Files', bg: '#fff', glyph: G('<path d="M3.5 7.5a1.5 1.5 0 0 1 1.5-1.5h4.5l1.8 2H19a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z" fill="#1e8bff"/><path d="M3.5 10h17v7.5A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z" fill="#4aa8ff"/>') },
    calculator: { name: 'Calculator', bg: '#1c1c1e', glyph: G('<circle cx="7" cy="8" r="2" fill="#a5a5a5"/><circle cx="12" cy="8" r="2" fill="#a5a5a5"/><circle cx="17" cy="8" r="2" fill="#ff9f0a"/><circle cx="7" cy="13" r="2" fill="#505050"/><circle cx="12" cy="13" r="2" fill="#505050"/><circle cx="17" cy="13" r="2" fill="#ff9f0a"/><rect x="5" y="16" width="9" height="4" rx="2" fill="#505050"/><circle cx="17" cy="18" r="2" fill="#ff9f0a"/>') },
    store: { name: 'Store', bg: 'linear-gradient(180deg,#5ac8fa,#0a6cff)', glyph: G('<path d="M6.5 9h11l-1 10h-9z" fill="#fff"/><path d="M9.5 9V7.5a2.5 2.5 0 0 1 5 0V9" fill="none" stroke="#fff" stroke-width="1.5"/>') },
  };
}

function appTile(app, os) {
  const art = app.icon
    ? `<img src="${app.icon}" alt="">`
    : app.letter
      ? `<span class="letter">${app.letter}</span>`
      : app.glyph;
  return `<a href="#" class="app" role="button" aria-label="${app.name}" ${app.url ? `data-url="${app.url}"` : ''}>
    <span class="tile ${os}" style="background:${app.bg || '#fff'}">${art}</span><span class="label">${app.name}</span></a>`;
}

function buildHomeHtml(dev, userApps) {
  const now = new Date();
  const sys = systemApps(now);
  const ios = dev.os === 'ios';
  const tablet = dev.category === 'ipad' || dev.category === 'android-tablet';
  const cols = tablet ? 6 : 4;
  const dockIds = ios ? ['phone', 'browser', 'messages', 'music'] : ['phone', 'messages', 'browser', 'camera'];
  const gridIds = ['calendar', 'photos', 'camera', 'mail', 'clock', 'maps', 'weather', 'notes', 'settings', 'files', 'store', 'calculator']
    .filter((id) => !dockIds.includes(id));
  // The user's apps come first, like a freshly installed PWA.
  const apps = [...userApps, ...gridIds.map((id) => sys[id])].slice(0, tablet ? 24 : 16);
  const date = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const widgets = ios
    ? `<div class="widgets">
        <div class="widget weather-w"><small>Cupertino</small><b>21°</b><span>☀︎ Sunny</span><small>H:24° L:14°</small></div>
        <div class="widget cal-w"><small>${now.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase()}</small><b>${now.getDate()}</b><span>No events today</span></div>
      </div>`
    : `<div class="glance"><b>${date}</b><span>☀︎ 21°C · Sunny</span></div>`;
  const search = ios
    ? '<div class="spot"><svg viewBox="0 0 24 24" width="13"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="m15 15 5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg> Search</div>'
    : '<div class="gsearch"><svg viewBox="0 0 24 24" width="18"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="m15 15 5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><span>Search</span><svg viewBox="0 0 24 24" width="18"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4" fill="none" stroke="currentColor" stroke-width="2"/></svg></div>';

  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Home</title><style>
*{box-sizing:border-box;margin:0}
html,body{height:100%;background:transparent;overflow:hidden}
body{font-family:${ios ? "-apple-system,'SF Pro Text',system-ui,sans-serif" : "Roboto,'Google Sans','Segoe UI',system-ui,sans-serif"};color:#fff;
  display:flex;flex-direction:column;padding:${ios ? '14px 22px 10px' : '18px 18px 10px'};user-select:none}
.widgets{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:22px}
.widget{aspect-ratio:1;border-radius:22px;padding:14px;display:flex;flex-direction:column;justify-content:space-between;
  background:rgba(255,255,255,.18);backdrop-filter:blur(20px);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.3)}
.weather-w{background:linear-gradient(180deg,#3b8ff5,#1f5fcf)}
.widget b{font-size:44px;font-weight:300;line-height:1}
.cal-w{background:#fff;color:#1c1c1e}.cal-w small{color:#ff3b30;font-weight:700}
.widget small{font-size:11px;font-weight:600;opacity:.9}.widget span{font-size:13px;font-weight:600}
.glance{margin:28px 6px 34px}.glance b{display:block;font-size:22px;font-weight:400}.glance span{font-size:14px;opacity:.9}
.grid{display:grid;grid-template-columns:repeat(${cols},1fr);row-gap:${ios ? 22 : 24}px;justify-items:center}
.app{display:flex;flex-direction:column;align-items:center;gap:6px;text-decoration:none;color:#fff;width:76px;outline:none}
.tile{width:${ios ? 62 : 56}px;height:${ios ? 62 : 56}px;display:grid;place-items:center;overflow:hidden;position:relative;
  box-shadow:0 2px 8px rgba(0,0,0,.18);transition:transform .25s cubic-bezier(.2,.8,.2,1),opacity .25s}
.tile.ios{border-radius:22.5%;padding:9px}.tile.android{border-radius:50%;padding:11px}
.tile img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.tile .letter{font-size:28px;font-weight:600}
.label{font-size:${ios ? 11.5 : 12}px;text-shadow:0 1px 3px rgba(0,0,0,.35);white-space:nowrap;max-width:76px;overflow:hidden;text-overflow:ellipsis}
.app:active .tile{transform:scale(.9)}
.app.launch .tile{transform:scale(1.6);opacity:0}
.cal{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#1c1c1e;line-height:1}
.cal b{font-size:9px;color:#ff3b30;font-weight:700}.cal span{font-size:27px;font-weight:300}
.spacer{flex:1}
.spot{align-self:center;display:flex;align-items:center;gap:5px;font-size:13px;font-weight:600;padding:7px 14px;margin-bottom:14px;
  border-radius:999px;background:rgba(255,255,255,.22);backdrop-filter:blur(20px)}
.dock{display:grid;grid-template-columns:repeat(4,1fr);justify-items:center;padding:14px 8px;border-radius:32px;
  background:rgba(255,255,255,.22);backdrop-filter:blur(24px);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.25)}
.dock .label{display:none}
.android-dock{display:grid;grid-template-columns:repeat(4,1fr);justify-items:center;margin-bottom:14px}
.android-dock .label{display:none}
.gsearch{display:flex;align-items:center;gap:12px;height:52px;padding:0 18px;border-radius:999px;background:rgba(255,255,255,.88);color:#3c4043;font-size:16px}
.gsearch span{flex:1}
</style></head><body>
${widgets}
<div class="grid">${apps.map((a) => appTile(a, dev.os)).join('')}</div>
<div class="spacer"></div>
${ios
    ? `${search}<div class="dock">${dockIds.map((id) => appTile(sys[id], 'ios')).join('')}</div>`
    : `<div class="android-dock">${dockIds.map((id) => appTile(sys[id], 'android')).join('')}</div>${search}`}
<script>
document.addEventListener('click', (e) => {
  const app = e.target.closest('.app');
  if (!app) return;
  e.preventDefault();
  app.classList.add('launch');
  setTimeout(() => {
    if (app.dataset.url) parent.postMessage({ type: 'emulator-launch', url: app.dataset.url }, '*');
    else app.classList.remove('launch'); // system apps are decoration
  }, 220);
});
</script></body></html>`;
}
