import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const out = path.join(root, 'dist');
const catalogPath = path.join(root, 'data/releases.json');
const catalog = JSON.parse(await fs.readFile(catalogPath, 'utf8'));
const siteUrl = (process.env.SITE_URL || '').trim().replace(/\/$/, '');
const parsedSiteUrl = siteUrl ? new URL(siteUrl) : null;
const siteBasePath = parsedSiteUrl ? parsedSiteUrl.pathname.replace(/\/$/, '') : '';
const indexingEnabled = process.env.SEO_INDEXING_ENABLED === 'true' && Boolean(siteUrl);
const checkOnly = process.argv.includes('--check');

const APP = catalog.app;
const releases = [...catalog.releases].sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
const latest = releases[0] || null;

function assert(condition, message) {
  if (!condition) throw new Error(message);
}
if (siteUrl) {
  assert(parsedSiteUrl.protocol === 'https:' && !parsedSiteUrl.search && !parsedSiteUrl.hash, 'SITE_URL must be an HTTPS URL without query or fragment');
  assert(!siteBasePath || /^\/[A-Za-z0-9._~-]+(?:\/[A-Za-z0-9._~-]+)*$/.test(siteBasePath), 'SITE_URL path must be a safe static-host base path');
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
function safeUrl(value, label) {
  const url = new URL(value);
  assert(url.protocol === 'https:', `${label} must use HTTPS`);
  return url.toString();
}
function validateCatalog() {
  assert(catalog.schemaVersion === 1, 'Unsupported release catalog schemaVersion');
  assert(/^\d{4}-\d{2}-\d{2}$/.test(catalog.contentLastModified) && !Number.isNaN(Date.parse(catalog.contentLastModified)), 'contentLastModified must be an ISO calendar date');
  assert(APP.name === 'FocusGram', 'Unexpected application name');
  assert(APP.packageId === 'in.codeplusacademy.focusgram', 'Android package ID does not match the audited application ID');
  assert(APP.platform === 'Android', 'This release portal currently supports Android only');
  safeUrl(APP.websiteUrl, 'app.websiteUrl');
  safeUrl(APP.storeUrl, 'app.storeUrl');
  safeUrl(APP.repositoryUrl, 'app.repositoryUrl');
  assert(APP.repositoryUrl === 'https://github.com/Code-Plus-Academy/focusgram_release', 'Unexpected public release repository URL');
  assert(APP.releaseTagPrefix === 'android-v', 'Unexpected Android release tag prefix');
  const seen = new Set();
  for (const release of releases) {
    assert(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(release.version), `Invalid version: ${release.version}`);
    assert(!seen.has(release.version), `Duplicate version: ${release.version}`);
    seen.add(release.version);
    assert(Number.isInteger(release.buildNumber) && release.buildNumber > 0, `Invalid buildNumber for ${release.version}`);
    assert(Number.isInteger(release.sizeBytes) && release.sizeBytes > 0, `Invalid sizeBytes for ${release.version}`);
    assert(/^[a-f0-9]{64}$/i.test(release.sha256 || ''), `Missing or invalid SHA-256 for ${release.version}`);
    assert(/^[a-f0-9]{64}$/i.test(release.signingCertificateSha256 || ''), `Missing or invalid signing certificate fingerprint for ${release.version}`);
    assert(release.signatureVerified === true, `Release ${release.version} has not passed signature verification`);
    assert(release.packageId === APP.packageId, `Package ID mismatch for ${release.version}`);
    assert(release.fileName === `focusgram-${release.version}.apk`, `Unexpected artifact filename for ${release.version}`);
    const expectedTag = `${APP.releaseTagPrefix}${release.version}`;
    const expectedReleaseUrl = `${APP.repositoryUrl}/releases/tag/${expectedTag}`;
    const expectedDownloadUrl = `${APP.repositoryUrl}/releases/download/${expectedTag}/${release.fileName}`;
    assert(release.tag === expectedTag, `Release ${release.version} must use tag ${expectedTag}`);
    assert(release.releaseUrl === expectedReleaseUrl, `Release ${release.version} must link to its official GitHub Release page`);
    assert(release.downloadUrl === expectedDownloadUrl, `APK ${release.version} must be a GitHub Release asset URL`);
    safeUrl(release.downloadUrl, `downloadUrl for ${release.version}`);
    assert(!Number.isNaN(Date.parse(release.publishedAt)), `Invalid publishedAt for ${release.version}`);
    assert(Array.isArray(release.highlights) && release.highlights.length > 0, `Release ${release.version} needs human-readable highlights`);
  }
  assert(typeof APP.directApkEnabled === 'boolean', 'app.directApkEnabled must be a boolean');
  if (APP.directApkEnabled) assert(releases.length > 0, 'Direct APK cannot be enabled without at least one verified release');
  if (releases.length > 0) assert(APP.directApkEnabled, 'Published releases exist but direct APK distribution is disabled');
}
validateCatalog();

const siteName = 'FocusGram Releases';
const description = 'Official FocusGram Android downloads, verified release notes, version history, installation guidance and APK security information from Code Plus Academy.';
const title = 'FocusGram for Android — Official Downloads & Release Notes';
const canonical = (route) => siteUrl ? `${siteUrl}${route}` : '';
function applySiteBasePath(html) {
  if (!siteBasePath) return html;
  return html.replace(/(\b(?:href|src)=["'])\/(?!\/)([^"']*)/gi, (_match, attribute, value) => `${attribute}${siteBasePath}/${value}`);
}
const jsonLd = (value) => JSON.stringify(value).replace(/</g, '\\u003c');

function pageShell({ route, pageTitle, pageDescription, body, schema = [], noIndex = !indexingEnabled }) {
  const canonicalUrl = canonical(route);
  const robots = noIndex ? 'noindex,nofollow' : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1';
  const canonicalTag = canonicalUrl && !noIndex ? `<link rel="canonical" href="${escapeHtml(canonicalUrl)}">` : '';
  const graph = [];
  if (indexingEnabled) {
    graph.push(
      { '@type': 'Organization', '@id': `${APP.websiteUrl}/#organization`, name: APP.publisher, url: APP.websiteUrl },
      { '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: siteName, url: siteUrl, publisher: { '@id': `${APP.websiteUrl}/#organization` }, inLanguage: 'en-IN' },
      { '@type': 'WebPage', '@id': `${canonicalUrl}#webpage`, url: canonicalUrl, name: pageTitle, description: pageDescription, inLanguage: 'en-IN', isPartOf: { '@id': `${siteUrl}/#website` } },
    );
    const crumbs = breadcrumbItems(route, pageTitle);
    if (crumbs.length > 1) graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem', position: index + 1, name: crumb.label,
        ...(index < crumbs.length - 1 ? { item: canonical(crumb.href) } : {}),
      })),
    });
    graph.push(...schema);
  }
  const schemaScript = graph.length ? `<script type="application/ld+json">${jsonLd({ '@context': 'https://schema.org', '@graph': graph })}</script>` : '';
  const html = `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#0b0f14">
  <meta name="color-scheme" content="light dark">
  <title>${escapeHtml(pageTitle)}</title>
  <meta name="description" content="${escapeHtml(pageDescription)}">
  <meta name="robots" content="${robots}">
  <meta name="googlebot" content="${robots}">
  ${canonicalTag}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${siteName}">
  <meta property="og:title" content="${escapeHtml(pageTitle)}">
  <meta property="og:description" content="${escapeHtml(pageDescription)}">
  ${canonicalUrl && !noIndex ? `<meta property="og:url" content="${escapeHtml(canonicalUrl)}">` : ''}
  <meta property="og:image" content="${escapeHtml(`${APP.websiteUrl}/focusgram-logo-with-name.webp`)}">
  <meta property="og:image:type" content="image/webp">
  <meta property="og:image:width" content="1254">
  <meta property="og:image:height" content="1254">
  <meta property="og:image:type" content="image/webp">
  <meta property="og:image:width" content="1254">
  <meta property="og:image:height" content="1254">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(pageTitle)}">
  <meta name="twitter:description" content="${escapeHtml(pageDescription)}">
  <meta name="twitter:image" content="${escapeHtml(`${APP.websiteUrl}/focusgram-logo-with-name.webp`)}">
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
  <link rel="preload" href="/assets/focusgram-logo.svg" as="image" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/styles.css">
  <script src="/assets/script.js" defer></script>
  ${schemaScript}
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  ${header(route)}
  ${body}
  ${footer()}
</body>
</html>`;
  return applySiteBasePath(html);
}

function header(route) {
  const nav = [
    ['/android/', 'Android app'],
    ['/android/releases/', 'Release notes'],
    ['/android/install/', 'Install guide'],
    ['/support/', 'Support'],
  ];
  return `<header class="site-header"><div class="container header-inner">
    <a class="brand" href="/" aria-label="FocusGram Releases home"><img src="/assets/focusgram-logo.svg" alt="FocusGram" width="172" height="32"></a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav"><span></span><span></span><span></span><span class="sr-only">Toggle navigation</span></button>
    <nav id="primary-nav" class="primary-nav" aria-label="Main navigation">
      ${nav.map(([href, label]) => `<a href="${href}"${route === href || (href !== '/' && route.startsWith(href)) ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
      <a class="nav-cta" href="/android/#get-app">Get the app <span aria-hidden="true">↗</span></a>
    </nav>
    <button class="theme-toggle" type="button" aria-label="Switch colour theme" title="Switch colour theme"><span aria-hidden="true">◐</span></button>
  </div></header>`;
}
function footer() {
  return `<footer class="site-footer"><div class="container footer-grid">
    <div class="footer-brand"><img src="/assets/focusgram-logo.svg" alt="FocusGram" width="154" height="28"><p>Connect. Explore. Learn. Grow. Stay Focused.</p><small>Published by Code Plus Academy.</small></div>
    <div><strong>Downloads</strong><a href="/android/">Android app</a><a href="/android/releases/">All releases</a><a href="/android/install/">Installation guide</a></div>
    <div><strong>Trust & help</strong><a href="/android/security/">APK security</a><a href="/support/">Support</a><a href="${APP.websiteUrl}/privacy">Privacy</a><a href="${APP.websiteUrl}/terms">Terms</a></div>
  </div><div class="container footer-bottom"><span>© ${new Date().getUTCFullYear()} Code Plus Academy</span><span>Official FocusGram release information</span></div></footer>`;
}
function releaseState() {
  if (!APP.directApkEnabled || !latest) return `<span class="status-pill status-planned"><span></span> Direct APK release is not published</span>`;
  return `<span class="status-pill status-live"><span></span> Verified APK available</span>`;
}
function distributionCard() {
  if (APP.directApkEnabled && latest) {
    return `<article class="distribution-card distribution-primary"><div class="card-topline"><span class="eyebrow">Official direct download</span><span class="status-live-text">Verified release</span></div><h3>Download FocusGram APK</h3><p>Get the signed Android installer for version ${escapeHtml(latest.version)}. Verify the checksum and signer details before installation.</p><dl class="release-meta"><div><dt>Version</dt><dd>${escapeHtml(latest.version)}</dd></div><div><dt>File size</dt><dd>${(latest.sizeBytes / 1024 / 1024).toFixed(1)} MB</dd></div><div><dt>Package</dt><dd>${escapeHtml(APP.packageId)}</dd></div></dl><a class="button button-primary button-wide" href="${escapeHtml(latest.downloadUrl)}" download>Download APK <span aria-hidden="true">↓</span></a><a class="text-link" href="/android/releases/${encodeURIComponent(latest.version)}/">View release details and verification ↗</a></article>
    <article class="distribution-card"><div class="card-topline"><span class="eyebrow">Store distribution</span><span class="status-neutral">Alternative channel</span></div><h3>PhonePe Appstore</h3><p>Install or update FocusGram through its current PhonePe Appstore listing.</p><a class="button button-secondary button-wide" href="${escapeHtml(APP.storeUrl)}" target="_blank" rel="noopener noreferrer">Open PhonePe listing <span aria-hidden="true">↗</span></a></article>`;
  }
  return `<article class="distribution-card distribution-primary"><div class="card-topline"><span class="eyebrow">Direct APK distribution</span>${releaseState()}</div><h3>Verified APKs are coming here</h3><p>Direct downloads will appear only after the signed APK, package identity, signing certificate and SHA-256 checksum pass release verification.</p><div class="check-list"><span>✓ Signed installer verification</span><span>✓ Version and build metadata</span><span>✓ SHA-256 checksum</span><span>✓ Release notes and security details</span></div><span class="button button-disabled button-wide" aria-disabled="true">APK download not available yet</span></article>
    <article class="distribution-card"><div class="card-topline"><span class="eyebrow">Current Android install option</span><span class="status-live-text">Store listing</span></div><h3>Install through PhonePe</h3><p>The current published Android installation route is the FocusGram listing in PhonePe Appstore.</p><a class="button button-secondary button-wide" href="${escapeHtml(APP.storeUrl)}" target="_blank" rel="noopener noreferrer">Open PhonePe listing <span aria-hidden="true">↗</span></a><p class="micro-copy">You do not need to sign in to this release website.</p></article>`;
}
function releaseList(limit = 3) {
  if (!releases.length) return `<div class="empty-state"><span class="empty-icon" aria-hidden="true">↗</span><h3>No direct APK releases yet</h3><p>There are no verified APK files published on this portal. The release history will appear here when the first signed build is approved.</p><a class="text-link" href="/android/install/">See how installation works ↗</a></div>`;
  return `<div class="release-list">${releases.slice(0, limit).map((release) => `<article class="release-row"><div class="release-version"><span class="release-dot"></span><div><span class="release-kicker">Android release</span><h3><a href="/android/releases/${encodeURIComponent(release.version)}/">Version ${escapeHtml(release.version)}</a></h3></div></div><p>${escapeHtml((release.highlights || []).slice(0, 2).join(' · '))}</p><time datetime="${escapeHtml(release.publishedAt)}">${new Date(release.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })}</time><a class="row-arrow" href="/android/releases/${encodeURIComponent(release.version)}/" aria-label="Release details for version ${escapeHtml(release.version)}">↗</a></article>`).join('')}</div>`;
}
function breadcrumb(items) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb">${items.map((item, i) => `${i ? '<span aria-hidden="true">/</span>' : ''}${item.href ? `<a href="${item.href}">${escapeHtml(item.label)}</a>` : `<span aria-current="page">${escapeHtml(item.label)}</span>`}`).join('')}</nav>`;
}
function breadcrumbItems(route, pageTitle) {
  if (route === '/') return [{ label: 'Home', href: '/' }];
  const parts = route.split('/').filter(Boolean);
  const labels = { android: 'Android app', releases: 'Release notes', install: 'Installation guide', security: 'APK security', support: 'Support' };
  const result = [{ label: 'Home', href: '/' }];
  let current = '';
  for (let i = 0; i < parts.length; i += 1) {
    current += `/${parts[i]}`;
    const isLast = i === parts.length - 1;
    const label = labels[parts[i]] || (parts[i].match(/^\d+\.\d+\.\d+/) ? `Version ${parts[i]}` : pageTitle);
    result.push({ label, href: isLast ? null : `${current}/` });
  }
  return result;
}
function featureCards() {
  const cards = [
    ['01', 'Community', 'Share ideas, discuss technology and connect with people who are learning and building.', 'community'],
    ['02', 'Notes Arena', 'Find academic notes, previous-year papers, lab resources and study material.', 'notes'],
    ['03', 'Explore', 'Discover technical articles, videos and useful learning content.', 'explore'],
    ['04', 'Creator Studio', 'Create and publish articles, videos and knowledge resources.', 'studio'],
  ];
  return `<div class="feature-grid">${cards.map(([n, title, desc, klass]) => `<article class="feature-card feature-${klass}"><span class="feature-number">${n}</span><span class="feature-symbol" aria-hidden="true">${({community:'◌',notes:'▤',explore:'⌕',studio:'✳'})[klass]}</span><h3>${title}</h3><p>${desc}</p></article>`).join('')}</div>`;
}

const homeBody = `<main id="main">
<section class="hero-section"><div class="container hero-grid"><div class="hero-copy"><p class="eyebrow hero-eyebrow"><span class="pulse-dot"></span> OFFICIAL ANDROID RELEASE CENTER</p><h1>Find your people.<br><span>Keep building.</span></h1><p class="hero-lead">FocusGram brings community, learning resources and creator tools into one connected space. Get the Android app and follow every verified release here.</p><div class="hero-actions"><a class="button button-primary" href="/android/#get-app">Get FocusGram <span aria-hidden="true">↗</span></a><a class="button button-ghost" href="/android/releases/">Explore release notes <span aria-hidden="true">→</span></a></div><div class="hero-proof"><span><b>01</b> Official release information</span><span><b>02</b> Version-by-version history</span></div></div>
<div class="hero-art" aria-label="FocusGram product areas illustration"><div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div><div class="art-glow"></div><div class="app-window"><div class="app-window-top"><span class="window-dot"></span><span class="window-dot"></span><span class="window-dot"></span><span class="window-label">FOCUSGRAM / YOUR SPACE</span></div><div class="app-window-brand"><img src="/assets/favicon.svg" alt="" width="32" height="32"><div><strong>FocusGram</strong><small>Build. Share. Grow.</small></div><span class="online-mark">●</span></div><div class="app-window-content"><div class="app-panel app-panel-wide"><span class="panel-overline">YOUR COMMUNITY</span><strong>Ideas move forward<br>when we build together.</strong><div class="panel-avatars"><i>F</i><i>G</i><i>+</i><small>People learning and creating</small></div></div><div class="app-panel app-panel-small"><span class="panel-icon">▤</span><strong>Notes Arena</strong><small>Resources for the next step.</small></div><div class="app-panel app-panel-small app-panel-cyan"><span class="panel-icon">⌕</span><strong>Explore</strong><small>Find a new idea.</small></div></div><div class="art-caption"><span class="caption-check">✓</span><span><strong>One connected space</strong><small>Community · Learning · Creation</small></span></div></div><p class="art-note">PRODUCT AREAS · ILLUSTRATIVE PREVIEW</p></div></div></section>
<section class="trust-strip"><div class="container trust-inner"><span>Published by <strong>Code Plus Academy</strong></span><span>Android package <code>${APP.packageId}</code></span><span>${releaseState()}</span></div></section>
<section class="section section-intro"><div class="container"><div class="section-heading"><p class="eyebrow">MORE THAN A DOWNLOAD</p><h2>A place to learn, create<br>and move forward.</h2><p>FocusGram connects the spaces where people discover knowledge, share their work and build meaningful connections.</p></div>${featureCards()}</div></section>
<section class="section section-distribution" id="get-app"><div class="container"><div class="section-heading section-heading-row"><div><p class="eyebrow">GET THE ANDROID APP</p><h2>Choose your install path.</h2><p>Use the current store listing today. Direct APK downloads will appear only when a release is verified and published.</p></div><a class="text-link" href="/android/install/">Read the installation guide ↗</a></div><div class="distribution-grid">${distributionCard()}</div></div></section>
<section class="section section-releases"><div class="container"><div class="section-heading section-heading-row"><div><p class="eyebrow">VERSION HISTORY</p><h2>Every release, clearly documented.</h2><p>Check what changed, when it shipped and how to verify the installer.</p></div><a class="text-link" href="/android/releases/">View all releases ↗</a></div>${releaseList()}</div></section>
<section class="bottom-cta"><div class="container bottom-cta-inner"><div><p class="eyebrow">STAY IN THE LOOP</p><h2>Build your next idea<br>with FocusGram.</h2><p>Explore the product, installation steps and release history from one official place.</p></div><a class="button button-light" href="/android/">Explore FocusGram <span aria-hidden="true">↗</span></a></div></section>
</main>`;

const androidBody = `<main id="main" class="page-main">${breadcrumb([{label:'Home',href:'/'},{label:'Android app'}])}<section class="page-hero"><div class="container page-hero-grid"><div><p class="eyebrow">FOCUSGRAM FOR ANDROID</p><h1>One space for<br><span>what moves you forward.</span></h1><p class="hero-lead">Connect with a developer community, discover learning resources, share technical ideas and publish what you know.</p><div class="hero-actions"><a class="button button-primary" href="#get-app">Get FocusGram <span aria-hidden="true">↓</span></a><a class="button button-ghost" href="/android/releases/">View release history</a></div><p class="micro-copy">Android package: <code>${APP.packageId}</code></p></div><div class="page-hero-card"><span class="eyebrow">CONNECTED SPACES</span><div class="connected-stack"><div><b>◌</b><span><strong>Community</strong><small>Conversations and connections</small></span></div><div><b>▤</b><span><strong>Notes Arena</strong><small>Academic and learning resources</small></span></div><div><b>⌕</b><span><strong>Explore</strong><small>Technical ideas and videos</small></span></div><div><b>✳</b><span><strong>Creator Studio</strong><small>Publish what you know</small></span></div></div></div></div></section>
<section class="section"><div class="container"><div class="section-heading"><p class="eyebrow">WHAT YOU CAN DO</p><h2>Bring your interests<br>into one connected journey.</h2></div>${featureCards()}</div></section>
<section class="section section-distribution" id="get-app"><div class="container"><div class="section-heading"><p class="eyebrow">ANDROID INSTALLATION</p><h2>Get the official app.</h2><p>Release availability is shown clearly below. We do not list test builds as public downloads.</p></div><div class="distribution-grid">${distributionCard()}</div></div></section>
<section class="section section-releases"><div class="container"><div class="section-heading"><p class="eyebrow">RELEASE HISTORY</p><h2>Track FocusGram updates.</h2></div>${releaseList(5)}</div></section></main>`;

const installBody = `<main id="main" class="page-main">${breadcrumb([{label:'Home',href:'/'},{label:'Android app',href:'/android/'},{label:'Installation guide'}])}<section class="narrow-hero"><div class="container"><p class="eyebrow">ANDROID INSTALLATION GUIDE</p><h1>Install FocusGram<br><span>with confidence.</span></h1><p class="hero-lead">Download a specific signed APK from its versioned GitHub Release, or use the official PhonePe Appstore listing. Check the release page for the checksum and signing-certificate details before installing.</p></div></section><section class="section"><div class="container narrow-container"><div class="guide-step"><span>01</span><div><h2>Open the official listing</h2><p>On your Android device, open the FocusGram listing in PhonePe Appstore.</p><a class="button button-primary" href="${escapeHtml(APP.storeUrl)}" target="_blank" rel="noopener noreferrer">Open PhonePe Appstore ↗</a></div></div><div class="guide-step"><span>02</span><div><h2>Install or update the app</h2><p>Follow the install or update option presented by the store. Check that the app name and publisher match the official FocusGram listing.</p></div></div><div class="guide-step"><span>03</span><div><h2>Open FocusGram</h2><p>Launch the app and sign in using the supported account flow.</p></div></div><div class="callout"><strong>Direct APK installation</strong><p>${APP.directApkEnabled && latest ? `The verified direct APK is version ${escapeHtml(latest.version)}. Review its signature and checksum on the <a href="/android/releases/${encodeURIComponent(latest.version)}/">release details page</a> before installing.` : 'Direct APK distribution is not enabled yet. Do not use APK files from unofficial mirrors or unknown links.'}</p></div><p class="text-link-row"><a class="text-link" href="/android/security/">Read APK security and verification guidance ↗</a></p></div></section></main>`;

const securityBody = `<main id="main" class="page-main">${breadcrumb([{label:'Home',href:'/'},{label:'Android app',href:'/android/'},{label:'APK security'}])}<section class="narrow-hero"><div class="container"><p class="eyebrow">SAFETY & INTEGRITY</p><h1>Verify the file.<br><span>Know what you install.</span></h1><p class="hero-lead">An APK download should come with enough information to verify its origin, integrity and signing identity.</p></div></section><section class="section"><div class="container narrow-container"><div class="security-panel"><div class="security-icon">✓</div><div><h2>Only verified releases are listed</h2><p>Each public APK release must pass package ID, version, signing-certificate and SHA-256 checks before its download link is published.</p></div></div><h2 class="content-title">What to verify</h2><div class="security-list"><article><b>01</b><div><h3>Publisher and package ID</h3><p>Confirm the application package is <code>${APP.packageId}</code> and the publisher is Code Plus Academy.</p></div></article><article><b>02</b><div><h3>APK signing certificate</h3><p>Android verifies the APK signing identity. Updates must use the expected signing key; an unexpected signer is a reason to stop installation and contact support.</p></div></article><article><b>03</b><div><h3>SHA-256 checksum</h3><p>Compare the downloaded file's SHA-256 digest with the value published on its version page. A mismatch means the file is not the exact published artifact.</p></div></article><article><b>04</b><div><h3>Version and release notes</h3><p>Use the version-specific release page to check the version, build number, publication date and included changes.</p></div></article></div><div class="callout"><strong>Do not bypass Android warnings</strong><p>Never disable device security protections to install a file from an untrusted source. Prefer the PhonePe Appstore listing when a verified direct APK is not available.</p></div>${releaseList(10)}</div></section></main>`;

const supportBody = `<main id="main" class="page-main">${breadcrumb([{label:'Home',href:'/'},{label:'Support'}])}<section class="narrow-hero"><div class="container"><p class="eyebrow">FOCUSGRAM SUPPORT</p><h1>Need a hand?<br><span>Start here.</span></h1><p class="hero-lead">Find help with installing FocusGram, checking a release or reporting a problem with an APK file.</p></div></section><section class="section"><div class="container narrow-container"><div class="support-grid"><article><span>01</span><h2>Installation help</h2><p>Follow the step-by-step Android installation guide.</p><a class="text-link" href="/android/install/">Open install guide ↗</a></article><article><span>02</span><h2>Release information</h2><p>Review published versions, changes, checksums and signing details.</p><a class="text-link" href="/android/releases/">View releases ↗</a></article><article><span>03</span><h2>Security concern</h2><p>Stop installation if a checksum or signer does not match the release details.</p><a class="text-link" href="/android/security/">Read verification guidance ↗</a></article></div><div class="callout"><strong>Contact</strong><p>For account and product support, use the official <a href="${APP.websiteUrl}/support">FocusGram support page</a>. Never send passwords, OTPs or payment credentials in a support request.</p></div></div></section></main>`;

function releaseDetailBody(release) {
  const iso = new Date(release.publishedAt).toISOString();
  const highlights = release.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  return `<main id="main" class="page-main">${breadcrumb([{label:'Home',href:'/'},{label:'Android app',href:'/android/'},{label:'Release notes',href:'/android/releases/'},{label:`Version ${release.version}`}])}<section class="narrow-hero"><div class="container"><p class="eyebrow">OFFICIAL ANDROID RELEASE · ${escapeHtml(release.channel || 'Stable')}</p><h1>FocusGram <span>v${escapeHtml(release.version)}</span></h1><p class="hero-lead">${escapeHtml(release.summary || `Release notes and verified installer information for FocusGram Android ${release.version}.`)}</p><p class="micro-copy">Published <time datetime="${escapeHtml(iso)}">${new Date(iso).toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric', timeZone:'UTC' })}</time></p></div></section><section class="section"><div class="container narrow-container"><div class="release-detail-card"><div class="release-detail-top"><span class="status-pill status-live"><span></span> Signature verified</span><span class="release-build">Build ${release.buildNumber}</span></div><h2>Download and verify</h2><p>Only install this file if its details match the values below.</p><dl class="verification-grid"><div><dt>App package</dt><dd>${escapeHtml(release.packageId)}</dd></div><div><dt>File</dt><dd>${escapeHtml(release.fileName)}</dd></div><div><dt>File size</dt><dd>${(release.sizeBytes / 1024 / 1024).toFixed(2)} MB</dd></div><div><dt>Minimum Android</dt><dd>${escapeHtml(release.minAndroidVersion || 'See app requirements')}</dd></div><div class="verification-wide"><dt>SHA-256</dt><dd class="hash-value"><code>${escapeHtml(release.sha256.toLowerCase())}</code><button class="copy-button" type="button" data-copy="${escapeHtml(release.sha256.toLowerCase())}">Copy</button></dd></div><div class="verification-wide"><dt>Signing certificate SHA-256</dt><dd><code>${escapeHtml(release.signingCertificateSha256.toLowerCase())}</code></dd></div></dl><a class="button button-primary button-wide" href="${escapeHtml(release.downloadUrl)}" download>Download FocusGram ${escapeHtml(release.version)} APK <span aria-hidden="true">↓</span></a><p class="micro-copy">The APK is attached to the matching public GitHub Release. Verify the SHA-256 after download.</p><a class="text-link" href="${escapeHtml(release.releaseUrl)}" target="_blank" rel="noopener noreferrer">Open GitHub release page ↗</a><a class="text-link" href="${escapeHtml(release.releaseUrl)}" target="_blank" rel="noopener noreferrer">Open GitHub release page ↗</a></div><div class="release-notes"><h2>What's changed</h2><ul>${highlights}</ul>${release.notes ? `<h2>Release details</h2><p class="release-notes-text">${escapeHtml(release.notes).replace(/\r?\n/g, '<br>')}</p>` : ''}</div><div class="callout"><strong>Installation and compatibility</strong><p>Review the <a href="/android/install/">installation guide</a> and <a href="/android/security/">APK verification guidance</a> before installing.</p></div></div></section></main>`;
}

const pages = [
  { route:'/', file:'index.html', title, desc:description, body:homeBody, schema:[] },
  { route:'/android/', file:'android/index.html', title:'FocusGram Android App — Features, Downloads & Updates', desc:'Explore FocusGram for Android. Connect with a developer community, discover Notes Arena study resources, explore technical content and follow verified app updates.', body:androidBody, schema:[{ '@type':'SoftwareApplication', name:'FocusGram', operatingSystem:'Android', applicationCategory:'SocialNetworkingApplication', softwareVersion:latest?.version, identifier:APP.packageId, publisher:{ '@type':'Organization', name:APP.publisher }, downloadUrl:APP.directApkEnabled && latest ? latest.downloadUrl : undefined, installUrl:APP.storeUrl }].map(x=>Object.fromEntries(Object.entries(x).filter(([,v])=>v!==undefined))) },
  { route:'/android/releases/', file:'android/releases/index.html', title:'FocusGram Android Release Notes & Version History', desc:'Browse official FocusGram Android release notes, version history, APK verification information and update details.', body:`<main id="main" class="page-main">${breadcrumb([{label:'Home',href:'/'},{label:'Android app',href:'/android/'},{label:'Release notes'}])}<section class="narrow-hero"><div class="container"><p class="eyebrow">ANDROID VERSION HISTORY</p><h1>Every update.<br><span>One clear record.</span></h1><p class="hero-lead">Read what's changed in each FocusGram Android release, and verify the installer before you update.</p></div></section><section class="section"><div class="container narrow-container">${releaseList(100)}<div class="text-link-row"><a class="text-link" href="/android/">Back to Android app ↗</a></div></div></section></main>`, schema:[{ '@type':'CollectionPage', name:'FocusGram Android Release Notes', description:'Official version history and release notes for FocusGram Android.', url:canonical('/android/releases/') }].filter(x=>x.url) },
  { route:'/android/install/', file:'android/install/index.html', title:'How to Install FocusGram on Android — Official Guide', desc:'Follow the official FocusGram Android installation guide. Install from PhonePe Appstore and learn how verified direct APK releases will be handled.', body:installBody },
  { route:'/android/security/', file:'android/security/index.html', title:'FocusGram APK Security — Signature & SHA-256 Verification', desc:'Learn how to verify the official FocusGram Android APK, application package, signing certificate and SHA-256 checksum before installation.', body:securityBody },
  { route:'/support/', file:'support/index.html', title:'FocusGram Download & Android Installation Support', desc:'Get help installing FocusGram, checking Android releases, verifying APK files and finding official support.', body:supportBody },
];
for (const release of releases) {
  const route = `/android/releases/${encodeURIComponent(release.version)}/`;
  const schema = [{ '@type':'SoftwareApplication', name:'FocusGram', operatingSystem:'Android', applicationCategory:'SocialNetworkingApplication', softwareVersion:release.version, identifier:APP.packageId, downloadUrl:release.downloadUrl, publisher:{ '@type':'Organization', name:APP.publisher } }];
  pages.push({ route, file:`android/releases/${release.version}/index.html`, title:`FocusGram ${release.version} for Android — Release Notes & APK`, desc:`Download FocusGram Android ${release.version} from its official GitHub Release. Read the changelog, build metadata, APK size, SHA-256 checksum and signing certificate fingerprint.`, body:releaseDetailBody(release), schema });
}

if (!checkOnly) {
  await fs.rm(out, { recursive:true, force:true });
  await fs.mkdir(out, { recursive:true });
  await fs.mkdir(path.join(out,'assets'),{recursive:true});
  for (const asset of ['styles.css','script.js']) await fs.copyFile(path.join(root,'src',asset),path.join(out,'assets',asset));
  for (const asset of ['focusgram-logo.svg','favicon.svg']) await fs.copyFile(path.join(root,'src/assets',asset),path.join(out,'assets',asset));
  for (const page of pages) {
    const target = path.join(out,page.file);
    await fs.mkdir(path.dirname(target),{recursive:true});
    const html = pageShell({route:page.route,pageTitle:page.title,pageDescription:page.desc,body:page.body,schema:page.schema || []});
    await fs.writeFile(target,html,'utf8');
  }
  const sitemap = indexingEnabled ? `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(page=>`<url><loc>${escapeHtml(canonical(page.route))}</loc><lastmod>${escapeHtml(catalog.contentLastModified)}</lastmod></url>`).join('')}</urlset>\n` : '';
  await fs.writeFile(path.join(out,'sitemap.xml'),sitemap,'utf8');
  const robots = indexingEnabled ? `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n';
  await fs.writeFile(path.join(out,'robots.txt'),robots,'utf8');
  await fs.writeFile(path.join(out,'404.html'),pageShell({route:'/404.html',pageTitle:'Page not found — FocusGram Releases',pageDescription:'The requested FocusGram release page could not be found.',noIndex:true,body:`<main id="main" class="narrow-hero"><div class="container"><p class="eyebrow">404 · NOT FOUND</p><h1>This page isn't<br><span>in the release notes.</span></h1><p class="hero-lead">The page may have moved or the requested version may not have been published.</p><a class="button button-primary" href="/">Return to release center</a></div></main>`}), 'utf8');
  await fs.writeFile(path.join(out,'.nojekyll'),'','utf8');
}
console.log(JSON.stringify({ok:true,mode:checkOnly?'check':'build',pages:pages.length,releases:releases.length,indexingEnabled,siteUrl:siteUrl || null,output:checkOnly?null:out},null,2));
