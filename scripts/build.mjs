// Empacota extension/ em dist/sigaaui-<versão>.zip (mesmo pacote para Chrome,
// Edge, Brave e Firefox), valida o conteúdo e grava o SHA-256.
// Não publica nada em loja.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync, rmSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import webExt from 'web-ext';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'extension');
const DIST = path.join(ROOT, 'dist');
const manifest = JSON.parse(readFileSync(path.join(SRC, 'manifest.json'), 'utf8'));
const pkg = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8'));

if (pkg.version !== manifest.version) {
    throw new Error(`versão divergente: package.json ${pkg.version} != manifest.json ${manifest.version}`);
}

const filename = `sigaaui-${manifest.version}.zip`;
rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST);
await webExt.cmd.build({ sourceDir: SRC, artifactsDir: DIST, filename, overwriteDest: true }, { shouldExitProgram: false });

// Lê os nomes no diretório central do zip (sem dependências extras).
function zipEntries(buf) {
    const eocd = buf.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
    if (eocd < 0) throw new Error('zip inválido');
    const count = buf.readUInt16LE(eocd + 10);
    let off = buf.readUInt32LE(eocd + 16);
    const names = [];
    for (let i = 0; i < count; i++) {
        const nameLen = buf.readUInt16LE(off + 28);
        const extra = buf.readUInt16LE(off + 30);
        const comment = buf.readUInt16LE(off + 32);
        names.push(buf.toString('utf8', off + 46, off + 46 + nameLen));
        off += 46 + nameLen + extra + comment;
    }
    return names.filter((n) => !n.endsWith('/'));
}

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(path.join(dir, d.name)) : [path.relative(SRC, path.join(dir, d.name)).split(path.sep).join('/')]);

const zipPath = path.join(DIST, filename);
const buf = readFileSync(zipPath);
const entries = zipEntries(buf).sort();
const expected = walk(SRC).sort();
const missing = expected.filter((f) => !entries.includes(f));
const extra = entries.filter((f) => !expected.includes(f));
if (!entries.includes('manifest.json') || missing.length || extra.length) {
    throw new Error(`conteúdo do zip inesperado. faltando: ${missing} | sobrando: ${extra}`);
}
for (const f of manifest.content_scripts[0].js) {
    if (!entries.includes(f)) throw new Error(`script do manifest ausente no zip: ${f}`);
}

const sha = createHash('sha256').update(buf).digest('hex');
writeFileSync(path.join(DIST, 'SHA256SUMS.txt'), `${sha}  ${filename}\n`);
console.log(`OK ${filename} (${entries.length} arquivos, ${buf.length} bytes)\nsha256 ${sha}`);
