# BOKER STORE — Direct APK distribution plan

## User experience
- Users stay inside BOKER STORE and receive a direct APK download only when a release is verified.
- No Google Play redirect is used as a substitute for an in-store download.
- Entries without a distributable file show **Official APK pending** and expose no download link.

## Release sources
- BOKER-owned applications: publish a versioned APK as a GitHub Release asset in the owning project repository, then add the exact asset URL and verified metadata to the store release manifest.
- Third-party banking applications: obtain the APK from the bank or an authorized distributor, together with explicit permission to redistribute it. A Play Store listing or an APK found on a mirror is not sufficient authorization.
- Never scrape, re-sign, modify, or mirror third-party banking APKs without authorization.

## Required release checks
1. Confirm ownership or written redistribution permission.
2. Confirm APK MIME type, file size, package name, version name/code, and Android ABI support.
3. Calculate SHA-256 and compare it with the published manifest.
4. Verify APK signing certificate and ensure updates use the expected signer.
5. Perform malware scanning and human review before publication.
6. Publish immutable, versioned assets and keep an audit trail; support takedown and rollback.

## Current pilot state
- Eight bank entries are pending an official distributable APK and authorization; their former Google Play redirects are removed.
- No bank APK is currently represented as hosted or downloadable.
- The static frontend can link to a verified release asset, but it does not itself provide private object storage, automated malware scanning, or a secure admin workflow.
- GitHub Release assets are a pilot delivery mechanism only; evaluate dedicated object storage and a protected backend before scale.
