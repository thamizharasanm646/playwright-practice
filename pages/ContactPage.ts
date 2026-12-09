import { Page, expect } from '@playwright/test';
import { Locators } from '../locators';

export class ContactPage {
  private page: Page;
  private loc: Locators;

  constructor(page: Page) {
    this.page = page;
    this.loc = new Locators();
  }

  async navigateToContact() {
    await this.page.click(this.loc.navContact);
  }

  async verifyPageLoaded() {
    await expect(this.page.getByRole('heading', { name: 'Contact', exact: true })).toBeVisible();
  }

  async fillContactForm(firstName: string, lastName: string, email: string, message: string) {
    await this.page.fill(this.loc.firstName, firstName);
    await this.page.fill(this.loc.lastName, lastName);
    await this.page.fill(this.loc.email, email);
    await this.page.selectOption(this.loc.subject, 'customer-service');
    await this.page.fill(this.loc.message, message);
  }

  async submitForm() {
    await this.page.click(this.loc.contactSubmit);
  }

  async verifySuccessMessage() {
    const confirmation = this.page
      .getByRole('alert')
      .filter({ hasText: 'Thanks for your message! We will contact you shortly.' });
    await expect(confirmation).toBeVisible({ timeout: 10000 });
  }
}
