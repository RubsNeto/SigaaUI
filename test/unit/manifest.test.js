import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { readManifest, contentScriptFiles, EXT_DIR, loadPage } from '../helpers/harness.js';

const manifest = readManifest();

test('manifest é MV3 com versão semver', () => {
    assert.equal(manifest.manifest_version, 3);
    assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
});

test('todos os arquivos referenciados no manifest existem', () => {
    const refs = [...contentScriptFiles(), ...Object.values(manifest.icons)];
    for (const rel of refs) assert.ok(existsSync(path.join(EXT_DIR, rel)), `ausente: ${rel}`);
});

test('todo .js em extension/content é carregado pelo manifest (sem código morto)', () => {
    const listed = new Set(contentScriptFiles());
    const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
        d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]);
    const files = walk(path.join(EXT_DIR, 'content'))
        .map((f) => path.relative(EXT_DIR, f).split(path.sep).join('/'))
        .filter((f) => f.endsWith('.js'));
    for (const f of files) assert.ok(listed.has(f), `não listado no manifest: ${f}`);
});

test('bootstrap.js é o último script e constants.js vem antes dos adaptadores', () => {
    const js = contentScriptFiles();
    assert.equal(js.at(-1), 'content/bootstrap.js');
    const c = js.indexOf('content/constants.js');
    js.filter((f) => f.startsWith('content/institutions/')).forEach((f) => assert.ok(js.indexOf(f) > c, f));
    assert.ok(js.indexOf('content/utils/dom.js') < js.indexOf('content/pages/login.js'));
});

test('menor privilégio: sem permissions de API e sem hosts amplos', () => {
    assert.deepEqual(manifest.permissions, []);
    const all = [...manifest.host_permissions, ...manifest.content_scripts.flatMap((c) => c.matches)];
    for (const p of all) {
        assert.ok(!/<all_urls>|^\*:|:\/\/\*\//.test(p), `padrão amplo: ${p}`);
        assert.match(p, /^https:\/\//, `não-HTTPS: ${p}`);
    }
    assert.equal(manifest.background, undefined);
    assert.equal(manifest.web_accessible_resources, undefined);
    assert.equal(manifest.externally_connectable, undefined);
});

test('host_permissions coincide com os matches dos content scripts', () => {
    const matches = manifest.content_scripts.flatMap((c) => c.matches).sort();
    assert.deepEqual([...manifest.host_permissions].sort(), matches);
});

test('hosts dos adaptadores e do manifest se correspondem 1:1', () => {
    const { window } = loadPage({ html: '<html><body></body></html>', url: 'https://example.org/' });
    const adapterHosts = Object.values(window.SigaaUI.INSTITUTIONS).flatMap((i) => i.hosts).sort();
    const manifestHosts = [...new Set(manifest.content_scripts.flatMap((c) => c.matches)
        .map((m) => new URL(m.replaceAll('*', 'x')).hostname))].sort();
    assert.deepEqual(adapterHosts, manifestHosts);
});

test('configuração Gecko presente para o Firefox', () => {
    const g = manifest.browser_specific_settings.gecko;
    assert.ok(g.id);
    assert.ok(g.strict_min_version, 'world MAIN exige Firefox >= 128');
    assert.deepEqual(g.data_collection_permissions, { required: ['none'] });
});

test('content scripts rodam no world MAIN em document_end', () => {
    const cs = manifest.content_scripts[0];
    assert.equal(cs.world, 'MAIN');
    assert.equal(cs.run_at, 'document_end');
});
