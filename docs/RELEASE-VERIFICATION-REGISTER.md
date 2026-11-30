# BOKER STORE — Release verification register

This register separates facts that have been checked from information that is still unknown. A public download link is not, by itself, proof that an APK is production-ready or safe.

## Published catalogue snapshot

### منصة التفوق — pilot build

| Field | Recorded value | Verification state |
|---|---|---|
| Distribution URL | GitHub Release asset in the AL-TAFAWUQ repository | URL recorded |
| File | `app-debug.apk` | Recorded |
| File size | 86,005,974 bytes (about 82 MiB) | Recorded |
| SHA-256 | `b59b3b5e07c4f2ab098743b0eb987fddda2fcfabacf0069dd5f38e168cac6809` | Recorded in release notes/catalogue |
| Architecture | `arm64-v8a` | Recorded |
| Build type | Debug / pilot | Explicitly disclosed |
| Signing | CI debug key; may change between builds | Explicitly disclosed |
| Production readiness | Not a production release | Not approved as production |

The download must remain labelled as a pilot/debug build. Do not imply Play Protect certification, malware-scan clearance, production signing, or full device compatibility without fresh evidence.

### Fields not yet independently verified

The following values must not be guessed or displayed as confirmed:
- Android `minSdkVersion` and `targetSdkVersion`
- Actual package/application ID
- Version name and version code
- Signing certificate fingerprint and continuity against a prior release
- Current malware scan result
- Human installation test results across Android versions/devices
- Production release approval

The current AL-TAFAWUQ GitHub source tree does not expose a committed Android Gradle project or launcher icon resource. Therefore, neither Android SDK compatibility metadata nor an official launcher icon can be inferred from the visible source tree alone. Obtain the exact signed APK or its build metadata from the project owner before filling those fields.

## Third-party and banking applications

- Open-source entries may link to the developer's official download page. This does not mean BOKER STORE hosts or has independently scanned the APK.
- Banking apps must not be mirrored or redistributed without a verified bank-controlled APK and explicit written distribution permission.
- A link to a bank's official information page is not a direct APK download.
- Never show an install/download action for a third-party APK unless its exact destination, package identity, integrity data, source ownership, and redistribution rights have been reviewed.

## Release approval checklist

Before any APK is promoted to a production download:
- [ ] Confirm the publisher has the legal right to distribute this exact binary.
- [ ] Obtain the binary from the developer-controlled source.
- [ ] Verify APK file type and package/application ID.
- [ ] Read version name, version code, min SDK, target SDK and supported ABIs from the binary.
- [ ] Calculate SHA-256 from the exact binary to be hosted.
- [ ] Inspect and record the signing certificate SHA-256 fingerprint.
- [ ] Compare signing identity with the previous approved release where applicable.
- [ ] Run a real malware scan and retain evidence and scan date.
- [ ] Complete human review and installation tests on supported Android devices.
- [ ] Record release notes, reviewer, approval time and audit event.
- [ ] Publish only after all required gates are satisfied.

## Status semantics

- **Pilot / Debug:** testing build; not a production release.
- **Official source:** link points to a developer-controlled download page; BOKER does not claim to host or scan the file.
- **Pending:** missing file, source confirmation, permission or required verification.
- **Approved / Published:** may be used only after the complete release gate above has been satisfied and evidence is retained.
