import { Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/');
  }

  async open7DaySimPlans() {
    await this.page.hover('nav >> text=SIM Plans');
    await this.page.getByRole('link', { name: /7 day sim plans/i }).click();
    await this.page.waitForLoadState('networkidle');
  }
}


