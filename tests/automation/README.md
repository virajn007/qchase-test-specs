# qchase-playwright-suite — Standalone Playwright Test Suite

Exported from **QChase Automation Studio** (Environment: `ADOBE`).

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Install Playwright browsers
npx playwright install chromium

# 3. Configure environment variables
cp .env.example .env

# 4. Run tests
npx playwright test
```

## Structure
- `playwright.config.ts` — Standalone Playwright configuration
- `pages/` — Page Object Model (POM) classes
- `fixtures/` — Typed Playwright fixtures exposing `pages`
- `tests/` — Executable `.spec.ts` test suites
- `.env.example` — Required environment variables template
