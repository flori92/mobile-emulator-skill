#!/usr/bin/env node
// MCP server (stdio, JSON-RPC 2.0, zero dependencies). Wraps the emulator HTTP API as tools.
// stdout is the protocol channel: log only to stderr.
import fs from 'node:fs';
import readline from 'node:readline';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const PORT = Number(process.env.MOBILE_EMULATOR_PORT) || 4173;
const BASE = `http://127.0.0.1:${PORT}`;
const SERVER = fileURLToPath(new URL('./server.mjs', import.meta.url));
const { version } = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let child = null;

async function api(path, body, method) {
  const init = body === undefined ? { method: method || 'GET' }
    : { method: method || 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
  const text = await (await fetch(BASE + path, init)).text();
  try { return JSON.parse(text); } catch { return text; }
}

async function ensureServer() {
  try { return await api('/api/state'); } catch { /* not running yet */ }
  child = spawn(process.execPath, [SERVER, '--port', String(PORT), '--open'], { stdio: ['ignore', 'ignore', 'inherit'] });
  for (let i = 0; i < 50; i++) {
    await sleep(100);
    try { return await api('/api/state'); } catch { /* starting */ }
  }
  throw new Error(`Could not start the emulator server on port ${PORT}`);
}

// Actions run inside the emulator page, so a browser tab must be showing it.
async function ensurePage() {
  let s = await ensureServer();
  if (!s.pagesOpen && !child) await api('/api/open', {});
  for (let i = 0; i < 100 && !s.pagesOpen; i++) {
    await sleep(150);
    s = await api('/api/state');
  }
  if (!s.pagesOpen) throw new Error(`The emulator page is not open. Ask the user to open ${BASE} in a browser.`);
  return s;
}

const TARGET = {
  ref: { type: 'number', description: 'Element number from the last emulator_snapshot (preferred)' },
  text: { type: 'string', description: 'Visible text, label or placeholder of the element' },
  selector: { type: 'string', description: 'CSS selector' },
  x: { type: 'number', description: 'X in CSS pixels of the phone viewport (with y)' },
  y: { type: 'number', description: 'Y in CSS pixels of the phone viewport (with x)' },
};
const SLOT = { slot: { type: 'string', enum: ['primary', 'secondary'], description: 'Which phone in dual mode (default primary)' } };
const obj = (properties, required = []) => ({ type: 'object', properties: { ...properties, ...SLOT }, required });

const TOOLS = [
  { name: 'emulator_open', description: 'Open or reconfigure the phone emulator. Starts it if needed and opens it in the browser. Use first.',
    inputSchema: obj({
      url: { type: 'string', description: 'App URL or port, e.g. "3000" or "http://localhost:5173/login"' },
      device: { type: 'string', description: 'Device id, e.g. iphone-16-pro, pixel-9-pro, galaxy-s24 (see emulator_devices)' },
      secondary_device: { type: 'string', description: 'Second phone for dual mode' },
      dual: { type: 'boolean', description: 'Show two phones side by side (iOS + Android)' },
      orientation: { type: 'string', enum: ['portrait', 'landscape'] },
      network: { type: 'string', enum: ['online', '4g', '3g', 'offline'] },
    }) },
  { name: 'emulator_snapshot', description: 'Read the screen: visible text plus numbered interactive elements with their centre coordinates. Cheap; prefer it to screenshots.', inputSchema: obj({}) },
  { name: 'emulator_tap', description: 'Tap an element (by ref, text, selector, or x/y).', inputSchema: obj(TARGET) },
  { name: 'emulator_double_tap', description: 'Double-tap an element.', inputSchema: obj(TARGET) },
  { name: 'emulator_long_press', description: 'Long-press an element.', inputSchema: obj({ ...TARGET, ms: { type: 'number', description: 'Hold time, default 600' } }) },
  { name: 'emulator_swipe', description: 'Swipe with a finger (touch events + scroll). Swipe up scrolls content down. Target an element to swipe a carousel.',
    inputSchema: obj({ direction: { type: 'string', enum: ['up', 'down', 'left', 'right'] }, distance: { type: 'number', description: 'Pixels, default 70% of the screen' }, ...TARGET }, ['direction']) },
  { name: 'emulator_scroll', description: 'Scroll the page (direction) or scroll an element into view (target).',
    inputSchema: obj({ direction: { type: 'string', enum: ['up', 'down', 'left', 'right'] }, amount: { type: 'number' }, ...TARGET }) },
  { name: 'emulator_type', description: 'Type into a field (targeted, or the focused one). Replaces its value. submit=true presses Enter.',
    inputSchema: obj({ value: { type: 'string' }, submit: { type: 'boolean' }, ...TARGET }, ['value']) },
  { name: 'emulator_press', description: 'Press a key or button: Enter, Tab, Escape, Backspace, Up/Down/Left/Right, or HOME (home screen), BACK, FORWARD, RELOAD.',
    inputSchema: obj({ key: { type: 'string' } }, ['key']) },
  { name: 'emulator_wait_for', description: 'Wait until text appears (or disappears with gone=true).',
    inputSchema: obj({ text: { type: 'string' }, gone: { type: 'boolean' }, timeout: { type: 'number', description: 'ms, default 5000' } }, ['text']) },
  { name: 'emulator_eval', description: 'Run JavaScript in the phone page and return the value (awaits promises).',
    inputSchema: obj({ code: { type: 'string' } }, ['code']) },
  { name: 'emulator_batch', description: 'Run several steps in one call, e.g. type, tap, wait_for. Steps are objects like {"action":"tap","text":"Pay"}; {"action":"delay","ms":500} waits. Stops at the first failure.',
    inputSchema: obj({ steps: { type: 'array', items: { type: 'object' } }, snapshot: { type: 'boolean', description: 'Return a snapshot at the end' } }, ['steps']) },
  { name: 'emulator_screenshot', description: 'PNG of the phone screen as it is now (after taps and typing), at device size. frame=true includes the phone hardware, good for sharing.',
    inputSchema: obj({ frame: { type: 'boolean', description: 'Include the phone frame' } }) },
  { name: 'emulator_logs', description: 'Read the phone console: console.*, uncaught errors, promise rejections.',
    inputSchema: obj({ level: { type: 'string', enum: ['all', 'error', 'warn', 'log', 'info'] }, clear: { type: 'boolean', description: 'Clear after reading' } }) },
  { name: 'emulator_say', description: "Write a message in the human's emulator console (status, question, what you are testing).",
    inputSchema: obj({ message: { type: 'string' } }, ['message']) },
  { name: 'emulator_inbox', description: 'Read messages and log lines the human sent from the emulator console ("→ Agent"). wait = seconds to wait for one.',
    inputSchema: obj({ wait: { type: 'number', description: 'Seconds to wait, max 120. 0 returns immediately.' } }) },
  { name: 'emulator_devices', description: 'List device presets (id, name, size, OS).', inputSchema: obj({}) },
];

const ACT = {
  emulator_snapshot: 'snapshot', emulator_tap: 'tap', emulator_double_tap: 'double_tap', emulator_long_press: 'long_press',
  emulator_swipe: 'swipe', emulator_scroll: 'scroll', emulator_type: 'type', emulator_press: 'press',
  emulator_wait_for: 'wait_for', emulator_eval: 'eval', emulator_batch: 'batch',
};

function formatSnapshot(s) {
  return [`${s.title || '(no title)'} — ${s.url}`, `viewport ${s.viewport.width}x${s.viewport.height}, scrollY ${s.viewport.scrollY}${s.focused ? `, focused: ${s.focused}` : ''}`,
    '', 'Elements:', ...(s.elements.length ? s.elements : ['(none)']), '', 'Text:', s.text].join('\n');
}

function formatResult(r) {
  const { snapshot, ...rest } = r;
  if (rest.elements) return formatSnapshot(rest);
  return JSON.stringify(rest) + (snapshot?.ok ? `\n\n${formatSnapshot(snapshot)}` : '');
}

async function callTool(name, a = {}) {
  if (name === 'emulator_devices') {
    await ensureServer();
    return { text: (await api('/api/devices')).map((d) => `${d.id}  ${d.name}  ${d.width}x${d.height}  ${d.osVersion}`).join('\n') };
  }
  if (name === 'emulator_open') {
    await ensureServer();
    const patch = {};
    if (a.url) patch.url = /^\d+$/.test(a.url) ? `http://localhost:${a.url}` : /^[a-z]+:/i.test(a.url) ? a.url : `http://${a.url}`;
    if (a.device) patch.device = a.device;
    if (a.secondary_device) patch.secondaryDevice = a.secondary_device;
    if (a.dual !== undefined) patch.dualMode = a.dual;
    if (a.orientation) patch.orientation = a.orientation;
    if (a.network) patch.network = a.network;
    if (Object.keys(patch).length) await api('/api/control', patch);
    const s = await ensurePage();
    return { text: `Emulator at ${BASE}: ${s.device}${s.dualMode ? ` + ${s.secondaryDevice}` : ''}, ${s.orientation}, ${s.network}, showing ${s.url}.\nNext: emulator_snapshot to read the screen.` };
  }
  if (name === 'emulator_screenshot') {
    await ensureServer();
    const r = await api('/api/screenshot', { slot: a.slot, frame: a.frame });
    if (!r.ok) return { text: r.error, isError: true };
    return { text: `${r.device} ${r.width}x${r.height} (${r.mode}), saved to ${r.path}${r.note ? `\n${r.note}` : ''}`, image: fs.readFileSync(r.path).toString('base64') };
  }
  if (name === 'emulator_logs') {
    await ensureServer();
    const all = await api('/api/logs');
    if (a.clear) await api('/api/logs', undefined, 'DELETE');
    const picked = all.filter((l) => l.level !== 'agent' && l.level !== 'human' && (!a.level || a.level === 'all' || l.level === a.level));
    return { text: picked.map((l) => `[${l.timestamp.slice(11, 19)}] ${l.level} ${l.device}: ${l.message}`).join('\n') || '(no logs)' };
  }
  if (name === 'emulator_say') {
    await ensureServer();
    await api('/api/logs', { level: 'agent', device: a.slot || 'primary', message: String(a.message) });
    return { text: 'Shown in the emulator console.' };
  }
  if (name === 'emulator_inbox') {
    await ensureServer();
    const items = await api(`/api/inbox?wait=${Math.min(Number(a.wait) || 0, 120)}`);
    if (!items.length) return { text: 'No message from the human.' };
    return { text: items.map((m) => `Human (${m.timestamp.slice(11, 19)}, ${m.device}, ${m.url}): ${m.message || '(no message)'}${m.logs.length ? `\n${m.logs.join('\n')}` : ''}`).join('\n\n') };
  }
  if (ACT[name]) {
    await ensurePage();
    const before = new Set((await api('/api/logs')).map((l) => l.id));
    const result = await api('/api/act', { ...a, action: ACT[name] });
    await sleep(250); // errors travel app → page → server after the action returns; let them land
    // Surface console errors the action caused, so the agent sees breakage without asking.
    const fresh = (await api('/api/logs')).filter((l) => !before.has(l.id) && (l.level === 'error' || l.level === 'warn'));
    const extra = fresh.length ? `\n\nConsole during this action:\n${fresh.map((l) => `${l.level}: ${l.message}`).join('\n')}` : '';
    return { text: (result.ok ? formatResult(result) : `Failed: ${result.error}`) + extra, isError: !result.ok };
  }
  return { text: `Unknown tool: ${name}`, isError: true };
}

function send(msg) {
  process.stdout.write(`${JSON.stringify({ jsonrpc: '2.0', ...msg })}\n`);
}

async function handle(msg) {
  if (msg.id === undefined) return; // notification
  try {
    if (msg.method === 'initialize') {
      return send({ id: msg.id, result: {
        protocolVersion: msg.params?.protocolVersion || '2025-06-18',
        capabilities: { tools: {} },
        serverInfo: { name: 'mobile-emulator', version },
        instructions: 'Phone emulator for web apps. Start with emulator_open, then emulator_snapshot, then tap/type by ref. Check emulator_logs for errors. The human can send you notes from the console: read them with emulator_inbox.',
      } });
    }
    if (msg.method === 'ping') return send({ id: msg.id, result: {} });
    if (msg.method === 'tools/list') return send({ id: msg.id, result: { tools: TOOLS } });
    if (msg.method === 'tools/call') {
      const out = await callTool(msg.params?.name, msg.params?.arguments);
      const content = [{ type: 'text', text: out.text }];
      if (out.image) content.push({ type: 'image', data: out.image, mimeType: 'image/png' });
      return send({ id: msg.id, result: { content, isError: Boolean(out.isError) } });
    }
    send({ id: msg.id, error: { code: -32601, message: `Method not found: ${msg.method}` } });
  } catch (err) {
    send({ id: msg.id, result: { content: [{ type: 'text', text: `Error: ${err.message}` }], isError: true } });
  }
}

readline.createInterface({ input: process.stdin }).on('line', (line) => {
  if (!line.trim()) return;
  let msg;
  try { msg = JSON.parse(line); } catch { return send({ id: null, error: { code: -32700, message: 'Parse error' } }); }
  handle(msg);
}).on('close', () => {
  child?.kill();
  process.exit(0);
});
