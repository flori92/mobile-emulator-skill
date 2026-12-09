#!/usr/bin/env node
// `npx mobile-emulator-skill mcp` starts the MCP server; anything else starts the emulator.
if (process.argv[2] === 'mcp') await import('./mcp.mjs');
else await import('./server.mjs');
