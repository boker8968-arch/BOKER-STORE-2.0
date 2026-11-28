# BOKER STORE 2.0

**Independent app-discovery and distribution platform**  
Pilot Edition · Arabic / English · Android + Web + Admin roadmap

## Current pilot scope
- Mobile-first public storefront.
- Arabic and English interface.
- Search and category filters.
- Five initial catalogue entries (four identified BOKER projects and one reserved slot).
- Download links intentionally remain disabled until verified APK release files and distribution rights are supplied.

## Important implementation boundary
This repository currently contains a static frontend pilot. It does **not** yet include a production backend, user accounts, a secure admin console, APK hosting, malware scanning, or release-signature verification. Browser-local storage or a client-side password must never be treated as production security.

## Planned architecture
1. Public storefront (web).
2. Android client.
3. Separate private administration interface with role-based access.
4. Backend and database only after explicit approval.
5. APK release pipeline with SHA-256, signing-certificate checks, review status, version history, and takedown process.

## Preview locally
Open `index.html` in a modern browser. No build step or external library is required.

## Hosting
The site can be published as a static site with GitHub Pages. See [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

## Ownership and distribution
Only applications owned by BOKER or explicitly authorized for distribution may be listed for download. No download is enabled until the corresponding release is verified.
