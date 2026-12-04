import { describe, expect, it } from 'vitest';
import { isLanguage, languages } from './languages';

describe('isLanguage', () => {
    it.each(languages)('accepts the supported language "%s"', (code) => {
        expect(isLanguage(code)).toBe(true);
    });

    it.each(['de', '', 'EN', 'Cs', ' en'])('rejects the string %j', (value) => {
        expect(isLanguage(value)).toBe(false);
    });

    it.each([null, undefined, 0, true, {}, ['en']])('rejects the non-string value %j', (value) => {
        expect(isLanguage(value)).toBe(false);
    });
});
