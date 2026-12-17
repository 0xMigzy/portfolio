import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function checkPage(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(violations.map(v => [v.id, v.nodes.map(n => [n.target, n.failureSummary])])).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
}

test('keyboard navigation, experience disclosure and persistent contrast', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByText('Skip to content')).toBeFocused();
  await page.keyboard.press('Enter');
  await checkPage(page);
  await page.locator('summary').focus();
  await page.keyboard.press('Space');
  await expect(page.getByText(/I own each ticket/)).toBeVisible();
  await page.getByRole('button', { name: 'Toggle colour theme' }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'light');
  await checkPage(page);
  await page.getByRole('link', { name: 'View my work' }).click();
  await expect(page.getByRole('heading', { name: 'Selected projects' })).toBeInViewport();
  await page.getByRole('link', { name: 'PerpGuard case study' }).click();
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'light');
  await checkPage(page);
});

test('distinguishes About and Contact when both anchors reach the end', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1050 });
  await page.goto('/#about');
  const nav = page.getByRole('navigation');
  await expect(nav.getByText('About')).toHaveAttribute('aria-current', 'location');
  await nav.getByText('Contact').click();
  await expect(nav.getByText('Contact')).toHaveAttribute('aria-current', 'location');
  await expect(page.getByRole('heading', { name: /Let’s build/ })).toBeInViewport();
});

test('mobile menu closes on Escape and on navigation', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await page.goto('/');
  const open = page.getByRole('button', { name: 'Open navigation' });
  await open.click();
  await page.keyboard.press('Escape');
  await expect(open).toBeFocused();
  await open.click();
  await page.getByRole('navigation').getByText('Contact').click();
  await expect(page.getByRole('navigation')).toBeHidden();
  await expect(page.getByRole('link', { name: /@live.com/ })).toBeInViewport();
  await checkPage(page);
});

for (const slug of ['perpguard', 'fundflow', 'oracle-lab', 'autostack']) {
  test(`${slug}: direct loading, keyboard screenshot review and return to projects`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/projects/${slug}`);
    await checkPage(page);
    await page.getByRole('button', { name: 'Enlarge screenshot' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const screenshot = dialog.getByRole('img');
    const first = await screenshot.getAttribute('src');
    await page.keyboard.press('ArrowRight');
    await expect(screenshot).not.toHaveAttribute('src', first!);
    await expect.poll(() => screenshot.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(page.getByRole('button', { name: 'Enlarge screenshot' })).toBeFocused();
    await page.getByRole('link', { name: 'Selected projects' }).click();
    await expect(page.getByRole('heading', { name: 'Selected projects' })).toBeInViewport();
  });
}

test('unknown project has a real 404 and a working recovery link', async ({ page }) => {
  const response = await page.goto('/projects/unknown');
  expect(response?.status()).toBe(404);
  await page.getByRole('link', { name: 'Back home' }).click();
  await expect(page.getByRole('heading', { name: /Maxwell Igbokwe/ })).toBeVisible();
});
