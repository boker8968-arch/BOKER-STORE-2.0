# BOKER STORE — Open-source app & game intake
**Batch:** BKS-FOSS-2026-01  
**Decision:** Owner-approved candidate list  
**Date:** 2026-11-29  
**Publication status:** Not yet published as downloadable catalog entries

This register records the ten titles approved for technical and licensing review. Approval of a title for review is not approval to mirror its APK, use its marks as BOKER branding, or claim endorsement.

## Candidate register

| # | Product | Type | Official project/source | Intake status |
|---:|---|---|---|---|
| 1 | VLC for Android | Media player | https://www.videolan.org/vlc/download-android.html | Pending exact APK, license notices, signature and redistribution review |
| 2 | Firefox for Android | Browser | https://www.mozilla.org/firefox/android/ | Pending Mozilla distribution/trademark conditions and exact build review |
| 3 | Signal | Secure messaging | https://signal.org/android/apk/ | Pending official distribution terms, signature and build review |
| 4 | Bitwarden | Password manager | https://bitwarden.com/download/ | Pending Android artifact, license scope, signature and build review |
| 5 | Organic Maps | Maps/navigation | https://organicmaps.app/ | Pending Android artifact, license notices, signature and build review |
| 6 | LocalSend | Local file transfer | https://localsend.org/ | Pending exact Android artifact, license notices and signature verification |
| 7 | Thunderbird for Android | Email | https://www.thunderbird.net/mobile/ | Pending Mozilla distribution/trademark conditions and exact build review |
| 8 | SuperTuxKart | 3D racing game | https://supertuxkart.net/ | Pending Android build availability, assets/license and signature review |
| 9 | PPSSPP | PSP emulator | https://www.ppsspp.org/ | Pending official Android build, license and signature review |
| 10 | Luanti | Sandbox/voxel game | https://www.luanti.org/ | Pending Android build, bundled content licenses and signature review |

## Mandatory release gate

No candidate may be marked downloadable in `downloads.json` until all applicable checks are recorded:

1. **Provenance:** obtain the APK from the project owner or a recognized project-controlled distribution channel. Do not use third-party APK mirrors.
2. **Redistribution:** record the exact license applying to the Android app and bundled assets, required notices/source-offer obligations, and any separate permission needed. An open-source code license does not automatically grant trademark rights or rights to third-party assets.
3. **Artifact identity:** record package/application ID, version name/code, Android minimum SDK, supported ABIs, file size, MIME type and official source URL.
4. **Integrity:** calculate SHA-256 and verify the signing certificate fingerprint against a trusted project-published value or independently verified official release. A matching hash alone does not prove publisher identity.
5. **Security:** scan the artifact, inspect permissions and dependencies, and record the scan date and reviewer. Do not claim a scan is a guarantee of safety.
6. **Presentation:** use project-approved icons/screenshots and accurate descriptions. Clearly identify the original developer and license. Do not imply affiliation or endorsement.
7. **Operational:** retain the exact source artifact and evidence, provide a takedown/contact path, and re-check updates before replacing a release.

## Distribution modes

- **BOKER-hosted APK:** only after the release gate passes and redistribution is permitted.
- **Official external download:** may be listed as an external source when direct hosting is not authorized or is operationally unsuitable. Label it clearly; do not represent it as a BOKER-hosted download.
- **Not ready:** show no download action until an official and verifiable destination exists.

## Required evidence record per app

- Project and official Android release URL
- Exact version and release date
- License identifier and link to license text
- Required attribution/notices and source-code compliance notes
- Package ID, min Android, ABI list and file size
- SHA-256 and signing-certificate SHA-256
- Malware/security review date and result
- Distribution mode, permission evidence (if required), reviewer and approval date

**Important:** This register is an intake plan, not a statement that any of these ten titles has already passed the release gate or is currently downloadable from BOKER STORE.
