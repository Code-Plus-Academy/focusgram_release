import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(siteRoot, 'dist');
const buildScript = path.join(siteRoot, 'scripts/build.mjs');

function build(env = {}) {
  const result = spawnSync(process.execPath, [buildScript], {
    cwd: siteRoot,
    encoding: 'utf8',
    env: { ...process.env, ...env },
  });
  assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
}

test('builds static pages from verified catalogue data only', async () => {
  build({ SITE_URL: '', SEO_INDEXING_ENABLED: 'false' });
  const catalog = JSON.parse(await fs.readFile(path.join(siteRoot, 'data/releases.json'), 'utf8'));
  const html = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
  const appPage = await fs.readFile(path.join(dist, 'android/index.html'), 'utf8');
  const releasesPage = await fs.readFile(path.join(dist, 'android/releases/index.html'), 'utf8');
  assert.match(html, /OFFICIAL ANDROID RELEASE CENTER/i);
  assert.match(appPage, /in\.codeplusacademy\.focusgram/);
  assert.match(html, /name="robots" content="noindex,nofollow"/);
  if (catalog.releases.length === 0) {
    assert.equal(catalog.app.directApkEnabled, false);
    assert.match(html, /Direct APK release is not published/);
    assert.match(releasesPage, /No direct APK releases yet/);
  } else {
    assert.equal(catalog.app.directApkEnabled, true);
    for (const release of catalog.releases) {
      const detail = await fs.readFile(path.join(dist, 'android/releases', release.version, 'index.html'), 'utf8');
      assert.ok(detail.includes(release.sha256));
      assert.ok(detail.includes(release.downloadUrl));
    }
  }
  assert.equal(await fs.readFile(path.join(dist, 'robots.txt'), 'utf8'), 'User-agent: *\nDisallow: /\n');
  assert.equal((await fs.readFile(path.join(dist, 'sitemap.xml'), 'utf8')).trim(), '');
});

test('only emits canonical indexable pages and a sitemap when an explicit site URL is configured', async () => {
  build({ SITE_URL: 'https://downloads.example.test', SEO_INDEXING_ENABLED: 'true' });
  const html = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
  const sitemap = await fs.readFile(path.join(dist, 'sitemap.xml'), 'utf8');
  const robots = await fs.readFile(path.join(dist, 'robots.txt'), 'utf8');
  assert.match(html, /name="robots" content="index,follow/);
  assert.match(html, /<link rel="canonical" href="https:\/\/downloads\.example\.test\/">/);
  assert.match(sitemap, /https:\/\/downloads\.example\.test\/android\/releases\//);
  assert.match(robots, /Sitemap: https:\/\/downloads\.example\.test\/sitemap\.xml/);
});

test('the static host receives noindex headers for APK binaries', async () => {
  const headers = await fs.readFile(path.join(dist, '_headers'), 'utf8');
  assert.match(headers, /\/\*\.apk[\s\S]*X-Robots-Tag: noindex, nofollow/);
  assert.match(headers, /X-Content-Type-Options: nosniff/);
});


test('rejects an unsafe or non-canonical indexing origin', () => {
  const result = spawnSync(process.execPath, [buildScript, '--check'], {
    cwd: siteRoot, encoding: 'utf8',
    env: { ...process.env, SITE_URL: 'http://preview.example.test/path', SEO_INDEXING_ENABLED: 'true' },
  });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /SITE_URL must be an HTTPS origin/);
});
