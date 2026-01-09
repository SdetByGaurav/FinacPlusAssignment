const fs = require('fs');

class BookStorePage {
  constructor(page) {
    this.page = page;
    this.searchBox = '#searchBox';
    this.bookRow = '.rt-tbody .rt-tr-group';
    this.logoutButton = '#submit';
    this.filePath = 'test-data/bookDetails.txt';
  }

  async navigateToBookStore() {
    await this.page.click('text=Book Store');
  }

  async searchBook(bookName) {
    await this.page.fill(this.searchBox, bookName);
  }

  async validateBook(bookName) {
    await this.page.waitForSelector(this.bookRow);
    await this.page.locator(this.bookRow).filter({ hasText: bookName }).first().waitFor();
  }

  async captureBookDetails(bookName) {
    const row = this.page.locator(this.bookRow).filter({ hasText: bookName }).first();

    const title = await row.locator('div').nth(1).textContent();
    const author = await row.locator('div').nth(2).textContent();
    const publisher = await row.locator('div').nth(3).textContent();

    const content = `
Title: ${title}
Author: ${author}
Publisher: ${publisher}
------------------------
`;

    fs.writeFileSync(this.filePath, content, { flag: 'a' });
  }
}

module.exports = BookStorePage;
