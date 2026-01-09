const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,

  use: {
    headless: false,
    viewport: { width: 1280, height: 720 },
    actionTimeout: 10 * 1000,

    // 📸 Screenshot on failure
    screenshot: 'only-on-failure',

    // 🎥 Video only if test fails
    video: 'retain-on-failure',

    // 📝 Trace for debugging
    trace: 'on-first-retry',
  },

  retries: 0,

  reporter: [
    ['html', { open: 'never' }]
  ]
});
