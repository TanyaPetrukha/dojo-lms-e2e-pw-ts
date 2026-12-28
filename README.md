# dojo.lms.lite.e2e

E2E та API тести на Playwright + TypeScript для навчальної LMS [dojo.lms.lite](https://github.com/qa-senpai/dojo.lms.lite).

## Вимоги

- Node.js 22.17.0 або новіший, npm
- Застосунок `dojo.lms.lite`, склонований і зібраний поруч із цим репозиторієм

## Встановлення

1. Застосунок:

```bash
git clone https://github.com/qa-senpai/dojo.lms.lite.git
cd dojo.lms.lite
npm ci
npm run build
cd ..
```

2. Тести:

```bash
git clone <url цього репозиторію> dojo.lms.lite.e2e
cd dojo.lms.lite.e2e
npm ci
npx playwright install chromium
```

3. Створіть у корені файл `.env.dev` (облікові дані візьміть із `scripts/e2e-server.mjs` застосунку):

```
APP_URL=http://127.0.0.1:3106
ADMIN_EMAIL=
ADMIN_PASSWORD=
STUDENT_EMAIL=
STUDENT_PASSWORD=
FAIL_ON_CONSOLE_ERRORS=true   # необов'язково: падати на помилках у консолі браузера
APP_DIR=../dojo.lms.lite      # необов'язково: шлях до застосунку, якщо він не поруч
```

## Структура

```
app/
  api/                 # @api/*        BaseController, <Name>Controller, APIClient
  interfaces/          # @interfaces/* типи запитів і відповідей (<Name>Interface.ts)
  ui/
    pages/             # @pages/*      BasePage, BaseLocator, PageManager, <Name>Page/
    components/        # @components/* BaseComponent, <Name>/
utils/                 # @utils/*
  dataGenerator/       # @dataGenerator/* генератори тестових даних (<Name>Factory.ts)
  console/             # збір console.error і список відомих помилок (knownConsoleErrors.ts)
tests/
  fixtures/            # @fixtures/*   фікстури, ролі та сесії (див. fixtures.readme.md)
  ui/                  # UI-тести: <feature>.spec.ts + <feature>.data.ts
  api/                 # API-тести
```

## Сесії користувачів

Окремого setup-проєкту немає. Сесію admin/student створює `tests/fixtures/SessionHelper.ts`
і зберігає в `.auth/<email>.json`. Якщо файлу немає або він невалідний, helper логіниться з `.env.dev`.
Роль задається в тесті через `test.use({ userRole: "existingStudent" })`; деталі див. у
[tests/fixtures/fixtures.readme.md](tests/fixtures/fixtures.readme.md).

## Помилки в консолі

Авто-фікстура `consoleErrors` збирає `console.error` з усіх вкладок тесту. Якщо `FAIL_ON_CONSOLE_ERRORS=true`,
тест падає. Очікувані помилки (наприклад, 400 у негативних кейсах) треба додати в
`utils/console/knownConsoleErrors.ts` з `reason` або передати через `test.use({ ignoredConsoleErrors: [...] })`.

## Запуск тестів

Застосунок підніметься автоматично (`webServer` у `playwright.config.ts`).

- Усі тести: `npm test`
- UI / API: `npm run test:ui`, `npm run test:api`
- Smoke / regression: `npm run test:smoke`, `npm run test:regression`
- Один файл: `npx playwright test tests/ui/quiz/quiz.spec.ts`
- Звіт: `npx playwright show-report`
- Останній звіт з CI: https://tanyapetrukha.github.io/dojo-lms-e2e-pw-ts/

## Перевірка коду

- Типи: `npm run typecheck`
- Лінтер: `npm run lint` (`npm run lint:fix`)
- Форматування: `npm run format:check` (`npm run format`)
