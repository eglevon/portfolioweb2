import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { openWithTheme, themes } from './theme';

for (const theme of themes) {
    test(`has no detectable accessibility problems in ${theme} mode`, async ({ page }) => {
        await openWithTheme(page, theme);

        const { violations } = await new AxeBuilder({ page }).analyze();

        // Summarise each problem so a failure says what is wrong and where.
        const summary = violations.map(({ id, impact, help, nodes }) => ({ id, impact, help, elements: nodes.map((node) => node.target.join(' ')) }));
        expect(summary).toEqual([]);
    });
}

test.describe('tablet width, where the nav labels are visually hidden', () => {
    test.skip(({ isMobile }) => isMobile, 'Runs once, in the desktop project');
    test.use({ viewport: { width: 768, height: 1024 } });

    test('nav links keep their names and the page has no detectable accessibility problems', async ({ page }) => {
        await openWithTheme(page, 'light');

        const nav = page.getByRole('navigation');
        for (const name of ['About Me', 'Projects', 'Contact']) {
            await expect(nav.getByRole('link', { name, exact: true })).toBeVisible();
        }

        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations.map(({ id, help }) => ({ id, help }))).toEqual([]);
    });
});
