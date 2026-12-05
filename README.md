# FocusGram Release Center

Official Android releases for FocusGram, published by Code Plus Academy.

**This repository is intended to be public.** Users can browse the release portal and download APKs from version-specific GitHub Releases.

## Download FocusGram

- Release portal: https://code-plus-academy.github.io/focusgram_release/
- All GitHub Releases: https://github.com/Code-Plus-Academy/focusgram_release/releases
- Android app page: https://code-plus-academy.github.io/focusgram_release/android/
- Version history: https://code-plus-academy.github.io/focusgram_release/android/releases/

Each Android version uses a separate tag (`android-vMAJOR.MINOR.PATCH`) and attaches its APK as a release asset named `focusgram-MAJOR.MINOR.PATCH.apk`. APKs are not committed to the Git repository. The site displays only versions whose package, version, production signing certificate and SHA-256 metadata have passed the release workflow.

## Repository structure

- `release-site/` — static, SEO-ready HTML release portal and version pages.
- `release-site/data/releases.json` — verified public release catalogue.
- `.github/workflows/` — portal CI, GitHub Pages deployment and draft-release verification/publication.
- `docs/RELEASE_OPERATIONS.md` — release publishing, verification and SEO operations.

## Local development

Requirements: Node.js 22+.

```bash
cd release-site
npm test
npm run check
npm run build
```

The GitHub Pages project URL is used by default in the deploy workflow. Set the repository variable `SITE_URL` only when configuring a custom canonical domain.

## Release safety

Create a **draft** GitHub Release with one APK asset, then manually run `Verify and publish Android GitHub Release`. The workflow verifies the APK before publishing the GitHub Release, attaches checksum and signing-certificate files, and opens a catalogue PR. Merge the catalogue PR to publish its version page to GitHub Pages.

Never publish test builds, debug-signed APKs, fabricated metadata or unverified binaries. Never commit APK files into the Git tree.
