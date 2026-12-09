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
    await expect(this.page).toHaveURL(/\/checkout\/?$/);
    await expect(this.page.getByRole('columnheader', { name: 'Item', exact: true })).toBeVisible();
  }

  async verifyCartItem(productName: string) {
    await expect(this.page.locator(this.loc.cartItem)).toContainText(productName);
  }

  async verifyCartQuantity(quantity: string) {
    await expect(this.page.locator(this.loc.cartItemQuantity)).toHaveValue(quantity);
  }

  async updateQuantity(quantity: string) {
    const unitPrice = Number(
      (await this.page.locator(this.loc.cartItemPrice).innerText()).replace(/[^0-9.]/g, ''),
    );
    expect(Number.isFinite(unitPrice)).toBe(true);

    const quantityInput = this.page.locator(this.loc.cartItemQuantity);
    await quantityInput.fill(quantity);
    await expect(quantityInput).toHaveValue(quantity);
    await expect(this.page.locator(this.loc.cartLineTotal)).toHaveText(
      `$${(unitPrice * Number(quantity)).toFixed(2)}`,
    );
  }

  async proceedToCheckout() {
    await this.page.click(this.loc.proceedCheckout);
  }
}
