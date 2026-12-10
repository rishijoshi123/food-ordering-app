/**
 * Tiny synchronous key/value store.
 * Uses localStorage on the web and falls back to memory elsewhere
 * (native, or during static rendering where `window` does not exist).
 */
const memory = new Map<string, string>();

const hasLocalStorage = () => {
    try {
        return typeof window !== "undefined" && !!window.localStorage;
    } catch {
        return false;
    }
};

export const storage = {
    getItem(key: string): string | null {
        if (hasLocalStorage()) return window.localStorage.getItem(key);
        return memory.get(key) ?? null;
    },
    setItem(key: string, value: string) {
        if (hasLocalStorage()) window.localStorage.setItem(key, value);
        else memory.set(key, value);
    },
    removeItem(key: string) {
        if (hasLocalStorage()) window.localStorage.removeItem(key);
        else memory.delete(key);
    },
};

export const readJSON = <T,>(key: string, fallback: T): T => {
    const raw = storage.getItem(key);
    if (!raw) return fallback;
    try {
        return JSON.parse(raw) as T;
    } catch {
        return fallback;
    }
};

export const writeJSON = (key: string, value: unknown) =>
    storage.setItem(key, JSON.stringify(value));
