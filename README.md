[![Playwright Tests](https://github.com/houssemeddinesoudani-ship-it/playwright-automation-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/houssemeddinesoudani-ship-it/playwright-automation-framework/actions/workflows/playwright.yml)

# Playwright Automation Framework

End-to-End & REST API test automation framework in JavaScript with Playwright targeting `automationexercise.com`.

## Key Features
- **Page Object Model (POM)** (`pages/` such as `LoginPage.js`, `ProductsPage.js`)
- **Custom Fixtures** (`fixtures/baseTest.js`)
- **Data-Driven Testing** (`test-data/` JSON datasets and `tests/data_driven.spec.js`)
- **REST API Testing** (`tests/api_products.spec.js`)
- **CI/CD Pipeline** via GitHub Actions (`.github/workflows/playwright.yml`) with HTML report artifact upload

## Setup
```bash
npm ci
npx playwright install --with-deps