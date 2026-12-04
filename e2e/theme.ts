import type { Page } from '@playwright/test';

export const themes = ['light', 'dark'] as const;

export type Theme = (typeof themes)[number];

// Opens the page with the theme already saved, the same way a returning visitor would see it.
export async function openWithTheme(page: Page, theme: Theme) {
    await page.addInitScript((isDark) => localStorage.setItem('isDarkMode', JSON.stringify(isDark)), theme === 'dark');
    await page.goto('/');
    // The Roboto web fonts come from Google Fonts and change the page height once loaded,
    // so wait for them before measuring or taking screenshots.
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => document.fonts.ready);
}
