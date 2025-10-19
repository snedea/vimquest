import { test, expect } from '@playwright/test';

test.describe('VimQuest Basic Flow', () => {
  test('home page loads correctly', async ({ page }) => {
    await page.goto('/');

    // Check title
    await expect(page.locator('h1')).toContainText('VimQuest');

    // Check start button exists
    await expect(page.locator('button:has-text("Start Learning")')).toBeVisible();
  });

  test('can navigate to level select', async ({ page }) => {
    await page.goto('/');

    // Click level select button
    await page.click('button:has-text("Select Level")');

    // Verify we're on the level select page
    await expect(page.locator('h1:has-text("Select a Level")')).toBeVisible();
  });

  test('can start first level', async ({ page }) => {
    await page.goto('/');

    // Click start button
    await page.click('button:has-text("Start Learning")');

    // Verify we're on game page
    await expect(page.locator('h1:has-text("Level 1")')).toBeVisible();

    // Check for editor
    await expect(page.locator('.vim-editor')).toBeVisible();
  });

  test('displays level information correctly', async ({ page }) => {
    await page.goto('/game/1');

    // Check level title and description
    await expect(page.locator('h1')).toContainText('Level 1');
    await expect(page.locator('p')).toContainText('Learn the basic movement keys');

    // Check hints are visible
    await expect(page.locator('text=Hints')).toBeVisible();

    // Check status bar exists
    await expect(page.locator('.status-bar')).toBeVisible();
  });
});
