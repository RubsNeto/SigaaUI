// Monta o site estático (GitHub Pages) em dist-site/: páginas de site/, o código
// da extensão (para a demonstração), fixtures sintéticas e capturas de tela.
import { cpSync, rmSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'dist-site');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);
const copy = (from, to) => cpSync(path.join(ROOT, from), path.join(OUT, to), { recursive: true });
copy('site', '.');
copy('extension/manifest.json', 'extension/manifest.json');
copy('extension/content', 'extension/content');
copy('test/fixtures', 'demo/fixtures');
copy('docs/screenshots', 'screenshots');
copy('extension/icons/icon128.png', 'icon128.png');
console.log('site em', OUT);
