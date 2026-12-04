import { useEffect, useState } from 'react';

// Falls back to the initial value when the stored value is missing, is not valid JSON,
// or localStorage cannot be read (e.g. blocked by browser privacy settings).
function readStoredValue<T>(key: string, initialState: T): T {
    try {
        const storedValue = localStorage.getItem(key);
        return storedValue ? (JSON.parse(storedValue) as T) : initialState;
    } catch {
        return initialState;
    }
}

function useLocalStorage<T>(initialState: T, key: string): [T, React.Dispatch<React.SetStateAction<T>>] {
    const [value, setValue] = useState<T>(() => readStoredValue(key, initialState));

    useEffect(
        function () {
            try {
                localStorage.setItem(key, JSON.stringify(value));
            } catch {
                // Storage is full or blocked: keep the value in memory only.
            }
        },
        [value, key]
    );

    return [value, setValue];
}

export default useLocalStorage;
