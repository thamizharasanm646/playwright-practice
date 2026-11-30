import { Page, expect } from '@playwright/test';
import { Locators } from '../locators';

export class CartPage {
  private page: Page;
  private loc: Locators;

  constructor(page: Page) {
    this.page = page;
    this.loc = new Locators();
  }

  async navigateToCart() {
    await this.page.click(this.loc.navCart);
  }

  async verifyPageLoaded() {
    await expect(this.page.locator(this.loc.h1)).toContainText('Cart');
  }

  async verifyCartItem() {
    await expect(this.page.locator(this.loc.cartItem)).toBeVisible();
  }

  async verifyCartQuantity(quantity: string) {
    await expect(this.page.locator(this.loc.cartQuantity)).toContainText(quantity);
  }

  async updateQuantity(quantity: string) {
    await this.page.fill(this.loc.cartQuantity, quantity);
    await this.page.waitForTimeout(500);
  }

  async proceedToCheckout() {
    await this.page.click(this.loc.proceedCheckout);
  }
}
