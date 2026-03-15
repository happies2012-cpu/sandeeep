import { test, expect } from '@playwright/test';

test.describe('Sandeeep Basic UI Tests', () => {
  test('homepage should load correctly', async ({ page }) => {
    await page.goto('/');
    // Check for "Sandeeep" text
    const title = page.locator('text=Sandeeep').first();
    await expect(title).toBeVisible();
    
    // Check for "Browse Cars" button
    const browseBtn = page.getByRole('link', { name: /browse cars/i }).first();
    await expect(browseBtn).toBeVisible();
  });

  test('login page should load', async ({ page }) => {
    await page.goto('/login');
    await expect(page.getByText(/welcome back/i)).toBeVisible();
    await expect(page.locator('input[type="email"]')).toBeVisible();
  });

  test('register page should load', async ({ page }) => {
    await page.goto('/register');
    await expect(page.getByText(/create an account/i)).toBeVisible();
  });

  test('cars page should load', async ({ page }) => {
    await page.goto('/cars');
    await expect(page.getByText(/available cars/i)).toBeVisible();
  });
});
