#!/usr/bin/env node
/**
 * Check a finished management document for forbidden claims, missing sources
 * and an optional line budget.
 *
 * Exit code 1 means at least one finding; exit code 2 means usage error.
 */
import fs from 'node:fs';

const FORBIDDEN = [
  'certified',
  'zertifiziert',
  'compliant',
  'compliance-konform',
  '100 %',
  '100%',
  'ISO 27001',
  'GDPR compliant',
  'fully secure',
  'cannot be bypassed',
  'unhackable',
  'revolutionary',
  'revolutionär',
  'enterprise-grade',
  'enterprise-ready',
  'seamless',
  'next-generation',
  'state-of-the-art',
  'synergy',
  'synergie',
  'end-to-end solution',
  'Ende-zu-Ende',
];

const SOURCE_HEADING = /^#{1,6}\s*(Quellen?|Quelle|Sources?|Liefervermerk|Woher das kommt|Where this comes from)\b/i; // shortcut: leading keyword counts, suffixes like "(Liefervermerk)" or "(thematisch)" are tolerated
const SOURCE_BOLD = /^\*\*(Quellen|Sources?|Quelle|Woher das kommt|Where this comes from)\s*[.:]?\*\*/i; // shortcut: bold lead-in counts as source section, content not validated; upgrade when a run abuses it
const SOURCE_BULLET = /^[-*]\s*\**\s*(Quellen?|Quelle|Sources?|Liefervermerk)\b[^:]{0,40}:/i;
const SOURCE_INLINE = /\((Quelle|Quellen|sources?):/i;

const args = process.argv.slice(2);
let maxLines = null;
let file = null;
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === '--max-lines') {
    maxLines = Number.parseInt(args[i + 1], 10);
    i += 1;
  } else if (!file) {
    file = args[i];
  }
}
if (!file || (args.includes('--max-lines') && !Number.isFinite(maxLines))) {
  console.error('usage: node scripts/check-output.mjs <file.md> [--max-lines N]');
  process.exit(2);
}

const text = fs.readFileSync(file, 'utf8');
const lines = text.split('\n');
const findings = [];

lines.forEach((line, index) => {
  for (const term of FORBIDDEN) {
    const pattern = new RegExp(
      term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+'),
      'i',
    );
    if (pattern.test(line)) {
      findings.push(`${file}:${index + 1}: forbidden claim "${term}": ${line.trim()}`);
    }
  }
});

const hasHeading = lines.some((line) => SOURCE_HEADING.test(line.trim()) || SOURCE_BOLD.test(line.trim()) || SOURCE_BULLET.test(line.trim()));
const hasInline = SOURCE_INLINE.test(text);
if (!hasHeading && !hasInline) {
  findings.push(`${file}: no sources section (heading, bold label or bullet list like '## Quellen' / '**Sources**' / '- Quellen:') and no inline source marker ((Quelle: ...))`);
}

if (maxLines !== null && lines.length > maxLines) {
  findings.push(`${file}: ${lines.length} lines exceeds the budget of ${maxLines}`);
}

if (findings.length > 0) {
  for (const finding of findings) console.error(`WARN ${finding}`);
  process.exit(1);
}
console.log(`Output check passed: ${file}`);
