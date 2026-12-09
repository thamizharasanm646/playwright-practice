import { test, expect, Page } from '@playwright/test';

const BASE_URL = 'https://www.saucedemo.com';

interface Product {
  name: string;
  price: number;
}

test.describe('Complex E-Commerce Flow - End to End', () => {
  let page: Page;

  test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto(BASE_URL);
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    await expect(page).toHaveURL(/.*inventory.html/);
  });

  test.afterEach(async () => {
    await page.close();
  });

  test('Complete purchase flow with validation', async () => {
    const products: Product[] = [];

    // Step 1: Sort products by price (low to high)
    await page.selectOption('[data-test="product-sort-container"]', 'lohi');
    await page.waitForTimeout(500);

    // Step 2: Extract and validate product information
    const productElements = await page.locator('.inventory_item').all();
    expect(productElements.length).toBeGreaterThan(0);

    for (const element of productElements.slice(0, 3)) {
      const name = await element.locator('.inventory_item_name').textContent();
      const priceText = await element.locator('.inventory_item_price').textContent();
      const price = parseFloat(priceText!.replace('$', ''));
      
      products.push({ name: name!, price });
      await element.locator('[data-test^="add-to-cart"]').click();
    }

    // Step 3: Validate cart badge
    const cartBadge = await page.locator('.shopping_cart_badge').textContent();
    expect(parseInt(cartBadge!)).toBe(3);

    // Step 4: Navigate to cart and validate items
    await page.click('.shopping_cart_link');
    await expect(page).toHaveURL(/.*cart.html/);

    const cartItems = page.locator('[data-test="inventory-item"]');
    await expect(cartItems).toHaveCount(3);

    // Step 5: Validate cart item details match selected products
    for (let i = 0; i < await cartItems.count(); i++) {
      const cartItemName = await cartItems.nth(i).locator('.inventory_item_name').textContent();
      const cartItemPrice = await cartItems.nth(i).locator('.inventory_item_price').textContent();
      
      expect(products.some(p => p.name === cartItemName)).toBeTruthy();
      expect(cartItemPrice).toContain('$');
    }

    // Step 6: Calculate expected total
    const expectedSubtotal = products.reduce((sum, p) => sum + p.price, 0);
    const expectedTax = expectedSubtotal * 0.08;
    const expectedTotal = expectedSubtotal + expectedTax;

    // Step 7: Proceed to checkout
    await page.click('[data-test="checkout"]');
    await expect(page).toHaveURL(/.*checkout-step-one.html/);

    // Step 8: Fill checkout information with validation
    await page.fill('[data-test="firstName"]', 'John');
    await page.fill('[data-test="lastName"]', 'Doe');
    await page.fill('[data-test="postalCode"]', '12345');
    
    // Validate form fields are filled
    await expect(page.locator('[data-test="firstName"]')).toHaveValue('John');
    await expect(page.locator('[data-test="lastName"]')).toHaveValue('Doe');
    await expect(page.locator('[data-test="postalCode"]')).toHaveValue('12345');

    await page.click('[data-test="continue"]');
    await expect(page).toHaveURL(/.*checkout-step-two.html/);

    // Step 9: Validate checkout overview
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(3);

    // Step 10: Validate pricing calculations
    const subtotalText = await page.locator('.summary_subtotal_label').textContent();
    const taxText = await page.locator('.summary_tax_label').textContent();
    const totalText = await page.locator('.summary_total_label').textContent();

    const actualSubtotal = parseFloat(subtotalText!.match(/[\d.]+/)![0]);
    const actualTax = parseFloat(taxText!.match(/[\d.]+/)![0]);
    const actualTotal = parseFloat(totalText!.match(/[\d.]+/)![0]);

    expect(actualSubtotal).toBeCloseTo(expectedSubtotal, 2);
    expect(actualTax).toBeCloseTo(expectedTax, 2);
    expect(actualTotal).toBeCloseTo(expectedTotal, 2);

    // Step 11: Complete order
    await page.click('[data-test="finish"]');
    await expect(page).toHaveURL(/.*checkout-complete.html/);

    // Step 12: Validate success message
    const successHeader = await page.locator('.complete-header').textContent();
    expect(successHeader).toContain('Thank you for your order');

    // Step 13: Verify cart is empty
    await page.click('[data-test="back-to-products"]');
    const cartBadgeAfter = await page.locator('.shopping_cart_badge').count();
    expect(cartBadgeAfter).toBe(0);
  });

  test('Remove items from cart and validate', async () => {
    // Add multiple items
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');
    await page.click('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');

    await page.click('.shopping_cart_link');
    
    // Remove one item
    await page.click('[data-test="remove-sauce-labs-bike-light"]');
    
    const remainingItems = page.locator('[data-test="inventory-item"]');
    await expect(remainingItems).toHaveCount(2);

    // Validate removed item is not present
    const itemNames = await Promise.all(
      (await remainingItems.all()).map(item => item.locator('.inventory_item_name').textContent())
    );
    expect(itemNames).not.toContain('Sauce Labs Bike Light');
  });

  test('Validate error handling on checkout', async () => {
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await page.click('.shopping_cart_link');
    await page.click('[data-test="checkout"]');

    // Try to continue without filling form
    await page.click('[data-test="continue"]');
    
    const errorMessage = await page.locator('[data-test="error"]');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('First Name is required');
  });

  test('Product filtering and sorting validation', async () => {
    // Sort by name (Z to A)
    await page.selectOption('[data-test="product-sort-container"]', 'za');
    await page.waitForTimeout(500);

    const firstProduct = await page.locator('.inventory_item').first().locator('.inventory_item_name').textContent();
    const lastProduct = await page.locator('.inventory_item').last().locator('.inventory_item_name').textContent();

    expect(firstProduct! > lastProduct!).toBeTruthy();

    // Sort by price (high to low)
    await page.selectOption('[data-test="product-sort-container"]', 'hilo');
    await page.waitForTimeout(500);

    const prices = await page.locator('.inventory_item_price').allTextContents();
    const numericPrices = prices.map(p => parseFloat(p.replace('$', '')));

    for (let i = 0; i < numericPrices.length - 1; i++) {
      expect(numericPrices[i]).toBeGreaterThanOrEqual(numericPrices[i + 1]);
    }
  });

  test('Navigation and state persistence', async () => {
    // Add items
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');

    // Navigate to product detail
    await page.locator('.inventory_item_name').first().click();
    await expect(page).toHaveURL(/.*inventory-item.html/);

    // Validate cart badge persists
    const cartBadge = await page.locator('.shopping_cart_badge').textContent();
    expect(parseInt(cartBadge!)).toBe(2);

    // Navigate back
    await page.click('[data-test="back-to-products"]');
    await expect(page).toHaveURL(/.*inventory.html/);

    // Validate items still in cart
    const cartBadgeAfter = await page.locator('.shopping_cart_badge').textContent();
    expect(parseInt(cartBadgeAfter!)).toBe(2);
  });
});
