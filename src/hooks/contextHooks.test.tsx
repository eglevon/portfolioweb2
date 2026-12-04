import { renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import useDarkMode from './useDarkMode';
import useLanguage from './useLanguage';

describe('context hooks outside their providers', () => {
    // React logs the thrown error; keep the test output clean.
    beforeEach(() => {
        vi.spyOn(console, 'error').mockImplementation(() => {});
    });
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('useDarkMode throws without DarkModeProvider', () => {
        expect(() => renderHook(() => useDarkMode())).toThrow('DarkModeContext was used outside of DarkModeProvider');
    });

    it('useLanguage throws without LanguageProvider', () => {
        expect(() => renderHook(() => useLanguage())).toThrow('LanguageContext was used outside of LanguageProvider');
    });
});
