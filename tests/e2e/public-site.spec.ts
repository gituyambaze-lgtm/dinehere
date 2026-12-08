import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const SCREENSHOT_DIR = path.resolve(process.cwd(), 'docs/screenshots');

test.beforeAll(() => {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
});

test.describe('DineHere Stage 01 Public Website E2E', () => {
  test('navigates all master routes and handles 404 + unpublished draft safely', async ({ page }) => {
    const routes = [
      { path: '/', heading: /Better dining/i },
      { path: '/discover', heading: /Discover restaurants near you/i },
      { path: '/search?city=Rubavu', heading: /Search Results/i },
      { path: '/restaurants/kigali-garden-kitchen', heading: /Kigali Garden Kitchen/i },
      { path: '/restaurants/kigali-garden-kitchen/branches', heading: /Branch Directory/i },
      { path: '/restaurants/kigali-garden-kitchen/branches/remera', heading: /Branch Directory/i },
      { path: '/business', heading: /Smarter operations/i },
      { path: '/pricing', heading: /Simple per-branch plans/i },
      { path: '/about', heading: /Connecting hospitality with clarity/i },
      { path: '/how-it-works', heading: /Connecting hospitality with clarity/i },
      { path: '/partnerships', heading: /Partner with DineHere/i },
      { path: '/legal', heading: /DineHere Legal Center/i },
      { path: '/legal/cookie-policy', heading: /Cookie Policy/i },
      { path: '/legal/archive/terms-of-service/0.9-preview', heading: /Superseded Preview/i },
    ];

    for (const r of routes) {
      await page.goto(r.path);
      await expect(page.getByRole('heading', { level: 1 })).toContainText(r.heading, {
        timeout: 10000,
      });
      // Verify no horizontal overflow
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflow, `Horizontal overflow detected on ${r.path}`).toBe(false);
    }

    // Invalid restaurant slug shows unavailable state
    await page.goto('/restaurants/nonexistent-restaurant-xyz');
    await expect(page.getByText(/Restaurant profile unavailable/i)).toBeVisible();

    // Draft policy is not served on active route
    await page.goto('/legal/internal-unreleased-draft');
    await expect(page.getByText(/Policy document unavailable/i)).toBeVisible();

    // Unknown route shows accessible 404
    await page.goto('/some-unknown-page-xyz');
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/couldn't find that page/i);
  });

  test('verifies Light and Dark theme parity, persistence, and captures screenshots', async ({
    page,
  }, testInfo) => {
    const projectTag = testInfo.project.name;

    await page.goto('/');
    // Dismiss cookie banner consistently before screenshot comparison
    const rejectBtn = page.getByRole('button', { name: /Reject optional/i });
    if (await rejectBtn.isVisible()) {
      await rejectBtn.click();
    }

    // Light mode assertions & capture
    await page.getByRole('button', { name: /Theme: Light/i }).first().click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    const lightSnapshot = await page.evaluate(() => ({
      h1: document.querySelector('h1')?.textContent?.trim(),
      imgCount: document.querySelectorAll('img').length,
      navLinks: Array.from(document.querySelectorAll('header a')).map((a) => a.textContent?.trim()),
    }));

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, `home-light-${projectTag}.png`),
      fullPage: false,
    });

    // Dark mode assertions & capture
    await page.getByRole('button', { name: /Theme: Dark/i }).first().click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    // Reload to verify persistence without flash
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    const darkSnapshot = await page.evaluate(() => ({
      h1: document.querySelector('h1')?.textContent?.trim(),
      imgCount: document.querySelectorAll('img').length,
      navLinks: Array.from(document.querySelectorAll('header a')).map((a) => a.textContent?.trim()),
    }));

    expect(darkSnapshot).toEqual(lightSnapshot);

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, `home-dark-${projectTag}.png`),
      fullPage: false,
    });

    // Capture Discovery and Legal Center screenshots on desktop
    if (projectTag === 'desktop') {
      await page.goto('/discover');
      await page.getByRole('button', { name: /Theme: Light/i }).first().click();
      await page.waitForSelector('article');
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, 'discover-light-desktop.png'),
      });
      await page.getByRole('button', { name: /Theme: Dark/i }).first().click();
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, 'discover-dark-desktop.png'),
      });

      await page.goto('/legal/cookie-policy');
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, 'legal-cookie-dark-desktop.png'),
      });
    }
  });

  test('validates partnership form and blocks incomplete submission', async ({ page }) => {
    await page.goto('/partnerships');
    await page.getByRole('button', { name: /Submit Partnership Request/i }).click();
    await expect(page.getByText(/Enter your restaurant or business name/i)).toBeVisible();
  });

  test('passes WCAG 2.2 AA automated axe checks across master routes in both themes', async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const routesToAudit = [
      '/',
      '/discover',
      '/search',
      '/restaurants/kigali-garden-kitchen',
      '/restaurants/kigali-garden-kitchen/branches',
      '/business',
      '/pricing',
      '/about',
      '/partnerships',
      '/legal',
      '/legal/cookie-policy',
    ];
    for (const route of routesToAudit) {
      await page.goto(route);
      for (const theme of ['Light', 'Dark'] as const) {
        await page.getByRole('button', { name: new RegExp(`Theme: ${theme}`, 'i') }).first().click();
        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze();
        expect(results.violations, `Axe violations on ${route} (${theme})`).toEqual([]);
      }
    }
  });
});
