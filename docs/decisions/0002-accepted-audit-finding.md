# 0002: Accepted audit finding (esbuild via drizzle-kit)

**Status:** Accepted. Revisit when `drizzle-kit` publishes a release without the old dependency.

**Finding:** `npm audit` reports 4 moderate findings in one chain:
`drizzle-kit` -> `@esbuild-kit/esm-loader` -> `@esbuild-kit/core-utils` -> `esbuild <= 0.24.2`.
The advisory concerns esbuild's development server accepting requests from any website.

**Evidence:**

- `drizzle-kit` is a `devDependency` of this project.
- `npm ls drizzle-kit --omit=dev` still shows it, reached through `better-auth`
  (an optional peer dependency). So it cannot be called "dev-only" without qualification.

**Why we accept it:**

- The vulnerability needs esbuild's dev server to be running. We never run it.
- `drizzle-kit` is only used to generate and apply migrations from a developer machine.
- The only automated fix (`npm audit fix --force`) downgrades `drizzle-kit` to 0.18.1,
  a breaking change that would remove the migration workflow we rely on.

**Not done:** an `overrides` entry for a patched `esbuild`. Doing that safely needs a
tested version pin, so it is a separate change if we decide the finding matters.
