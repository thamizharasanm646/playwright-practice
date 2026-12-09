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
    await expect(this.page.getByRole('heading', { name: 'Login', exact: true })).toBeVisible();
  }

  async navigateToRegister() {
    await this.page.click(this.loc.registerLink);
  }

  async verifyRegisterPageLoaded() {
    await expect(this.page.getByRole('heading', { name: 'Customer registration', exact: true })).toBeVisible();
  }

  async fillRegistrationForm(email: string) {
    await this.page.fill(this.loc.firstName, 'Test');
    await this.page.fill(this.loc.lastName, 'User');
    await this.page.fill(this.loc.dob, '1990-01-01');
    await this.page.selectOption(this.loc.country, 'US');
    await this.page.fill(this.loc.postalCode, '12345');
    await this.page.fill(this.loc.houseNumber, '42');
    await expect(this.page.locator(this.loc.street)).toHaveValue(/\S+/);
    await expect(this.page.locator(this.loc.city)).toHaveValue(/\S+/);
    await expect(this.page.locator(this.loc.state)).toHaveValue(/\S+/);
    await this.page.fill(this.loc.phone, '1234567890');
    await this.page.fill(this.loc.email, email);
    await this.page.fill(this.loc.password, 'Test@1234');
  }

  async submitRegistration() {
    await this.page.click(this.loc.registerSubmit);
    await this.page.waitForTimeout(1000);
  }
}
