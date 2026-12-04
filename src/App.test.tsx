import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
    it('renders the header, every section and the footer', () => {
        const { container } = render(<App />);

        expect(screen.getByRole('banner')).toBeInTheDocument();
        expect(screen.getByRole('contentinfo')).toHaveTextContent(String(new Date().getFullYear()));
        for (const id of ['home', 'about', 'projects', 'contact']) {
            expect(container.querySelector(`section#${id}`), id).toBeInTheDocument();
        }
        expect(screen.getByRole('heading', { level: 1, name: 'EV' })).toBeInTheDocument();
    });

    it('switches the whole page to Czech', async () => {
        const user = userEvent.setup();
        render(<App />);

        await user.selectOptions(screen.getByRole('combobox', { name: 'Language' }), 'cs');

        expect(document.documentElement).toHaveAttribute('lang', 'cs');
        expect(screen.getByRole('heading', { level: 2, name: 'Projekty' })).toBeInTheDocument();
        expect(screen.getByRole('heading', { level: 2, name: 'Kontakt' })).toBeInTheDocument();
        expect(screen.queryByRole('heading', { level: 2, name: 'Projects' })).not.toBeInTheDocument();
    });

    it('remembers the language and theme after a reload', async () => {
        const user = userEvent.setup();
        const { unmount } = render(<App />);
        await user.click(screen.getByRole('button', { name: 'Dark/Light mode' }));
        await user.selectOptions(screen.getByRole('combobox', { name: 'Language' }), 'cs');
        unmount();
        document.documentElement.className = '';

        render(<App />);

        expect(screen.getByRole('heading', { level: 2, name: 'Projekty' })).toBeInTheDocument();
        expect(document.documentElement).toHaveClass('dark');
    });

    it('still loads when saved settings are corrupt', () => {
        localStorage.setItem('language', 'cs'); // not valid JSON
        localStorage.setItem('isDarkMode', '{oops');

        render(<App />);

        expect(screen.getByRole('heading', { level: 2, name: 'Projects' })).toBeInTheDocument();
        expect(document.documentElement).not.toHaveClass('dark');
    });

    it('protects every link that opens in a new tab with rel="noopener noreferrer"', () => {
        const { container } = render(<App />);

        const newTabLinks = container.querySelectorAll('a[target="_blank"]');
        expect(newTabLinks.length).toBeGreaterThan(0);
        newTabLinks.forEach((link) => {
            expect(link, link.getAttribute('href') ?? '').toHaveAttribute('rel', expect.stringContaining('noopener'));
            expect(link, link.getAttribute('href') ?? '').toHaveAttribute('rel', expect.stringContaining('noreferrer'));
        });
    });

    it('gives every image an alt attribute', () => {
        const { container } = render(<App />);

        container.querySelectorAll('img').forEach((img) => {
            expect(img, img.getAttribute('src') ?? '').toHaveAttribute('alt');
        });
    });
});
