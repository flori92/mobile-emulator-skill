import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const SERVER = fileURLToPath(new URL('../scripts/server.mjs', import.meta.url));
const PORT = 4199;
const BASE = `http://127.0.0.1:${PORT}`;

const proc = spawn(process.execPath, [SERVER, '3000', '--port', String(PORT), '--no-open']);
after(() => proc.kill());

const ready = new Promise((resolve, reject) => {
  proc.stdout.on('data', (d) => d.toString().includes('running at') && resolve());
  proc.on('exit', (code) => reject(new Error(`server exited with ${code}`)));
});

test('port shorthand becomes a localhost URL', async () => {
  await ready;
  const state = await (await fetch(`${BASE}/api/state`)).json();
  assert.equal(state.url, 'http://localhost:3000');
  assert.equal(state.device, 'iphone-16-pro');
  assert.equal(state.home, false, 'an app URL opens the app, not the home screen');
  assert.deepEqual(state.installed, [`http://127.0.0.1:${PORT}/demo/index.html`, 'http://localhost:3000']);
});

test('home screen: demo app is installed with its name and icon, HOME goes back', async () => {
  await ready;
  const demo = `http://127.0.0.1:${PORT}/demo/index.html`;
  const info = await (await fetch(`${BASE}/api/app-info?url=${encodeURIComponent(demo)}`)).json();
  assert.equal(info.name, 'Orbit');
  assert.match(info.icon, /^data:image\/svg\+xml;base64,/);
  assert.equal((await fetch(`${BASE}/api/app-info?url=${encodeURIComponent('http://example.com')}`)).status, 404, 'only installed apps are fetched');
  const post = (body) => fetch(`${BASE}/api/control`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then((r) => r.json());
  assert.equal((await post({ home: true })).state.home, true);
  assert.equal((await post({ url: 'http://localhost:3000' })).state.home, false, 'opening a URL leaves the home screen');
});

test('agent can change device and URL, and read logs', async () => {
  await ready;
  const res = await fetch(`${BASE}/api/control`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ device: 'pixel-9-pro', url: 'http://localhost:5173/x' }),
  });
  const { state } = await res.json();
  assert.equal(state.device, 'pixel-9-pro');
  assert.equal(state.url, 'http://localhost:5173/x');
  assert.ok(Array.isArray(await (await fetch(`${BASE}/api/logs`)).json()));
});

test('agent actions explain what is missing when no emulator page is open', async () => {
  await ready;
  const post = (body) => fetch(`${BASE}/api/act`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  assert.equal((await post({ action: 'dance' })).status, 400);
  const res = await post({ action: 'snapshot' });
  assert.equal(res.status, 422);
  assert.match((await res.json()).error, /No emulator page open/);
});

test('other websites cannot drive the emulator', async () => {
  await ready;
  // A cross-site <form> can only send text/plain or form encodings.
  const csrf = await fetch(`${BASE}/api/act`, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: '{"action":"eval","code":"1"}' });
  assert.equal(csrf.status, 415);
  // DNS rebinding arrives with a foreign Host header.
  const { request } = await import('node:http');
  const status = await new Promise((resolve) => {
    request({ host: '127.0.0.1', port: PORT, path: '/api/state', headers: { host: 'evil.example:4199' } }, (r) => { r.resume(); resolve(r.statusCode); }).on('error', () => {}).end();
  });
  assert.equal(status, 403);
});

test('UI is served and path traversal is refused', async () => {
  await ready;
  assert.equal((await fetch(`${BASE}/`)).status, 200);
  assert.equal((await fetch(`${BASE}/..%2fpackage.json`)).status, 404);
});

test('human messages reach a waiting agent through the inbox', async () => {
  await ready;
  const waiting = fetch(`${BASE}/api/inbox?wait=5`).then((r) => r.json());
  await new Promise((r) => setTimeout(r, 100));
  await fetch(`${BASE}/api/inbox`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: 'button is broken', logs: ['error: boom'] }),
  });
  const [item] = await waiting;
  assert.equal(item.message, 'button is broken');
  assert.deepEqual(item.logs, ['error: boom']);
  assert.deepEqual(await (await fetch(`${BASE}/api/inbox`)).json(), [], 'inbox is emptied once read');
});

test('MCP server answers initialize and lists the tools', async () => {
  await ready;
  const mcp = spawn(process.execPath, [fileURLToPath(new URL('../scripts/mcp.mjs', import.meta.url))], {
    env: { ...process.env, MOBILE_EMULATOR_PORT: String(PORT) },
  });
  const replies = [];
  let buf = '';
  const got = (n) => new Promise((resolve) => {
    mcp.stdout.on('data', (d) => {
      buf += d;
      const lines = buf.split('\n');
      buf = lines.pop();
      replies.push(...lines.filter(Boolean).map((l) => JSON.parse(l)));
      if (replies.length >= n) resolve(replies);
    });
  });
  const done = got(3);
  const send = (m) => mcp.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', ...m })}\n`);
  send({ id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 't', version: '0' } } });
  send({ method: 'notifications/initialized' });
  send({ id: 2, method: 'tools/list' });
  send({ id: 3, method: 'tools/call', params: { name: 'emulator_say', arguments: { message: 'hello human' } } });
  const [init, list, say] = await done;
  mcp.kill();
  assert.equal(init.result.serverInfo.name, 'mobile-emulator');
  assert.ok(list.result.tools.some((t) => t.name === 'emulator_tap'));
  assert.equal(say.result.isError, false);
  const logs = await (await fetch(`${BASE}/api/logs`)).json();
  assert.ok(logs.some((l) => l.level === 'agent' && l.message === 'hello human'));
});
