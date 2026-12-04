import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Smooth scrolling sometimes stalls in headless Chrome under load. These tests check where
    // the links lead, not the animation, so jump straight there.
    await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
});

test.describe('desktop navigation', () => {
    test.skip(({ isMobile }) => isMobile, 'Desktop layout only');

    test('shows the nav links without a menu button', async ({ page }) => {
        const nav = page.getByRole('navigation');

        await expect(nav.getByRole('link', { name: 'About Me' })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Menu button' })).toBeHidden();
    });

    for (const [name, id] of [
        ['About Me', 'about'],
        ['Projects', 'projects'],
        ['Contact', 'contact'],
    ]) {
        test(`the "${name}" link scrolls to #${id}`, async ({ page }) => {
            await page.getByRole('navigation').getByRole('link', { name }).click();

            await expect(page).toHaveURL(new RegExp(`#${id}$`));
            await expect(page.locator(`#${id}`)).toBeInViewport();
        });
    }
});

test.describe('mobile menu', () => {
    test.skip(({ isMobile }) => !isMobile, 'Mobile layout only');

    test('hides the nav links until the menu is opened', async ({ page }) => {
        const projectsLink = page.getByRole('navigation').getByRole('link', { name: 'Projects' });
        await expect(projectsLink).toBeHidden();

        await page.getByRole('button', { name: 'Menu button' }).click();

        await expect(projectsLink).toBeVisible();
    });

    test('a nav link closes the menu and scrolls to its section', async ({ page }) => {
        await page.getByRole('button', { name: 'Menu button' }).click();
        const projectsLink = page.getByRole('navigation').getByRole('link', { name: 'Projects' });

        await projectsLink.click();

        await expect(projectsLink).toBeHidden();
        await expect(page).toHaveURL(/#projects$/);
        await expect(page.locator('#projects')).toBeInViewport();
    });

    test('tapping beside the menu closes it', async ({ page }) => {
        await page.getByRole('button', { name: 'Menu button' }).click();
        const projectsLink = page.getByRole('navigation').getByRole('link', { name: 'Projects' });
        await expect(projectsLink).toBeVisible();

        const { width, height } = page.viewportSize()!;
        await page.mouse.click(width - 10, height / 2);

        await expect(projectsLink).toBeHidden();
    });
});

test('remembers dark mode and language after a reload', async ({ page }) => {
    await page.getByRole('button', { name: 'Dark/Light mode' }).click();
    await page.getByRole('combobox', { name: 'Language' }).selectOption('cs');

    await page.reload();

    await expect(page.locator('html')).toHaveClass(/dark/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'cs');
    await expect(page.getByRole('heading', { level: 2, name: 'Projekty' })).toBeVisible();
});
