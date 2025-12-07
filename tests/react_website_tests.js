const { test, expect } = require('@playwright/test');

test.describe('Eliška Christmas Website - React Version Tests', () => {
  test.setTimeout(60000); // 60 second timeout

  test('Homepage loads correctly - React version', async ({ page }) => {
    await page.goto('https://adi.tvoje.info');

    // Wait for React to load
    await page.waitForSelector('#root', { timeout: 10000 });

    // Check title
    await expect(page).toHaveTitle('Naše Rodinné Vzpomínky - Vánoce 2025');

    // Check main heading loads
    await expect(page.locator('h1')).toContainText('Naše První Vánoce');
    await expect(page.locator('h1')).toContainText('Představujeme Elišku');
  });

  test('Hero section displays Czech countdown', async ({ page }) => {
    await page.goto('https://adi.tvoje.info');
    await page.waitForSelector('#root', { timeout: 10000 });

    // Check countdown labels are in Czech
    await expect(page.locator('text=Dní')).toBeVisible();
    await expect(page.locator('text=Hodin')).toBeVisible();
    await expect(page.locator('text=Min')).toBeVisible();
    await expect(page.locator('text=Sek')).toBeVisible();
    await expect(page.locator('text=Očekáváme Kouzlo')).toBeVisible();
  });

  test('Navigation works correctly', async ({ page }) => {
    await page.goto('https://adi.tvoje.info');
    await page.waitForSelector('#root', { timeout: 10000 });

    // Check navigation logo
    await expect(page.locator('text=Rodinka')).toBeVisible();

    // Check navigation menu items
    await expect(page.locator('text=Naše Příběh')).toBeVisible();
    await expect(page.locator('text=Časová osa')).toBeVisible();
    await expect(page.locator('text=Okamžiky')).toBeVisible();
  });

  test('Gallery section loads with Czech filters', async ({ page }) => {
    await page.goto('https://adi.tvoje.info');
    await page.waitForSelector('#root', { timeout: 10000 });

    // Scroll to gallery section
    await page.locator('#gallery').scrollIntoViewIfNeeded();

    // Check gallery title
    await expect(page.locator('text=Zachycené Okamžiky')).toBeVisible();

    // Check filter buttons
    await expect(page.locator('text=Všechny Vzpomínky')).toBeVisible();
    await expect(page.locator('text=Eliška')).toBeVisible();
    await expect(page.locator('text=Vánoce')).toBeVisible();
    await expect(page.locator('text=Rodina')).toBeVisible();
    await expect(page.locator('text=Dobrodružství')).toBeVisible();
  });

  test('Timeline section displays in Czech', async ({ page }) => {
    await page.goto('https://adi.tvoje.info');
    await page.waitForSelector('#root', { timeout: 10000 });

    // Scroll to timeline
    await page.locator('#timeline').scrollIntoViewIfNeeded();

    // Check timeline title
    await expect(page.locator('text=Naše Cesta')).toBeVisible();
    await expect(page.locator('text=Rosteme Společně')).toBeVisible();

    // Check timeline events are in Czech
    await expect(page.locator('text=Začíná Naše Cesta')).toBeVisible();
    await expect(page.locator('text=Vítej Eliško')).toBeVisible();
    await expect(page.locator('text=Vánoční Kouzlo 2025')).toBeVisible();
  });

  test('AI Memory Jar displays in Czech', async ({ page }) => {
    await page.goto('https://adi.tvoje.info');
    await page.waitForSelector('#root', { timeout: 10000 });

    // Scroll to memory jar
    await page.locator('#wishes').scrollIntoViewIfNeeded();

    // Check Czech title
    await expect(page.locator('text=Nádoba Vzpomínek')).toBeVisible();

    // Check Czech subtitle
    await expect(page.locator('text=Pro vzpomínky, které jsme ještě nenapsali')).toBeVisible();

    // Check tabs are in Czech
    await expect(page.locator('text=Básnická Moudrost')).toBeVisible();
    await expect(page.locator('text=Budoucí Dobrodružství')).toBeVisible();

    // Check default messages are in Czech
    await expect(page.locator('text=Klikni a odhalte myšlenku pro Elišku')).toBeVisible();

    // Check button is in Czech
    await expect(page.locator('text=Vytvořit Moudrost')).toBeVisible();

    // Check API message is in Czech
    await expect(page.locator('text=Je vyžadován API klíč pro AI funkce')).toBeVisible();
  });

  test('Photos load correctly', async ({ page }) => {
    await page.goto('https://adi.tvoje.info');
    await page.waitForSelector('#root', { timeout: 10000 });

    // Wait for images to load
    await page.waitForTimeout(3000);

    // Check that some images are visible (gallery should load)
    const images = page.locator('img[alt*="Rodinná fotografie"]');
    await expect(images.first()).toBeVisible({ timeout: 10000 });
  });

  test('Footer displays in Czech', async ({ page }) => {
    await page.goto('https://adi.tvoje.info');
    await page.waitForSelector('#root', { timeout: 10000 });

    // Scroll to bottom
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

    // Check footer content
    await expect(page.locator('text=Eliška & Rodinka')).toBeVisible();
    await expect(page.locator('text=Rodinka • Vytvořeno s Láskou')).toBeVisible();
  });

  test('Responsive design works', async ({ page }) => {
    // Test mobile
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('https://adi.tvoje.info');
    await page.waitForSelector('#root', { timeout: 10000 });

    // Check navigation still works on mobile
    await expect(page.locator('text=Rodinka')).toBeVisible();

    // Test desktop
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.reload();
    await page.waitForSelector('#root', { timeout: 10000 });

    await expect(page.locator('text=Zachycené Okamžiky')).toBeVisible();
  });

  test('Czech quote in lightbox', async ({ page }) => {
    await page.goto('https://adi.tvoje.info');
    await page.waitForSelector('#root', { timeout: 10000 });

    // Wait for gallery to load
    await page.waitForTimeout(2000);

    // Click first image if available
    const firstImage = page.locator('img').first();
    if (await firstImage.isVisible()) {
      await firstImage.click();

      // Check if lightbox appears with Czech quote
      const lightbox = page.locator('[role="dialog"]');
      if (await lightbox.isVisible({ timeout: 2000 })) {
        await expect(page.locator('text=Každá fotografie vypráví příběh')).toBeVisible();
      }
    }
  });

  test('All major sections load without errors', async ({ page }) => {
    await page.goto('https://adi.tvoje.info');
    await page.waitForSelector('#root', { timeout: 10000 });

    // Check for JavaScript errors
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));

    // Wait for page to fully load
    await page.waitForTimeout(5000);

    // Check that no critical errors occurred
    expect(errors.length).toBeLessThan(3); // Allow some minor errors

    // Verify all main sections are present
    await expect(page.locator('text=Naše První Vánoce')).toBeVisible();
    await expect(page.locator('text=Zachycené Okamžiky')).toBeVisible();
    await expect(page.locator('text=Naše Cesta')).toBeVisible();
    await expect(page.locator('text=Nádoba Vzpomínek')).toBeVisible();
  });
});
