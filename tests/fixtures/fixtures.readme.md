# Fixtures

`fixtures.ts` merges `auth.ts`, `pages.ts`, `apiClient.ts` and `console.ts` with `mergeTests`.

- `auth.ts` — `userRole`, `authFile`, `storageState`, `newStudent` (signs up a student through `AuthController` directly, on the same `request` that `apiClient` uses; does not depend on `apiClient.ts`).
- `pages.ts` — `pages`, `adminPages`.
- `apiClient.ts` — `apiClient`, `adminApiClient`.
- `console.ts` — `consoleErrors` and its options.

## Fixture descriptions

- `userRole` — the user the test runs as: `guest` (default), `existingStudent`, `admin`.
  `SessionHelper` takes the session from `.auth/`: if the file is missing or invalid, it signs in with the credentials from `.env.dev` and saves a new one.
- `pages` — page objects for the current user.
- `apiClient` — API as the current user.
- `newStudent` — a fresh student signed up via API; the browser and `apiClient` are already signed in as them.
- `adminApiClient` — API always as admin, for preconditions and data cleanup.
- `adminPages` — a separate admin browser context, for tests where both a student and an admin act.
- `consoleErrors` — auto fixture: collects `console.error` and page errors from all tabs of the test.
  After the test it attaches `console-errors.txt`. If `FAIL_ON_CONSOLE_ERRORS=true` (in `.env.dev`), the test fails; otherwise it only logs a `console.warn`.
  If the test has already failed for another reason, console errors do not override that failure — the report keeps the real cause.
  The collector hooks in by overriding `context`, not `page`, so API tests do not launch a browser.
  Known non-bugs go to `utils/console/knownConsoleErrors.ts` (with a `reason`) or `test.use({ ignoredConsoleErrors: [...] })`;
  to turn failing on or off for a spec, use `test.use({ failOnConsoleErrors: false })` (or `true`).


## Usage

```ts
import { test, expect } from "@fixtures/fixtures";

test.use({ userRole: "existingStudent" });

test("open course", async ({ pages, adminApiClient }) => {
  ...
});
```
