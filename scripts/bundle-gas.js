/**
 * scripts/bundle-gas.js
 * Optional convenience script that bundles all apps-script/*.gs files into a single
 * copy-paste file at dist/AIByFaraz_Complete.gs for users who prefer pasting one file
 * into Google Sheets -> Extensions -> Apps Script instead of using clasp or multiple files.
 */

const fs = require('fs');
const path = require('path');

const gasDir = path.join(__dirname, '..', 'apps-script');
const distDir = path.join(__dirname, '..', 'dist');
if (!fs.existsSync(distDir)) fs.mkdirSync(distDir, { recursive: true });

const files = fs.readdirSync(gasDir).filter(f => f.endsWith('.gs')).sort();
const header = [
  '/**',
  ' * ==========================================================================',
  ' * AI BY FARAZ — AUTONOMOUS LEAD GENERATION & SALES MANAGEMENT SYSTEM',
  ' * Single-File Bundle (Generated from apps-script/*.gs)',
  ' * Owner: Faraz Ahmed | Website: https://www.aibyfaraz.com',
  ' * Free Stack: Google Apps Script + Sheets + Gmail + Calendar + Meet + Forms',
  ' * ==========================================================================',
  ' */',
  ''
].join('\n');

const body = files.map(f => {
  const content = fs.readFileSync(path.join(gasDir, f), 'utf8');
  return `\n// ===================== FILE: ${f} =====================\n\n${content}`;
}).join('\n');

const outPath = path.join(distDir, 'AIByFaraz_Complete.gs');
fs.writeFileSync(outPath, header + body, 'utf8');
console.log(`Bundled ${files.length} Google Apps Script files -> ${outPath} (${(header.length + body.length)} bytes)`);
