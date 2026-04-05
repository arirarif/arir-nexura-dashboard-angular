/**
 * Generates src/app/core/icons/tabler.ts
 * Reads selected icons from @tabler/icons (outline weight)
 * and builds an SVG symbol sprite for Angular Material's MatIconRegistry.
 * Run with: node scripts/generate-tabler-sprite.mjs
 */

import { readFileSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const TABLER_DIR = resolve(__dirname, '../node_modules/@tabler/icons/icons/outline');
const OUT_FILE = resolve(__dirname, '../src/app/core/icons/tabler.ts');

// Maps template icon name → Tabler SVG filename (without .svg)
const ICON_MAP = {
  // Navigation items
  'folder-kanban':         'layout-kanban',
  'chart-area':            'chart-area-line',
  'chart-candlestick':     'chart-candle',
  'graduation-cap':        'school',
  'contact-round':         'address-book',
  'folder-tree':           'folders',
  'life-buoy':             'lifebuoy',
  'notebook-pen':          'notebook',
  'list-todo':             'list-details',
  'settings':              'settings',
  'bell':                  'bell',
  'circle-x':              'circle-x',
  'log-in':                'login',
  'log-out':               'logout',
  'rectangle-ellipsis':    'dots',
  'rotate-ccw-key':        'key',
  'traffic-cone':          'traffic-cone',
  'logs':                  'terminal',
  'download':              'download',
  'code':                  'code',
  'blocks':                'grid-dots',

  // Layout UI
  'panel-left':            'layout-sidebar',
  'chevron-right':         'chevron-right',
  'sun-moon':              'sun-moon',

  // Notifications / User panel
  'ellipsis-vertical':     'dots-vertical',
  'check-check':           'checks',
  'list-check':            'list-check',
  'trash':                 'trash',
  'user-round':            'user-circle',
  'wallet':                'wallet',

  // Notifications page icons
  'star':                  'star',
  'mail':                  'mail',
  'box':                   'package',
  'message-circle':        'message-circle',
  'message-circle-dashed': 'message-circle-question',
  'user-round-check':      'user-check',

  // File manager
  'folder':                'folder',
  'ellipsis':              'dots',
  'pencil':                'pencil',
  'user-plus':             'user-plus',
  'info':                  'info-circle',
  'file':                  'file',

  // Tasks
  'search':                'search',
  'plus':                  'plus',
  'grip-vertical':         'grip-vertical',
  'circle-check':          'circle-check',
  'circle':                'circle',
  'move-down':             'arrow-down',
  'move-up':               'arrow-up',
};

function extractSymbol(templateName, tablerName) {
  const filePath = resolve(TABLER_DIR, `${tablerName}.svg`);
  let content;
  try {
    content = readFileSync(filePath, 'utf-8');
  } catch {
    console.error(`  ✗ Not found: ${tablerName}.svg (for "${templateName}")`);
    return null;
  }

  const inner = content
    .replace(/<\?xml[^>]*>\n?/, '')
    .replace(/<!--[^>]*-->\n?/g, '')
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '')
    .trim();

  console.log(`  ✓ ${templateName} → ${tablerName}`);
  return `<symbol id="${templateName}" viewBox="0 0 24 24">${inner}</symbol>`;
}

const symbols = [];
for (const [templateName, tablerName] of Object.entries(ICON_MAP)) {
  const sym = extractSymbol(templateName, tablerName);
  if (sym) symbols.push(sym);
}

const sprite = `<svg xmlns="http://www.w3.org/2000/svg"><defs>${symbols.join('')}</defs></svg>`;

const output = `// AUTO-GENERATED — run scripts/generate-tabler-sprite.mjs to regenerate
// Source: @tabler/icons (outline) — https://tabler.io/icons
export const tablerIcons = \`${sprite}\`;
`;

writeFileSync(OUT_FILE, output, 'utf-8');
console.log(`\nWrote ${symbols.length} icons → ${OUT_FILE}`);
