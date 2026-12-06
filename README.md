<div align="center">

<img src="https://www.codeplusacademy.in/focusgram_logo.webp" alt="FocusGram app icon" width="112" height="112" />

# FocusGram

### Learn. Create. Connect.

**A developer, learning and creator community for Android.**

Discover technical ideas, share what you're building, explore study resources, and publish useful knowledge — all in one connected app.

[![Release portal CI](https://github.com/Code-Plus-Academy/focusgram_release/actions/workflows/release-site-ci.yml/badge.svg?branch=main)](https://github.com/Code-Plus-Academy/focusgram_release/actions/workflows/release-site-ci.yml)
[![GitHub releases](https://img.shields.io/github/v/release/Code-Plus-Academy/focusgram_release?display_name=tag&sort=semver&label=latest%20release)](https://github.com/Code-Plus-Academy/focusgram_release/releases)
[![Platform](https://img.shields.io/badge/platform-Android-3DDC84?logo=android&logoColor=white)](https://www.android.com/)
[![Publisher](https://img.shields.io/badge/publisher-Code%20Plus%20Academy-7A00FF)](https://www.codeplusacademy.in/)

[**Official FocusGram page**](https://www.codeplusacademy.in/download) · [**Install from PhonePe**](https://indusapp.store/0ae2to7v) · [**Release portal**](https://code-plus-academy.github.io/focusgram_release/) · [**GitHub releases**](https://github.com/Code-Plus-Academy/focusgram_release/releases)

</div>

---

> [!NOTE]
> The release portal is being prepared for public launch. **No production APK is published in this repository's release catalogue yet.** Direct APK downloads will appear only after a production build passes release verification.

## About FocusGram

**FocusGram** is an Android community and knowledge-sharing app from **Code Plus Academy**. It brings developers, students, learners, educators and technical creators together to discover ideas, exchange knowledge, share progress and publish useful content.

Whether you're discussing a technical topic, exploring academic resources, documenting a project or creating educational content, FocusGram gives you connected spaces to learn, create and connect.

| App information | Details |
|:--|:--|
| App name | FocusGram |
| Platform | Android |
| Android application ID | `in.codeplusacademy.focusgram` |
| Publisher | Code Plus Academy |
| Official app page | [codeplusacademy.in/download](https://www.codeplusacademy.in/download) |
| Current store installation | [PhonePe Appstore](https://indusapp.store/0ae2to7v) |
| Amazon Appstore | Submission under review; public listing link will be added after approval |
| Direct APK | Planned; not available until a verified production release is published |

## Explore FocusGram

<table>
  <tr>
    <td width="50%">
      <h3>💬 Community and posts</h3>
      Join developer conversations, share technical updates, exchange ideas and connect with people who are building and learning.
    </td>
    <td width="50%">
      <h3>📚 Notes Arena and study resources</h3>
      Discover learning material, academic notes and previous-year papers alongside community knowledge.
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h3>🎬 Shorts and videos</h3>
      Explore concise content, demonstrations and educational videos from the community.
    </td>
    <td width="50%">
      <h3>🧭 Explore and creator tools</h3>
      Discover people and ideas, publish articles and Quickbits, and share projects and other creative work.
    </td>
  </tr>
</table>

### Built for different kinds of learners and creators

- **Developers:** share code and project updates, discuss implementation ideas and learn from other builders.
- **Students and learners:** explore notes, study resources and previous-year papers while connecting with a wider technical community.
- **Technical creators and educators:** publish articles, Quickbits, videos and practical knowledge.
- **Curious builders:** discover projects, follow discussions and share what you're learning.

## Get FocusGram on Android

<div align="center">

| Store or download channel | Availability |
|:--|:--|
| [**PhonePe Appstore — Install FocusGram**](https://indusapp.store/0ae2to7v) | <strong>Available</strong> |
| Amazon Appstore | Submission under review — public listing link pending |
| [**Official FocusGram information page**](https://www.codeplusacademy.in/download) | Available |
| [**Direct APK releases**](https://github.com/Code-Plus-Academy/focusgram_release/releases) | Planned; no verified APK published yet |

</div>

**Install using PhonePe:** open the official FocusGram listing, continue with the install or update option shown on your Android device, then open the app and sign in.

The Amazon Appstore destination will be linked here once Amazon approves the submission and a public product listing URL is available. We do not link to an unverified or unrelated listing.

## The official Android release hub

This repository powers FocusGram's versioned Android release experience. It brings installation guidance, release notes, version history and verifiable APK downloads together in one place.

- **Versioned APK downloads:** each published version has its own GitHub Release and direct APK asset.
- **Release history:** browse older versions and their corresponding release notes.
- **Integrity information:** release metadata includes APK size, SHA-256 checksum and production signing-certificate fingerprint.
- **Search-friendly version pages:** static, crawlable pages provide clear version information, canonical URLs and structured metadata.

## How releases are published

Every version follows a controlled publication path:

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

## Release integrity and safer downloads

We want users to be able to identify exactly what they install.

- **Application identity:** `in.codeplusacademy.focusgram`
- **APK checksum:** SHA-256 is calculated from the release binary.
- **Authenticity:** the APK signature is checked against the configured production signing certificate.
- **Traceability:** version metadata links to its corresponding GitHub Release and downloadable asset.
- **Failure handling:** if verification fails, the release remains a draft and is not added to the public catalogue.

Install APKs only from official FocusGram distribution channels. Compare verification details with the official release record; never rely on a checksum copied from an untrusted source.

## Search and discovery

FocusGram is an Android app for developer communities, technical learning, study resources, knowledge sharing and creator publishing. Relevant topics include developer networking, technical discussions, code and project updates, academic notes, previous-year papers, educational articles, Quickbits, short-form videos, creator tools and community projects.

These terms describe the product's actual areas of use; they are included to make the repository and its purpose easier to understand and discover.

## Repository map

| Path | Purpose |
|:--|:--|
| `release-site/` | Static release portal, page templates, styles and build scripts |
| `release-site/data/releases.json` | Catalogue of verified Android releases |
| `.github/workflows/` | CI, GitHub Pages deployment and release verification workflows |
| `docs/RELEASE_OPERATIONS.md` | Release publishing, verification, SEO and recovery procedures |

## Run the portal locally

**Requirements:** Node.js 22 or later.

```bash
cd release-site
npm test
npm run check
npm run build
```

The build output is generated in `release-site/dist/`. The deployment workflow configures the GitHub Pages project base path and canonical site URL. Set the repository variable `SITE_URL` only when a custom HTTPS domain has been configured and verified.

## Official links

- 🌐 [Code Plus Academy](https://www.codeplusacademy.in/)
- 📱 [FocusGram official app page](https://www.codeplusacademy.in/download)
- 🏪 [FocusGram on PhonePe Appstore](https://indusapp.store/0ae2to7v)
- 🛍️ Amazon Appstore — public listing link will be added after approval
- 🚀 [GitHub Releases](https://github.com/Code-Plus-Academy/focusgram_release/releases)
- 🛠️ [Release operations guide](docs/RELEASE_OPERATIONS.md)

---

<div align="center">

**FocusGram** · Published by **Code Plus Academy**

<sub>Learn. Create. Connect. · Official releases · Clear version history · Verifiable downloads</sub>

</div>
