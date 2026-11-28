# BOKER STORE 2.0

**Independent app-discovery and distribution platform**  
Pilot Edition · Arabic / English · Android + Web + Admin roadmap

## Current pilot scope
- Mobile-first public storefront.
- Arabic and English interface.
- Search, category filters, and alphabetical sorting.
- Device-local favourites and recently viewed apps.
- Share actions on app detail pages.
- PWA installation prompt where the browser supports installation.
- Dedicated detail pages for the five BOKER-owned pilot projects.
- Eight curated Sudanese banking apps with direct Google Play links: Bankak, Fawry SD, O-Cash, Al Baraka Bank Sudan, Hala Plus, Watani, AMIN Plus and Edikhark.
- Third-party banking apps are linked to their Google Play listings; BOKER STORE does not re-host or modify their APK files.
- Initial privacy policy, terms of use, and contact pages.
- Thirteen catalogue entries: five BOKER project entries plus eight third-party Sudanese banking app listings.
- Download buttons for BOKER-owned projects remain disabled until verified APK release files and distribution rights are supplied. Third-party banking app links open the corresponding Google Play listing.
- The Al-Tafawuq entry links to its available Flutter source repository; source availability is not presented as an approved APK release.

## App detail and legal pages
- Each catalogue entry links to its own page under `apps/`.
- Initial privacy and terms pages are under `legal/`; contact details are on `contact.html`.
- These are pilot-stage informational pages. The privacy and terms text should receive legal review before production launch.

## Administration and release governance
- `docs/ADMIN-OPERATIONS-WORKFLOW.md` defines roles, review gates, release states and security requirements.
- `docs/ADMIN-API-CONTRACT.md` describes a proposed backend API; it is not deployed.
- `docs/RELEASE-MANIFEST.schema.json` defines the metadata shape for Android release candidates.
- These documents do not create a private admin, authentication, database, storage or malware scanning.

## Important implementation boundary
This repository currently contains a static frontend pilot. It does **not** yet include a production backend, user accounts, a secure admin console, APK hosting, malware scanning, or release-signature verification. Browser-local storage is used only for non-sensitive preferences such as favourites and recent views. It is not an account system, cloud sync, or production security boundary. A client-side password must never be treated as production security.

## Planned architecture
1. Public storefront (web).
2. Android client.
3. Separate private administration interface with role-based access.
4. Backend and database only after explicit approval.
5. APK release pipeline with SHA-256, signing-certificate checks, review status, version history, and takedown process.

## Preview locally
Open `index.html` in a modern browser. No build step or external library is required.

## Automated validation
- `scripts/validate-site.mjs` checks local HTML references, the PWA manifest, service-worker precache assets, and the five BOKER project detail pages.
- `.github/workflows/validate.yml` runs these checks on pushes and pull requests to `main`.

## Hosting
The site can be published as a static site with GitHub Pages. See [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

## Ownership and distribution
Only applications owned by BOKER or explicitly authorized for distribution may be listed for download. No download is enabled until the corresponding release is verified.

## PWA pilot capabilities
- Web app manifest and branded SVG icon.
- Service worker precaches the storefront, five BOKER app detail pages, legal pages, contact page, manifest, shared stylesheets and store interaction script during installation.
- Serve over HTTPS (GitHub Pages provides HTTPS) for service-worker support.
- Offline support covers the precached static storefront and informational pages after a successful service-worker installation; it does not provide offline APK downloads or synchronize administration data.

## Publish with GitHub Pages
1. Open repository Settings → Pages.
2. Set the build and deployment source to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` deploys the repository root after pushes to `main`.
4. Confirm the workflow succeeds in the Actions tab before sharing the Pages URL.
