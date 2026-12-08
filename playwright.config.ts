import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  retries: 0,
  workers: 1,
  reporter: [['list'], ['./src/reporters/extentReporter.ts', { outputDir: 'reports/extent', title: 'Digital Wallet - Automation Report' }]],
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    channel: process.env.BROWSER_CHANNEL || undefined,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    testIdAttribute: 'data-testid'
  }
});
