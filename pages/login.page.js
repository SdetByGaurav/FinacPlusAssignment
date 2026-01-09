class LoginPage {
  constructor(page) {
    this.page = page;
    this.loginButton = '#login';
    this.usernameInput = '#userName';
    this.passwordInput = '#password';
    this.submitButton = '#login';
    this.loggedInUser = '#userName-value';
    this.logoutButton = '#submit';
  }

  async gotoLogin() {
    await this.page.click('text=Book Store Application');
    await this.page.click(this.loginButton);
  }

  async login(username, password) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.submitButton);
  }

  async validateLogin(username) {
    await this.page.waitForSelector(this.loggedInUser);
    return this.page.textContent(this.loggedInUser);
  }

  async logout() {
    await this.page.click(this.logoutButton);
  }
}

module.exports = LoginPage;
