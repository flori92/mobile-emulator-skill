const FALLBACK_DEVICES = [
  { id: 'iphone-16-pro-max', name: 'iPhone 16 Pro Max', os: 'ios', category: 'iphone', osVersion: 'iOS 18', width: 440, height: 956, dpr: 3, radius: 56, cutout: 'dynamic-island', safeArea: { top: 62, bottom: 34 }, frameColor: '#242220' },
  { id: 'iphone-16-pro', name: 'iPhone 16 Pro', os: 'ios', category: 'iphone', osVersion: 'iOS 18', width: 393, height: 852, dpr: 3, radius: 52, cutout: 'dynamic-island', safeArea: { top: 59, bottom: 34 }, frameColor: '#1f2024' },
  { id: 'iphone-16', name: 'iPhone 16', os: 'ios', category: 'iphone', osVersion: 'iOS 18', width: 393, height: 852, dpr: 3, radius: 50, cutout: 'dynamic-island', safeArea: { top: 59, bottom: 34 }, frameColor: '#1e293b' },
  { id: 'iphone-15-pro', name: 'iPhone 15 Pro', os: 'ios', category: 'iphone', osVersion: 'iOS 17', width: 393, height: 852, dpr: 3, radius: 50, cutout: 'dynamic-island', safeArea: { top: 59, bottom: 34 }, frameColor: '#27272a' },
  { id: 'iphone-14', name: 'iPhone 14', os: 'ios', category: 'iphone', osVersion: 'iOS 17', width: 390, height: 844, dpr: 3, radius: 47, cutout: 'notch', safeArea: { top: 47, bottom: 34 }, frameColor: '#1e222b' },
  { id: 'iphone-13-mini', name: 'iPhone 13 mini', os: 'ios', category: 'iphone', osVersion: 'iOS 17', width: 375, height: 812, dpr: 3, radius: 44, cutout: 'notch', safeArea: { top: 50, bottom: 34 }, frameColor: '#1b1d24' },
  { id: 'iphone-se', name: 'iPhone SE (3rd gen)', os: 'ios', category: 'iphone', osVersion: 'iOS 18', width: 375, height: 667, dpr: 2, radius: 28, cutout: 'none', safeArea: { top: 20, bottom: 0 }, frameColor: '#18181b' },
  { id: 'pixel-9-pro-xl', name: 'Google Pixel 9 Pro XL', os: 'android', category: 'android-phone', osVersion: 'Android 15', width: 448, height: 998, dpr: 3, radius: 46, cutout: 'punch-hole', safeArea: { top: 38, bottom: 24 }, frameColor: '#1f2124' },
  { id: 'pixel-9-pro', name: 'Google Pixel 9 Pro', os: 'android', category: 'android-phone', osVersion: 'Android 15', width: 412, height: 915, dpr: 3, radius: 44, cutout: 'punch-hole', safeArea: { top: 36, bottom: 24 }, frameColor: '#1c1e21' },
  { id: 'pixel-8a', name: 'Google Pixel 8a', os: 'android', category: 'android-phone', osVersion: 'Android 15', width: 412, height: 915, dpr: 2.625, radius: 38, cutout: 'punch-hole', safeArea: { top: 34, bottom: 24 }, frameColor: '#20242a' },
  { id: 'galaxy-s24-ultra', name: 'Samsung Galaxy S24 Ultra', os: 'android', category: 'android-phone', osVersion: 'Android 14', width: 412, height: 915, dpr: 3.5, radius: 16, cutout: 'punch-hole', safeArea: { top: 34, bottom: 24 }, frameColor: '#2b2a27' },
  { id: 'galaxy-s24', name: 'Samsung Galaxy S24', os: 'android', category: 'android-phone', osVersion: 'Android 14', width: 360, height: 780, dpr: 3, radius: 36, cutout: 'punch-hole', safeArea: { top: 32, bottom: 24 }, frameColor: '#24262b' },
  { id: 'galaxy-a55', name: 'Samsung Galaxy A55', os: 'android', category: 'android-phone', osVersion: 'Android 14', width: 384, height: 854, dpr: 2.8125, radius: 36, cutout: 'punch-hole', safeArea: { top: 32, bottom: 24 }, frameColor: '#1d2432' },
  { id: 'galaxy-z-fold-6', name: 'Samsung Galaxy Z Fold 6 (Unfolded)', os: 'android', category: 'android-phone', osVersion: 'Android 14', width: 690, height: 829, dpr: 3, radius: 26, cutout: 'none', safeArea: { top: 28, bottom: 24 }, frameColor: '#22252b' },
  { id: 'oneplus-12', name: 'OnePlus 12', os: 'android', category: 'android-phone', osVersion: 'Android 15', width: 412, height: 919, dpr: 3.5, radius: 40, cutout: 'punch-hole', safeArea: { top: 34, bottom: 24 }, frameColor: '#192622' },
  { id: 'xiaomi-14-pro', name: 'Xiaomi 14 Pro', os: 'android', category: 'android-phone', osVersion: 'Android 14', width: 412, height: 915, dpr: 3.5, radius: 40, cutout: 'punch-hole', safeArea: { top: 34, bottom: 24 }, frameColor: '#1f2023' },
  { id: 'redmi-note-13', name: 'Xiaomi Redmi Note 13', os: 'android', category: 'android-phone', osVersion: 'Android 14', width: 393, height: 873, dpr: 2.75, radius: 34, cutout: 'punch-hole', safeArea: { top: 32, bottom: 24 }, frameColor: '#212529' },
  { id: 'ipad-mini', name: 'iPad mini (6th/7th gen)', os: 'ios', category: 'ipad', osVersion: 'iPadOS 18', width: 744, height: 1133, dpr: 2, radius: 30, cutout: 'none', safeArea: { top: 24, bottom: 20 }, frameColor: '#27272a' },
  { id: 'ipad-air-11', name: 'iPad Air 11"', os: 'ios', category: 'ipad', osVersion: 'iPadOS 18', width: 820, height: 1180, dpr: 2, radius: 32, cutout: 'none', safeArea: { top: 24, bottom: 20 }, frameColor: '#2c2f36' },
  { id: 'ipad-pro-11', name: 'iPad Pro 11" (M4)', os: 'ios', category: 'ipad', osVersion: 'iPadOS 18', width: 834, height: 1210, dpr: 2, radius: 32, cutout: 'none', safeArea: { top: 24, bottom: 20 }, frameColor: '#1f2024' },
  { id: 'ipad-pro-13', name: 'iPad Pro 13" (M4)', os: 'ios', category: 'ipad', osVersion: 'iPadOS 18', width: 1032, height: 1376, dpr: 2, radius: 34, cutout: 'none', safeArea: { top: 24, bottom: 20 }, frameColor: '#1f2024' },
  { id: 'galaxy-tab-s9', name: 'Samsung Galaxy Tab S9', os: 'android', category: 'android-tablet', osVersion: 'Android 14', width: 800, height: 1280, dpr: 2, radius: 26, cutout: 'none', safeArea: { top: 24, bottom: 20 }, frameColor: '#23252a' },
  { id: 'pixel-tablet', name: 'Google Pixel Tablet', os: 'android', category: 'android-tablet', osVersion: 'Android 15', width: 800, height: 1280, dpr: 2, radius: 28, cutout: 'none', safeArea: { top: 24, bottom: 20 }, frameColor: '#2a2b2e' },
];

const urlForm = document.getElementById('urlForm');
const urlInput = document.getElementById('urlInput');
const reloadBtn = document.getElementById('reloadBtn');
const deviceSelect = document.getElementById('deviceSelect');
const secondaryDeviceSelect = document.getElementById('secondaryDeviceSelect');
const dualBtn = document.getElementById('dualBtn');
const rotateBtn = document.getElementById('rotateBtn');
const networkSelect = document.getElementById('networkSelect');
const proxyBtn = document.getElementById('proxyBtn');
const zoomSelect = document.getElementById('zoomSelect');
const safeAreaBtn = document.getElementById('safeAreaBtn');
const screenshotBtn = document.getElementById('screenshotBtn');
const consoleBtn = document.getElementById('consoleBtn');
const themeBtn = document.getElementById('themeBtn');
const osBadge = document.getElementById('osBadge');
const netDot = document.getElementById('netDot');
const logCount = document.getElementById('logCount');

const stage = document.getElementById('stage');
const devicesRow = document.getElementById('devicesRow');
const consoleDrawer = document.getElementById('consoleDrawer');
const consoleBody = document.getElementById('consoleBody');
const clearConsoleBtn = document.getElementById('clearConsoleBtn');
const closeConsoleBtn = document.getElementById('closeConsoleBtn');
const evalForm = document.getElementById('evalForm');
const evalInput = document.getElementById('evalInput');
const evalTarget = document.getElementById('evalTarget');
const toastEl = document.getElementById('toast');

let devices = [];
let logs = [];
let logFilter = 'all';
let toastTimer = null;
let serverAvailable = false;

let state = {
  url: 'about:blank',
  device: 'iphone-16-pro',
  secondaryDevice: 'pixel-9-pro',
  dualMode: false,
  orientation: 'portrait',
  network: 'online',
  proxyMode: true,
  showSafeAreas: false,
  theme: 'dark',
};

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 3200);
}

function getTimeString() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

function normalizeUrl(raw) {
  const trimmed = (raw || '').trim();
  if (!trimmed || trimmed === 'about:blank') return 'about:blank';
  if (trimmed === 'demo://app') return 'demo://app';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `http://${trimmed}`;
}

function getDevice(id) {
  return devices.find((d) => d.id === id) || devices[1] || devices[0];
}

function buildDemoAppHtml(dev, slot) {
  const accent = dev.os === 'ios' ? '#0a84ff' : '#3ddc84';
  const osTag = dev.os === 'ios' ? 'SwiftUI / Safari WebKit' : 'Material You / Chrome';
  return `<!DOCTYPE html>
<html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>
  *{box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif}
  body{margin:0;background:#0b1120;color:#f8fafc;padding:18px 16px 24px}
  .top{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}
  .tag{font-size:11px;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,.08);color:${accent};font-weight:600}
  .card{background:linear-gradient(135deg,#1e293b,#0f172a);border:1px solid #334155;border-radius:18px;padding:18px;margin-bottom:14px}
  .balance{font-size:28px;font-weight:700;margin:6px 0 4px}
  .muted{font-size:12px;color:#94a3b8}
  .grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}
  .stat{background:#111827;border:1px solid #1f2937;border-radius:14px;padding:12px}
  .stat strong{display:block;font-size:16px;margin-top:4px}
  .btn{width:100%;padding:12px;border:0;border-radius:12px;background:${accent};color:#051018;font-weight:700;font-size:14px;cursor:pointer;margin-bottom:8px}
  .btn.sec{background:#1e293b;color:#e2e8f0;border:1px solid #334155}
  .list{display:flex;flex-direction:column;gap:8px;margin-top:12px}
  .row{display:flex;justify-content:space-between;padding:10px 12px;background:#111827;border-radius:10px;font-size:13px}
</style></head><body>
  <div class="top">
    <div><div class="muted">App Démo Mobile</div><strong>${dev.name}</strong></div>
    <span class="tag">${dev.osVersion}</span>
  </div>
  <div class="card">
    <div class="muted">${osTag} • ${dev.width}×${dev.height}</div>
    <div class="balance">14 820 €</div>
    <div class="muted">+12,4% ce mois-ci • Viewport temps réel</div>
  </div>
  <div class="grid">
    <div class="stat"><span class="muted">Latence</span><strong>24 ms</strong></div>
    <div class="stat"><span class="muted">Density</span><strong>${dev.dpr}x DPR</strong></div>
  </div>
  <button class="btn" onclick="parent.postMessage({type:'emulator-console',device:'${slot}',level:'info',message:'Action Paiement cliquée sur ${dev.name}'},'*')">Tester une action (+ log)</button>
  <button class="btn sec" onclick="parent.postMessage({type:'emulator-console',device:'${slot}',level:'error',message:'TypeError: Simulated API timeout on /api/checkout'},'*')">Simuler une erreur JS</button>
  <div class="list">
    <div class="row"><span>Abonnement Cloud</span><strong>-29,00 €</strong></div>
    <div class="row"><span>Virement Client #48</span><strong style="color:#22c55e">+1 450,00 €</strong></div>
    <div class="row"><span>API Stripe Payout</span><strong style="color:#22c55e">+620,00 €</strong></div>
  </div>
</body></html>`;
}

function buildFrameSrc(targetUrl, slot, deviceId) {
  if (targetUrl === 'about:blank' || targetUrl === 'demo://app') return 'about:blank';
  if (!state.proxyMode || !serverAvailable) return targetUrl;
  const qs = new URLSearchParams({
    url: targetUrl,
    slot,
    device: deviceId,
    net: state.network,
  });
  return `/proxy?${qs.toString()}`;
}

// Status bar glyphs, drawn to match iOS 18 and Android 15 (currentColor follows the page's light/dark).
const ICONS = {
  iosSignal: (bars) => `<svg width="17" height="11" viewBox="0 0 17 11">${[[0, 7, 4], [4.5, 5, 6], [9, 2.5, 8.5], [13.5, 0, 11]]
    .map(([x, y, h], i) => `<rect x="${x}" y="${y}" width="3" height="${h}" rx="1" opacity="${i < bars ? 1 : 0.3}"/>`).join('')}</svg>`,
  iosWifi: '<svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 2.3c2.2 0 4.2.8 5.7 2.2l1.2-1.2A9.8 9.8 0 0 0 8 .6 9.8 9.8 0 0 0 1.1 3.3l1.2 1.2A8.1 8.1 0 0 1 8 2.3Z"/><path d="M8 5.6c1.3 0 2.5.5 3.4 1.3l1.2-1.2A6.6 6.6 0 0 0 8 3.9a6.6 6.6 0 0 0-4.6 1.8l1.2 1.2c.9-.8 2.1-1.3 3.4-1.3Z"/><path d="M8 8.9c.5 0 .9.2 1.2.5L8 11.4 6.8 9.4c.3-.3.7-.5 1.2-.5Z"/></svg>',
  iosBattery: '<svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.8" fill="none" stroke="currentColor" opacity=".35"/><rect x="2" y="2" width="20" height="9" rx="2.3"/><path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z" opacity=".4"/></svg>',
  airplane: '<svg width="15" height="15" viewBox="0 0 24 24"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5Z"/></svg>',
  androidWifi: '<svg width="16" height="16" viewBox="0 0 24 24"><path d="M12 21 .7 8.3C3.8 5.6 7.7 4 12 4s8.2 1.6 11.3 4.3Z"/></svg>',
  androidSignal: (bars) => `<svg width="15" height="15" viewBox="0 0 24 24"><path d="M2 22h20V2Z" opacity=".3"/><path d="M${22 - bars * 5} 22h${bars * 5}V${22 - bars * 5}Z"/></svg>`,
  androidBattery: '<svg width="16" height="16" viewBox="0 0 24 24"><path d="M15.7 4H14V2h-4v2H8.3C7.6 4 7 4.6 7 5.3v15.3c0 .8.6 1.4 1.3 1.4h7.3c.8 0 1.4-.6 1.4-1.3V5.3C17 4.6 16.4 4 15.7 4Z"/></svg>',
};

function statusIcons(dev) {
  const net = state.network;
  if (dev.os === 'ios') {
    if (net === 'offline') return ICONS.airplane + ICONS.iosBattery;
    const cell = net === '3g' ? '<span class="net-label">3G</span>' : net === '4g' ? '<span class="net-label">4G</span>' : ICONS.iosWifi;
    return ICONS.iosSignal(net === '3g' ? 2 : net === '4g' ? 3 : 4) + cell + ICONS.iosBattery;
  }
  if (net === 'offline') return ICONS.airplane + ICONS.androidBattery;
  const wifi = net === 'online' ? ICONS.androidWifi : `<span class="net-label">${net.toUpperCase()}</span>`;
  return wifi + ICONS.androidSignal(net === '3g' ? 2 : net === '4g' ? 3 : 4) + ICONS.androidBattery;
}

// Colour the status and home bars like the page under them, as iOS and Android do.
function tintBars(screen, iframe) {
  let bg = 'rgb(15, 19, 26)'; // matches the empty state
  try {
    const doc = iframe.contentDocument;
    const loaded = iframe.srcdoc || (iframe.src && !iframe.src.startsWith('about:'));
    if (loaded && doc?.body) {
      const transparent = (c) => !c || c === 'transparent' || c === 'rgba(0, 0, 0, 0)';
      bg = [doc.body, doc.documentElement].map((el) => getComputedStyle(el).backgroundColor)
        .find((c) => !transparent(c)) || 'rgb(255, 255, 255)';
    }
  } catch { /* cross-origin (proxy off): keep the dark default */ }
  const [r, g, b] = bg.match(/[\d.]+/g).map(Number);
  screen.style.setProperty('--bar-bg', `rgb(${r}, ${g}, ${b})`);
  screen.style.setProperty('--bar-fg', 0.2126 * r + 0.7152 * g + 0.0722 * b > 150 ? '#000' : '#fff');
}

function createPhoneCard(slot, dev) {
  const isLandscape = state.orientation === 'landscape';
  const width = isLandscape ? dev.height : dev.width;
  const height = isLandscape ? dev.width : dev.height;
  const targetUrl = normalizeUrl(state.url);
  const isDemo = targetUrl === 'demo://app';
  const frameSrc = buildFrameSrc(targetUrl, slot, dev.id);
  const isTablet = dev.category === 'ipad' || dev.category === 'android-tablet';
  const legacy = dev.category === 'iphone' && dev.cutout === 'none'; // iPhone SE: home button, thick bezels
  const bezel = isTablet ? 20 : legacy ? 14 : dev.os === 'ios' ? 11 : 9;
  const screenRadius = legacy ? 0 : dev.radius;
  const frameRadius = legacy ? 54 : screenRadius + bezel;
  // iOS hides the status bar in landscape; Android keeps a slim one.
  const barTop = isLandscape ? (dev.os === 'ios' ? 0 : 24) : dev.safeArea.top;
  const barBottom = isLandscape ? (dev.os === 'ios' ? 20 : 0) : dev.safeArea.bottom;
  const time = getTimeString().replace(/^0/, '');
  // Landscape: browsers inset the page away from the cutout (iOS on both sides, Android on the camera side).
  const inset = isLandscape && dev.cutout !== 'none' ? dev.safeArea.top : 0;
  const sideInsets = inset ? `padding-left:${inset}px;${dev.os === 'ios' ? `padding-right:${inset}px;` : ''}` : '';

  const wrapper = document.createElement('div');
  wrapper.className = 'device-wrapper';
  wrapper.dataset.slot = slot;

  wrapper.innerHTML = `
    <div class="device-frame os-${dev.os} ${isTablet ? 'tablet' : 'phone'} ${legacy ? 'legacy' : ''} ${isLandscape ? 'landscape' : ''} ${dev.id.startsWith('galaxy') ? 'samsung' : ''}"
         style="--metal:${dev.frameColor};padding:${legacy ? `72px ${bezel}px` : `${bezel}px`};border-radius:${frameRadius}px">
      <span class="hw b1"></span><span class="hw b2"></span><span class="hw b3"></span><span class="hw b4"></span>
      ${legacy ? '<span class="earpiece"></span><span class="home-button"></span>' : ''}
      <div class="screen ${state.showSafeAreas ? 'show-safe-areas' : ''} ${isLandscape ? 'landscape' : ''}"
           style="width:${width}px;height:${height}px;border-radius:${screenRadius}px">
        <div class="cutout ${dev.cutout}"></div>
        <div class="status-bar os-${dev.os} ${barTop ? '' : 'hidden'}" style="height:${barTop}px">
          <span class="status-time">${time}</span>
          <span class="status-gap"></span>
          <span class="status-icons">${statusIcons(dev)}</span>
        </div>
        <div class="safe-area-overlay top" style="height:${barTop}px"></div>
        <div class="safe-area-overlay bottom" style="height:${barBottom}px"></div>
        <div class="viewport-host" style="${sideInsets}">
          <iframe
            data-slot="${slot}"
            title="${dev.name}"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-downloads"
          ></iframe>
          <div class="empty-state ${targetUrl === 'about:blank' ? '' : 'hidden'}">
            <h2>Prêt à émuler (${dev.os === 'ios' ? 'iOS' : 'Android'})</h2>
            <p>Entre une URL locale (ex. <code>http://localhost:3000</code>) ou lance l'app démo.</p>
            <div class="quick-links">
              <button type="button" class="chip" data-url="demo://app">App Démo</button>
              <button type="button" class="chip" data-url="http://localhost:3000">localhost:3000</button>
              <button type="button" class="chip" data-url="http://localhost:5173">localhost:5173</button>
              <button type="button" class="chip" data-url="http://localhost:8081">localhost:8081</button>
            </div>
          </div>
        </div>
        <div class="home-bar os-${dev.os} ${barBottom ? '' : 'hidden'}" style="height:${barBottom}px"><span class="home-indicator"></span></div>
      </div>
    </div>
    <footer class="device-meta">${dev.name} • ${width}×${height} • DPR ${dev.dpr}x • ${state.orientation}</footer>
  `;

  const iframe = wrapper.querySelector('iframe');
  const screen = wrapper.querySelector('.screen');
  tintBars(screen, iframe);
  iframe.addEventListener('load', () => {
    tintBars(screen, iframe);
    // Phones use overlay scrollbars; desktop ones would steal width from the viewport.
    try {
      iframe.contentDocument.head?.insertAdjacentHTML('beforeend',
        '<style data-mobile-emulator>html{scrollbar-width:none}::-webkit-scrollbar{display:none}</style>');
    } catch { /* cross-origin */ }
  });
  if (isDemo) {
    iframe.srcdoc = buildDemoAppHtml(dev, slot);
  } else {
    iframe.src = frameSrc;
  }

  wrapper.querySelectorAll('.chip').forEach((btn) => {
    btn.addEventListener('click', () => sendControl({ url: btn.dataset.url }));
  });

  return { wrapper, width, height };
}

let lastSize = [0, 0];

function applyZoom(totalWidth, maxHeight) {
  const val = zoomSelect.value;
  if (val !== 'auto') {
    devicesRow.style.transform = `scale(${Number(val)})`;
    return;
  }
  const availW = stage.clientWidth - 48;
  const availH = stage.clientHeight - 72;
  const scale = Math.min(1, availW / totalWidth, availH / maxHeight);
  devicesRow.style.transform = `scale(${Math.max(0.28, Number(scale.toFixed(3)))})`;
}

function render() {
  const primary = getDevice(state.device);
  const secondary = getDevice(state.secondaryDevice);
  if (!primary) return;

  document.body.dataset.theme = state.theme;
  osBadge.textContent = state.dualMode
    ? `${primary.osVersion} + ${secondary.osVersion}`
    : primary.osVersion;

  deviceSelect.value = primary.id;
  secondaryDeviceSelect.value = secondary.id;
  secondaryDeviceSelect.classList.toggle('hidden', !state.dualMode);
  dualBtn.classList.toggle('active', Boolean(state.dualMode));
  networkSelect.value = state.network;
  proxyBtn.classList.toggle('active', Boolean(state.proxyMode));
  safeAreaBtn.classList.toggle('active', Boolean(state.showSafeAreas));

  netDot.className = 'dot';
  if (state.network === 'offline') netDot.classList.add('offline');
  else if (state.network === '3g' || state.network === '4g') netDot.classList.add('warn');

  const targetUrl = normalizeUrl(state.url);
  urlInput.value = targetUrl === 'about:blank' ? '' : targetUrl;

  devicesRow.innerHTML = '';
  const slots = state.dualMode
    ? [
        { slot: 'primary', dev: primary },
        { slot: 'secondary', dev: secondary },
      ]
    : [{ slot: 'primary', dev: primary }];

  let totalW = 0;
  let maxH = 0;
  for (const s of slots) {
    const card = createPhoneCard(s.slot, s.dev);
    devicesRow.appendChild(card.wrapper);
    totalW += card.width + 28;
    maxH = Math.max(maxH, card.height + 58);
  }
  if (slots.length > 1) totalW += 36;

  lastSize = [totalW, maxH];
  applyZoom(totalW, maxH);
}

function appendLocalLog(entry) {
  logs.push({
    timestamp: new Date().toISOString(),
    level: entry.level || 'log',
    device: entry.device || 'primary',
    message: String(entry.message ?? ''),
  });
  if (logs.length > 300) logs.shift();
  renderLogs();
}

// Lines the human picked to send to the agent (log objects, so they survive re-renders).
const selectedLogs = new Set();

function formatLog(l) {
  return `[${(l.timestamp || '').slice(11, 19)}] ${l.level} ${l.device}: ${l.message}`;
}

function renderLogs() {
  const filtered = logFilter === 'all' ? logs
    : logFilter === 'agent' ? logs.filter((l) => l.level === 'agent' || l.level === 'human')
    : logs.filter((l) => l.level === logFilter);
  const errorCount = logs.filter((l) => l.level === 'error').length;
  logCount.textContent = String(logs.length);
  logCount.classList.toggle('has-error', errorCount > 0);
  for (const l of selectedLogs) if (!logs.includes(l)) selectedLogs.delete(l);
  document.getElementById('selectionHint').textContent = selectedLogs.size
    ? `${selectedLogs.size} ligne(s) sélectionnée(s)` : 'Clique des lignes pour les sélectionner';

  consoleBody.innerHTML = '';
  for (const item of filtered) {
    const row = document.createElement('div');
    row.className = `log-row ${item.level}${selectedLogs.has(item) ? ' selected' : ''}`;
    row.innerHTML = '<span class="log-time"></span><span class="log-tag"></span><span class="log-msg"></span>';
    row.querySelector('.log-time').textContent = item.timestamp ? item.timestamp.slice(11, 19) : '';
    row.querySelector('.log-tag').textContent = item.level === 'agent' ? '🤖 agent' : item.level === 'human' ? '🧑 toi' : item.device;
    row.querySelector('.log-msg').textContent = item.message;
    row.addEventListener('click', () => {
      if (window.getSelection()?.toString()) return; // let the human copy text without toggling
      if (selectedLogs.has(item)) selectedLogs.delete(item); else selectedLogs.add(item);
      renderLogs();
    });
    consoleBody.appendChild(row);
  }
  consoleBody.scrollTop = consoleBody.scrollHeight;
}

async function sendToAgent() {
  const message = evalInput.value.trim();
  const picked = logs.filter((l) => selectedLogs.has(l)).map(formatLog);
  if (!message && !picked.length) return showToast('Écris un message ou sélectionne des lignes');
  if (!serverAvailable) return showToast('Serveur indisponible');
  const res = await fetch('/api/inbox', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, logs: picked }),
  });
  if (!res.ok) return showToast("Échec de l'envoi à l'agent");
  evalInput.value = '';
  selectedLogs.clear();
  renderLogs();
  showToast("Envoyé à l'agent");
}

async function copyLogs() {
  const picked = logs.filter((l) => selectedLogs.has(l));
  const lines = (picked.length ? picked : logs.filter((l) => l.level === 'error')).map(formatLog);
  if (!lines.length) return showToast('Rien à copier');
  await navigator.clipboard.writeText(`Logs from the mobile emulator (${state.url}, ${state.device}):\n${lines.join('\n')}`);
  showToast(`${lines.length} ligne(s) copiée(s)`);
}

async function sendControl(patch) {
  if (!serverAvailable) {
    state = { ...state, ...patch };
    render();
    return;
  }
  await fetch('/api/control', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patch),
  });
}

async function captureScreenshot() {
  // In the emulator window the server captures the live phone, frame included, without a share-screen prompt.
  if (serverAvailable) {
    try {
      const r = await (await fetch('/api/screenshot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ frame: true, inline: true }),
      })).json();
      if (r.ok && r.mode === 'live') {
        const a = document.createElement('a');
        a.href = r.dataUrl;
        a.download = r.path.split(/[\\/]/).pop();
        a.click();
        return showToast(`Capture enregistrée : screenshots/${a.download}`);
      }
    } catch { /* fall back to screen sharing below */ }
  }
  try {
    const stream = await navigator.mediaDevices.getDisplayMedia({
      video: { preferCurrentTab: true },
      audio: false,
    });
    const video = document.createElement('video');
    video.srcObject = stream;
    await video.play();
    await new Promise((r) => setTimeout(r, 150));

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    stream.getTracks().forEach((t) => t.stop());

    const dataUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `emulator-${state.device}-${Date.now()}.png`;
    a.click();

    if (serverAvailable) {
      const res = await fetch('/api/screenshots', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dataUrl }),
      });
      const saved = await res.json();
      if (saved.ok) showToast(`Capture enregistrée : screenshots/${saved.filename}`);
    } else {
      showToast('Capture PNG téléchargée');
    }
  } catch (err) {
    showToast(`Capture annulée ou indisponible (${err.message})`);
  }
}

// ---- Agent actions (POST /api/act). Works because the proxied app shares our origin. ----
const INTERACTIVE = 'a[href],button,input,textarea,select,summary,[role=button],[role=link],[role=tab],[role=checkbox],[role=switch],[role=menuitem],[onclick],[contenteditable=true]';

function describe(el) {
  const label = el.getAttribute('aria-label') || el.innerText || el.value || el.placeholder || el.title || el.alt || '';
  const role = el.getAttribute('role') || (el.tagName === 'INPUT' ? `input[${el.type}]` : el.tagName.toLowerCase());
  return `${role} "${label.trim().replace(/\s+/g, ' ').slice(0, 80)}"`;
}

function isVisible(el, win) {
  const r = el.getBoundingClientRect();
  const s = win.getComputedStyle(el);
  return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none';
}

function findTarget(doc, win, { ref, selector, text, x, y }) {
  if (ref != null) return win.__emuRefs?.[ref] || null;
  if (selector) return doc.querySelector(selector);
  if (x != null && y != null) return doc.elementFromPoint(Number(x), Number(y));
  if (!text) return null;
  const needle = String(text).toLowerCase();
  const matches = (el) => describe(el).toLowerCase().includes(needle);
  // Prefer interactive elements, then the smallest visible element containing the text.
  const interactive = [...doc.querySelectorAll(INTERACTIVE)].filter((el) => isVisible(el, win) && matches(el));
  if (interactive.length) return interactive[0];
  const all = [...doc.body.querySelectorAll('*')].filter((el) => isVisible(el, win) && el.innerText?.toLowerCase().includes(needle));
  return all.sort((a, b) => a.innerText.length - b.innerText.length)[0] || null;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Fire pointer, mouse and touch events like a finger would (touch handlers, gesture libs, click handlers).
function fire(win, el, type, cx, cy) {
  const opts = { bubbles: true, cancelable: true, view: win, clientX: cx, clientY: cy, pointerType: 'touch', isPrimary: true };
  if (type.startsWith('pointer')) el.dispatchEvent(new win.PointerEvent(type, opts));
  else if (type.startsWith('touch')) {
    try {
      const touch = new win.Touch({ identifier: 1, target: el, clientX: cx, clientY: cy });
      const list = type === 'touchend' ? [] : [touch];
      el.dispatchEvent(new win.TouchEvent(type, { ...opts, touches: list, targetTouches: list, changedTouches: [touch] }));
    } catch { /* Touch constructor unavailable */ }
  } else el.dispatchEvent(new win.MouseEvent(type, opts));
}

function center(el) {
  const r = el.getBoundingClientRect();
  return [r.x + r.width / 2, r.y + r.height / 2];
}

function tapOnce(win, el) {
  const [cx, cy] = center(el);
  for (const t of ['pointerdown', 'touchstart', 'mousedown', 'pointerup', 'touchend', 'mouseup']) fire(win, el, t, cx, cy);
  el.focus?.();
  el.click();
}

function scrollableParent(win, el, axis) {
  for (let n = el; n && n !== win.document.documentElement; n = n.parentElement) {
    const s = win.getComputedStyle(n);
    const overflow = axis === 'x' ? s.overflowX : s.overflowY;
    const room = axis === 'x' ? n.scrollWidth > n.clientWidth : n.scrollHeight > n.clientHeight;
    if (room && /(auto|scroll)/.test(overflow)) return n;
  }
  return null;
}

function setValue(win, el, value) {
  const proto = el instanceof win.HTMLTextAreaElement ? win.HTMLTextAreaElement.prototype : win.HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
  if (el.isContentEditable) el.textContent = value;
  else if (setter) setter.call(el, value); // native setter, so React/Vue controlled inputs see the change
  el.dispatchEvent(new win.Event('input', { bubbles: true }));
  el.dispatchEvent(new win.Event('change', { bubbles: true }));
}

function pressKey(win, doc, key) {
  const k = String(key || '');
  const lower = k.toLowerCase();
  if (lower === 'back') { win.history.back(); return { ok: true }; }
  if (lower === 'forward') { win.history.forward(); return { ok: true }; }
  if (lower === 'reload') { win.location.reload(); return { ok: true }; }
  const el = doc.activeElement || doc.body;
  const name = { enter: 'Enter', tab: 'Tab', escape: 'Escape', esc: 'Escape', backspace: 'Backspace', space: ' ',
    up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight' }[lower] || k;
  const opts = { key: name, code: name === ' ' ? 'Space' : name, bubbles: true, cancelable: true };
  const go = el.dispatchEvent(new win.KeyboardEvent('keydown', opts));
  if (go && name === 'Enter' && el.form) el.form.requestSubmit();
  if (go && name === 'Backspace' && 'value' in el) setValue(win, el, el.value.slice(0, -1));
  if (go && name === 'Tab') {
    const focusables = [...doc.querySelectorAll(INTERACTIVE)].filter((n) => isVisible(n, win) && !n.disabled);
    focusables[(focusables.indexOf(el) + 1) % focusables.length]?.focus();
  }
  el.dispatchEvent(new win.KeyboardEvent('keyup', opts));
  return { ok: true, focused: doc.activeElement && doc.activeElement !== doc.body ? describe(doc.activeElement) : null };
}

async function runAct(act) {
  const frame = document.querySelector(`iframe[data-slot="${act.slot || 'primary'}"]`);
  let doc, win;
  try { doc = frame.contentDocument; win = frame.contentWindow; } catch { /* cross-origin */ }
  if (!doc?.body) return { ok: false, error: 'Phone page not reachable. Is Proxy on and the page loaded?' };

  if (act.action === 'snapshot') {
    const els = [...doc.querySelectorAll(INTERACTIVE)].filter((el) => isVisible(el, win));
    win.__emuRefs = els;
    return {
      ok: true,
      url: win.location.href.includes('/proxy?') ? state.url : win.location.href,
      title: doc.title,
      viewport: { width: win.innerWidth, height: win.innerHeight, scrollY: Math.round(win.scrollY) },
      focused: doc.activeElement && doc.activeElement !== doc.body ? describe(doc.activeElement) : null,
      elements: els.map((el, i) => {
        const r = el.getBoundingClientRect();
        return `[${i}] ${describe(el)} @${Math.round(r.x + r.width / 2)},${Math.round(r.y + r.height / 2)}${el.disabled ? ' disabled' : ''}`;
      }),
      text: doc.body.innerText.replace(/\n{3,}/g, '\n\n').slice(0, 3000),
    };
  }
  if (act.action === 'eval') {
    try {
      const value = await win.eval(String(act.code));
      return { ok: true, value: typeof value === 'object' ? JSON.parse(JSON.stringify(value ?? null)) : String(value) };
    } catch (err) {
      return { ok: false, error: String(err) };
    }
  }
  if (act.action === 'press') return pressKey(win, doc, act.key);
  if (act.action === 'wait_for') {
    const needle = String(act.text || '').toLowerCase();
    const deadline = Date.now() + (Number(act.timeout) || 5000);
    while (Date.now() < deadline) {
      const found = doc.body?.innerText.toLowerCase().includes(needle);
      if (act.gone ? !found : found) return { ok: true };
      await sleep(100);
      doc = frame.contentDocument; // the page may have reloaded
    }
    return { ok: false, error: `"${act.text}" ${act.gone ? 'still visible' : 'not found'} after ${Number(act.timeout) || 5000}ms` };
  }
  if (act.action === 'scroll' || act.action === 'swipe') {
    const dir = act.direction || (act.action === 'swipe' ? 'up' : 'down');
    // A finger swiping up scrolls the content down.
    const sign = act.action === 'swipe' ? (dir === 'up' || dir === 'left' ? 1 : -1) : (dir === 'down' || dir === 'right' ? 1 : -1);
    const axis = dir === 'left' || dir === 'right' ? 'x' : 'y';
    const el = findTarget(doc, win, act);
    if (act.action === 'scroll' && el) {
      el.scrollIntoView({ block: 'center' });
      return { ok: true, scrollY: Math.round(win.scrollY) };
    }
    const amount = Number(act.distance ?? act.amount) || (axis === 'x' ? win.innerWidth : win.innerHeight) * 0.7;
    if (act.action === 'swipe') {
      const origin = el || doc.elementFromPoint(win.innerWidth / 2, win.innerHeight / 2) || doc.body;
      const [sx, sy] = center(origin);
      fire(win, origin, 'pointerdown', sx, sy); fire(win, origin, 'touchstart', sx, sy);
      for (let i = 1; i <= 8; i++) {
        const dx = axis === 'x' ? -sign * amount * i / 8 : 0;
        const dy = axis === 'y' ? -sign * amount * i / 8 : 0;
        fire(win, origin, 'pointermove', sx + dx, sy + dy); fire(win, origin, 'touchmove', sx + dx, sy + dy);
        await sleep(16);
      }
      fire(win, origin, 'pointerup', sx, sy); fire(win, origin, 'touchend', sx, sy);
    }
    const scroller = scrollableParent(win, el || doc.elementFromPoint(win.innerWidth / 2, win.innerHeight / 2) || doc.body, axis);
    (scroller || win).scrollBy({ [axis === 'x' ? 'left' : 'top']: sign * amount, behavior: 'instant' });
    return { ok: true, scrollY: Math.round(win.scrollY), scrollX: Math.round(win.scrollX) };
  }

  const el = act.action === 'type' && act.ref == null && !act.selector && !act.text ? doc.activeElement : findTarget(doc, win, act);
  if (!el || el === doc.body) return { ok: false, error: 'Element not found. Run a snapshot to get refs.' };
  if (act.x == null) el.scrollIntoView({ block: 'center' });

  if (act.action === 'tap') {
    tapOnce(win, el);
    return { ok: true, tapped: describe(el) };
  }
  if (act.action === 'double_tap') {
    tapOnce(win, el);
    await sleep(60);
    tapOnce(win, el);
    const [cx, cy] = center(el);
    fire(win, el, 'dblclick', cx, cy);
    return { ok: true, tapped: describe(el) };
  }
  if (act.action === 'long_press') {
    const [cx, cy] = center(el);
    fire(win, el, 'pointerdown', cx, cy); fire(win, el, 'touchstart', cx, cy); fire(win, el, 'mousedown', cx, cy);
    await sleep(Number(act.ms) || 600);
    fire(win, el, 'contextmenu', cx, cy);
    fire(win, el, 'pointerup', cx, cy); fire(win, el, 'touchend', cx, cy); fire(win, el, 'mouseup', cx, cy);
    return { ok: true, pressed: describe(el) };
  }

  // type
  el.focus();
  setValue(win, el, String(act.value ?? ''));
  if (act.submit) pressKey(win, doc, 'Enter');
  return { ok: true, typed: describe(el) };
}

urlForm.addEventListener('submit', (e) => {
  e.preventDefault();
  sendControl({ url: normalizeUrl(urlInput.value) });
});

reloadBtn.addEventListener('click', () => render());
deviceSelect.addEventListener('change', () => sendControl({ device: deviceSelect.value }));
secondaryDeviceSelect.addEventListener('change', () =>
  sendControl({ secondaryDevice: secondaryDeviceSelect.value })
);
dualBtn.addEventListener('click', () => sendControl({ dualMode: !state.dualMode }));
rotateBtn.addEventListener('click', () =>
  sendControl({ orientation: state.orientation === 'portrait' ? 'landscape' : 'portrait' })
);
networkSelect.addEventListener('change', () => sendControl({ network: networkSelect.value }));
proxyBtn.addEventListener('click', () => sendControl({ proxyMode: !state.proxyMode }));
zoomSelect.addEventListener('change', () => applyZoom(...lastSize));
safeAreaBtn.addEventListener('click', () => sendControl({ showSafeAreas: !state.showSafeAreas }));
themeBtn.addEventListener('click', () =>
  sendControl({ theme: state.theme === 'dark' ? 'light' : 'dark' })
);
screenshotBtn.addEventListener('click', captureScreenshot);

function toggleConsole() {
  const hidden = consoleDrawer.classList.toggle('hidden');
  consoleBtn.classList.toggle('active', !hidden);
  applyZoom(...lastSize);
}

consoleBtn.addEventListener('click', toggleConsole);
closeConsoleBtn.addEventListener('click', toggleConsole);

clearConsoleBtn.addEventListener('click', async () => {
  if (serverAvailable) {
    await fetch('/api/logs', { method: 'DELETE' });
  } else {
    logs = [];
    renderLogs();
  }
});

document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    logFilter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderLogs();
  });
});

evalForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const code = evalInput.value.trim();
  if (!code) return;
  const target = evalTarget.value;
  document.querySelectorAll('iframe[data-slot]').forEach((frame) => {
    if (target === 'all' || frame.dataset.slot === target) {
      frame.contentWindow?.postMessage({ type: 'emulator-eval', target, code }, '*');
    }
  });
  evalInput.value = '';
});

document.getElementById('sendAgentBtn').addEventListener('click', sendToAgent);
document.getElementById('copyLogsBtn').addEventListener('click', copyLogs);
evalInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    sendToAgent();
  }
});

window.addEventListener('message', (ev) => {
  if (!ev.data || ev.data.type !== 'emulator-console') return;
  if (serverAvailable) {
    fetch('/api/logs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        level: ev.data.level,
        device: ev.data.device,
        message: ev.data.message,
      }),
    });
  } else {
    appendLocalLog(ev.data);
  }
});

// Resizing only rescales: rebuilding the phones would reload the app and lose its state.
window.addEventListener('resize', () => applyZoom(...lastSize));
window.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT') return;
  const key = e.key.toLowerCase();
  if (key === 'r') rotateBtn.click();
  else if (key === 'd') dualBtn.click();
  else if (key === 'c') toggleConsole();
});

function populateDeviceSelect(selectEl) {
  selectEl.innerHTML = '';
  const groups = {
    iphone: { label: 'iPhone', el: document.createElement('optgroup') },
    'android-phone': { label: 'Android Phones', el: document.createElement('optgroup') },
    ipad: { label: 'iPad', el: document.createElement('optgroup') },
    'android-tablet': { label: 'Tablettes Android', el: document.createElement('optgroup') },
  };
  for (const g of Object.values(groups)) {
    g.el.label = g.label;
  }
  for (const d of devices) {
    const opt = document.createElement('option');
    opt.value = d.id;
    opt.textContent = `${d.name} (${d.width}×${d.height})`;
    const key = d.category || (d.os === 'ios' ? 'iphone' : 'android-phone');
    (groups[key] || groups['android-phone']).el.appendChild(opt);
  }
  for (const g of Object.values(groups)) {
    if (g.el.children.length > 0) selectEl.appendChild(g.el);
  }
}

async function init() {
  const params = new URLSearchParams(window.location.search);

  try {
    const [devRes, stateRes, logsRes] = await Promise.all([
      fetch('/api/devices'),
      fetch('/api/state'),
      fetch('/api/logs'),
    ]);
    if (!devRes.ok) throw new Error('No backend');
    devices = await devRes.json();
    state = await stateRes.json();
    logs = await logsRes.json();
    serverAvailable = true;
  } catch {
    devices = FALLBACK_DEVICES;
    serverAvailable = false;
  }

  const patch = {};
  if (params.get('demo') === '1') patch.url = 'demo://app';
  if (params.get('dual') === '1') patch.dualMode = true;
  if (params.get('device')) patch.device = params.get('device');
  if (params.get('secondary')) patch.secondaryDevice = params.get('secondary');
  if (params.get('network')) patch.network = params.get('network');
  if (params.get('safe') === '1') patch.showSafeAreas = true;
  if (params.get('landscape') === '1') patch.orientation = 'landscape';
  // With a server, its state wins on every SSE event, so URL params must go through it.
  if (serverAvailable && Object.keys(patch).length) sendControl(patch);
  state = { ...state, ...patch };

  populateDeviceSelect(deviceSelect);
  populateDeviceSelect(secondaryDeviceSelect);

  if (params.get('console') === '1') {
    consoleDrawer.classList.remove('hidden');
    consoleBtn.classList.add('active');
    if (logs.length === 0) {
      logs = [
        { timestamp: new Date().toISOString(), level: 'info', device: 'primary', message: 'App mounted on iPhone 16 Pro (393x852 @3x)' },
        { timestamp: new Date().toISOString(), level: 'log', device: 'secondary', message: 'Hydration complete on Google Pixel 9 Pro (412x915 @3x)' },
        { timestamp: new Date().toISOString(), level: 'warn', device: 'primary', message: 'Slow 3G network profile active (~650ms latency)' },
      ];
    }
  }

  render();
  renderLogs();

  if (serverAvailable) {
    // Lets the server match this page in the DevTools window for live screenshots.
    window.__emuPageId = Math.random().toString(36).slice(2);
    const events = new EventSource(`/api/events?page=${window.__emuPageId}`);
    events.addEventListener('state', (ev) => {
      const next = JSON.parse(ev.data);
      const key = (s) => JSON.stringify({ ...s, updatedAt: 0, pagesOpen: 0 });
      const changed = key(next) !== key(state);
      state = next;
      if (changed) render(); // an unchanged state must not reload the app and lose its state
    });
    events.addEventListener('log', (ev) => {
      logs.push(JSON.parse(ev.data));
      if (logs.length > 300) logs.shift();
      renderLogs();
    });
    events.addEventListener('act', async (ev) => {
      const act = JSON.parse(ev.data);
      let result;
      try { result = await runAct(act); } catch (err) { result = { ok: false, error: String(err) }; }
      fetch('/api/act/result', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: act.id, result }),
      });
    });
    events.addEventListener('logs-cleared', () => {
      logs = [];
      renderLogs();
    });
  }
}

init();
