import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { triggerMediaChange } from '../test/matchMedia';
import { renderWithProviders } from '../test/render';
import PageNav from './PageNav';

function renderNav() {
    const user = userEvent.setup();
    renderWithProviders(
        <>
            <PageNav />
            <p>Outside the menu</p>
        </>
    );
    return { user, nav: screen.getByRole('navigation'), menuButton: screen.getByRole('button', { name: 'Menu button' }) };
}

describe('PageNav', () => {
    it('links to every section', () => {
        renderNav();

        expect(screen.getByRole('link', { name: /home/i })).toHaveAttribute('href', '#home');
        expect(screen.getByRole('link', { name: /about me/i })).toHaveAttribute('href', '#about');
        expect(screen.getByRole('link', { name: /projects/i })).toHaveAttribute('href', '#projects');
        expect(screen.getByRole('link', { name: /contact/i })).toHaveAttribute('href', '#contact');
    });

    it('opens and closes the menu with the menu button', async () => {
        const { user, nav, menuButton } = renderNav();
        expect(nav).not.toHaveClass('isOpen');

        await user.click(menuButton);
        expect(nav).toHaveClass('isOpen');
        expect(screen.getByRole('img', { name: 'Menu button' })).toHaveAttribute('src', '/xmark.svg');

        await user.click(menuButton);
        expect(nav).not.toHaveClass('isOpen');
        expect(screen.getByRole('img', { name: 'Menu button' })).toHaveAttribute('src', '/bars.svg');
    });

    it('closes the menu on a click outside it', async () => {
        const { user, nav, menuButton } = renderNav();
        await user.click(menuButton);

        await user.click(screen.getByText('Outside the menu'));

        expect(nav).not.toHaveClass('isOpen');
    });

    it('closes the menu when a nav link is clicked', async () => {
        const { user, nav, menuButton } = renderNav();
        await user.click(menuButton);

        await user.click(screen.getByRole('link', { name: /about me/i }));

        expect(nav).not.toHaveClass('isOpen');
    });

    it('keeps the menu open while using the theme and language controls', async () => {
        const { user, nav, menuButton } = renderNav();
        await user.click(menuButton);

        await user.click(screen.getByRole('button', { name: 'Dark/Light mode' }));
        expect(nav).toHaveClass('isOpen');
        expect(document.documentElement).toHaveClass('dark');

        await user.selectOptions(screen.getByRole('combobox', { name: 'Language' }), 'cs');
        expect(nav).toHaveClass('isOpen');
    });

    it('closes the menu when the screen grows past the mobile breakpoint', async () => {
        const { user, nav, menuButton } = renderNav();
        await user.click(menuButton);

        act(() => triggerMediaChange(false));
        expect(nav).toHaveClass('isOpen');

        act(() => triggerMediaChange(true));
        expect(nav).not.toHaveClass('isOpen');
    });

    it('translates the nav labels when the language changes', async () => {
        const { user } = renderNav();

        await user.selectOptions(screen.getByRole('combobox', { name: 'Language' }), 'cs');

        expect(screen.getByRole('link', { name: /domů/i })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /o mně/i })).toBeInTheDocument();
        expect(screen.getByRole('combobox', { name: 'Vyberte jazyk' })).toHaveValue('cs');
    });
});
