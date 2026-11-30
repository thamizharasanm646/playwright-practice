import { Page, expect } from '@playwright/test';
import { Locators } from '../locators';

export class ProductPage {
  private page: Page;
  private loc: Locators;

  constructor(page: Page) {
    this.page = page;
    this.loc = new Locators();
  }

  async verifyPageLoaded() {
    await expect(this.page.locator(this.loc.h1)).toBeVisible();
    await expect(this.page.locator(this.loc.productPrice)).toBeVisible();
  }

  async setQuantity(quantity: string) {
    await this.page.fill(this.loc.quantity, quantity);
  }

  async addToCart() {
    await this.page.click(this.loc.addToCart);
  }

  async verifyCartQuantity(quantity: string) {
    await expect(this.page.locator(this.loc.cartQuantity)).toContainText(quantity);
  }
}
