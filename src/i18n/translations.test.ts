import { describe, expect, it } from 'vitest';
import { languages, translations } from '.';

// Flattens a translation object into [path, value] pairs, e.g. ['nav.home', 'Home'].
function leaves(value: unknown, path = ''): [string, unknown][] {
    if (value !== null && typeof value === 'object') {
        return Object.entries(value).flatMap(([key, child]) => leaves(child, path ? `${path}.${key}` : key));
    }
    return [[path, value]];
}

describe('translations', () => {
    it('has an entry for every supported language', () => {
        expect(Object.keys(translations).sort()).toEqual([...languages].sort());
    });

    it('uses the same keys in every language', () => {
        const [reference, ...others] = languages;
        const referenceKeys = leaves(translations[reference]).map(([path]) => path);

        for (const language of others) {
            expect(leaves(translations[language]).map(([path]) => path), language).toEqual(referenceKeys);
        }
    });

    it.each(languages)('has no empty or non-string values in "%s"', (language) => {
        for (const [path, value] of leaves(translations[language])) {
            expect(typeof value, `${language}.${path}`).toBe('string');
            expect((value as string).trim(), `${language}.${path}`).not.toBe('');
        }
    });

    it('translates the navigation labels', () => {
        expect(translations.cs.nav).not.toEqual(translations.en.nav);
    });
});
