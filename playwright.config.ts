import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  webServer: {
    command: 'node mock-server.js',
    cwd: __dirname,
    url: 'http://127.0.0.1:4000/Powertools',
    reuseExistingServer: !process.env.CI,
    timeout: 30000,
  },
  use: {
    ...devices['Desktop Chrome'],
    headless: false,
  },
});
