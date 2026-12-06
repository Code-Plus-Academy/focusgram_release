<div align="center">

# FocusGram

### Learn. Create. Connect.

**The official Android release hub from Code Plus Academy.**

[![Release portal CI](https://github.com/Code-Plus-Academy/focusgram_release/actions/workflows/release-site-ci.yml/badge.svg?branch=main)](https://github.com/Code-Plus-Academy/focusgram_release/actions/workflows/release-site-ci.yml)
[![GitHub releases](https://img.shields.io/github/v/release/Code-Plus-Academy/focusgram_release?display_name=tag&sort=semver&label=latest%20release)](https://github.com/Code-Plus-Academy/focusgram_release/releases)
[![Platform](https://img.shields.io/badge/platform-Android-3DDC84?logo=android&logoColor=white)](https://www.android.com/)
[![Maintained by](https://img.shields.io/badge/maintained%20by-Code%20Plus%20Academy-7A00FF)](https://www.codeplusacademy.in/)

[**Explore the release portal**](https://code-plus-academy.github.io/focusgram_release/) · [**Browse all releases**](https://github.com/Code-Plus-Academy/focusgram_release/releases) · [**Get support**](https://www.codeplusacademy.in/)

</div>

---

> [!NOTE]
> The release portal is being prepared for public launch. **No production APK is published in the catalogue yet.** Download links will become available after a real production build passes release verification.

## One trusted place for every version

This repository powers FocusGram's official Android release experience. It brings the app's release information, installation guidance, version history and verified APK downloads together in one place.

| <sub>OFFICIAL APP</sub> | <sub>ANDROID PACKAGE</sub> | <sub>RELEASE CHANNEL</sub> |
|:--|:--|:--|
| **FocusGram** | `in.codeplusacademy.focusgram` | GitHub Releases |

## What's here

<table>
  <tr>
    <td width="50%">
      <h3>📦 Versioned APK downloads</h3>
      Each published version has its own GitHub Release and direct APK asset. Older versions remain discoverable through release history.
    </td>
    <td width="50%">
      <h3>🧾 Verifiable releases</h3>
      Release metadata includes the APK size, SHA-256 checksum and production signing-certificate fingerprint.
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h3>📚 Release notes & history</h3>
      Browse version-specific changes and find the right release without guessing which APK is current.
    </td>
    <td width="50%">
      <h3>🔎 Search-friendly release pages</h3>
      Static, crawlable pages provide clear version information, canonical URLs and structured metadata.
    </td>
  </tr>
</table>

## Download and install

<div align="center">

| Destination | What you'll find |
|:--|:--|
| [**Release portal**](https://code-plus-academy.github.io/focusgram_release/) | Official release hub and installation information |
| [**Latest GitHub Release**](https://github.com/Code-Plus-Academy/focusgram_release/releases/latest) | Most recent published version and APK asset |
| [**All versions**](https://github.com/Code-Plus-Academy/focusgram_release/releases) | Previous versions and their release notes |
| [**PhonePe Appstore**](https://indusapp.store/0ae2to7v) | Alternative app installation route |

</div>

When a verified release is available, open its version page or GitHub Release, download the APK asset, and review the published checksum and signing information. Install only APKs published through the official FocusGram release channels.

## How releases are published

Every version follows a controlled, verifiable publication path:

1. **Prepare** — build the production APK with the official Android application ID and release signing configuration.
2. **Create a draft** — create a GitHub Release using the version tag format `android-vMAJOR.MINOR.PATCH` and attach the correctly named APK.
3. **Verify** — run the release workflow to validate the package ID, version, APK signature and pinned production signing certificate.
4. **Publish** — after successful verification, the workflow publishes the GitHub Release and attaches checksum and signing-certificate evidence.
5. **Catalogue** — a metadata pull request registers the verified version in the release catalogue.
6. **Deploy** — merging the catalogue update generates the version page and refreshes the release history and sitemap.

<details>
  <summary><strong>Version and asset naming convention</strong></summary>

  - Release tag: `android-v1.2.3`
  - APK asset: `focusgram-1.2.3.apk`
  - Checksum sidecar: `focusgram-1.2.3.apk.sha256`
  - Each published version has its own immutable release asset URL.

  The example above illustrates the naming convention; it is not a claim that version 1.2.3 has been published.
</details>

## Release integrity

We want users to be able to identify exactly what they install.

- **Application identity:** `in.codeplusacademy.focusgram`
- **APK checksum:** SHA-256 is calculated from the release binary.
- **Authenticity:** the APK signature is checked against the configured production signing certificate.
- **Traceability:** version metadata links to its corresponding GitHub Release and downloadable asset.
- **Failure handling:** if verification fails, the release remains a draft and is not added to the public catalogue.

Never install an APK from an unofficial mirror or rely on a checksum copied from an untrusted source. Compare verification details with the official release record.

## Repository map

| Path | Purpose |
|:--|:--|
| `release-site/` | Static release portal, page templates, styles and build scripts |
| `release-site/data/releases.json` | Catalogue of verified Android releases |
| `.github/workflows/` | CI, GitHub Pages deployment and release verification workflows |
| `docs/RELEASE_OPERATIONS.md` | Detailed release publishing, verification, SEO and recovery procedures |

## Run the portal locally

**Requirements:** Node.js 22 or later.

```bash
cd release-site
npm test
npm run check
npm run build
```

The build output is generated in `release-site/dist/`. The deployment workflow configures the GitHub Pages project base path and canonical site URL. Set the repository variable `SITE_URL` only when a custom HTTPS domain has been configured and verified.

## Useful links

- 🌐 [Code Plus Academy](https://www.codeplusacademy.in/)
- 📱 [FocusGram on PhonePe Appstore](https://indusapp.store/0ae2to7v)
- 🚀 [GitHub Releases](https://github.com/Code-Plus-Academy/focusgram_release/releases)
- 🛠️ [Release operations guide](docs/RELEASE_OPERATIONS.md)

---

<div align="center">

**FocusGram** · Published by **Code Plus Academy**

<sub>Official releases. Clear version history. Verifiable downloads.</sub>

</div>
