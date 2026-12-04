import { expect, test } from '@playwright/test';
import { openWithTheme, themes } from './theme';

// Compares against reference screenshots in visual.spec.ts-snapshots/.
// After an intended design change, refresh them with `npm run test:e2e:update`.
for (const theme of themes) {
    test(`full page looks unchanged in ${theme} mode`, async ({ page }) => {
        await openWithTheme(page, theme);

        // The footer year changes every January, so leave it out of the comparison.
        await expect(page).toHaveScreenshot(`page-${theme}.png`, { fullPage: true, mask: [page.locator('footer p')] });
    });
}

test('open mobile menu looks unchanged', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Mobile layout only');
    await openWithTheme(page, 'light');

    await page.getByRole('button', { name: 'Menu button' }).click();

    await expect(page).toHaveScreenshot('mobile-menu.png');
});
