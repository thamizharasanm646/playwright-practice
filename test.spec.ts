import { test, expect } from '@playwright/test';

test('Launch Amazon using Chromium', async ({ page }) => {
   await page.goto('https://www.Amazon.com/');
   await expect(page).toHaveTitle('Amazon.com. Spend less. Smile more.');
   await expect(page).toHaveURL('https://www.Amazon.com/');
   console.log('Application launched successfully');
   console.log('Page Title:', await page.title());
   console.log('Current URL:', page.url());
});
