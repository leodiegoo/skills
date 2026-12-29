#!/usr/bin/env node
// ui-guard: optional guard for Claude Code.
// 1. Blocks the first UI edit of a session until the ui-router skill is loaded.
// 2. Tells the agent when an edit puts a literal colour outside the token file.
// Any internal error lets the edit through: a bug here must never stop the work.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const UI_FILE = /\.(tsx|jsx|vue|svelte|astro|css|scss|sass|less|html)$/i;
const IGNORE = /(^|\/)(node_modules|dist|build|\.next|coverage)\/|\.(test|spec|stories)\.[jt]sx?$/i;
const TOKEN_FILE = /(token|theme|variables|globals?\.(css|scss)|tailwind\.config|\/app\.css$)/i;
// Tools that change a drawing. Reading, exporting and opening a document stay free.
const CANVAS_TOOL =
  /^mcp__(?:open-pencil__(?:render|replace_node|update_node|batch_update|apply_patch|eval|clone_nodes|delete_\w+|convert_to_components|combine_as_variants|create_(?!document$)\w+|insert_\w+|import_\w+|bind_variable|set_(?!selection$|viewport$)\w+)|pencil__execute)$/;
const ROUTER = /(^|:)ui-router$/;

const HEX = '#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\\w-])';
const CSS_HEX = new RegExp(`(?<![\\w&/-])${HEX}`, 'gi');
// Outside CSS, "Ticket #4821" is not a colour: require a quote, bracket or border context before the #.
const MARKUP_HEX = new RegExp(`(?<=["'\`[(,]|(?:px|solid|dashed)\\s|color:\\s?)${HEX}`, 'gi');
const COLOR_FN = /\b(?:rgba?|hsla?|oklch|oklab)\(\s*[\d.][^)]*\)?/gi;

function looseColors(text, isCss) {
  const found = new Set();
  for (const line of text.split('\n')) {
    if (/^\s*--[\w-]+\s*:/.test(line)) continue; // token definition
    const clean = line.replace(/(href|to|id|xlink:href)=\{?["'`]#[^"'`]*["'`]\}?/gi, '').replace(/url\(#[^)]*\)/gi, '');
    for (const re of [isCss ? CSS_HEX : MARKUP_HEX, COLOR_FN]) for (const m of clean.match(re) ?? []) found.add(m);
  }
  return [...found];
}

function markerPath(sessionId) {
  return path.join(os.tmpdir(), 'ui-guard', String(sessionId).replace(/[^\w-]/g, '_'));
}

function mark(sessionId) {
  const file = markerPath(sessionId);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, '');
}

// Covers /ui-router typed by the person, which doesn't go through the Skill tool.
function typedCommand(transcript) {
  try {
    return /<command-name>\/?(?:[\w-]+:)?ui-router<\/command-name>/.test(fs.readFileSync(transcript, 'utf8'));
  } catch {
    return false;
  }
}

function main() {
  const input = JSON.parse(fs.readFileSync(0, 'utf8'));
  const { hook_event_name: event, tool_name: tool, tool_input: args = {}, session_id: session } = input;

  if (event === 'PostToolUse' && tool === 'Skill') {
    if (ROUTER.test(args.skill ?? '')) mark(session);
    return;
  }

  const file = (args.file_path ?? '').replaceAll('\\', '/');
  const isUi = CANVAS_TOOL.test(tool) || (UI_FILE.test(file) && !IGNORE.test(file));
  if (!isUi) return;

  if (event === 'PreToolUse') {
    if (fs.existsSync(markerPath(session))) return;
    if (typedCommand(input.transcript_path)) return mark(session);
    return {
      hookSpecificOutput: {
        hookEventName: 'PreToolUse',
        permissionDecision: 'deny',
        permissionDecisionReason:
          'This repository requires the ui-router skill before the first UI edit of a session. Load ui-router with the Skill tool, follow its route, then repeat this edit.',
      },
    };
  }

  if (event === 'PostToolUse' && file && !TOKEN_FILE.test(file)) {
    const isCss = /\.(css|scss|sass|less)$/i.test(file);
    const before = new Set(looseColors(args.old_string ?? '', isCss));
    const added = looseColors(args.new_string ?? args.content ?? '', isCss).filter((c) => !before.has(c));
    if (added.length === 0) return;
    return {
      hookSpecificOutput: {
        hookEventName: 'PostToolUse',
        additionalContext: `Literal colour in ${path.basename(file)}: ${added.slice(0, 8).join(', ')}. In this repository colours live in the token file; the craft-system skill handles a colour that has no token yet.`,
      },
    };
  }
}

try {
  const out = main();
  if (out) process.stdout.write(JSON.stringify(out));
} catch {
  // let it through
}
