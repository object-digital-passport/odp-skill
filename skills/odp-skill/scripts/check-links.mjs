#!/usr/bin/env node
// Checks that SPEC sections and repository paths named in this skill still exist.
// Usage: node skills/odp-skill/scripts/check-links.mjs <path-to-specifications-checkout>
// (or set ODP_SPECIFICATIONS). Run it against an up-to-date checkout of the main branch.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const skill = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const root = path.resolve(process.argv[2] ?? process.env.ODP_SPECIFICATIONS ?? '');
if (!fs.existsSync(path.join(root, 'SPEC.md'))) { console.error('usage: check-links.mjs <path-to-specifications-checkout> (SPEC.md not found)'); process.exit(2); }
const files = [path.join(skill, 'SKILL.md'),
  ...fs.readdirSync(path.join(skill, 'references')).map(f => path.join(skill, 'references', f))];
const errors = [];
let sections = 0, paths = 0;

// 1. Section rows "| §N | Heading |" must match a SPEC.md heading.
const spec = fs.readFileSync(path.join(root, 'SPEC.md'), 'utf8');
const headings = new Set([...spec.matchAll(/^#{2,4} (.+)$/gm)].map(m => m[1].trim()));
const sectionFile = path.join(skill, 'references', 'spec-sections.md');
const lines = spec.split('\n');
// Text of the section with this heading, up to the next heading of the same or higher level.
function sectionText(title) {
  const i = lines.findIndex(l => /^#{2,4} /.test(l) && l.replace(/^#+ /, '').trim() === title);
  const level = lines[i].match(/^#+/)[0].length;
  let j = i + 1;
  while (j < lines.length && !(/^#+ /.test(lines[j]) && lines[j].match(/^#+/)[0].length <= level)) j++;
  return lines.slice(i + 1, j).join('\n');
}
for (const line of fs.readFileSync(sectionFile, 'utf8').split('\n')) {
  const m = line.match(/^\| §(\d+(?:\.\d+)?) \| ([^|]+?) \|(?: (N\/I|N|I) \|)?/);
  if (!m) continue;
  sections++;
  const key = `${m[1]}. ${m[2]}`;
  const title = headings.has(key) ? key : `${m[1]} ${m[2]}`;
  if (!headings.has(title)) { errors.push(`spec-sections.md: no SPEC heading "${key}"`); continue; }
  // Status "I" (informative) is wrong if the section text carries MUST/SHOULD requirements.
  if (m[3] === 'I' && /\b(MUST|SHOULD)\b/.test(sectionText(title)))
    errors.push(`spec-sections.md: §${m[1]} is marked I but contains MUST/SHOULD (use N/I or N)`);
}

// 1b. Every CA-N.M mentioned must exist in SPEC, inside section 22.N.
for (const f of files) {
  for (const m of fs.readFileSync(f, 'utf8').matchAll(/CA-(\d+)\.(\d+)/g)) {
    if (!spec.includes(m[0]) || ![...headings].some(h => h.startsWith(`22.${m[1]} `)))
      errors.push(`${path.basename(f)}: ${m[0]} not found under SPEC §22.${m[1]}`);
  }
}

// 2. Repo paths: backticked relative paths and github blob/tree/main links.
const found = new Set();
for (const f of files) {
  const text = fs.readFileSync(f, 'utf8');
  for (const m of text.matchAll(/`([A-Za-z0-9_.\-]+(?:\/[A-Za-z0-9_.\-*<>]+)*\/?)`/g)) {
    const p = m[1];
    if (/^(chain|schema|docs|review|tools)\//.test(p) || /^(SPEC|README|AGENTS|CHANGELOG)\.md$|^llms\.txt$/.test(p)) found.add(p);
  }
  // Relative Markdown links are resolved against the file that contains them.
  for (const m of text.matchAll(/\]\(((?!https?:|#)[^)\s#]+)/g)) {
    paths++;
    const target = path.resolve(path.dirname(f), m[1]);
    if (!fs.existsSync(target)) errors.push(`${path.relative(skill, f)}: broken relative link ${m[1]}`);
  }
  for (const m of text.matchAll(/https:\/\/github\.com\/object-digital-passport\/specifications\/(?:blob|tree)\/main\/([^)\s#>]+)/g)) found.add(m[1]);
}
for (const p of found) {
  if (/[*<>]/.test(p)) continue; // wildcard/placeholder, not a literal path
  paths++;
  if (!fs.existsSync(path.join(root, p))) errors.push(`missing path: ${p}`);
}

console.log(`checked ${sections} SPEC sections and ${paths} paths`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('ok');
