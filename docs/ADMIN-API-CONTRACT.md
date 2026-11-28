# BOKER STORE — Admin API Contract

**Status:** Proposed interface only; no API is deployed.

## Design principles

- All admin endpoints require authenticated staff sessions.
- Authorization is enforced on the server for every API request and target resource.
- The public catalogue exposes only approved, published metadata.
- Uploads are private and quarantined until review is complete.
- Mutating operations create audit events.
- Never return privileged service keys or permanent private storage credentials.

## Proposed endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /v1/public/apps | List published apps only |
| GET | /v1/public/apps/{app_id} | Published app detail |
| GET | /v1/public/apps/{app_id}/releases | Published release history |
| POST | /v1/admin/apps | Create an app draft |
| PATCH | /v1/admin/apps/{app_id} | Update authorized app metadata |
| POST | /v1/admin/apps/{app_id}/releases | Create a release candidate |
| POST | /v1/admin/releases/{release_id}/upload-intent | Request a short-lived upload target |
| POST | /v1/admin/releases/{release_id}/submit | Submit candidate for review |
| POST | /v1/admin/releases/{release_id}/review | Record review decision and evidence |
| POST | /v1/admin/releases/{release_id}/publish | Publish an approved release |
| POST | /v1/admin/releases/{release_id}/suspend | Suspend an exposed release |
| GET | /v1/admin/audit-events | Read authorized audit history |
| GET | /v1/admin/me | Return current staff identity and permissions |

## Example release candidate

    {
      "app_id": "platform-al-tafawuq",
      "package_name": "org.example.tafawuq",
      "version_name": "1.0.0",
      "version_code": 1,
      "platform": "android",
      "release_notes": {
        "ar": "الإصدار الأول",
        "en": "Initial release"
      }
    }

The package identifier above is illustrative only and must not be treated as the real package name of any BOKER app.

## Error model

Use consistent JSON errors with a machine-readable code, safe human-readable message, and optional request_id. Recommended codes:

- UNAUTHENTICATED
- FORBIDDEN
- NOT_FOUND
- VALIDATION_FAILED
- INVALID_STATE_TRANSITION
- UPLOAD_NOT_VERIFIED
- RELEASE_CHECKS_INCOMPLETE
- CONFLICT
- RATE_LIMITED

Do not expose stack traces, secrets, storage paths or scanner internals to public clients.

## Publication invariant

A release is downloadable only when its state is published, all mandatory checks are true, the artifact hash matches the stored object, the signing certificate has been reviewed, and the backend authorizes the requesting client. The public frontend must never set these facts itself.

## Not implemented

These routes are a planning contract. There is no server, authentication provider, database, file storage, malware scanner or functioning admin UI in the current repository.
