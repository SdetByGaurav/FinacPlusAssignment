# Playwright JavaScript Automation Project

A ready-to-use Playwright test automation framework with best practices including Page Object Model pattern, fixtures, and CI/CD configuration.

## Features

- ✅ **Playwright Test Framework** - Reliable end-to-end testing
- ✅ **Page Object Model** - Organized and maintainable test structure
- ✅ **Multiple Browser Support** - Test on Chromium, Firefox, and WebKit
- ✅ **Mobile Testing** - Built-in mobile device emulation
- ✅ **Fixtures & Helpers** - Reusable test utilities
- ✅ **HTML Reports** - Detailed test execution reports
- ✅ **Screenshot & Video** - Automatic capture on failures

## Project Structure

```
playwright-automation/
├── tests/
│   ├── example.spec.js          # Example test cases
│   └── fixtures/
│       └── auth.fixture.js      # Custom fixtures
├── pages/
│   ├── BasePage.js              # Base page object
│   ├── LoginPage.js             # Login page object
│   └── ...                      # More page objects
├── playwright.config.js         # Playwright configuration
├── package.json                 # Dependencies
└── README.md                    # This file
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

Or use the npm script:
```bash
npm run install-browsers
```

## Running Tests

### Run all tests:
```bash
npm test
```

### Run tests with UI mode:
```bash
npm run test:ui
```

### Run tests in debug mode:
```bash
npm run test:debug
```

### View test report:
```bash
npm run test:report
```

### Generate test code (Codegen):
```bash
npm run codegen
```

## Configuration

Edit `playwright.config.js` to:
- Change base URL
- Modify browser configurations
- Adjust timeout settings
- Configure reporters
- Set up web server

### Example: Enable local server
```javascript
webServer: {
  command: 'npm run start',
  url: 'http://localhost:3000',
  reuseExistingServer: !process.env.CI,
}
```

## Writing Tests

### Basic Test Example:
```javascript
import { test, expect } from '@playwright/test';

test('login flow', async ({ page }) => {
  await page.goto('/login');
  await page.fill('input[name="username"]', 'user@example.com');
  await page.fill('input[name="password"]', 'password');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL('/dashboard');
});
```

### Using Page Objects:
```javascript
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test('login with page object', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  await loginPage.login('user@example.com', 'password');
  expect(await page.url()).toContain('/dashboard');
});
```

## API Testing

Playwright supports API testing with the `request` fixture:

```javascript
test('api test', async ({ request }) => {
  const response = await request.get('https://api.example.com/users');
  expect(response.status()).toBe(200);
  const data = await response.json();
  expect(data.length).toBeGreaterThan(0);
});
```

## CI/CD Integration

The project is ready for CI/CD pipelines. Set `CI=true` environment variable:

```bash
CI=true npm test
```

This will:
- Run tests serially (1 worker)
- Retry failed tests
- Generate HTML reports

## Useful Resources

- [Playwright Documentation](https://playwright.dev)
- [API Reference](https://playwright.dev/docs/api/class-test)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [Debugging Guide](https://playwright.dev/docs/debug)

## Troubleshooting

### Tests fail with "browser not found"
```bash
npx playwright install
```

### Port already in use
Change `baseURL` in `playwright.config.js`

### Timeout issues
Increase timeout in test or config:
```javascript
test('slow test', async ({ page }) => {
  // ...
}, { timeout: 60 * 1000 });
```

## License

ISC
