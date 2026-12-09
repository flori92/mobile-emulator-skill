#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SKILL_ROOT = path.resolve(__dirname, '..');
const SKILL_NAME = 'mobile-emulator-skill';
const HOME = os.homedir();

const TARGETS = [
  { tool: 'Cursor', dir: path.join(HOME, '.cursor', 'skills', SKILL_NAME) },
  { tool: 'Claude Code', dir: path.join(HOME, '.claude', 'skills', SKILL_NAME) },
  { tool: 'Codex / Agents', dir: path.join(HOME, '.agents', 'skills', SKILL_NAME) },
];

const FILES_TO_COPY = ['SKILL.md', 'references', 'scripts', 'ui'];

function copyEntry(src, dest) {
  fs.cpSync(src, dest, { recursive: true, force: true });
}

for (const target of TARGETS) {
  fs.mkdirSync(target.dir, { recursive: true });
  for (const entry of FILES_TO_COPY) {
    const src = path.join(SKILL_ROOT, entry);
    const dest = path.join(target.dir, entry);
    if (fs.existsSync(src)) {
      copyEntry(src, dest);
    }
  }
  console.log(`[OK] ${target.tool.padEnd(15)} -> ${target.dir}`);
}

console.log('\nSkill installed for Cursor, Claude Code, and Codex.');
