type Listener = (event: MediaQueryListEvent) => void;

const listeners = new Set<Listener>();

// jsdom has no window.matchMedia, so install a minimal stand-in that tests can drive.
export function installMatchMedia() {
    window.matchMedia = (query: string) =>
        ({
            matches: false,
            media: query,
            onchange: null,
            addEventListener: (_type: string, listener: Listener) => {
                listeners.add(listener);
            },
            removeEventListener: (_type: string, listener: Listener) => {
                listeners.delete(listener);
            },
            addListener: (listener: Listener) => {
                listeners.add(listener);
            },
            removeListener: (listener: Listener) => {
                listeners.delete(listener);
            },
            dispatchEvent: () => false,
        }) as unknown as MediaQueryList;
}

export function triggerMediaChange(matches: boolean) {
    listeners.forEach((listener) => listener({ matches } as MediaQueryListEvent));
}
