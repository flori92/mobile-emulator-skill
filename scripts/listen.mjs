#!/usr/bin/env node
// Waits for the next human → agent message sent from the emulator console, prints it, then exits.
// Run it in the background: when it exits, the agent is woken with the message (Claude Code, Codex…).
//   node scripts/listen.mjs [--port 4173] [--timeout 3600]
const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : fallback;
};
const base = `http://127.0.0.1:${arg('port', '4173')}`;
const deadline = Date.now() + Number(arg('timeout', '3600')) * 1000;

while (Date.now() < deadline) {
  try {
    // The server holds each request up to 120 s and answers [] when nothing came: ask again.
    const items = await (await fetch(`${base}/api/inbox?wait=120`)).json();
    if (Array.isArray(items) && items.length) {
      for (const item of items) {
        console.log(`Message de l'humain : ${item.message || '(aucun texte)'}`);
        for (const line of item.logs ?? []) console.log(`  ${line}`);
      }
      process.exit(0);
    }
  } catch {
    // Emulator restarting or not started yet: retry shortly.
    await new Promise((r) => setTimeout(r, 3000));
  }
}
console.log('Aucun message reçu avant la fin de l’attente.');
process.exit(2);
