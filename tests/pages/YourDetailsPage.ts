import { Page, FrameLocator, Locator, expect } from '@playwright/test';

export class YourDetailsPage {
  readonly page: Page;
  readonly paymentFrame: FrameLocator;

  constructor(page: Page) {
    this.page = page;
    this.paymentFrame = page.frameLocator(
      'iframe[title="Secure payment input frame"]',
    );
  }

  async fillCustomerDetails() {
    await this.page.locator('input[name="firstName"]').fill('Test');
    await this.page.locator('input[name="lastName"]').fill('Test');
    await this.page.locator('input[name="dateOfBirth"]').fill('01/01/1990');
    await this.page
      .locator('input[name="email"]')
      .fill('test.test1@gmail.com');
    await this.page.locator('input[name="password"]').fill('#Test1234');
    await this.page.locator('input[name="contactNumber"]').fill('0400000000');

    const addressInput = this.page.locator(
      'input.react-autosuggest__input[placeholder*="123 George St"]',
    );
    await addressInput.fill(
      'Level 6, 17-19 Bridge St, SYDNEY NSW 2000',
    );
    await this.page.getByRole('option').first().click();
    await this.page.locator('body').click();
  }

  async fillCardDetails() {
    const cardTab = this.paymentFrame.locator('#card-tab');
    await cardTab.scrollIntoViewIfNeeded();
    await cardTab.click();

    await this.paymentFrame
      .locator('#Field-numberInput')
      .fill('4242 4242 4242 4242');
    await this.paymentFrame.locator('#Field-expiryInput').fill('01 / 26');
    await this.paymentFrame.locator('#Field-cvcInput').fill('123');
  }

  async acceptTerms() {
    await this.page
      .locator('input[name="acceptTermsAndConditions"]')
      .locator('..') // parent div that handles clicks
      .click({ force: true });
  }

  async clickPayNow() {
    await this.page
      .locator('button[form="amaysim-stripe-payment-element-form"]')
      // Force is needed because the wrapper div can intercept pointer events over the button.
      .click({ force: true });
  }

  

  async verifyCreditCardErrorWithApiCheck() {
    // Verify Stripe payment_methods call fails with 400 before checking UI error
    const paymentMethodsResponse = await this.page.waitForResponse((response) =>
      response.url().includes('https://api.stripe.com/v1/payment_methods'),
    );
    await expect
      .poll(async () => paymentMethodsResponse.status())
      .toBe(400);

    await expect(this.creditCardErrorMessage()).toBeVisible();
  }

  creditCardErrorMessage(): Locator {
    return this.page.getByText(
      'Your attempt to pay via Credit Card has failed',
      { exact: false },
    );
  }
}


