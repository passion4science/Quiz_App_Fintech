// @ts-check
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 5_000 },
  fullyParallel: false,   // sequential — shared file:// origin & localStorage
  retries: 0,
  reporter: 'list',

  use: {
    // No baseURL — tests use an absolute file:// path built at runtime
    headless: true,
    screenshot: 'only-on-failure',
    video: 'off',
  },

  projects: [
    {
      name: 'Desktop Chrome',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'iPhone SE',
      use: { ...devices['iPhone SE'], browserName: 'chromium' },
    },
  ],
});
