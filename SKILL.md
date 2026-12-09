---
name: mobile-emulator-skill
description: >-
  Launch an interactive lightweight Android and iOS phone emulator in the browser
  to preview and test local web, PWA, Expo Web, Ionic, or Flutter Web apps without
  Android Studio or Xcode. Supports side-by-side iOS + Android dual mode, network
  throttling/offline simulation, live JS console capture, and PNG screenshots.
  Use when the user asks to emulate a phone, preview on Android/iOS, test mobile
  viewports, inspect console errors, or verify responsive layouts while coding.
---

# Mobile Emulator Skill

Launch a zero-dependency interactive Android & iOS phone emulator around any local
dev server (`localhost:3000`, `5173`, `8081`, etc.) or URL. Works identically in
**Claude Code**, **Cursor**, and **Codex** on Windows, macOS, and Linux.

## Quick Start

Always invoke scripts using the skill directory path (`$SKILL_DIR`):

```bash
# Single phone (iPhone 16 Pro)
node "$SKILL_DIR/scripts/server.mjs" --url http://localhost:3000 --device iphone-16-pro --open

# Side-by-side iOS + Android dual mode
node "$SKILL_DIR/scripts/server.mjs" --url http://localhost:3000 --dual --device iphone-16-pro --secondary-device pixel-9-pro --open

# Simulate Slow 3G or Offline
node "$SKILL_DIR/scripts/server.mjs" --url http://localhost:3000 --network 3g --open

# List all device presets
node "$SKILL_DIR/scripts/server.mjs" --list-devices --json
```

Default emulator URL: `http://127.0.0.1:4173`.

Always pass `--open`: it opens the emulator in its own Chrome/Edge window, the only place where screenshots show the live screen. Run the server in the background so it keeps running.

## Live Control & Console Inspection from the Agent

Update the running emulator or read JavaScript logs captured from the emulated phone(s):

```bash
# Switch to dual mode, rotate, or throttle network live
curl -X POST http://127.0.0.1:4173/api/control \
  -H "Content-Type: application/json" \
  -d '{"dualMode":true,"device":"iphone-16-pro","secondaryDevice":"pixel-9-pro","network":"3g"}'

# Navigate to a route
curl -X POST http://127.0.0.1:4173/api/control \
  -H "Content-Type: application/json" \
  -d '{"url":"http://localhost:3000/checkout"}'

# Read captured JS console logs & uncaught errors from the phone(s)
curl http://127.0.0.1:4173/api/logs

# Clear console logs
curl -X DELETE http://127.0.0.1:4173/api/logs

# Inspect current emulator state
curl http://127.0.0.1:4173/api/state
```

## See and Drive the Phone

Needs the emulator page open in a browser (the server opens it when run from a terminal) and Proxy ON.
All POSTs need `-H "Content-Type: application/json"`. Use `"slot":"secondary"` to act on the second phone in dual mode.

```bash
A=http://127.0.0.1:4173/api/act
# 1. Read the screen: visible text + numbered interactive elements ("[1] button \"Pay now\"")
curl -X POST $A -H "Content-Type: application/json" -d '{"action":"snapshot"}'
# 2. Tap by ref (from the last snapshot), visible text, or CSS selector
curl -X POST $A -H "Content-Type: application/json" -d '{"action":"tap","ref":1}'
curl -X POST $A -H "Content-Type: application/json" -d '{"action":"tap","text":"Pay now"}'
# 3. Type into a field (by ref/text/selector, or the focused one); "submit":true presses Enter
curl -X POST $A -H "Content-Type: application/json" -d '{"action":"type","text":"Email","value":"a@b.co","submit":true}'
# 4. Scroll the page, or scroll an element into view
curl -X POST $A -H "Content-Type: application/json" -d '{"action":"scroll","direction":"down"}'
# 5. Evaluate JS in the phone and get the value back
curl -X POST $A -H "Content-Type: application/json" -d '{"action":"eval","code":"document.title"}'
# 6. PNG of the live screen at device size; "frame":true adds the phone. Returns {"path": ..., "mode": "live"}
curl -X POST http://127.0.0.1:4173/api/screenshot -H "Content-Type: application/json" -d '{}'
```

More actions, same endpoint:

```bash
# Tap at coordinates (the snapshot gives each element's centre: "[1] button \"Pay\" @81,179")
-d '{"action":"tap","x":81,"y":179}'
-d '{"action":"double_tap","text":"Photo"}'
-d '{"action":"long_press","ref":3,"ms":800}'
# Swipe with touch events (up = content scrolls down); target an element for carousels
-d '{"action":"swipe","direction":"left","selector":".carousel"}'
# Keys: Enter, Tab, Escape, Backspace, Up/Down/Left/Right, and HOME (home screen), BACK, FORWARD, RELOAD.
# On the home screen, apps are buttons: tap one by its name to open it.
-d '{"action":"press","key":"BACK"}'
-d '{"action":"wait_for","text":"Order confirmed","timeout":8000}'
# Several steps in one call; stops at the first failure
-d '{"action":"batch","steps":[{"action":"type","text":"Email","value":"a@b.co"},{"action":"tap","text":"Pay"},{"action":"wait_for","text":"Paid"}],"snapshot":true}'
```

Typical loop: `snapshot` → `tap`/`type` → `snapshot` + `GET /api/logs` to check the result and errors.
Prefer `snapshot` (cheap text) over screenshots; use a screenshot to check layout, then Read the PNG.
Screenshots show the live screen when the emulator was opened in its own window (`--open`); "mode":"fresh" means a fresh page load without your taps.
Every action you take is shown to the human in the emulator console.

## Talk With the Human Through the Console

The human can select console lines, write a note and press "→ Agent" (Enter; Ctrl+Enter runs the text as JavaScript instead).

**Always listen while the emulator is open.** Nothing wakes you when the human writes: right after launching,
start the listener as a background command. It exits with the message as soon as one arrives, which wakes you;
answer, then start it again.

```bash
# Background command: prints the next human message, then exits
node "$SKILL_DIR/scripts/listen.mjs" --port 4173
```

```bash
# Read what the human sent (wait up to 30 s for one)
curl "http://127.0.0.1:4173/api/inbox?wait=30"
# Write a line in the human's console
curl -X POST http://127.0.0.1:4173/api/logs -H "Content-Type: application/json" -d '{"level":"agent","message":"Testing checkout on Pixel now"}'
```

## MCP Server

The same tools exist as an MCP server (`emulator_open`, `emulator_snapshot`, `emulator_tap`, …, `emulator_inbox`, `emulator_say`).
If the client supports MCP, prefer it: `claude mcp add mobile-emulator -- npx -y mobile-emulator-skill mcp`.
Each action's result includes the console errors it caused.

## Features Included

- **Dual Mode (`D`)**: Side-by-side iOS + Android preview synchronized on the same URL.
- **Network Throttling**: `online`, `4g` (~90ms), `3g` (~650ms), `offline` (simulated 503 + `navigator.onLine = false`).
- **Integrated JS Console (`C`)**: Captures `console.log/info/warn/error`, `window.onerror`, and unhandled promise rejections via the local proxy bridge, with interactive JS evaluation and `/api/logs` endpoint for agents.
- **PNG Screenshots**: One click captures the live phone, frame included, and saves it to `screenshots/`.
- **Safe Areas & Rotation (`R`)**: Visual overlay for iOS/Android safe areas and instant Portrait/Landscape toggle.

## Supported Device Presets (23 Devices)

- **iPhone (7)**: `iphone-16-pro-max`, `iphone-16-pro`, `iphone-16`, `iphone-15-pro`, `iphone-14`, `iphone-13-mini`, `iphone-se`
- **Android Phones (10)**: `pixel-9-pro-xl`, `pixel-9-pro`, `pixel-8a`, `galaxy-s24-ultra`, `galaxy-s24`, `galaxy-a55`, `galaxy-z-fold-6`, `oneplus-12`, `xiaomi-14-pro`, `redmi-note-13`
- **iPad (4)**: `ipad-mini`, `ipad-air-11`, `ipad-pro-11`, `ipad-pro-13`
- **Android Tablets (2)**: `galaxy-tab-s9`, `pixel-tablet`

For full specs (viewports, DPR, safe areas, cutouts, user agents), see [references/devices.md](references/devices.md).

## Limitations

- Proxy mode (`--no-proxy` to disable) injects the console bridge and strips `X-Frame-Options` for local HTML pages; apps relying heavily on WebSocket HMR may prefer toggling **Proxy** off when only testing layout.
- Simulates viewport, safe areas, network latency, JS console, and hardware chrome — does not execute native APK/IPA binaries.
