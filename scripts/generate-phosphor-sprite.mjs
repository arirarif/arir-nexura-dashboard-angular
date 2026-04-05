/**
 * Generates src/app/core/icons/tabler.ts
 * Reads selected icons from @tabler/icons (outline weight)
 * and builds an SVG symbol sprite for Angular Material's MatIconRegistry.
 *
 * Template icon name → Tabler file mapping is defined in ICON_MAP below.
 * Run with: node scripts/generate-phosphor-sprite.mjs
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
  'folder-kanban':       'layout-kanban',
  'chart-area':          'chart-area-line',
  'chart-candlestick':   'chart-candle',
  'graduation-cap':      'school',
  'contact-round':       'address-book',
  'folder-tree':         'folders',
  'life-buoy':           'lifebuoy',
  'notebook-pen':        'notebook',
  'list-todo':           'list-details',
  'settings':            'settings',
  'bell':                'bell',
  'circle-x':            'circle-x',
  'log-in':              'login',
  'log-out':             'logout',
  'rectangle-ellipsis':  'dots',
  'rotate-ccw-key':      'key',
  'traffic-cone':        'traffic-cone',
  'logs':                'terminal',
  'download':            'download',
  'code':                'code',
  'blocks':              'grid-dots',

  // Layout UI
  'panel-left':          'layout-sidebar',
  'chevron-right':       'chevron-right',
  'sun-moon':            'sun-moon',

  // Notifications / User panel
  'ellipsis-vertical':   'dots-vertical',
  'check-check':         'checks',
  'list-check':          'list-check',
  'trash':               'trash',
  'user-round':          'user-circle',
  'wallet':              'wallet',

  // Notifications page icons
  'star':                'star',
  'mail':                'mail',
  'box':                 'package',
  'message-circle':      'message-circle',
  'message-circle-dashed': 'message-circle-2',
  'user-round-check':    'user-check',

  // File manager
  'folder':              'folder',
  'ellipsis':            'dots',
  'pencil':              'pencil',
  'user-plus':           'user-plus',
  'info':                'info-circle',
  'file':                'file',

  // Tasks
  'search':              'search',
  'plus':                'plus',
  'grip-vertical':       'grip-vertical',
  'circle-check':        'circle-check',
  'circle':              'circle',
  'move-down':           'arrow-down',
  'move-up':             'arrow-up',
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

  // Extract inner SVG body
  const inner = content
    .replace(/<\?xml[^>]*>\n?/, '')
    .replace(/<!--[^>]*-->\n?/g, '')
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '')
    .trim();

  // Tabler icons use viewBox="0 0 24 24"
  console.log(`  ✓ ${templateName} → ${tablerName}`);
  return `<symbol id="${templateName}" viewBox="0 0 24 24">${inner}</symbol>`;
}

const symbols = [];
for (const [templateName, tablerName] of Object.entries(ICON_MAP)) {
  const sym = extractSymbol(templateName, tablerName);
  if (sym) symbols.push(sym);
}

const sprite = `<svg xmlns="http://www.w3.org/2000/svg"><defs>${symbols.join('')}</defs></svg>`;

const output = `// AUTO-GENERATED — run scripts/generate-phosphor-sprite.mjs to regenerate
// Source: @tabler/icons (outline) — https://tabler.io/icons
export const tablerIcons = \`${sprite}\`;
`;

writeFileSync(OUT_FILE, output, 'utf-8');
console.log(`\nWrote ${symbols.length} icons → ${OUT_FILE}`);


// Maps the Lucide icon name (used in component templates) → Phosphor SVG filename (without .svg)
const ICON_MAP = {
  // Navigation items
  'folder-kanban':       'kanban',
  'chart-area':          'chart-line-up',
  'chart-candlestick':   'chart-bar',
  'graduation-cap':      'graduation-cap',
  'contact-round':       'address-book',
  'folder-tree':         'folders',
  'life-buoy':           'lifebuoy',
  'notebook-pen':        'notebook',
  'list-todo':           'list-checks',
  'settings':            'gear',
  'bell':                'bell',
  'circle-x':            'x-circle',
  'log-in':              'sign-in',
  'log-out':             'sign-out',
  'rectangle-ellipsis':  'dots-three-outline',
  'rotate-ccw-key':      'key-return',
  'traffic-cone':        'traffic-cone',
  'logs':                'terminal-window',
  'download':            'download-simple',
  'code':                'code',

  // Layout UI
  'panel-left':          'sidebar-simple',
  'chevron-right':       'caret-right',
  'sun-moon':            'sun-horizon',

  // Notifications / User panel
  'ellipsis-vertical':   'dots-three-vertical',
  'check-check':         'checks',
  'list-check':          'list-checks',
  'trash':               'trash',
  'user-round':          'user-circle',
  'wallet':              'wallet',

  // Notifications page icons
  'star':                'star',
  'mail':                'envelope',
  'box':                 'package',
  'message-circle':      'chat-circle',
  'message-circle-dashed': 'chat-circle-dots',
  'user-round-check':    'user-check',

  // File manager
  'folder':              'folder',
  'ellipsis':            'dots-three',
  'pencil':              'pencil',
  'user-plus':           'user-plus',
  'info':                'info',
  'file':                'file',

  // Tasks
  'search':              'magnifying-glass',
  'plus':                'plus',
  'grip-vertical':       'dots-six-vertical',
  'circle-check':        'check-circle',
  'circle':              'circle',
  'move-down':           'arrow-down',
  'move-up':             'arrow-up',
};

function extractSymbol(lucideName, phosphorName) {
  const filePath = resolve(PHOSPHOR_DIR, `${phosphorName}.svg`);
  let content;
  try {
    content = readFileSync(filePath, 'utf-8');
  } catch {
    console.error(`  ✗ Not found: ${phosphorName}.svg (for "${lucideName}")`);
    return null;
  }

  // Extract inner SVG body (everything between <svg ...> and </svg>)
  const inner = content
    .replace(/<\?xml[^>]*>\n?/, '')
    .replace(/<!--[^>]*-->\n?/, '')
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>\s*$/, '')
    .trim();

  // All Phosphor icons use viewBox="0 0 256 256"
  console.log(`  ✓ ${lucideName} → ${phosphorName}`);
  return `<symbol id="${lucideName}" viewBox="0 0 256 256">${inner}</symbol>`;
}

const symbols = [];
for (const [lucideName, phosphorName] of Object.entries(ICON_MAP)) {
  const sym = extractSymbol(lucideName, phosphorName);
  if (sym) symbols.push(sym);
}

const sprite = `<svg xmlns="http://www.w3.org/2000/svg"><defs>${symbols.join('')}</defs></svg>`;

const output = `// AUTO-GENERATED — run scripts/generate-phosphor-sprite.mjs to regenerate
// Source: @phosphor-icons/core (regular weight) — https://phosphoricons.com
export const phosphorIcons = \`${sprite}\`;
`;

writeFileSync(OUT_FILE, output, 'utf-8');
console.log(`\nWrote ${symbols.length} icons → ${OUT_FILE}`);
