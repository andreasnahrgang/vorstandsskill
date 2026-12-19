#!/usr/bin/env node
/**
 * Estimate whether SVG labels fit their boxes.
 *
 * The check is deliberately conservative: it estimates text width from the
 * character count and the font size, so it warns before a label really
 * overflows. Exit code 1 means at least one suspected overflow.
 */
import fs from 'node:fs';

const CHAR_WIDTH = 0.58; // conservative average glyph width in em
const PADDING = 6;

function attr(tag, name, fallback) {
  const match = tag.match(new RegExp(`${name}="([^"]+)"`));
  return match ? match[1] : fallback;
}

function num(tag, name, fallback) {
  const value = Number.parseFloat(attr(tag, name, ''));
  return Number.isFinite(value) ? value : fallback;
}

function check(file) {
  const svg = fs.readFileSync(file, 'utf8');
  const viewBox = (svg.match(/viewBox="([^"]+)"/)?.[1] ?? '').split(/\s+/).map(Number);
  const root = svg.match(/<svg[^>]*>/)?.[0] ?? '';
  const viewWidth = Number.isFinite(viewBox[2]) ? viewBox[2] : num(root, 'width', 0);
  const rects = [...svg.matchAll(/<rect\b[^>]*>/g)].map(([tag]) => ({
    x: num(tag, 'x', 0),
    y: num(tag, 'y', 0),
    width: num(tag, 'width', 0),
    height: num(tag, 'height', 0),
  }));

  const warnings = [];
  for (const match of svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)) {
    const tag = `<text${match[1]}>`;
    const label = (match[2] ?? '').trim();
    if (!label) continue;
    const x = num(tag, 'x', 0);
    const y = num(tag, 'y', 0);
    const size = num(tag, 'font-size', 14);
    const anchor = attr(tag, 'text-anchor', 'start');
    const width = label.length * size * CHAR_WIDTH;
    const left = anchor === 'middle' ? x - width / 2 : anchor === 'end' ? x - width : x;
    const right = left + width;
    const box = rects.find(
      (rect) => y >= rect.y && y <= rect.y + rect.height && x >= rect.x && x <= rect.x + rect.width,
    );
    if (box) {
      if (left < box.x + PADDING / 2 || right > box.x + box.width - PADDING / 2) {
        warnings.push(`${file}: "${label}" (~${Math.round(width)}px) overflows its ${box.width}px box`);
      }
    } else if (viewWidth > 0 && (left < 0 || right > viewWidth)) {
      warnings.push(`${file}: "${label}" (~${Math.round(width)}px) exceeds the ${viewWidth}px canvas`);
    }
  }
  return warnings;
}

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error('usage: node scripts/check-svg-labels.mjs <file.svg> [...]');
  process.exit(2);
}
const warnings = files.flatMap(check);
if (warnings.length > 0) {
  for (const warning of warnings) console.error(`WARN ${warning}`);
  process.exit(1);
}
console.log(`SVG label check passed: ${files.length} file(s).`);
