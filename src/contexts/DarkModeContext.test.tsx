import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import useDarkMode from '../hooks/useDarkMode';
import { DarkModeProvider } from './DarkModeContext';

function Probe() {
    const { isDarkMode, toggleDarkMode } = useDarkMode();
    return <button onClick={toggleDarkMode}>{isDarkMode ? 'dark' : 'light'}</button>;
}

function renderProbe() {
    return render(
        <DarkModeProvider>
            <Probe />
        </DarkModeProvider>
    );
}

describe('DarkModeProvider', () => {
    it('starts in light mode', () => {
        renderProbe();

        expect(screen.getByRole('button')).toHaveTextContent('light');
        expect(document.documentElement).not.toHaveClass('dark');
    });

    it('toggles the dark class on <html> and saves the choice', async () => {
        const user = userEvent.setup();
        renderProbe();

        await user.click(screen.getByRole('button'));
        expect(screen.getByRole('button')).toHaveTextContent('dark');
        expect(document.documentElement).toHaveClass('dark');
        expect(localStorage.getItem('isDarkMode')).toBe('true');

        await user.click(screen.getByRole('button'));
        expect(screen.getByRole('button')).toHaveTextContent('light');
        expect(document.documentElement).not.toHaveClass('dark');
        expect(localStorage.getItem('isDarkMode')).toBe('false');
    });

    it('restores a saved dark mode choice', () => {
        localStorage.setItem('isDarkMode', 'true');

        renderProbe();

        expect(screen.getByRole('button')).toHaveTextContent('dark');
        expect(document.documentElement).toHaveClass('dark');
    });
});
