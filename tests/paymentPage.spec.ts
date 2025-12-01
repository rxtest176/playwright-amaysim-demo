import { test, expect } from '@playwright/test';
import { HomePage } from './pages/HomePage';
import { MobileCartPage } from './pages/MobileCartPage';
import { YourDetailsPage } from './pages/YourDetailsPage';

// Ensure every test run ends with a clean browser state.
test.afterEach(async ({ context }) => {
  await context.clearCookies();
  await context.clearPermissions();
});

test('Verify credit card error message is displayed', async ({ page }) => {
  const homePage = new HomePage(page);
  const cartPage = new MobileCartPage(page);
  const detailsPage = new YourDetailsPage(page);

  await homePage.goto();
  await homePage.open7DaySimPlans();

  await cartPage.openFromFirstBuyNow();
  await cartPage.chooseNewNumberAndPhysicalSim();
  await cartPage.proceedToYourDetails();

  await detailsPage.fillCustomerDetails();
  await detailsPage.fillCardDetails();
  await detailsPage.acceptTerms();
  await detailsPage.clickPayNow();
  await detailsPage.verifyCreditCardErrorWithApiCheck();
  await detailsPage.creditCardErrorMessage().waitFor({ state: 'visible' });
});
