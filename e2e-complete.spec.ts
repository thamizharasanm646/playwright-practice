import { test, expect } from '@playwright/test';
import { HomePage } from './pages/HomePage';
import { ProductPage } from './pages/ProductPage';
import { CartPage } from './pages/CartPage';
import { RegisterPage } from './pages/RegisterPage';
import { ContactPage } from './pages/ContactPage';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Practice Software Testing - Complete E2E Flow', () => {
  test('complete user journey with all UI interactions', async ({ page }) => {
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const registerPage = new RegisterPage(page);
    const contactPage = new ContactPage(page);

    await homePage.navigate();
    await homePage.verifyPageLoaded();
    
    await homePage.searchProduct('hammer');
    await homePage.verifySearchResult('Hammer');
    await homePage.clearSearch();
    
    await homePage.toggleCategoryFilter();
    await homePage.toggleBrandFilter();
    await homePage.setPriceSlider('50');
    await homePage.verifySortingWorks();
    await homePage.sortProducts('price,asc');
    
    await homePage.clickProduct('Hammer');
    
    await productPage.verifyPageLoaded();
    await productPage.setQuantity('2');
    await productPage.addToCart();
    await productPage.verifyCartQuantity('2');
    
    await cartPage.navigateToCart();
    await cartPage.verifyPageLoaded();
    await cartPage.verifyCartItem('Hammer');
    await cartPage.verifyCartQuantity('2');
    await cartPage.updateQuantity('3');
    await cartPage.proceedToCheckout();
    
    await registerPage.verifyLoginPageLoaded();
    await registerPage.navigateToRegister();
    await registerPage.verifyRegisterPageLoaded();
    await registerPage.fillRegistrationForm(`test${Date.now()}@example.com`);
    await registerPage.submitRegistration();
    
    await contactPage.navigateToContact();
    await contactPage.verifyPageLoaded();
    await contactPage.fillContactForm(
      'John',
      'Doe',
      `contact${Date.now()}@example.com`,
      'This test message is longer than fifty characters to pass validation.',
    );
    await contactPage.submitForm();
    await contactPage.verifySuccessMessage();
  });
});
