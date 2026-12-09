import { Page, expect } from '@playwright/test';
import { Locators } from '../locators';

export class HomePage {
  private page: Page;
  private loc: Locators;

  constructor(page: Page) {
    this.page = page;
    this.loc = new Locators();
  }

  async navigate() {
    await this.page.goto('https://practicesoftwaretesting.com/');
  }

  async verifyPageLoaded() {
    await expect(this.page.locator(this.loc.h1)).toContainText('Practice Software Testing');
  }

  async searchProduct(productName: string) {
    await this.page.fill(this.loc.searchQuery, productName);
    await this.page.click(this.loc.searchSubmit);
  }

  async verifySearchResult(productName: string) {
    const matchingTitle = this.page.locator(this.loc.cardTitle).filter({ hasText: productName }).first();
    await expect(matchingTitle).toBeVisible();
  }

  async clearSearch() {
    await this.page.fill(this.loc.searchQuery, '');
    await this.page.click(this.loc.searchSubmit);
  }

  async toggleCategoryFilter() {
    const categoryCheckbox = this.page.getByRole('checkbox', { name: 'Hammer', exact: true });
    await categoryCheckbox.check();
    const hammerTitle = this.page.locator(this.loc.cardTitle).filter({ hasText: 'Hammer' }).first();
    await expect(hammerTitle).toBeVisible();
    await categoryCheckbox.uncheck();
  }

  async toggleBrandFilter() {
    const brandCheckbox = this.page.getByRole('checkbox', { name: 'ForgeFlex Tools', exact: true });
    await brandCheckbox.check();
    await expect(brandCheckbox).toBeChecked();
    await brandCheckbox.uncheck();
  }

  async setPriceSlider(value: string) {
    const priceSlider = this.page.locator(this.loc.priceSlider);
    if (await priceSlider.isVisible()) {
      await priceSlider.fill(value);
      await this.page.waitForTimeout(500);
    }
  }

  async sortProducts(sortOption: string) {
    await this.page.selectOption(this.loc.sortDropdown, sortOption);
    await this.page.waitForTimeout(500);
  }

  async verifySortingWorks() {
    await this.page.selectOption(this.loc.sortDropdown, 'name,asc');
    await this.page.waitForTimeout(500);
    const firstProductAsc = await this.page.locator(this.loc.cardTitle).first().textContent();
    
    await this.page.selectOption(this.loc.sortDropdown, 'name,desc');
    await this.page.waitForTimeout(500);
    const firstProductDesc = await this.page.locator(this.loc.cardTitle).first().textContent();
    expect(firstProductAsc).not.toBe(firstProductDesc);
  }

  async clickProduct(productName: string) {
    const product = this.page.getByRole('heading', { name: productName, exact: true });
    await expect(product).toBeVisible();
    await product.click();
  }
}
