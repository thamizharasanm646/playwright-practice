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
    await expect(this.page.locator(this.loc.cardTitle)).toContainText(productName);
  }

  async clearSearch() {
    await this.page.fill(this.loc.searchQuery, '');
    await this.page.click(this.loc.searchSubmit);
  }

  async toggleCategoryFilter() {
    await this.page.check(this.loc.categoryCheckbox);
    await this.page.waitForTimeout(500);
    await expect(this.page.locator(this.loc.card).first()).toBeVisible();
    await this.page.uncheck(this.loc.categoryCheckbox);
  }

  async toggleBrandFilter() {
    await this.page.check(this.loc.brandCheckbox);
    await this.page.waitForTimeout(500);
    await this.page.uncheck(this.loc.brandCheckbox);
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

  async clickFirstProduct() {
    await this.page.locator(this.loc.card).first().click();
  }
}
