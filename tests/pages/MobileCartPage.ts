import { Page } from '@playwright/test';

export class MobileCartPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async openFromFirstBuyNow() {
    await this.page
      .getByRole('link', { name: /Buy now/i })
      .first()
      .waitFor({ state: 'visible' });
    await this.page.getByRole('link', { name: /Buy now/i }).first().click();

    await this.page.waitForURL(
      'https://www.amaysim.com.au/mobile/cart/7-day-10gb',
    );

    // Wait for an element we actually use on the cart page (new number option)
    // instead of a potentially-missing header or networkidle.
    await this.page.waitForSelector('[data-testid="number-option-1"]', {
      state: 'visible',
      timeout: 30000,
    });
  }

  async chooseNewNumberAndPhysicalSim() {
    const newNumberOption = this.page.locator(
      '[data-testid="number-option-1"]',
    );
    // Force is required because the visible label/span intercepts pointer events.
    await newNumberOption.click({ force: true });

    await this.page
      .locator('input[name="simType"][value="USIM"]')
      .check();
  }

  async proceedToYourDetails() {
    await this.page.getByTestId('product-checkout-button').click();
    await this.page.waitForURL(
      'https://www.amaysim.com.au/mobile/your-details',
    );
  }
}


