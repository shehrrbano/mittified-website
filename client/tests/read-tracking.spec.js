import { test, expect } from '@playwright/test';

test.describe('Read Tracking Tests', () => {
  test('article page tracks progress and logs to analytics', async ({ page }) => {
    page.on('console', msg => console.log(`BROWSER CONSOLE [${msg.type()}]: ${msg.text()}`));
    page.on('pageerror', err => console.log(`BROWSER UNCAUGHT ERROR: ${err.message}`));

    // 1. Intercept analytics call
    let analyticsCalled = false;
    page.route('**/api/analytics/*/complete', (route) => {
      analyticsCalled = true;
      route.fulfill({ status: 201 });
    });

    // 2. Go to an article
    await page.addInitScript(() => {
      window.localStorage.setItem('mittified-fast-test', 'true');
    });
    await page.goto('http://localhost:5173/');
    await page.locator('.drop-card').first().click();
    await expect(page).toHaveURL(/.*article/);

    // 3. Verify progress bar exists
    const progressBar = page.locator('.progress-bar');
    await expect(progressBar).toBeVisible();

    // 4. Wait for progress to reach threshold (simulating reading)
    // We expect it to reach 80% (progress bar)
    // We'll wait a bit longer to ensure the interval has triggered
    await page.waitForTimeout(5000); 

    // 5. Verify analytics call was made
    expect(analyticsCalled).toBe(true);
  });
});
