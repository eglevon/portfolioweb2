import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import useLanguage from '../hooks/useLanguage';
import { LanguageProvider } from './LanguageContext';

function Probe() {
    const { language, setLanguage, t } = useLanguage();
    return (
        <>
            <p data-testid='language'>{language}</p>
            <p data-testid='home'>{t.nav.home}</p>
            <button onClick={() => setLanguage('cs')}>cs</button>
        </>
    );
}

function renderProbe() {
    return render(
        <LanguageProvider>
            <Probe />
        </LanguageProvider>
    );
}

describe('LanguageProvider', () => {
    it('defaults to English and sets the lang attribute', () => {
        renderProbe();

        expect(screen.getByTestId('language')).toHaveTextContent('en');
        expect(screen.getByTestId('home')).toHaveTextContent('Home');
        expect(document.documentElement).toHaveAttribute('lang', 'en');
    });

    it('switches to Czech and saves the choice', async () => {
        const user = userEvent.setup();
        renderProbe();

        await user.click(screen.getByRole('button', { name: 'cs' }));

        expect(screen.getByTestId('language')).toHaveTextContent('cs');
        expect(screen.getByTestId('home')).toHaveTextContent('Domů');
        expect(document.documentElement).toHaveAttribute('lang', 'cs');
        expect(localStorage.getItem('language')).toBe('"cs"');
    });

    it('restores a saved language', () => {
        localStorage.setItem('language', '"cs"');

        renderProbe();

        expect(screen.getByTestId('home')).toHaveTextContent('Domů');
    });

    it('falls back to English when the saved language is not supported', () => {
        localStorage.setItem('language', '"de"');

        renderProbe();

        expect(screen.getByTestId('language')).toHaveTextContent('en');
        expect(document.documentElement).toHaveAttribute('lang', 'en');
    });
});
