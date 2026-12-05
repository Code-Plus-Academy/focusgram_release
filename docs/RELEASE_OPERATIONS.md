# FocusGram Android Release Operations

**Status:** Implementation baseline; storage, production signing fingerprint, public release hostname and deployment credentials are not yet configured or verified.

## 1. Release channel design

The GitHub repository `Code-Plus-Academy/focusgram_release` remains private and acts as release source, release metadata store and operator-controlled staging point. It is not the public APK origin.

- A maintainer creates a GitHub Release with tag `android-v<version>` and attaches exactly one APK named `focusgram-<version>.apk`.
- A protected release job verifies package ID, version name, version code, APK signature and the expected production certificate fingerprint.
- The job calculates SHA-256 and uploads the immutable binary to private Cloudflare R2 storage.
- `workers/apk-downloads` serves only version-matched artifact paths from `cdn.codeplusacademy.in` and adds `X-Robots-Tag: noindex, nofollow` to the binary response.
- A reviewed metadata change adds the release record to `release-site/data/releases.json` and generates one unique HTML page for that version.
- The static site deployment publishes HTML, sitemap and robots.txt. APK URLs do not appear in the sitemap.

The PhonePe Appstore link remains the current known install channel until the first direct APK release is fully verified and published.

## 2. Required configuration

### Cloudflare / R2

Create a private R2 bucket named `focusgram-apk-releases` or update the Worker binding. Create an R2 API token with object read/write access only to that bucket. Configure the Worker route from `workers/apk-downloads/wrangler.jsonc` for `cdn.codeplusacademy.in/apps/android/*` and deploy it after setting the real Cloudflare zone/account.

Keep the bucket private. The Worker binding is the public read path. Do not expose the R2 `r2.dev` development endpoint as the production download origin.

For upload automation, store these GitHub Actions secrets:

- `CLOUDFLARE_ACCOUNT_ID`
- `R2_ACCESS_KEY_ID`
- `R2_SECRET_ACCESS_KEY`

Store the approved production signing certificate SHA-256 digest as the repository variable `ANDROID_SIGNING_CERT_SHA256`. It is an identity pin, not a private key. Never put keystore files or signing passwords in Git.

### Static site host

Set build variables:

- `SITE_URL`: the final canonical HTTPS hostname, with no trailing slash.
- `SEO_INDEXING_ENABLED=true`: only after the host and canonical domain are live and verified.

Build command: `cd release-site && npm test && npm run build`. Output directory: `release-site/dist`. This package has no third-party runtime or build dependencies; Node.js 22 or later is sufficient.

Until a public release hostname is approved and configured, keep the noindex default. Do not guess a production hostname or submit preview URLs to Search Console.

## 3. Release verification requirements

Before enabling any direct APK release:

1. Verify the Android `applicationId` is exactly `in.codeplusacademy.focusgram`.
2. Verify APK `versionName` matches the release tag and `versionCode` is a positive integer.
3. Run `apksigner verify --verbose --print-certs` and reject unsigned or invalid signatures.
4. Compare the signer certificate SHA-256 digest with `ANDROID_SIGNING_CERT_SHA256`. A missing or mismatched value is a hard failure.
5. Calculate the APK SHA-256 after the final signed binary has been produced.
6. Confirm the file name is `focusgram-<version>.apk` and its byte size is non-zero.
7. Upload to `apps/android/<version>/focusgram-<version>.apk` with `Content-Type: application/vnd.android.package-archive`, `Content-Disposition: attachment`, and immutable cache headers.
8. Check the public CDN response, including the `X-Robots-Tag` header, content type, content length, checksum and successful range requests.
9. Register the release metadata only after all checks pass. Do not set `directApkEnabled` manually to bypass validation.

The Flutter Android Gradle configuration has a debug-signing fallback when release keystore properties are absent. Release automation must not treat a successful local build as proof of production signing. The actual APK certificate pin must be established from the approved production key and verified by the release job.

## 4. Release metadata fields

`release-site/data/releases.json` stores only verified public release data:

- `version`, `buildNumber`, `packageId`, `channel`
- `publishedAt`, `verifiedAt`
- `fileName`, `downloadUrl`, `sizeBytes`
- `sha256`, `signingCertificateSha256`, `signatureVerified`
- `minAndroidVersion` (only when verified), `summary`, `highlights`, `notes`

Do not add guessed file sizes, Android minimum versions, changelog claims, download counts or ratings.

## 5. HTTP and crawler policy

Human-facing pages are indexable after production host configuration. APK binaries are not search landing pages and must return `X-Robots-Tag: noindex, nofollow`. Keep the APK path crawlable so a crawler can fetch the response headers; do not disallow the APK path in robots.txt. Never include raw APK file URLs in the XML sitemap or JSON-LD download metadata beyond the official release page's download action.

Version URLs and APK URLs are immutable. Publish corrections as a new version or an explicitly documented corrected artifact with an audited process; never silently replace a previously distributed installer.

## 6. Rollback and incident handling

If an APK is found to be invalid, signed by an unexpected key or corrupted:

- Stop promoting the release and remove its download from the public release catalogue.
- Disable or deny the affected CDN object at the Worker/storage layer; do not rely only on hiding a button.
- Preserve the original object, hashes, signature output, release metadata and CI logs privately for investigation.
- Publish a clear release withdrawal notice and a replacement version only after the root cause is corrected.
- Notify affected users through approved product channels when appropriate.

Never reassign the withdrawn version number to a different binary.

## 7. SEO quality checks

- Unique title, description and useful content for each indexable URL.
- One canonical URL per page and matching sitemap URL.
- Correct language and mobile viewport.
- Server/static HTML contains all key text without requiring JavaScript.
- No empty release-detail pages; pages are generated only from real release records.
- Structured data describes the visible page accurately; no false rating, review or price claims.
- Page assets have dimensions and useful alt text; the hero illustration is clearly labelled as illustrative.
- Verify 200/404 status codes, HTTPS, redirects, `robots.txt`, sitemap XML and canonical host after deployment.
- Monitor Search Console indexing, discovered/crawled URLs, duplicate canonical issues and Core Web Vitals; do not treat a sitemap submission as guaranteed indexing.
