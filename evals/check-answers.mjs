#!/usr/bin/env node
/*
 * Checks the answers in a `claude plugin eval --json` result against the real
 * palette data, which the eval's own graders can't do:
 *
 * - every palette label an answer names exists (#001–#348, II-001–II-233);
 * - every hex code written beside a recommended palette is one of that
 *   palette's Wada colours, or one of its derived interface colours, so no
 *   colour is invented;
 * - in brand-orange, each recommended palette has a Wada colour close to
 *   #e0732c (OKLab distance under 0.12);
 * - which route each run took: the MCP tools, the public JSON, or neither.
 *
 * Usage: node evals/check-answers.mjs results.json
 * Reads traces from each run's tracePath (run the eval with --keep-temp).
 */
import { readFileSync, existsSync } from 'node:fs';

const SITE = 'https://www.haishokusokan.com';
const BRAND = { case: 'brand-orange', hex: '#e0732c', within: 0.12 };

const [file] = process.argv.slice(2);
if (!file) {
  console.error('Usage: node evals/check-answers.mjs results.json');
  process.exit(2);
}
const result = JSON.parse(readFileSync(file, 'utf8'));

const indexes = await Promise.all([`${SITE}/palettes.json`, `${SITE}/palettes/v2.json`].map((url) => fetch(url).then((r) => r.json())));
const palettes = new Map();
for (const [volume, index] of indexes.entries()) {
  for (const palette of index.palettes) palettes.set(palette.label, { ...palette, volume: volume + 1 });
}
const details = new Map();
async function detail(label) {
  if (!details.has(label)) details.set(label, fetch(palettes.get(label).json).then((r) => r.json()));
  return details.get(label);
}

function oklab(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
const distance = (a, b) => Math.hypot(...oklab(a).map((value, i) => value - oklab(b)[i]));

/** The last assistant text and the tools used, from a trace. */
function readTrace(path) {
  const tools = [];
  let answer = '';
  for (const line of readFileSync(path, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    let event;
    try { event = JSON.parse(line); } catch { continue; }
    const message = event.message ?? event;
    if (message?.role !== 'assistant' || !Array.isArray(message.content)) continue;
    const texts = message.content.filter((part) => part.type === 'text').map((part) => part.text);
    if (texts.length) answer = texts.join('\n');
    for (const part of message.content) if (part.type === 'tool_use') tools.push({ name: part.name, input: part.input });
  }
  return { answer, tools };
}

function route(tools) {
  if (tools.some((tool) => /haishoku-sokan__(find_palettes|get_palette|list_palettes|list_colours)$/.test(tool.name))) return 'mcp';
  if (tools.some((tool) => tool.name === 'WebFetch' && /haishokusokan\.com/.test(JSON.stringify(tool.input)))) return 'json';
  return 'none';
}

/** Splits an answer into the stretch that follows each label, so hex codes are checked against the palette they describe. */
function sections(answer) {
  const pattern = /(#[0-3]\d\d|II-[0-2]\d\d)\b/g;
  const found = [...answer.matchAll(pattern)];
  return found.map((match, i) => ({ label: match[1], text: answer.slice(match.index, found[i + 1]?.index ?? answer.length) }));
}

let problems = 0;
for (const testCase of result.cases) {
  for (const [arm, runs] of Object.entries(testCase.arms)) {
    if (arm !== 'with') continue;
    for (const [i, run] of runs.entries()) {
      const where = `${testCase.name} run ${i + 1}`;
      const trace = run.tracePath && existsSync(run.tracePath) ? readTrace(run.tracePath) : null;
      const answer = trace?.answer ?? run.graders.find((grader) => grader.evidence)?.evidence ?? '';
      const issues = [];
      const recommended = new Set();
      for (const { label, text } of sections(answer)) {
        if (!palettes.has(label)) { issues.push(`${label} does not exist`); continue; }
        recommended.add(label);
        const data = await detail(label);
        const allowed = new Set(data.wadaColors.map((color) => color.hex.toLowerCase()));
        for (const mode of ['light', 'dark']) {
          const ui = data.interfaceColors[mode];
          for (const value of Object.values(ui.neutral)) allowed.add(value.toLowerCase());
          for (const color of ui.colors) for (const key of ['fill', 'onFill', 'ui', 'text', 'subtle']) allowed.add(color[key].toLowerCase());
        }
        for (const [hex] of text.matchAll(/#[0-9a-fA-F]{6}\b/g)) {
          if (testCase.name === BRAND.case && hex.toLowerCase() === BRAND.hex) continue;
          if (!allowed.has(hex.toLowerCase())) issues.push(`${hex} is not in ${label}`);
        }
      }
      if (testCase.name === BRAND.case) {
        for (const label of recommended) {
          const nearest = Math.min(...palettes.get(label).wadaColors.map((color) => distance(color.hex, BRAND.hex)));
          if (nearest > BRAND.within) issues.push(`${label} has no colour near ${BRAND.hex} (nearest ${nearest.toFixed(3)})`);
        }
      }
      problems += issues.length;
      const how = trace ? route(trace.tools) : 'unknown (no trace)';
      console.log(`${issues.length ? 'FAIL' : 'ok  '} ${where}: route ${how}; ${recommended.size} palettes named${issues.length ? `\n       ${issues.join('\n       ')}` : ''}`);
    }
  }
}
process.exit(problems ? 1 : 0);
