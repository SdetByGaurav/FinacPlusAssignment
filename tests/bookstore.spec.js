require('dotenv').config({ override: true });
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/login.page');
const BookStorePage = require('../pages/bookstore.page');

test('DemoQA Bookstore Assignment - POM Approach', async ({ page }) => {

  await page.goto(process.env.BASE_URL);

  const loginPage = new LoginPage(page);
  const bookstorePage = new BookStorePage(page);

  // Login
  await loginPage.gotoLogin();
  const username = process.env.USERNAME;
  const password = process.env.PASSWORD;
  
  // Print values from .env file
  console.log('USERNAME from .env:', username);
  console.log('PASSWORD from .env:', password);
  console.log('USERNAME length:', username ? username.length : 'null');
  
  await loginPage.login(username, password);

  const loggedInUser = await loginPage.validateLogin(username);
  expect(loggedInUser).toContain(username);

  // Bookstore
  await bookstorePage.navigateToBookStore();
  await bookstorePage.searchBook('Learning JavaScript Design Patterns');
  await bookstorePage.validateBook('Learning JavaScript Design Patterns');
  await bookstorePage.captureBookDetails('Learning JavaScript Design Patterns');

  // Logout
  await loginPage.logout();
  await expect(page.locator('#login')).toBeVisible();
});
