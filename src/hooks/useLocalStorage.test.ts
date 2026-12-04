import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import useLocalStorage from './useLocalStorage';

describe('useLocalStorage', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('returns the initial value and saves it when the key is not stored', () => {
        const { result } = renderHook(() => useLocalStorage('fallback', 'key'));

        expect(result.current[0]).toBe('fallback');
        expect(localStorage.getItem('key')).toBe('"fallback"');
    });

    it('reads a value that is already stored as JSON', () => {
        localStorage.setItem('key', JSON.stringify({ count: 3 }));

        const { result } = renderHook(() => useLocalStorage({ count: 0 }, 'key'));

        expect(result.current[0]).toEqual({ count: 3 });
    });

    it('reads a stored false instead of falling back to the initial value', () => {
        localStorage.setItem('key', 'false');

        const { result } = renderHook(() => useLocalStorage(true, 'key'));

        expect(result.current[0]).toBe(false);
    });

    it('saves new values', () => {
        const { result } = renderHook(() => useLocalStorage('a', 'key'));

        act(() => result.current[1]('b'));

        expect(result.current[0]).toBe('b');
        expect(localStorage.getItem('key')).toBe('"b"');
    });

    it('supports update functions', () => {
        const { result } = renderHook(() => useLocalStorage(1, 'key'));

        act(() => result.current[1]((n) => n + 1));
        act(() => result.current[1]((n) => n + 1));

        expect(result.current[0]).toBe(3);
        expect(localStorage.getItem('key')).toBe('3');
    });

    it('falls back to the initial value when the stored value is not valid JSON', () => {
        localStorage.setItem('key', 'en'); // e.g. written raw by an older version of the site

        const { result } = renderHook(() => useLocalStorage('fallback', 'key'));

        expect(result.current[0]).toBe('fallback');
        expect(localStorage.getItem('key')).toBe('"fallback"');
    });

    it('falls back to the initial value when localStorage cannot be read', () => {
        vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
            throw new DOMException('Access denied', 'SecurityError');
        });

        const { result } = renderHook(() => useLocalStorage('fallback', 'key'));

        expect(result.current[0]).toBe('fallback');
    });

    it('keeps working in memory when localStorage cannot be written', () => {
        vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
            throw new DOMException('Quota exceeded', 'QuotaExceededError');
        });

        const { result } = renderHook(() => useLocalStorage('a', 'key'));
        act(() => result.current[1]('b'));

        expect(result.current[0]).toBe('b');
    });
});
