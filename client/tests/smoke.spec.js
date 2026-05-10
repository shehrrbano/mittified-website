import { test, expect } from '@playwright/test';

test.describe('Mittified Smoke Tests', () => {
  const consoleErrors = [];

  test.beforeEach(({ page }) => {
    page.on('console', msg => {
      console.log(`BROWSER CONSOLE [${msg.type()}]: ${msg.text()}`);
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    page.on('pageerror', err => {
      console.log(`BROWSER UNCAUGHT ERROR: ${err.message}`);
      consoleErrors.push(err.message);
    });
  });

  test('home page loads and has no console errors', async ({ page }) => {
    await page.goto('http://localhost:5173/');
    
    // Check for title
    await expect(page).toHaveTitle(/Mittified/);
    
    // Verify hero section exists
    const hero = page.locator('.hero');
    await expect(hero).toBeVisible();

    // Verify no console errors
    expect(consoleErrors).toEqual([]);
  });

  test('admin login and dashboard', async ({ page }) => {
    await page.goto('http://localhost:5173/admin/login');
    
    // Fill credentials
    await page.getByLabel('Email').fill('admin@mittified.com');
    await page.getByLabel('Password').fill('admin123');
    
    // Submit
    await page.getByRole('button', { name: /Enter Admin/i }).click();
    
    // Should redirect to dashboard
    await expect(page).toHaveURL(/.*admin/);
    
    // Dashboard should show metrics
    const dashboardTitle = page.getByRole('heading', { name: /Dashboard/i });
    await expect(dashboardTitle).toBeVisible();

    const viewsKpi = page.locator('.kpi-card >> text=Total Views');
    await expect(viewsKpi).toBeVisible();
    
    // Verify no console errors after login
    expect(consoleErrors).toEqual([]);
  });
});
