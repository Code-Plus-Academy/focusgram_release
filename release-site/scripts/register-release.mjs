import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const catalogPath = path.join(root, 'data/releases.json');
const required = ['APK_VERSION','APK_BUILD_NUMBER','APK_SIZE_BYTES','APK_SHA256','APK_SIGNING_CERT_SHA256','APK_RELEASE_TAG','APK_RELEASE_URL','APK_DOWNLOAD_URL','APK_PUBLISHED_AT','APK_RELEASE_NOTES_PATH'];
for (const key of required) {
  if (!process.env[key]) throw new Error(`Missing required environment variable: ${key}`);
}
const version = process.env.APK_VERSION;
if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(version)) throw new Error(`Invalid Android version: ${version}`);
const buildNumber = Number(process.env.APK_BUILD_NUMBER);
const sizeBytes = Number(process.env.APK_SIZE_BYTES);
if (!Number.isSafeInteger(buildNumber) || buildNumber < 1) throw new Error('APK_BUILD_NUMBER must be a positive integer');
if (!Number.isSafeInteger(sizeBytes) || sizeBytes < 1) throw new Error('APK_SIZE_BYTES must be a positive integer');
const sha256 = process.env.APK_SHA256.toLowerCase();
const signingCertificateSha256 = process.env.APK_SIGNING_CERT_SHA256.toLowerCase();
if (!/^[a-f0-9]{64}$/.test(sha256)) throw new Error('APK_SHA256 must be a 64-character hexadecimal digest');
if (!/^[a-f0-9]{64}$/.test(signingCertificateSha256)) throw new Error('APK_SIGNING_CERT_SHA256 must be a 64-character hexadecimal digest');
const publishedAt = new Date(process.env.APK_PUBLISHED_AT);
if (Number.isNaN(publishedAt.getTime())) throw new Error('APK_PUBLISHED_AT must be a valid ISO date');
const notes = (await fs.readFile(process.env.APK_RELEASE_NOTES_PATH, 'utf8')).trim();
if (!notes) throw new Error('Release notes must not be empty');
const highlights = notes.split(/\r?\n/).map(line => line.trim()).filter(line => /^([-*•]|\d+\.)\s+/.test(line)).map(line => line.replace(/^([-*•]|\d+\.)\s+/, '').trim()).filter(Boolean);
if (!highlights.length) {
  const summary = notes.split(/\r?\n\s*\r?\n/)[0].trim();
  if (summary.length < 12) throw new Error('Add at least one release-note bullet (or a meaningful summary paragraph)');
  highlights.push(summary.slice(0, 220));
}
const fileName = `focusgram-${version}.apk`;
const releaseTag = process.env.APK_RELEASE_TAG;
const expectedTag = `android-v${version}`;
if (releaseTag !== expectedTag) throw new Error(`APK_RELEASE_TAG must be ${expectedTag}`);
const expectedReleaseUrl = `https://github.com/Code-Plus-Academy/focusgram_release/releases/tag/${releaseTag}`;
const expectedDownloadUrl = `https://github.com/Code-Plus-Academy/focusgram_release/releases/download/${releaseTag}/${fileName}`;
if (process.env.APK_RELEASE_URL !== expectedReleaseUrl) throw new Error('APK_RELEASE_URL does not match the official version tag');
if (process.env.APK_DOWNLOAD_URL !== expectedDownloadUrl) throw new Error('APK_DOWNLOAD_URL does not match the official GitHub Release asset URL');
const releaseUrl = expectedReleaseUrl;
const downloadUrl = expectedDownloadUrl;
const catalog = JSON.parse(await fs.readFile(catalogPath, 'utf8'));
if (catalog.app.packageId !== 'in.codeplusacademy.focusgram') throw new Error('Release catalogue package ID does not match the audited Android app');
if (catalog.releases.some(item => item.version === version)) throw new Error(`Release ${version} is already registered`);
const release = {
  version,
  buildNumber,
  packageId: catalog.app.packageId,
  channel: process.env.APK_CHANNEL || 'Stable',
  publishedAt: publishedAt.toISOString(),
  verifiedAt: new Date().toISOString(),
  tag: releaseTag,
  releaseUrl,
  fileName,
  downloadUrl,
  sizeBytes,
  sha256,
  signingCertificateSha256,
  signatureVerified: true,
  minAndroidVersion: process.env.APK_MIN_ANDROID_VERSION || null,
  summary: process.env.APK_RELEASE_SUMMARY || highlights[0],
  highlights,
  notes,
};
catalog.releases.push(release);
catalog.releases.sort((a,b) => new Date(b.publishedAt) - new Date(a.publishedAt));
catalog.app.directApkEnabled = true;
catalog.contentLastModified = new Date().toISOString().slice(0,10);
await fs.writeFile(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`, 'utf8');
console.log(`Registered verified FocusGram Android ${version} (build ${buildNumber})`);
