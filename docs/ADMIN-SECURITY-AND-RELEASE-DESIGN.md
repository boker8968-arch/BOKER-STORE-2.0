# BOKER STORE — Admin, Security & Release Design

Status: design specification only. No backend, database, credentials, or privileged endpoint is created by this document.

## 1. Product boundary

BOKER STORE has three separate surfaces:
- Public web catalogue: browse and view approved app listings without an account.
- Android client: consume the same published catalogue and verified release metadata.
- Private administration: authenticated staff only; never rely on a hidden URL or a password embedded in browser JavaScript.

The pilot currently exposes only the public static catalogue. It contains no live APK download links.

## 2. Roles and authorization

| Role | Allowed actions |
| --- | --- |
| Owner | Manage staff roles, approve/reject releases, publish/unpublish apps, view audit history |
| Reviewer | Inspect submitted metadata and release files, record review outcomes |
| Publisher | Publish only releases approved by a reviewer |
| Developer | Submit or update their own app metadata and release candidates |
| Public visitor | Read published app metadata and public release details only |

Enforce authorization on the server for every write. UI visibility is not an authorization boundary. Require MFA for privileged accounts when supported. Apply least privilege and revoke access promptly when staff roles change.

## 3. Core records

### apps
- id (UUID primary key)
- slug (unique, immutable)
- name_ar, name_en
- summary_ar, summary_en
- description_ar, description_en
- category
- developer_id
- icon_object_key
- status: draft | review | published | suspended | archived
- created_at, updated_at

### releases
- id (UUID primary key)
- app_id (foreign key)
- version_name, version_code
- package_id
- min_android_version
- file_object_key (private until approved)
- file_size_bytes
- sha256
- signing_certificate_sha256
- status: submitted | scanning | review | approved | rejected | revoked
- reviewer_id, reviewed_at, review_notes
- created_at

### profiles
- user_id (auth provider subject)
- display_name
- role
- active

### audit_events
- id, actor_id, action, entity_type, entity_id
- before_snapshot, after_snapshot
- created_at, request metadata

## 4. Publication and download gate

A release may become downloadable only when all checks pass:
1. Submitter has rights to distribute the application.
2. File is an Android APK/AAB of an allowed size and expected MIME/type.
3. SHA-256 is calculated server-side and stored.
4. Package ID, version code, and signing certificate are inspected.
5. Malware scanning is completed by a real scanning process; never display a scan-passed claim without evidence.
6. Human review approves the release.
7. Publisher action is recorded in an immutable audit trail.
8. Public download resolves only to the currently approved release.

Downloads must use controlled storage access or short-lived signed URLs. Revoke a release immediately when a security or rights issue is reported.

## 5. Database access policy

When a backend is approved, enable row-level security on every exposed table:
- Anonymous users: SELECT published apps and approved releases only.
- Developers: read public catalogue; submit and edit only their own draft/review records.
- Reviewers: read assigned submissions and write review decisions, but cannot grant roles.
- Publishers: publish only approved releases.
- Owner: administer roles and platform settings.

Never put service-role keys, storage secrets, or privileged tokens in the web client. Keep privileged operations in server-side functions. Test both allowed and denied access paths before launch.

## 6. Pilot release checklist

- [ ] Verify ownership/permission for each listed application.
- [ ] Obtain final APK files from the project owners.
- [ ] Verify package IDs, version codes, signatures, and SHA-256.
- [ ] Complete malware scanning and human review.
- [ ] Publish privacy policy, terms, contact and takedown process.
- [ ] Test installation on supported Android versions.
- [ ] Test mobile network interruptions and retry behavior.
- [ ] Confirm no private admin route or secret is exposed publicly.

## 7. Explicit non-goals of the current static pilot

This document does not create authentication, database tables, storage buckets, APK processing, malware scanning, or an administration panel. Those require a separately approved backend decision and security implementation.
