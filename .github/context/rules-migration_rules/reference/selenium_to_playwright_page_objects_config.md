# Selenium to Playwright: Page Objects, Config, and Test Data

## Page Object Rules
- One class per page.
- Constructor accepts `page: Page`.
- Locators defined as `readonly` fields.
- Methods represent user actions.
- **No assertions inside page objects** unless the destination framework explicitly requires it.
- Preserve method names from the source where possible.

## Configuration
- Base URL, timeouts, browsers, and retries → `playwright.config`.
- Environment-specific values → environment variables.

## Test Data
- Keep test data files in their original format.
- Reference them using the destination framework's helper utilities.
