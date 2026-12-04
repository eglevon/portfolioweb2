import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../test/render';
import ToggleDarkMode from './ToggleDarkMode';

describe('ToggleDarkMode', () => {
    it.each([
        [false, '/moon.svg'],
        [true, '/sun.svg'],
    ])('shows the right icon when isDarkMode is %s', (isDarkMode, icon) => {
        renderWithProviders(<ToggleDarkMode onClick={() => {}} isDarkMode={isDarkMode} />);

        expect(screen.getByRole('img', { name: 'Dark/Light mode' })).toHaveAttribute('src', icon);
    });

    it('calls onClick when pressed', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();
        renderWithProviders(<ToggleDarkMode onClick={onClick} isDarkMode={false} />);

        await user.click(screen.getByRole('button', { name: 'Dark/Light mode' }));

        expect(onClick).toHaveBeenCalledOnce();
    });
});
