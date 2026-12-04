import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../test/render';
import ContactPage from './ContactPage';

describe('ContactPage', () => {
    it('links to every contact channel', () => {
        renderWithProviders(<ContactPage />);

        expect(screen.getByRole('heading', { level: 2, name: 'Contact' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /email/i })).toHaveAttribute('href', 'mailto:ev@gmail.com');
        expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute('href', 'https://www.linkedin.com/');
        expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('href', 'https://github.com/');
    });

    it('shows the location', () => {
        renderWithProviders(<ContactPage />);

        expect(screen.getByRole('img', { name: 'Location' })).toHaveAttribute('src', '/location.svg');
        expect(screen.getByText('Czech Republic')).toBeInTheDocument();
    });

    it('uses the light icons in dark mode', () => {
        localStorage.setItem('isDarkMode', 'true');
        renderWithProviders(<ContactPage />);

        // The channel icons are decorative (alt=''), so find them through their links.
        const iconIn = (name: RegExp) => screen.getByRole('link', { name }).querySelector('img');
        expect(iconIn(/email/i)).toHaveAttribute('src', '/envelope-icon-light.svg');
        expect(iconIn(/linkedin/i)).toHaveAttribute('src', '/linkedin-light.svg');
        expect(iconIn(/github/i)).toHaveAttribute('src', '/github-light.svg');
        expect(screen.getByRole('img', { name: 'Location' })).toHaveAttribute('src', '/location-light.svg');
    });
});
