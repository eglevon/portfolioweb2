import { render, type RenderOptions } from '@testing-library/react';
import type { ReactElement, ReactNode } from 'react';
import { DarkModeProvider } from '../contexts/DarkModeContext';
import { LanguageProvider } from '../contexts/LanguageContext';

// Renders UI inside the same providers App uses.
export function renderWithProviders(ui: ReactElement, options?: Omit<RenderOptions, 'wrapper'>) {
    const wrapper = ({ children }: { children: ReactNode }) => (
        <DarkModeProvider>
            <LanguageProvider>{children}</LanguageProvider>
        </DarkModeProvider>
    );

    return render(ui, { wrapper, ...options });
}
