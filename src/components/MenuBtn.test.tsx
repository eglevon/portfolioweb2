import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../test/render';
import MenuBtn from './MenuBtn';

describe('MenuBtn', () => {
    it.each([
        { isOpen: false, isDarkMode: false, icon: '/bars.svg' },
        { isOpen: true, isDarkMode: false, icon: '/xmark.svg' },
        { isOpen: false, isDarkMode: true, icon: '/bars-light.svg' },
        { isOpen: true, isDarkMode: true, icon: '/xmark-light.svg' },
    ])('shows $icon when isOpen=$isOpen and isDarkMode=$isDarkMode', ({ isOpen, isDarkMode, icon }) => {
        renderWithProviders(<MenuBtn onClick={() => {}} isOpen={isOpen} isDarkMode={isDarkMode} />);

        expect(screen.getByRole('img', { name: 'Menu button' })).toHaveAttribute('src', icon);
    });

    it('calls onClick when pressed', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();
        renderWithProviders(<MenuBtn onClick={onClick} isOpen={false} isDarkMode={false} />);

        await user.click(screen.getByRole('button', { name: 'Menu button' }));

        expect(onClick).toHaveBeenCalledOnce();
    });
});
