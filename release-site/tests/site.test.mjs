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
      assert.ok(detail.includes(release.releaseUrl));
      assert.match(release.downloadUrl, /^https:\/\/github\.com\/Code-Plus-Academy\/focusgram_release\/releases\/download\/android-v/);
    }
  }
  assert.equal(await fs.readFile(path.join(dist, 'robots.txt'), 'utf8'), 'User-agent: *\nDisallow: /\n');
  assert.equal((await fs.readFile(path.join(dist, 'sitemap.xml'), 'utf8')).trim(), '');
});

test('only emits canonical indexable pages and a sitemap when an explicit site URL is configured', async () => {
  build({ SITE_URL: 'https://code-plus-academy.github.io/focusgram_release', SEO_INDEXING_ENABLED: 'true' });
  const html = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
  const sitemap = await fs.readFile(path.join(dist, 'sitemap.xml'), 'utf8');
  const robots = await fs.readFile(path.join(dist, 'robots.txt'), 'utf8');
  assert.match(html, /name="robots" content="index,follow/);
  assert.match(html, /<link rel="canonical" href="https:\/\/code-plus-academy\.github\.io\/focusgram_release\/">/);
  assert.match(html, /href="\/focusgram_release\/android\/releases\/">Explore release notes/);
  assert.match(html, /<link rel="stylesheet" href="\/focusgram_release\/assets\/styles\.css"/);
  assert.match(sitemap, /https:\/\/code-plus-academy\.github\.io\/focusgram_release\/android\/releases\//);
  assert.match(robots, /Sitemap: https:\/\/code-plus-academy\.github\.io\/focusgram_release\/sitemap\.xml/);
});

test('APK binaries are linked from versioned GitHub Release assets, not copied into the Pages site', async () => {
  const distFiles = await fs.readdir(dist);
  assert.ok(distFiles.includes('.nojekyll'));
  assert.ok(!distFiles.some((name) => name.endsWith('.apk')));
});


test('rejects an unsafe or non-canonical indexing origin', () => {
  const result = spawnSync(process.execPath, [buildScript, '--check'], {
    cwd: siteRoot, encoding: 'utf8',
    env: { ...process.env, SITE_URL: 'http://preview.example.test/path', SEO_INDEXING_ENABLED: 'true' },
  });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /SITE_URL must be an HTTPS URL/);
});
