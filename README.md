## playwright-amaysim-demo
Playwright automation demo - verification of failed credit card payment error message.

### How to install

From the project root:

```bash
npm install
# or, for reproducible installs if package-lock.json is committed
npm ci
```

### How to run the tests

Run the full Playwright test suite:

```bash
npx playwright test
```

Run just the payment flow test:

```bash
npx playwright test tests/paymentPage.spec.ts --config=playwright.config.ts
```

### How to run in headed / UI mode for debugging

Run the payment test in headed mode:

```bash
npx playwright test tests/paymentPage.spec.ts --config=playwright.config.ts --headed
```

Open the Playwright Test UI:

```bash
npx playwright test --config=playwright.config.ts --ui
```
