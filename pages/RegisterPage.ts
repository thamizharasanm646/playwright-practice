import { Page, expect } from '@playwright/test';
import { Locators } from '../locators';

export class RegisterPage {
  private page: Page;
  private loc: Locators;

  constructor(page: Page) {
    this.page = page;
    this.loc = new Locators();
  }

  async verifyLoginPageLoaded() {
    await expect(this.page.locator(this.loc.h1)).toContainText('Login');
  }

  async navigateToRegister() {
    await this.page.click(this.loc.registerLink);
  }

  async verifyRegisterPageLoaded() {
    await expect(this.page.locator(this.loc.h1)).toContainText('Register');
  }

  async fillRegistrationForm(email: string) {
    await this.page.fill(this.loc.firstName, 'Test');
    await this.page.fill(this.loc.lastName, 'User');
    await this.page.fill(this.loc.dob, '1990-01-01');
    await this.page.fill(this.loc.address, '123 Test Street');
    await this.page.fill(this.loc.postcode, '12345');
    await this.page.fill(this.loc.city, 'Test City');
    await this.page.fill(this.loc.state, 'Test State');
    await this.page.selectOption(this.loc.country, 'US');
    await this.page.fill(this.loc.phone, '1234567890');
    await this.page.fill(this.loc.email, email);
    await this.page.fill(this.loc.password, 'Test@1234');
  }

  async submitRegistration() {
    await this.page.click(this.loc.registerSubmit);
    await this.page.waitForTimeout(1000);
  }
}
