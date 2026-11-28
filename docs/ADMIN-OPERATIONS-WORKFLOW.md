# BOKER STORE — Admin Operations Workflow

**Status:** Architecture specification only  
**Budget:** Free-first; no paid infrastructure is approved by this document.

## 1. Product separation

BOKER STORE has three distinct surfaces:

1. **Public storefront:** anyone can browse the catalogue and open app information pages without signing in.
2. **Android distribution client:** a future client for discovering and installing verified Android releases.
3. **Private administration:** a separate staff-only product for catalogue management, release review, publishing, takedowns and audit history.

The public website must never contain administrator credentials, privileged API keys, or access control implemented only in browser JavaScript. A hidden URL, client-side password, or static HTML page is not private administration.

## 2. Roles and least privilege

| Capability | Owner | Publisher | Reviewer | Developer |
|---|---:|---:|---:|---:|
| Manage staff and roles | Yes | No | No | No |
| Create/edit app metadata | Yes | Yes | Review only | Own drafts |
| Upload release candidate | Yes | Yes | No | Own app |
| Review release evidence | Yes | No | Yes | Read own status |
| Approve release | Yes | No | Yes* | No |
| Publish approved release | Yes | Yes | No | No |
| Pause/takedown release | Yes | Yes | Recommend | No |
| View audit log | Yes | Limited | Limited | Own actions |

*Approval and publication should be separate actions. For higher-risk releases, require a second authorized person.

## 3. Application lifecycle

draft → submitted → under_review → approved → published

Other states:
- changes_requested: developer must revise metadata or evidence.
- rejected: release cannot proceed; reason is recorded.
- suspended: previously published app is temporarily unavailable.
- withdrawn: app owner or authorized staff has withdrawn the listing.

Only published releases may be exposed as public download links. A release must not jump directly from draft to published.

## 4. Release review checklist

The reviewer records each check as pass/fail/not-applicable, with evidence:

- Distribution rights and ownership/authorization confirmed.
- Android package identifier and version name/code recorded.
- APK file type and size validated server-side.
- SHA-256 calculated from the exact stored artifact.
- Signing certificate fingerprint recorded and compared with trusted app history.
- Malware scanning performed by an actual server-side scanning service.
- App permissions and requested access reviewed.
- Release notes and supported Android range supplied.
- Human review completed and reviewer identity recorded.
- Rollback or takedown contact and procedure available.

A failed mandatory check blocks approval. A hash proves file identity, not safety. A signature proves signing-key continuity, not that an application is benign.

## 5. Publishing sequence

1. Developer submits app metadata and a release candidate.
2. Backend stores the file in a private quarantine area.
3. Backend validates size, MIME signature, package metadata and computes SHA-256.
4. Scanner runs; its result and engine/version are recorded.
5. Reviewer checks rights, signature continuity, permissions and release notes.
6. Authorized reviewer approves or requests changes.
7. Publisher makes the approved release available.
8. Public catalogue receives only safe metadata and a controlled download reference.
9. Every state transition is written to an append-only audit record.

The browser must not be trusted to calculate authoritative checks or set its own release status.

## 6. Mobile-first administration

The administration product should be responsive and usable from Android phones. Core screens:

- Overview: pending reviews, published apps, suspended releases and recent activity.
- Apps: search, filters, ownership and listing status.
- App editor: name, description, category, icon, developer and support contact.
- Releases: version history, candidate upload, checks and release notes.
- Review queue: evidence, checklist, approve/request-changes/reject.
- Staff and roles: owner-controlled access management.
- Audit log: actor, action, target, timestamp and reason.

Do not ship an Android admin APK until authentication, authorization, secure API access, session revocation and audit logging are implemented server-side.

## 7. Minimum security requirements

- Server-side authentication with MFA for privileged accounts where supported.
- Role-based authorization checked on every API request.
- Private object storage for unapproved APKs.
- Short-lived signed download URLs for approved releases.
- No service-role or storage master keys in web or Android clients.
- Rate limits, upload limits, file validation and malware scanning.
- CSRF protection for cookie-based sessions; secure, HttpOnly and SameSite cookies.
- Audit logging for approvals, publication, role changes and takedowns.
- Backup, incident response, key rotation and release rollback procedures.
- Public downloads served only from approved release records.

## 8. Current implementation boundary

This is a design specification only. It does not create authentication, a database, storage, scanning, an API, or a functioning private admin. The repository is public; placing an admin page in it would not make that page private.

No backend provider or paid plan is selected. Any future infrastructure decision requires an explicit cost and security review and user approval before provisioning.
