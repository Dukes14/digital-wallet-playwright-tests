# Digital Wallet - Playwright automation framework

Playwright + TypeScript, Page Object Model, fixtures, and an Extent-style HTML report (`reports/extent/index.html`, plus `results.json`).

```
npm install
npx playwright install chromium     # or set BROWSER_CHANNEL=chrome to use installed Chrome
# start the app first: (cd ../digital-wallet-app && npm start)
BROWSER_CHANNEL=chrome npm test
npm run report
```
Run one test: `npx playwright test -g TC03`. Tags: `@smoke`.

Layout: `src/pages` page objects - `src/fixtures` base test + data reset - `src/reporters` Extent-style reporter - `tests` specs.
Test titles start with TCnn, which maps to JIRA test cases WAL-TC (see `jira_seed`).
