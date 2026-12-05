# FocusGram Release Portal

Static, SEO-first official Android release website. The portal is intentionally built without a client-side framework so release pages are fully rendered HTML and can be crawled without waiting for JavaScript.

## Local build

Requirements: Node.js 22 or later. There are no runtime dependencies.

```bash
npm test
npm run build
```

The output is generated in `dist/`. The default build is **noindex** and disallows crawling because the final public hostname has not yet been configured. This is deliberate: never publish an indexable site with a placeholder or incorrect canonical host.

For a preview using a temporary host:

```bash
SITE_URL=https://preview.example.test SEO_INDEXING_ENABLED=true npm run build
```

For production, set `SITE_URL` to the approved public release hostname and set `SEO_INDEXING_ENABLED=true` only after DNS, HTTPS, redirects and canonical routing have been verified. Deploy the contents of `dist/` as the static site output.

## Release catalogue

`data/releases.json` is the only source of truth for public APK version pages. It starts with an empty `releases` array and `directApkEnabled: false`; do not invent a version, checksum, signing identity, download URL or release date.

The build rejects a release entry unless it has:

- A semantic app version and positive build number.
- The audited package ID `in.codeplusacademy.focusgram`.
- A versioned HTTPS download URL on `cdn.codeplusacademy.in`.
- A valid 64-character SHA-256 for both the APK and signing certificate.
- `signatureVerified: true`, a published date and human-readable highlights.
- An immutable artifact path: `/apps/android/<version>/focusgram-<version>.apk`.

`npm run check` runs the same catalogue validation without emitting output. `scripts/register-release.mjs` is intended to run only after an automated release job has verified the APK signature, certificate identity, package ID, version and checksum, and confirmed that the CDN object is available.

## Search architecture

- Human-readable, static URLs: `/`, `/android/`, `/android/releases/`, `/android/releases/<version>/`, `/android/install/`, `/android/security/`, `/support/`.
- Only HTML pages belong in `sitemap.xml`. APK binary objects are not sitemap entries.
- Each release page has unique title/description, canonical URL, Open Graph metadata, breadcrumbs and `SoftwareApplication` structured data.
- No fabricated ratings, prices, review counts, screenshots, download counts or release details are emitted.
- APK objects must be crawlable at the HTTP layer so crawlers can observe `X-Robots-Tag: noindex, nofollow`; do not block those APK paths in robots.txt.
- Avoid thin or near-duplicate pages. Only actual release records generate version URLs.
- Keep stable versioned download URLs immutable. Never replace an APK object under an existing version path.

Structured data clarifies the publisher, website, page and breadcrumb relationships. The app entity is descriptive markup, not a promise of a Google Software App rich result: Google requires app offer and genuine rating/review data for that rich result. Do not invent those values. Validate deployed pages with Search Console URL Inspection and the Rich Results Test where applicable.

## Visual system

The page system follows FocusGram's documented direction: a premium, focused visual style; violet-to-cyan brand accent; restrained surfaces; strong type hierarchy; responsive layouts; accessible focus states; a mobile navigation; a theme toggle; and reduced-motion support. The hero app artwork is labelled as an illustrative product preview, not a screenshot of the live application.

## Deployment checklist

1. Choose and configure the public release-site hostname; set `SITE_URL` to that exact HTTPS origin.
2. Configure the static host to publish `release-site/dist` and serve folder routes with `index.html` fallback.
3. Configure `cdn.codeplusacademy.in` to route `/apps/android/*` to `workers/apk-downloads` and bind the private R2 bucket.
4. Set the Cloudflare account credentials for the release upload workflow; do not store credentials in the repository.
5. Set `ANDROID_SIGNING_CERT_SHA256` as a repository variable to the approved production certificate digest. The release pipeline must fail closed if it is missing or mismatched.
6. Build the APK using the real production signing key. Never publish a debug-signed artifact.
7. Attach one APK to a GitHub Release in this private repository using the tag `android-v<version>` and matching asset name `focusgram-<version>.apk`.
8. Run the verification and upload process described in `../docs/RELEASE_OPERATIONS.md`; check that CDN HEAD and GET responses carry `X-Robots-Tag: noindex, nofollow` and correct download headers.
9. Register the verified release, review the resulting HTML, test install/update on supported Android devices, and deploy.
10. Submit the sitemap in Search Console only after the release hostname is live, HTTPS is correct, canonical URLs resolve and indexable pages return 200.

## Important current state

No APK release is registered or exposed by this initial implementation. The current known public Android install route is the PhonePe Appstore listing. Direct APK remains disabled until the production signing certificate, actual APK artifact, CDN storage and release verification process are configured.
