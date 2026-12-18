import { test, expect } from '@playwright/test';

test.describe('The Last Deployment — End-to-End QA', () => {
  test('boot sequence renders lines and reaches 100%, then reveals Initialize Journey', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/');
    await expect(page.getByText('MemoryOS Boot Terminal')).toBeVisible();
    await expect(page.getByTestId('init-journey-btn')).toBeVisible({ timeout: 15_000 });
    await expect(page.getByText('THE LAST DEPLOYMENT')).toBeVisible();
    await page.getByTestId('init-journey-btn').click();
    await expect(page).toHaveURL(/\/seasons$/);
    expect(errors).toEqual([]);
  });

  test('skip intro button jumps directly to season dashboard', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('skip-intro-btn').click();
    await expect(page).toHaveURL(/\/seasons$/);
    await expect(page.getByTestId('season-card-2025')).toBeVisible();
    await expect(page.getByTestId('season-card-2026')).toBeVisible();
    await expect(page.getByTestId('season-card-2027')).toBeVisible();
  });

  test('Season 01 apps, birthday wish, and photo lightbox work cleanly', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.goto('/season/2025');
    await expect(page.getByText('FriendshipOS 1.0')).toBeVisible();
    await expect(page.getByTestId('wish-text-2025')).toBeVisible();

    await page.getByTestId('s1-app-memories').click();
    await page.getByTestId('s1-app-conversations').click();
    await page.getByTestId('s1-app-status').click();
    await expect(page.getByText('Best Friends')).toBeVisible();

    await page.getByTestId('s1-app-photos').click();
    await page.getByTestId('polaroid-0').click();
    await expect(page.getByTestId('gallery-lightbox')).toBeVisible();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('gallery-lightbox')).toBeHidden();

    expect(consoleErrors).toEqual([]);
  });

  test('Season 02 network monitor, memory recovery, and birthday wish work', async ({ page }) => {
    await page.goto('/season/2026');
    await expect(page.getByText('Connection Unstable')).toBeVisible();
    await expect(page.getByText('NODE_A')).toBeVisible();

    await page.getByTestId('s2-tab-recovery').click();
    const restoreBtn = page.getByRole('button', { name: /Restore Snapshot/i }).first();
    await restoreBtn.click();
    await expect(page.getByRole('button', { name: /Memory Restored/i }).first()).toBeVisible();

    await page.getByTestId('s2-tab-conversations').click();
    await page.getByTestId('s2-tab-wish').click();
    await expect(page.getByTestId('wish-text-2026')).toBeVisible();
  });

  test('Season 03 archive metadata and final letter modal work', async ({ page }) => {
    await page.goto('/season/2027');
    await expect(page.getByText('Repository Archived')).toBeVisible();
    await expect(page.getByText('Unchanged')).toBeVisible();

    await page.getByTestId('open-final-letter-btn').click();
    await expect(page.getByTestId('final-letter-modal')).toBeVisible();
    await expect(page.getByTestId('wish-text-2027')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('final-letter-modal')).toBeHidden();
  });

  test('Easter egg unlocks by typing 2025', async ({ page }) => {
    await page.goto('/seasons');
    await page.keyboard.type('2025');
    await expect(page.getByTestId('easter-egg-modal')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('easter-egg-modal')).toBeHidden();
  });

  test('audio toggle handles missing tracks gracefully without errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/season/2025');
    const toggle = page.getByTestId('audio-toggle');
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(errors).toEqual([]);
  });

  test('Final Deployment transitions to celebration and replay works', async ({ page }) => {
    await page.goto('/finale');
    await expect(page.getByTestId('finale-celebration')).toBeVisible({ timeout: 10_000 });
    await expect(page.getByText(/HAPPY BIRTHDAY/i)).toBeVisible();
    await page.getByTestId('replay-journey-btn').click();
    await expect(page).toHaveURL(/\/$/);
  });

  test('Direct route refresh succeeds without 404 or horizontal overflow', async ({ page }) => {
    for (const route of ['/seasons', '/season/2025', '/season/2026', '/season/2027', '/finale']) {
      await page.goto(route);
      await page.reload();
      await expect(page.locator('#root')).not.toBeEmpty();
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 2,
      );
      expect(hasOverflow, `Horizontal overflow detected on ${route}`).toBe(false);
    }
  });

  test('respects prefers-reduced-motion cleanly', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.getByTestId('init-journey-btn')).toBeVisible({ timeout: 3000 });
    await context.close();
  });

  test('loads cleanly under throttled slow network conditions', async ({ page }) => {
    const client = await page.context().newCDPSession(page).catch(() => null);
    if (client) {
      await client.send('Network.enable');
      await client.send('Network.emulateNetworkConditions', {
        offline: false,
        downloadThroughput: 500 * 1024 / 8,
        uploadThroughput: 250 * 1024 / 8,
        latency: 300,
      });
    }
    await page.goto('/seasons', { timeout: 25_000 });
    await expect(page.getByTestId('season-card-2025')).toBeVisible({ timeout: 20_000 });
  });
});
