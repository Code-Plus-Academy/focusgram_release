# FocusGram Android Release Operations

**Distribution model:** Public GitHub repository, GitHub Releases for versioned APK assets, and GitHub Pages for the searchable HTML release portal. There is no Cloudflare R2 bucket, Worker or separate APK CDN in this design.

## Public repository and Pages prerequisites

1. The `Code-Plus-Academy/focusgram_release` repository must be public for the intended public source/release experience and GitHub Free Pages availability.
2. Before changing visibility, move internal-only branches and pull requests (including legal drafts and agent skills) into a private repository. Repository visibility applies to every branch, tag, issue, PR and commit history, not only `main`.
3. Enable GitHub Pages with **GitHub Actions** as the publishing source. The workflow deploys `release-site/dist`.
4. Default Pages canonical URL: `https://code-plus-academy.github.io/focusgram_release`. Set repository variable `SITE_URL` only when a custom HTTPS domain has been configured and verified.
5. Add the approved organization logo/social image as needed. The existing product website logo URL is currently referenced for Open Graph imagery.

## Required release configuration

Set repository variable:

- `ANDROID_SIGNING_CERT_SHA256` — SHA-256 fingerprint of the production Android signing certificate, lowercase or uppercase hex with optional colons. Pin the same production certificate used by the installed app.

Use GitHub's short-lived `GITHUB_TOKEN` in workflows. No R2, Cloudflare or long-lived upload credential is required for GitHub Release asset upload. Protect the production signing key outside this repository.

## Create and publish an Android release

1. Build the production APK in the Mobile repository using the intended release signing configuration. Confirm package ID `in.codeplusacademy.focusgram`, `versionName`, and monotonically increasing positive `versionCode`.
2. In this public repository, create a **draft** release using tag `android-vMAJOR.MINOR.PATCH` (for example `android-v1.2.3`). Do not publish it yet.
3. Attach exactly one APK named `focusgram-MAJOR.MINOR.PATCH.apk`. Add human-written release notes with a meaningful summary and bullet-point highlights.
4. Run Actions → **Verify and publish Android GitHub Release** and enter the draft tag.
5. The workflow downloads the draft APK and verifies its package ID, version name/code, Android APK signature and pinned production certificate. It calculates the file size and SHA-256, attaches `.sha256` and signing-certificate sidecar files, then publishes the release.
6. The workflow opens a PR that registers verified metadata in `release-site/data/releases.json`. Review the release notes, version, APK link, checksum and signer fingerprint.
7. Merge the catalogue PR. GitHub Pages deploys a unique static HTML page at `/android/releases/MAJOR.MINOR.PATCH/` and updates the release list and sitemap.

If any verification step fails, the GitHub Release remains a draft and no public version catalogue entry is created. Resolve the issue and rerun the workflow. Never bypass the signing certificate check.

## Public download URL convention

`https://github.com/Code-Plus-Academy/focusgram_release/releases/download/android-vX.Y.Z/focusgram-X.Y.Z.apk`

The matching human-readable GitHub Release page is `https://github.com/Code-Plus-Academy/focusgram_release/releases/tag/android-vX.Y.Z`. Older APKs remain available through their own version-specific release assets unless a security/legal takedown is required. If a release is withdrawn, mark the catalogue record as withdrawn and preserve the audit trail; do not silently repoint an old version URL to a different binary.

## SEO and indexing

- The portal generates static HTML for the home page, Android app page, installation guide, security guide, support page, release history and each verified version.
- Every HTML page has a unique title/description, absolute canonical URL, Open Graph/Twitter metadata and appropriate JSON-LD.
- The sitemap contains public HTML pages only, not APK assets or draft releases.
- `robots.txt` is `noindex`-safe during local builds. The GitHub Pages deploy workflow uses the production Pages URL and enables indexing.
- Configure a custom domain with HTTPS and a single canonical redirect only after ownership and DNS are verified. Then update `SITE_URL`, rebuild and submit the sitemap in Google Search Console.
- Avoid copying release-note text into duplicate landing pages. Keep one canonical version detail page on the portal and link to the GitHub Release for the binary and its full release notes.

## Verification and rollback

Run `cd release-site && npm test && npm run check && npm run build` before merging. The release CI also builds with the GitHub Pages project path to verify canonical URLs and asset links. Check each release asset manually after publication.

If a catalogue PR is incorrect, close it and correct the release metadata before merging. If the wrong binary has already been published, withdraw the release, publish a corrected version with a new monotonically increasing Android versionCode and new semantic version, and preserve the withdrawn release record for traceability. Do not overwrite an APK under an existing published version tag.
