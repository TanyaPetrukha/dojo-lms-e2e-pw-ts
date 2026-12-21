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
```

## Структура

```
app/controllers/   # API-клієнти
app/factories/     # генератори тестових даних
app/interfaces/    # типи запитів і відповідей
app/ui/            # page objects сторінок і компонентів
tests/fixtures/    # фікстури та сесії користувачів
tests/setup/       # авторизація admin/student
tests/ui/, tests/api/  # тести
```

## Запуск тестів

Застосунок підніметься автоматично (`webServer` у `playwright.config.ts`).

- Усі тести: `npm test`
- UI / API: `npm run test:ui`, `npm run test:api`
- Smoke / regression: `npm run test:smoke`, `npm run test:regression`
- Один файл: `npx playwright test tests/ui/quiz/quiz.spec.ts`
- Звіт: `npx playwright show-report`
