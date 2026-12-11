# 0001: Auth library

**Status:** Accepted

**Decision:** Better Auth with the Drizzle adapter, database-backed sessions,
and email/password sign-in.

**Considered:** Auth.js v5 (`next-auth@beta`), Better Auth, hand-rolled sessions.

**Why:**

- Auth.js is now part of the Better Auth project, and v5 is still published under a beta tag.
- Auth.js's Credentials provider only supports JWT sessions. This product has roles and an
  audit log, so role changes and suspensions must apply immediately and sessions must be
  revocable. Database sessions give that. JWTs do not.
- Better Auth maps onto our existing `users` table (`user.modelName`), supports UUID ids
  (`advanced.database.generateId: "uuid"`), and lets us keep our `user_role` enum.

**How roles are protected:** `role` is an additional field with `input: false`, so the
sign-up endpoint ignores any role a client sends. Role assignment is server-owned.

**Trade-offs:** newer library and smaller community. Its tables are singular (`session`,
`account`, `verification`) while ours are plural, which we accepted rather than adding
per-table mapping. Password hashes live in `account.password`, not on `users`.

**Verified:** signing up with `role: "admin"` in the request body produced a user with role
`uploader` in the database.
