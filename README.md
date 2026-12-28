# dojo.lms.lite.e2e

E2E and API tests built with Playwright + TypeScript for the [dojo.lms.lite](https://github.com/qa-senpai/dojo.lms.lite) learning management system (LMS).

## Requirements

- Node.js 22.17.0 or later, npm
- The `dojo.lms.lite` application, cloned and built next to this repository

## Installation

1. Application:

```bash
git clone https://github.com/qa-senpai/dojo.lms.lite.git
cd dojo.lms.lite
npm ci
npm run build
cd ..
```

2. Tests:

```bash
git clone <this repository's url> dojo.lms.lite.e2e
cd dojo.lms.lite.e2e
npm ci
npx playwright install chromium
```

3. Create a `.env.dev` file in the project root (take the credentials from the application's `scripts/e2e-server.mjs`):

```
APP_URL=http://127.0.0.1:3106
ADMIN_EMAIL=
ADMIN_PASSWORD=
STUDENT_EMAIL=
STUDENT_PASSWORD=
FAIL_ON_CONSOLE_ERRORS=true   # optional: fail on browser console errors
```

## Structure

```
app/
  api/                 # @api/*        BaseController, <Name>Controller, APIClient
  interfaces/          # @interfaces/* request and response types (<Name>Interface.ts)
  ui/
    pages/             # @pages/*      BasePage, BaseLocator, PageManager, <Name>Page/
    components/        # @components/* BaseComponent, <Name>/
utils/                 # @utils/*
  dataGenerator/       # @dataGenerator/* test data generators (<Name>Factory.ts)
  console/             # console.error collection and the list of known errors (knownConsoleErrors.ts)
tests/
  fixtures/            # @fixtures/*   fixtures, roles and sessions (see fixtures.readme.md)
  ui/                  # UI tests: <feature>.spec.ts + <feature>.data.ts
  api/                 # API tests
```

## Running tests

The application starts automatically (`webServer` in `playwright.config.ts`).

- All tests: `npm test`
- UI / API: `npm run test:ui`, `npm run test:api`
- Smoke / regression: `npm run test:smoke`, `npm run test:regression`
- Single file: `npx playwright test tests/ui/quiz/quiz.spec.ts`
- Report: `npx playwright show-report`
- Latest CI report: https://tanyapetrukha.github.io/dojo-lms-e2e-pw-ts/

## Code checks

- Types: `npm run typecheck`
- Linter: `npm run lint` (`npm run lint:fix`)
- Formatting: `npm run format:check` (`npm run format`)
