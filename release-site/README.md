# FocusGram Release Site

A static, multi-page Android download portal. Each verified app version gets its own HTML release page with an individual changelog, build information, SHA-256 checksum, signing-certificate fingerprint and direct link to the matching GitHub Release asset.

## Local development

```bash
npm test
npm run check
npm run build
```

For a production-like GitHub Pages build:

```bash
SITE_URL=https://code-plus-academy.github.io/focusgram_release SEO_INDEXING_ENABLED=true npm run build
```

The builder supports a project Pages base path as well as a custom domain. Canonical URLs, internal links, asset paths, Open Graph URLs, sitemap and robots.txt all use the configured site URL.

## Release catalogue

`data/releases.json` is the only source of truth for verified version pages. It intentionally starts empty. Do not invent version numbers, checksums, signing identity, release URLs, file sizes or release dates.

Each release record points to the immutable GitHub Release asset URL:

`https://github.com/Code-Plus-Academy/focusgram_release/releases/download/android-vX.Y.Z/focusgram-X.Y.Z.apk`

Release APKs and sidecar verification files live in GitHub Releases, not in the Pages output or Git history.
