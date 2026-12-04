import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import SelectLanguage from './SelectLanguage';

describe('SelectLanguage', () => {
    it('shows one option per supported language under an accessible label', () => {
        render(<SelectLanguage language='en' onChange={() => {}} label='Language' />);

        const select = screen.getByRole('combobox', { name: 'Language' });
        expect(select).toHaveValue('en');
        expect(screen.getAllByRole('option').map((option) => option.textContent)).toEqual(['EN', 'CS']);
    });

    it('reports the chosen language', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        render(<SelectLanguage language='en' onChange={onChange} label='Language' />);

        await user.selectOptions(screen.getByRole('combobox', { name: 'Language' }), 'cs');

        expect(onChange).toHaveBeenCalledExactlyOnceWith('cs');
    });
});
