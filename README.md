<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/logo-dark-bg.png">
    <img src="docs/logo-light-bg.png" alt="mobile-emulator-skill: an iPhone and an Android phone side by side, an AI agent taps a button" width="360">
  </picture>
</p>

# 📱 mobile-emulator-skill

[![test](https://github.com/flori92/mobile-emulator-skill/actions/workflows/test.yml/badge.svg)](https://github.com/flori92/mobile-emulator-skill/actions/workflows/test.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) ![Zero dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)

**The phone your AI agent can see and drive, and that you can talk to it through.**
Realistic iOS & Android phones for any web app, in your browser, in one command. Zero dependencies, no Xcode, no Android Studio, no phone in your hand. Works on Windows, macOS and Linux.

![An AI agent opens an app from the phone's home screen, orders, tries a promo code and catches the crash from the console](https://raw.githubusercontent.com/flori92/mobile-emulator-skill/main/docs/demo.gif)

*Real recording: the agent's MCP calls on the left, the phone on the right. White circles show where the agent touches.*

```bash
npx mobile-emulator-skill 3000
```

That's it. Your `localhost:3000` opens inside an iPhone 16 Pro.

Give it to your agent (Claude Code, Cursor, Codex, any MCP client):

```bash
claude mcp add mobile-emulator -- npx -y mobile-emulator-skill mcp
```

On Windows, wrap `npx` in `cmd /c` (and use `claude.cmd` if PowerShell blocks `claude.ps1`):

```powershell
claude.cmd mcp add mobile-emulator -- cmd /c npx -y mobile-emulator-skill mcp
```

Try it with the built-in demo app: `npx mobile-emulator-skill --demo`

---

## What makes it different

- **Your agent drives the phone**: 17 MCP tools to read the screen, tap, type, swipe, long-press, press keys, wait for text, run JS, take screenshots.
- **Errors come to the agent by themselves**: every action returns the console errors it caused. No need to ask.
- **You and the agent share one console**: click log lines, write a note, press `Enter`, and the agent gets it (`emulator_inbox`; `Ctrl+Enter` runs the text as JavaScript in the phone instead). The agent writes back (`emulator_say`), and every action it takes appears in the console as 🤖.
- **Live screenshots with the phone frame**, ready to paste in a PR or a tweet, in ~0.2 s.
- **A real home screen**: your app installed with its own name and icon (read from your HTML, like a PWA), widgets, dock, iOS and Android layouts. Tap to open, `HOME` to go back.
- **Phones that look real**: metal rims in the real finishes, Dynamic Island, notch, punch-hole camera, iOS and Android status bars that follow the page's colour, landscape safe areas.
- **iOS and Android side by side**, slow 3G and offline in one click.

## Compared to

| | Expo Go | [mobile-mcp](https://github.com/mobile-next/mobile-mcp) | **mobile-emulator-skill** |
|---|---|---|---|
| What it runs | Native React Native on your phone | Native apps on simulators / devices | **Web apps** (Vite, Next.js, Expo Web, Ionic, Flutter Web, PWA) |
| Setup | Phone + app + same Wi-Fi + QR | Xcode and/or Android SDK, a booted simulator | **`npx`, nothing else** |
| iOS look on Windows / Linux | ❌ | ❌ (iOS needs a Mac) | ✅ |
| iOS + Android at once | Two phones | Two simulators | ✅ one window |
| AI agent can drive it | ❌ | ✅ | ✅ |
| Console errors returned with each action | ❌ | ❌ | ✅ |
| Human ↔ agent console | ❌ | ❌ | ✅ |
| Network throttling / offline | ❌ | ❌ | ✅ |
| Starts in | minutes | minutes (simulator boot) | **under a second** |
| Screenshots of the live screen, phone frame included | ❌ | ✅ (no frame) | ✅ in ~0.2 s |

**Use mobile-mcp or Expo Go when you need native code** (APK/IPA, native modules, camera, push). Use this for everything that runs in a browser.

## Agent tools (MCP)

| Tool | Does |
|---|---|
| `emulator_open` | Start/configure: URL or port, device, dual mode, orientation, network |
| `emulator_snapshot` | Visible text + numbered elements with coordinates (cheap, no image tokens) |
| `emulator_tap` / `double_tap` / `long_press` | By `ref`, visible `text`, CSS `selector` or `x`/`y` |
| `emulator_swipe` / `emulator_scroll` | Real touch events + scrolling, carousels included |
| `emulator_type` / `emulator_press` | Fill fields (React/Vue safe), Enter, Tab, Escape, BACK, RELOAD… |
| `emulator_wait_for` | Wait until text appears or disappears |
| `emulator_batch` | Several steps in one call, e.g. type → tap → wait_for |
| `emulator_eval` | Run JS in the page, awaits promises |
| `emulator_screenshot` | PNG of the live screen (after taps and typing), at device size, returned inline. `frame: true` adds the phone hardware |
| `emulator_logs` | Console logs and uncaught errors |
| `emulator_say` / `emulator_inbox` | Talk to the human through the emulator console |
| `emulator_devices` | 23 device presets |

A real session (trimmed):

```text
→ emulator_snapshot
  [0] input[text] "Email" @209,135
  [1] button "Pay now" @81,179

→ emulator_batch [type "Email" ← "bob", press Enter, wait_for "Paid by"]
  {"ok":true, ...}
  Console during this action:
  error: Invalid email: bob
```

The agent found the bug without being told where to look.

Other MCP clients use the same command: `npx -y mobile-emulator-skill mcp`.

Or install it as an Agent Skill (Claude Code, Cursor, Codex), without MCP:

```bash
git clone https://github.com/flori92/mobile-emulator-skill && cd mobile-emulator-skill && npm run install-skill
```

## Usage

```bash
npx mobile-emulator-skill 3000                         # port shorthand
npx mobile-emulator-skill localhost:5173/checkout      # any URL
npx mobile-emulator-skill 3000 --dual                  # iPhone + Pixel side by side
npx mobile-emulator-skill --demo                       # home screen + built-in demo app
npx mobile-emulator-skill 3000 --device galaxy-s24 --network 3g
npx mobile-emulator-skill --list-devices
```

Keys: `D` dual mode, `R` rotate, `C` console. Click the home indicator to go to the home screen. URL params: `?dual=1&device=pixel-9-pro&network=3g&landscape=1`.

## Devices

iPhone 16 Pro Max, 16 Pro, 16, 15 Pro, 14, 13 mini, SE · Pixel 9 Pro XL, 9 Pro, 8a · Galaxy S24 Ultra, S24, A55, Z Fold 6 · OnePlus 12 · Xiaomi 14 Pro, Redmi Note 13 · iPad mini, Air 11", Pro 11", Pro 13" · Galaxy Tab S9 · Pixel Tablet

## HTTP API

Everything the MCP tools do is plain HTTP on `http://127.0.0.1:4173`, for scripts and agents without MCP. POSTs need `Content-Type: application/json`.

| Endpoint | Does |
|---|---|
| `POST /api/act` | `{"action": "snapshot" \| "tap" \| "double_tap" \| "long_press" \| "swipe" \| "scroll" \| "type" \| "press" \| "wait_for" \| "eval" \| "batch", ...}` |
| `POST /api/screenshot` | `{"frame": true}` optional. PNG of the live screen, returns its path and `mode` (`live` or `fresh`) |
| `GET /api/state` · `POST /api/control` | Read / change URL, device, dual mode, orientation, network |
| `GET /api/logs` · `DELETE /api/logs` · `POST /api/logs` | Read / clear / write console lines |
| `GET /api/inbox?wait=30` | Messages the human sent from the console |
| `GET /api/devices` | Device presets |

## Limits

- Web content only: viewport, DPR, user agent, safe areas, touch events, network and hardware look. Not native APIs.
- Agent actions need the emulator tab open (the MCP server opens it) and Proxy on. Single-page apps work fully; a full navigation to another URL leaves the proxy, so call `emulator_open` with the new URL after it.
- Screenshots need Chrome, Edge or Chromium (or `CHROME_PATH`). They show the live screen when the emulator runs in its own window (`--open`, or started by the MCP server) on Node 22+. Otherwise they fall back to a fresh page load (`"mode": "fresh"`). The window must not be minimized.
- The proxy strips `X-Frame-Options`/CSP to embed your app. If hot reload misbehaves, turn **Proxy** off (`--no-proxy`).

## Contributing

```bash
npm test
```

Issues and PRs welcome, especially device presets (`scripts/devices.mjs`).

## License

MIT. Device frames adapted from [devices.css](https://github.com/picturepan2/devices.css) (MIT).
