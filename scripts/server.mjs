#!/usr/bin/env node
import http from 'node:http';
import https from 'node:https';
import fs from 'node:fs';
import os from 'node:os';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEVICES, getDeviceById } from './devices.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const UI_DIR = path.join(ROOT_DIR, 'ui');
const SCREENSHOTS_DIR = path.join(ROOT_DIR, 'screenshots');

const NETWORK_PROFILES = {
  online: { label: 'Online', delayMs: 0, offline: false },
  '4g': { label: 'Fast 4G', delayMs: 90, offline: false },
  '3g': { label: 'Slow 3G', delayMs: 650, offline: false },
  offline: { label: 'Offline', delayMs: 0, offline: true },
};

// "3000" -> http://localhost:3000, "localhost:5173/x" -> http://localhost:5173/x
function toUrl(input) {
  if (/^\d+$/.test(input)) return `http://localhost:${input}`;
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(input) || input.startsWith('about:')) return input;
  return `http://${input}`;
}

function parseArgs(argv) {
  const args = {
    url: 'about:blank',
    device: 'iphone-16-pro',
    secondaryDevice: 'pixel-9-pro',
    dualMode: false,
    orientation: 'portrait',
    network: 'online',
    proxyMode: true,
    port: 4173,
    host: '127.0.0.1',
    listDevices: false,
    demo: false,
    json: false,
    help: false,
    open: Boolean(process.stdout.isTTY), // agents run without a TTY: no stray browser windows for them
  };

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === '--url' && argv[i + 1]) args.url = argv[++i];
    else if (token === '--device' && argv[i + 1]) args.device = argv[++i];
    else if (token === '--secondary-device' && argv[i + 1]) args.secondaryDevice = argv[++i];
    else if (token === '--dual') args.dualMode = true;
    else if (token === '--orientation' && argv[i + 1]) args.orientation = argv[++i];
    else if (token === '--network' && argv[i + 1]) args.network = argv[++i];
    else if (token === '--no-proxy') args.proxyMode = false;
    else if (token === '--port' && argv[i + 1]) args.port = Number(argv[++i]);
    else if (token === '--host' && argv[i + 1]) args.host = argv[++i];
    else if (token === '--list-devices') args.listDevices = true;
    else if (token === '--demo') args.demo = true;
    else if (token === '--json') args.json = true;
    else if (token === '--help' || token === '-h') args.help = true;
    else if (token === '--open') args.open = true;
    else if (token === '--no-open') args.open = false;
    else if (!token.startsWith('-')) args.url = toUrl(token);
  }
  return args;
}

function printHelp() {
  console.log(`mobile-emulator-skill - Lightweight Android & iOS phone emulator

Usage:
  npx mobile-emulator-skill [url|port] [options]
  npx mobile-emulator-skill 3000      # shows http://localhost:3000 in a phone

Options:
  --url <URL>                Target URL to load inside the phone (default: about:blank)
  --device <ID>              Primary device preset ID (default: iphone-16-pro)
  --secondary-device <ID>    Secondary device ID for dual mode (default: pixel-9-pro)
  --dual                     Start in dual side-by-side mode (iOS + Android)
  --orientation <mode>       portrait | landscape (default: portrait)
  --network <profile>        online | 4g | 3g | offline (default: online)
  --no-proxy                 Load iframe directly instead of using the local bridge proxy
  --port <PORT>              Local server port (default: 4173)
  --host <HOST>              Bind address (default: 127.0.0.1)
  --demo                     Start on the home screen with the built-in demo app
  --list-devices             List available device presets
  --json                     Output JSON when used with --list-devices
  --open / --no-open         Open the emulator in your browser (default: on in a terminal)
  -h, --help                 Show this help message
`);
}

const args = parseArgs(process.argv.slice(2));

if (args.help) {
  printHelp();
  process.exit(0);
}

if (args.listDevices) {
  if (args.json) {
    console.log(JSON.stringify(DEVICES, null, 2));
  } else {
    for (const d of DEVICES) {
      console.log(
        `${d.id.padEnd(18)} ${d.name.padEnd(26)} ${d.osVersion.padEnd(12)} ${d.width}x${d.height} @${d.dpr}x`
      );
    }
  }
  process.exit(0);
}

// Built-in showcase app (ui/demo), served by this server.
const DEMO_URL = `http://127.0.0.1:${args.port}/demo/index.html`;
const startUrl = args.demo ? DEMO_URL : args.url;

const state = {
  url: startUrl,
  // Home screen shown instead of the app; tapping an app icon opens it.
  home: args.demo || startUrl === 'about:blank',
  // Apps on the home screen: every URL opened gets "installed", like a PWA.
  installed: [DEMO_URL, ...(startUrl.startsWith('http') && startUrl !== DEMO_URL ? [startUrl] : [])],
  demoUrl: DEMO_URL,
  device: getDeviceById(args.device).id,
  secondaryDevice: getDeviceById(args.secondaryDevice).id,
  dualMode: Boolean(args.dualMode),
  orientation: args.orientation === 'landscape' ? 'landscape' : 'portrait',
  network: NETWORK_PROFILES[args.network] ? args.network : 'online',
  proxyMode: Boolean(args.proxyMode),
  showSafeAreas: false,
  theme: 'dark',
  updatedAt: Date.now(),
};

const consoleLogs = [];
const MAX_LOGS = 300;
const sseClients = new Set();

function broadcast(eventName, payloadObj) {
  const payload = `event: ${eventName}\ndata: ${JSON.stringify(payloadObj)}\n\n`;
  for (const res of sseClients) {
    res.write(payload);
  }
}

// Agent actions run in the emulator page (same origin as the proxied app); we wait for its answer.
const pendingActs = new Map();
let actSeq = 0;

const ACTIONS = ['snapshot', 'tap', 'double_tap', 'long_press', 'swipe', 'type', 'press', 'scroll', 'wait_for', 'eval'];

function runAct(action) {
  // Only the most recently opened emulator tab acts, so two open tabs never tap twice.
  const client = [...sseClients].at(-1);
  if (!client) return Promise.resolve({ ok: false, error: `No emulator page open. Open http://${args.host}:${args.port} first.` });
  const id = ++actSeq;
  const limitMs = 10000 + (Number(action.timeout) || 0) + (Number(action.ms) || 0);
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      pendingActs.delete(id);
      resolve({ ok: false, error: `Timed out waiting for the emulator page (${limitMs / 1000}s)` });
    }, limitMs);
    pendingActs.set(id, (result) => { clearTimeout(timer); resolve(result); });
    client.write(`event: act\ndata: ${JSON.stringify({ ...action, id })}\n\n`);
  });
}

// Show every agent action in the console, so the human sees what the agent does.
function echoAct(act, result) {
  if (act.action === 'snapshot') return;
  const target = act.ref != null ? `[${act.ref}]` : act.text ? `"${act.text}"` : act.selector || (act.x != null ? `(${act.x},${act.y})` : '');
  const detail = act.action === 'eval' ? act.code : act.action === 'type' ? `${target} ← "${act.value ?? ''}"`
    : act.action === 'press' ? act.key : act.action === 'swipe' || act.action === 'scroll' ? `${act.direction || ''} ${target}` : target;
  const outcome = result.ok ? `✓${result.value !== undefined ? ` → ${JSON.stringify(result.value).slice(0, 200)}` : ''}` : `✗ ${result.error}`;
  pushLog({ level: 'agent', device: act.slot || 'primary', message: `${act.action} ${detail} ${outcome}`.replace(/\s+/g, ' ') });
}

async function runSteps(body) {
  if (body.action !== 'batch') {
    const result = await runAct(body);
    echoAct(body, result);
    return result;
  }
  const results = [];
  for (const step of Array.isArray(body.steps) ? body.steps : []) {
    if (step.action === 'delay') {
      await new Promise((r) => setTimeout(r, Math.min(Number(step.ms) || 300, 10000)));
      continue;
    }
    if (!ACTIONS.includes(step.action)) return { ok: false, error: `Unknown step action: ${step.action}`, results };
    const result = await runAct({ slot: body.slot, ...step });
    echoAct({ slot: body.slot, ...step }, result);
    results.push(result);
    if (!result.ok) return { ok: false, error: `Step ${results.length} failed: ${result.error}`, results };
  }
  const snapshot = body.snapshot ? await runAct({ action: 'snapshot', slot: body.slot }) : undefined;
  return { ok: true, results, snapshot };
}

// Human → agent messages, sent from the console. Agents read them with GET /api/inbox?wait=30.
const inbox = [];
const inboxWaiters = new Set();

function takeInbox() {
  return inbox.splice(0, inbox.length);
}

const BROWSER_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  '/usr/bin/microsoft-edge', '/snap/bin/chromium',
].filter(Boolean);

const findBrowser = () => BROWSER_CANDIDATES.find((p) => fs.existsSync(p));
// The emulator window gets a DevTools port so screenshots can show the live screen, after taps and typing.
// It uses its own profile: the port never exposes the user's normal browser, cookies or tabs.
const CDP_PORT = args.port + 5000;
// One profile per port: Chrome hands a second launch with the same profile to the first instance, ignoring its port.
const WINDOW_PROFILE = path.join(os.tmpdir(), `mobile-emulator-skill-window-${args.port}`);

function openWindow() {
  const url = `http://${args.host}:${args.port}`;
  const browser = findBrowser();
  if (browser) {
    spawn(browser, [
      `--app=${url}`, `--remote-debugging-port=${CDP_PORT}`, `--user-data-dir=${WINDOW_PROFILE}`,
      '--no-first-run', '--no-default-browser-check', '--window-size=900,1050',
    ], { stdio: 'ignore', detached: true }).on('error', () => {}).unref();
    return 'app-window';
  }
  const [cmd, cmdArgs] = process.platform === 'win32' ? ['cmd', ['/c', 'start', '', url]]
    : process.platform === 'darwin' ? ['open', [url]] : ['xdg-open', [url]];
  spawn(cmd, cmdArgs, { stdio: 'ignore', detached: true }).on('error', () => {}).unref();
  return 'default-browser';
}

// Live capture of the emulator window through the Chrome DevTools Protocol (Node 22+ has WebSocket built in).
async function cdpSession(wsUrl) {
  const ws = new WebSocket(wsUrl);
  const pending = new Map();
  let seq = 0;
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    pending.get(msg.id)?.(msg);
  };
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = () => reject(new Error('DevTools connection failed')); });
  return {
    send: (method, params) => new Promise((resolve, reject) => {
      const id = ++seq;
      pending.set(id, (msg) => (msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result)));
      ws.send(JSON.stringify({ id, method, params }));
    }),
    close: () => ws.close(),
  };
}

async function liveCapture(slot, withFrame, settleMs = 0) {
  if (typeof WebSocket === 'undefined') throw new Error('Node 22+ needed for live screenshots');
  const activeId = [...sseClients].at(-1)?.pageId;
  if (!activeId) throw new Error('No emulator page open');
  const targets = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`, { signal: AbortSignal.timeout(1500) })).json();
  // Capture the same page the agent acts in, even if older emulator windows are still open.
  let session = null;
  for (const t of targets.filter((p) => p.type === 'page' && new URL(p.url).port === String(args.port))) {
    const s = await cdpSession(t.webSocketDebuggerUrl);
    const { result } = await s.send('Runtime.evaluate', { expression: 'window.__emuPageId', returnByValue: true });
    if (result.value === activeId) { session = s; break; }
    s.close();
  }
  if (!session) throw new Error('The active emulator page is not in the emulator window');
  const { send } = session;
  try {
    const sel = `.device-wrapper[data-slot="${slot === 'secondary' ? 'secondary' : 'primary'}"] ${withFrame ? '.device-frame' : '.screen'}`;
    const { result } = await send('Runtime.evaluate', {
      returnByValue: true,
      awaitPromise: true,
      // Wait for zoom/rotation transitions, or the box would be measured mid-animation.
      expression: `(async () => {
        // In a window that just opened, let the app finish loading before the picture.
        if (${settleMs}) {
          const frame = document.querySelector('iframe[data-slot="${slot === 'secondary' ? 'secondary' : 'primary'}"]');
          for (let i = 0; i < 50 && frame?.contentDocument?.readyState !== 'complete'; i++) await new Promise((r) => setTimeout(r, 200));
          await new Promise((r) => setTimeout(r, ${settleMs}));
        }
        await Promise.all(document.getAnimations().map((a) => a.finished.catch(() => {})));
        const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: r.x + scrollX, y: r.y + scrollY, w: r.width, h: r.height, cssW: el.offsetWidth, dpr: devicePixelRatio }; })()`,
    });
    const box = result.value;
    if (!box) throw new Error('Phone not on screen');
    // The UI scales phones to fit; undo that so the PNG is at device CSS size (393x852 for an iPhone 16 Pro).
    const scale = box.cssW / box.w / box.dpr;
    const shot = await Promise.race([
      send('Page.captureScreenshot', { format: 'png', // no captureBeyondViewport: it resizes the viewport
        captureBeyondViewport: false, clip: { x: box.x, y: box.y, width: box.w, height: box.h, scale } }),
      new Promise((_, reject) => setTimeout(() => reject(new Error('Capture timed out (window minimized?)')), 8000)),
    ]);
    return { png: Buffer.from(shot.data, 'base64'), width: Math.round(box.w * scale * box.dpr), height: Math.round(box.h * scale * box.dpr) };
  } finally {
    session.close();
  }
}

async function takeScreenshot(slot, withFrame) {
  const dev = getDeviceById(slot === 'secondary' ? state.secondaryDevice : state.device);
  fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
  const file = path.join(SCREENSHOTS_DIR, `agent-${dev.id}-${new Date().toISOString().replace(/[:.]/g, '-')}.png`);
  try {
    const shot = await liveCapture(slot, withFrame);
    fs.writeFileSync(file, shot.png);
    return { ok: true, mode: 'live', path: file, device: dev.id, width: shot.width, height: shot.height };
  } catch (err) {
    // The emulator is shown in an ordinary tab, which can't be captured: open the capturable window and use it.
    if (findBrowser() && typeof WebSocket !== 'undefined') {
      openWindow();
      for (let i = 0; i < 24; i++) {
        await new Promise((r) => setTimeout(r, 500));
        try {
          const shot = await liveCapture(slot, withFrame, 1500);
          fs.writeFileSync(file, shot.png);
          return { ok: true, mode: 'live', opened: true, path: file, device: dev.id, width: shot.width, height: shot.height,
            note: 'Opened the emulator window (the previous tab could not be captured). Keep using that window: captures there are instant and show the live screen.' };
        } catch { /* window still opening */ }
      }
    }
    const fresh = await freshScreenshot(dev, slot, file);
    return fresh.ok ? { ...fresh, mode: 'fresh', note: `Fresh page load, not the live screen (${err.message}).` } : fresh;
  }
}

// Fallback: headless Chrome loads the page fresh, so taps/typing done before are not in the picture.
function freshScreenshot(dev, slot, file) {
  const browser = findBrowser();
  if (!browser) return Promise.resolve({ ok: false, error: 'No Chrome, Edge or Chromium found. Set CHROME_PATH.' });
  if (!/^https?:/i.test(state.url)) return Promise.resolve({ ok: false, error: `Cannot screenshot ${state.url}` });
  const [w, h] = state.orientation === 'landscape' ? [dev.height, dev.width] : [dev.width, dev.height];
  const target = `http://127.0.0.1:${args.port}/proxy?${new URLSearchParams({ url: state.url, slot: slot || 'primary', device: dev.id })}`;
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'mobile-emu-'));
  return new Promise((resolve) => {
    const proc = spawn(browser, [
      '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--mute-audio',
      `--user-data-dir=${profile}`, `--window-size=${w},${h}`,
      '--force-device-scale-factor=1', // 1x keeps the image small for the agent's context window
      `--user-agent=${dev.userAgent}`, '--virtual-time-budget=10000', `--screenshot=${file}`, target,
    ], { stdio: 'ignore' });
    const timer = setTimeout(() => proc.kill(), 30000);
    const done = (error) => {
      clearTimeout(timer);
      fs.rmSync(profile, { recursive: true, force: true, maxRetries: 3 });
      resolve(fs.existsSync(file) ? { ok: true, path: file, device: dev.id, width: w, height: h }
        : { ok: false, error: error || 'Browser produced no screenshot' });
    };
    proc.on('error', (err) => done(err.message));
    proc.on('exit', () => done());
  });
}

// Name and icon of an installed app, read from its HTML (apple-touch-icon, icon, title), like a phone does for a PWA.
const appInfoCache = new Map();
async function appInfo(url) {
  if (appInfoCache.has(url)) return appInfoCache.get(url);
  const host = new URL(url).host;
  let info = { ok: true, name: host, icon: null };
  try {
    const html = await (await fetch(url, { signal: AbortSignal.timeout(4000) })).text();
    const title = html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim();
    const appName = html.match(/<meta[^>]+name=["']apple-mobile-web-app-title["'][^>]*content=["']([^"']+)/i)?.[1]
      || html.match(/<meta[^>]+name=["']application-name["'][^>]*content=["']([^"']+)/i)?.[1];
    info.name = (appName || title || host).slice(0, 24);
    const links = [...html.matchAll(/<link[^>]+>/gi)].map((m) => m[0]);
    const rank = (tag) => (/apple-touch-icon/i.test(tag) ? 0 : /rel=["'][^"']*icon/i.test(tag) ? 1 : 9);
    const best = links.filter((t) => rank(t) < 9).sort((a, b) => rank(a) - rank(b))[0];
    const href = best?.match(/href=["']([^"']+)/i)?.[1] || '/favicon.ico';
    const iconRes = await fetch(new URL(href, url), { signal: AbortSignal.timeout(4000) });
    const type = iconRes.headers.get('content-type') || '';
    if (iconRes.ok && type.startsWith('image/')) {
      info.icon = `data:${type.split(';')[0]};base64,${Buffer.from(await iconRes.arrayBuffer()).toString('base64')}`;
    }
  } catch { /* app not running yet: letter icon */ }
  if (info.icon) appInfoCache.set(url, info);
  return info;
}

function broadcastState() {
  state.updatedAt = Date.now();
  broadcast('state', state);
}

function pushLog(entry) {
  const item = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
    level: entry.level || 'log',
    device: entry.device || 'primary',
    message: String(entry.message ?? ''),
  };
  consoleLogs.push(item);
  if (consoleLogs.length > MAX_LOGS) consoleLogs.shift();
  broadcast('log', item);
  return item;
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function readBody(req, maxBytes = 10 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > maxBytes) reject(new Error('Payload too large'));
    });
    req.on('end', () => resolve(raw));
    req.on('error', reject);
  });
}

function buildBridgeScript(slotName, isOffline) {
  const safeSlot = JSON.stringify(slotName);
  return `<script data-mobile-emulator-bridge="true">
(function () {
  var SLOT = ${safeSlot};
  function serialize(args) {
    return Array.prototype.map.call(args, function (a) {
      if (a instanceof Error) return a.stack || a.message;
      if (typeof a === 'object' && a !== null) {
        try { return JSON.stringify(a); } catch (_) { return String(a); }
      }
      return String(a);
    }).join(' ');
  }
  function emit(level, message) {
    try {
      window.parent.postMessage({ type: 'emulator-console', device: SLOT, level: level, message: message }, '*');
    } catch (_) {}
  }
  ['log', 'info', 'warn', 'error'].forEach(function (lvl) {
    var orig = console[lvl];
    console[lvl] = function () {
      emit(lvl, serialize(arguments));
      return orig ? orig.apply(console, arguments) : undefined;
    };
  });
  window.addEventListener('error', function (e) {
    emit('error', (e.message || 'Script error') + (e.filename ? ' (' + e.filename + ':' + e.lineno + ')' : ''));
  });
  window.addEventListener('unhandledrejection', function (e) {
    var r = e.reason;
    emit('error', 'Unhandled Promise rejection: ' + (r && r.stack ? r.stack : String(r)));
  });
  window.addEventListener('message', function (ev) {
    if (!ev.data || ev.data.type !== 'emulator-eval') return;
    if (ev.data.target && ev.data.target !== 'all' && ev.data.target !== SLOT) return;
    try {
      var result = (0, eval)(ev.data.code);
      emit('info', '=> ' + (typeof result === 'object' ? JSON.stringify(result) : String(result)));
    } catch (err) {
      emit('error', err && err.stack ? err.stack : String(err));
    }
  });
  if (${isOffline ? 'true' : 'false'}) {
    try { Object.defineProperty(navigator, 'onLine', { get: function () { return false; } }); } catch (_) {}
  }
})();
</script>`;
}

function renderOfflinePage(targetUrl) {
  return `<!DOCTYPE html>
<html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Hors ligne</title>
<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif;background:#0f172a;color:#e2e8f0;text-align:center;padding:24px}
.card{max-width:300px}.icon{font-size:40px;margin-bottom:12px}h1{font-size:18px;margin:0 0 8px}p{font-size:13px;color:#94a3b8;line-height:1.5;word-break:break-all}</style>
</head><body><div class="card"><div class="icon">✈</div><h1>Mode Hors-ligne simulé</h1><p>Impossible de charger <code>${targetUrl.replace(/</g, '&lt;')}</code> tant que le réseau est défini sur <strong>Offline</strong>.</p></div></body></html>`;
}

function handleProxy(req, res, reqUrl) {
  const targetRaw = reqUrl.searchParams.get('url');
  const slot = reqUrl.searchParams.get('slot') || 'primary';
  const deviceId = reqUrl.searchParams.get('device') || state.device;
  const dev = getDeviceById(deviceId);

  if (!targetRaw || targetRaw === 'about:blank') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('');
    return;
  }

  const netProfile = NETWORK_PROFILES[state.network] || NETWORK_PROFILES.online;
  if (netProfile.offline) {
    res.writeHead(503, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(renderOfflinePage(targetRaw));
    return;
  }

  let parsedTarget;
  try {
    parsedTarget = new URL(targetRaw);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Invalid target URL');
    return;
  }

  const client = parsedTarget.protocol === 'https:' ? https : http;
  const executeRequest = () => {
    const proxyReq = client.request(
      parsedTarget,
      {
        method: req.method || 'GET',
        headers: {
          'user-agent': dev.userAgent,
          accept: req.headers.accept || '*/*',
          'accept-encoding': 'identity',
        },
        timeout: 15000,
      },
      (proxyRes) => {
        const headers = { ...proxyRes.headers };
        delete headers['x-frame-options'];
        delete headers['content-security-policy'];
        delete headers['content-security-policy-report-only'];
        delete headers['content-length'];

        const contentType = String(headers['content-type'] || '');
        if (contentType.includes('text/html')) {
          const chunks = [];
          proxyRes.on('data', (c) => chunks.push(c));
          proxyRes.on('end', () => {
            let html = Buffer.concat(chunks).toString('utf8');
            const baseTag = `<base href="${parsedTarget.href}">`;
            const bridge = buildBridgeScript(slot, netProfile.offline);
            if (/<head[^>]*>/i.test(html)) {
              html = html.replace(/<head[^>]*>/i, (m) => `${m}\n${baseTag}\n${bridge}`);
            } else {
              html = `${baseTag}\n${bridge}\n${html}`;
            }
            res.writeHead(proxyRes.statusCode || 200, headers);
            res.end(html);
          });
        } else {
          res.writeHead(proxyRes.statusCode || 200, headers);
          proxyRes.pipe(res);
        }
      }
    );

    proxyReq.on('error', (err) => {
      pushLog({ level: 'error', device: slot, message: `Proxy error (${parsedTarget.href}): ${err.message}` });
      res.writeHead(502, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(
        `<!DOCTYPE html><html><body style="font-family:system-ui;background:#0f172a;color:#f8fafc;padding:24px"><h3>Serveur inaccessible</h3><p style="color:#94a3b8">${err.message}</p><p style="color:#64748b;font-size:12px">Vérifie que ton serveur de dev tourne bien sur ${parsedTarget.origin}.</p></body></html>`
      );
    });

    proxyReq.end();
  };

  if (netProfile.delayMs > 0) {
    setTimeout(executeRequest, netProfile.delayMs);
  } else {
    executeRequest();
  }
}

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url || '/', `http://${req.headers.host || '127.0.0.1'}`);
  const pathname = reqUrl.pathname;

  // Block other websites from driving the emulator: DNS rebinding (Host) and form-style CSRF (no JSON = no preflight).
  const hostName = String(req.headers.host || '').replace(/:\d+$/, '');
  if (!['127.0.0.1', 'localhost', '[::1]', args.host].includes(hostName)) {
    return sendJson(res, 403, { ok: false, error: 'Forbidden host' });
  }
  if (req.method === 'POST' && pathname.startsWith('/api/') && !String(req.headers['content-type']).includes('application/json')) {
    return sendJson(res, 415, { ok: false, error: 'Content-Type must be application/json' });
  }

  if (pathname === '/proxy') {
    return handleProxy(req, res, reqUrl);
  }

  if (pathname === '/api/act' && req.method === 'POST') {
    try {
      const body = JSON.parse((await readBody(req)) || '{}');
      if (![...ACTIONS, 'batch'].includes(body.action)) {
        return sendJson(res, 400, { ok: false, error: `action must be one of: ${ACTIONS.join(', ')}, batch` });
      }
      const result = await runSteps(body);
      return sendJson(res, result.ok ? 200 : 422, result);
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  if (pathname === '/api/inbox' && req.method === 'POST') {
    try {
      const body = JSON.parse((await readBody(req)) || '{}');
      const item = {
        timestamp: new Date().toISOString(),
        message: String(body.message || '').slice(0, 5000),
        logs: (Array.isArray(body.logs) ? body.logs : []).slice(0, 200).map(String),
        url: state.url,
        device: state.device,
      };
      inbox.push(item);
      pushLog({ level: 'human', device: 'primary', message: `→ agent: ${item.message}${item.logs.length ? ` (+${item.logs.length} log lines)` : ''}` });
      for (const wake of inboxWaiters) wake();
      return sendJson(res, 200, { ok: true, pending: inbox.length });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  if (pathname === '/api/inbox' && req.method === 'GET') {
    const waitMs = Math.min(Number(reqUrl.searchParams.get('wait')) || 0, 120) * 1000;
    if (!inbox.length && waitMs) {
      await new Promise((resolve) => {
        const timer = setTimeout(done, waitMs);
        function done() { clearTimeout(timer); inboxWaiters.delete(done); resolve(); }
        inboxWaiters.add(done);
        req.on('close', done);
      });
    }
    return sendJson(res, 200, takeInbox());
  }

  if (pathname === '/api/act/result' && req.method === 'POST') {
    try {
      const body = JSON.parse((await readBody(req)) || '{}');
      pendingActs.get(body.id)?.(body.result);
      pendingActs.delete(body.id);
      return sendJson(res, 200, { ok: true });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  if (pathname === '/api/screenshot' && req.method === 'POST') {
    try {
      const body = JSON.parse((await readBody(req)) || '{}');
      const result = await takeScreenshot(body.slot, Boolean(body.frame));
      if (result.ok && body.inline) result.dataUrl = `data:image/png;base64,${fs.readFileSync(result.path).toString('base64')}`;
      return sendJson(res, result.ok ? 200 : 500, result);
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  if (pathname === '/api/open' && req.method === 'POST') {
    try {
      return sendJson(res, 200, { ok: true, opened: openWindow() });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  if (pathname === '/api/app-info' && req.method === 'GET') {
    const target = reqUrl.searchParams.get('url') || '';
    if (!state.installed.includes(target)) return sendJson(res, 404, { ok: false, error: 'Unknown app' });
    return sendJson(res, 200, await appInfo(target));
  }

  if (pathname === '/api/devices' && req.method === 'GET') {
    return sendJson(res, 200, DEVICES);
  }

  if (pathname === '/api/state' && req.method === 'GET') {
    return sendJson(res, 200, { ...state, pagesOpen: sseClients.size });
  }

  if (pathname === '/api/logs' && req.method === 'GET') {
    return sendJson(res, 200, consoleLogs);
  }

  if (pathname === '/api/logs' && req.method === 'DELETE') {
    consoleLogs.length = 0;
    broadcast('logs-cleared', {});
    return sendJson(res, 200, { ok: true });
  }

  if (pathname === '/api/logs' && req.method === 'POST') {
    try {
      const raw = await readBody(req);
      const body = raw ? JSON.parse(raw) : {};
      const item = pushLog(body);
      return sendJson(res, 200, { ok: true, log: item });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  if (pathname === '/api/screenshots' && req.method === 'POST') {
    try {
      const raw = await readBody(req, 25 * 1024 * 1024);
      const body = raw ? JSON.parse(raw) : {};
      const dataUrl = String(body.dataUrl || '');
      const match = dataUrl.match(/^data:image\/png;base64,(.+)$/);
      if (!match) {
        return sendJson(res, 400, { ok: false, error: 'Expected PNG dataUrl' });
      }
      fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
      const stamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = `emulator-${state.device}-${stamp}.png`;
      const fullPath = path.join(SCREENSHOTS_DIR, filename);
      fs.writeFileSync(fullPath, Buffer.from(match[1], 'base64'));
      return sendJson(res, 200, { ok: true, filename, path: fullPath });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  if (pathname === '/api/events' && req.method === 'GET') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    });
    res.write(`event: state\ndata: ${JSON.stringify(state)}\n\n`);
    res.pageId = reqUrl.searchParams.get('page');
    sseClients.add(res);
    req.on('close', () => sseClients.delete(res));
    return;
  }

  if (pathname === '/api/control' && req.method === 'POST') {
    try {
      const raw = await readBody(req);
      const body = raw ? JSON.parse(raw) : {};
      if (typeof body.url === 'string' && body.url.trim()) {
        state.url = body.url.trim();
        state.home = false;
        if (/^https?:/i.test(state.url) && !state.installed.includes(state.url)) {
          state.installed = [...state.installed, state.url].slice(-8);
        }
      }
      if (typeof body.home === 'boolean') {
        state.home = body.home;
      }
      if (typeof body.device === 'string') {
        state.device = getDeviceById(body.device).id;
      }
      if (typeof body.secondaryDevice === 'string') {
        state.secondaryDevice = getDeviceById(body.secondaryDevice).id;
      }
      if (typeof body.dualMode === 'boolean') {
        state.dualMode = body.dualMode;
      }
      if (body.orientation === 'portrait' || body.orientation === 'landscape') {
        state.orientation = body.orientation;
      }
      if (typeof body.network === 'string' && NETWORK_PROFILES[body.network]) {
        state.network = body.network;
      }
      if (typeof body.proxyMode === 'boolean') {
        state.proxyMode = body.proxyMode;
      }
      if (typeof body.showSafeAreas === 'boolean') {
        state.showSafeAreas = body.showSafeAreas;
      }
      if (body.theme === 'dark' || body.theme === 'light') {
        state.theme = body.theme;
      }
      broadcastState();
      return sendJson(res, 200, { ok: true, state });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  const safePath = pathname === '/' ? '/index.html' : pathname;
  const filePath = path.join(UI_DIR, path.normalize(safePath));
  if (!filePath.startsWith(UI_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(args.port, args.host, () => {
  const emulatorUrl = `http://${args.host}:${args.port}`;
  console.log(`Mobile Emulator running at ${emulatorUrl}`);
  console.log(`Target URL : ${state.url}`);
  console.log(`Device     : ${state.device}${state.dualMode ? ` + ${state.secondaryDevice} (DUO)` : ''} (${state.orientation})`);
  console.log(`Network    : ${state.network} | Proxy bridge: ${state.proxyMode ? 'ON' : 'OFF'}`);
  if (args.open) openWindow();
});
