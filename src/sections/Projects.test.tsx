import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../test/render';
import Projects from './Projects';

describe('Projects', () => {
    it('lists each project with its title, preview link, tech and repo link', () => {
        renderWithProviders(<Projects />);

        expect(screen.getByRole('heading', { level: 2, name: 'Projects' })).toBeInTheDocument();

        const quiz = screen.getByRole('heading', { level: 3, name: 'Quiz' }).closest('li')!;
        expect(within(quiz).getByRole('link', { name: 'Quiz' })).toHaveAttribute('href', 'https://vercel.com/');
        expect(within(quiz).getByRole('link', { name: /github repository/i })).toHaveAttribute('href', 'https://github.com/');
        expect(within(quiz).getByText('TypeScript')).toBeInTheDocument();

        const popcorns = screen.getByRole('heading', { level: 3, name: 'Popcorns' }).closest('li')!;
        expect(within(popcorns).getByRole('link', { name: 'Popcorns' })).toHaveAttribute('href', 'https://netlify.com/');
        expect(within(popcorns).getByText('CSS Modules')).toBeInTheDocument();
    });

    it('opens project links in a new tab', () => {
        renderWithProviders(<Projects />);

        for (const link of screen.getAllByRole('link')) {
            expect(link).toHaveAttribute('target', '_blank');
        }
    });

    it('uses the light arrow icon in dark mode', () => {
        localStorage.setItem('isDarkMode', 'true');
        const { container } = renderWithProviders(<Projects />);

        const arrows = container.querySelectorAll('img[src^="/arrow-right"]');
        expect(arrows).toHaveLength(2);
        arrows.forEach((arrow) => expect(arrow).toHaveAttribute('src', '/arrow-right-light.svg'));
    });
});
