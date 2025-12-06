const { test, expect } = require('@playwright/test');

test.describe('Adi Tvoje Info Website Tests', () => {
  test('Homepage loads correctly', async ({ page }) => {
    await page.goto('https://adi.tvoje.info');

    // Check title
    await expect(page).toHaveTitle('Naše Rodinné Vzpomínky - Vánoce 2025');

    // Check header
    const header = page.locator('h1');
    await expect(header).toContainText('Naše Rodinné Vzpomínky');

    // Check motto
    const motto = page.locator('.motto');
    await expect(motto).toContainText('Všechno, co je důležité, je neviditelné pro oči');
    await expect(motto).toContainText('Nepropadej panice a odpověď na otázku života je 42');
  });

  test('Photo gallery displays correctly', async ({ page }) => {
    await page.goto('https://adi.tvoje.info');

    // Check gallery items exist
    const galleryItems = page.locator('.gallery-item');
    await expect(galleryItems).toHaveCount(20);

    // Check first photo loads
    const firstImg = galleryItems.first().locator('img');
    await expect(firstImg).toBeVisible();
  });

  test('Lightbox functionality works', async ({ page }) => {
    await page.goto('https://adi.tvoje.info');

    // Click first gallery item
    const firstItem = page.locator('.gallery-item').first();
    await firstItem.click();

    // Check lightbox appears
    const lightbox = page.locator('#lightbox');
    await expect(lightbox).toBeVisible();

    // Check caption
    const caption = page.locator('#lightbox-caption');
    await expect(caption).toContainText('Naše malá rodinka');

    // Close lightbox
    const closeBtn = page.locator('.close');
    await closeBtn.click();
    await expect(lightbox).not.toBeVisible();
  });

  test('Navigation works in lightbox', async ({ page }) => {
    await page.goto('https://adi.tvoje.info');

    // Open first image
    await page.locator('.gallery-item').first().click();

    // Click next
    await page.locator('.nav.next').click();

    // Check different caption
    const caption = page.locator('#lightbox-caption');
    await expect(caption).toContainText('Eliščino první vánoční ráno');

    // Click previous
    await page.locator('.nav.prev').click();
    await expect(caption).toContainText('Naše malá rodinka');
  });

  test('Keyboard navigation works', async ({ page }) => {
    await page.goto('https://adi.tvoje.info');

    // Open first image
    await page.locator('.gallery-item').first().click();

    // Press right arrow
    await page.keyboard.press('ArrowRight');
    const caption = page.locator('#lightbox-caption');
    await expect(caption).toContainText('Eliščino první vánoční ráno');

    // Press left arrow
    await page.keyboard.press('ArrowLeft');
    await expect(caption).toContainText('Naše malá rodinka');

    // Press escape to close
    await page.keyboard.press('Escape');
    await expect(page.locator('#lightbox')).not.toBeVisible();
  });

  test('Images load properly', async ({ page }) => {
    await page.goto('https://adi.tvoje.info');

    // Check all images load without errors
    const images = page.locator('.gallery-item img');
    const count = await images.count();

    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      await expect(img).toBeVisible();
      // Check if image loaded (not broken)
      const src = await img.getAttribute('src');
      const response = await page.request.get(`https://adi.tvoje.info${src}`);
      expect(response.status()).toBe(200);
    }
  });

  test('Responsive design works', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 }); // iPhone size
    await page.goto('https://adi.tvoje.info');

    // Check header is visible
    const header = page.locator('h1');
    await expect(header).toBeVisible();

    // Check gallery wraps properly
    const gallery = page.locator('.gallery');
    await expect(gallery).toBeVisible();
  });
});
