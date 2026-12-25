// Inject app-mode.js into the bundled www/index.html (app build only).
import { readFileSync, writeFileSync, copyFileSync, existsSync } from 'node:fs';
copyFileSync('app-mode.js', 'www/app-mode.js');
const p = 'www/index.html';
let html = readFileSync(p, 'utf8');
if (!html.includes('app-mode.js')) {
  html = html.replace('</body>', '<script src="/app-mode.js" defer></script></body>');
  writeFileSync(p, html);
}
console.log('app-mode injected:', existsSync('www/app-mode.js'));
