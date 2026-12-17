# CoreStack Digital — Firestore Security Specification

## 1. Data Invariants
1. **PII Isolation**: `applications` and `contactEnquiries` contain personal data (email, WhatsApp number, location, portfolio links). Public visitors can submit (`create`) new records, but `get`, `list`, `update`, and `delete` are strictly restricted to verified admins (`isAdmin()`).
2. **Admin Registry Integrity**: Only verified admins (`isAdmin()` with `request.auth.token.email_verified == true`) can mutate `teamMembers`, `products`, `jobOpenings`, or update statuses on `applications` and `contactEnquiries`. Only the bootstrapped root admin can manage `/admins/{adminUid}`.
3. **Strict Schema & Size Guards**: Every string field enforces `.size()` upper and lower limits matching `firebase-blueprint.json`. Document IDs match `^[a-zA-Z0-9_\-]+$` (`<= 128` chars).
4. **Temporal Integrity**: `createdAt` and `updatedAt` must equal `request.time` on creation, `createdAt` is immutable on update, and `updatedAt` must equal `request.time` on update.
5. **Initial State Enforcement**: Public `create` on `applications` must set `status == 'submitted'` and `consentAccepted == true`. Public `create` on `contactEnquiries` must set `status == 'new'`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. Unauthenticated `get` or `list` on `/applications` -> `PERMISSION_DENIED`.
2. Unauthenticated `get` or `list` on `/contactEnquiries` -> `PERMISSION_DENIED`.
3. Non-admin signed-in user attempting `create` on `/teamMembers` -> `PERMISSION_DENIED`.
4. Non-admin signed-in user attempting `create` on `/admins/{uid}` (self-escalation) -> `PERMISSION_DENIED`.
5. Email spoofing: user with admin email where `email_verified == false` -> `PERMISSION_DENIED`.
6. Shadow field injection on `/applications` (e.g., extra `isApproved: true` key) -> `PERMISSION_DENIED`.
7. State shortcutting on `/applications` create with `status: 'shortlisted'` instead of `'submitted'` -> `PERMISSION_DENIED`.
8. Missing consent (`consentAccepted: false`) on `/applications` create -> `PERMISSION_DENIED`.
9. Oversized string payload (`motivation` > 3000 chars or ID > 128 chars) -> `PERMISSION_DENIED`.
10. Backdated `createdAt` timestamp not equal to `request.time` -> `PERMISSION_DENIED`.
11. Unauthenticated `update` or `delete` on `/products/{productId}` -> `PERMISSION_DENIED`.
12. Mutating immutable `createdAt` during admin `update` on `/applications/{applicationId}` -> `PERMISSION_DENIED`.
