# FocusGram Release Center

This repository owns the official Android release portal and release publication workflow for FocusGram.

## What lives here

- `release-site/` — static, multi-page release website with SEO metadata, sitemap and version-specific pages.
- `release-site/data/releases.json` — validated catalogue of public APK releases. It intentionally starts empty.
- `workers/apk-downloads/` — Cloudflare Worker that serves immutable versioned APK objects from the private R2 bucket and applies download security/crawler headers.
- `.github/workflows/` — release portal CI, optional Cloudflare deployment and verified Android release staging.
- `docs/RELEASE_OPERATIONS.md` — configuration, publishing, verification, SEO and rollback procedures.

## Quick start

Requirements: Node.js 22 or later.

```bash
cd release-site
npm test
npm run check
npm run build
```

The default build is `noindex` until a real public canonical host is configured. Set `SITE_URL` to the approved HTTPS release hostname and `SEO_INDEXING_ENABLED=true` only for production after DNS, TLS and canonical redirects are checked.

## Release safety

The repository is private. It is not the public binary download host. Public APKs are served from `cdn.codeplusacademy.in` through the Worker and private R2 binding. A release must pass package/version/signature/certificate/checksum verification before metadata can activate a public APK link. A maintainer must review and merge the generated catalogue PR before the version page is published.

The current PhonePe Appstore listing remains the known install route. No direct APK is currently registered or published by this repository.

See [Release Operations](docs/RELEASE_OPERATIONS.md) before configuring deployment or publishing an APK.
