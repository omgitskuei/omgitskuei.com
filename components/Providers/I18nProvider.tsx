'use client'

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from 'react'

import enUS from '@/public/i18n/i18n-en-US.json'

const LOCALSTORAGE_LANG_KEY = 'prefLang';
const DEFAULT_LANG: Lang = 'en-US';
const FETCH_TIMEOUT_MS = 5_000;

// Only languages that were actually used get fetched, so that each is fetched once
const LANG_CACHE = new Map<Lang, Translations>([['en-US', enUS]]);

const isLang = (value: unknown): value is Lang => SUPPORTED_LANGS.includes(value as Lang);

/**
 * Returns the saved language, or "en-US" if nothing valid is saved
 * or localStorage can't be accessed (blocked, private mode, etc).
 */
function readStoredLang(): Lang {
    try {
        const stored = window.localStorage.getItem(LOCALSTORAGE_LANG_KEY);
        if (isLang(stored)) {
            return stored;
        } else {
            return DEFAULT_LANG;
        }
    } catch {
        return DEFAULT_LANG;
    }
}

/**
 * Loads /public/i18n/i18n-<lang>.json. Resolves to null on failure or abort.
 */
async function loadTranslations(lang: Lang, signal: AbortSignal): Promise<Translations | null> {
    // Return cached if already loaded
    const cached = LANG_CACHE.get(lang);
    if (cached) {
        return cached;
    }

    const controller = new AbortController();
    const timeoutSignal = AbortSignal.timeout(FETCH_TIMEOUT_MS);

    // Abort the fetch if either signal aborts
    const onAbort = () => controller.abort(signal?.reason);
    const onTimeout = () => controller.abort(timeoutSignal.reason);

    // AbortSignal.timeout() is not supported in Safari, so we need to listen for the timeout signal and abort manually
    signal?.addEventListener("abort", onAbort, { once: true });
    timeoutSignal.addEventListener("abort", onTimeout, { once: true });

    // Fetch the JSON file for the requested language
    try {
        const response = await fetch(`/i18n/i18n-${lang}.json`, {
            signal: controller.signal,
        });
        if (!response.ok) return null;

        // Parse the JSON and cache it
        const data = (await response.json()) as Translations;
        LANG_CACHE.set(lang, data);

        return data;
    } catch {
        return null;
    } finally {
        // Clean up event listeners to avoid memory leaks
        signal?.removeEventListener("abort", onAbort);
        timeoutSignal.removeEventListener("abort", onTimeout);
    }
}

type I18nContextValue = {
    i18n: Translations,
    lang: Lang,
    setLang: (lang: Lang, persist?: boolean) => void,
}

const I18nContext = createContext<I18nContextValue | null>(null);

// Type-only import: gives i18n.<key> autocomplete without bundling the JSON.
// Needs "resolveJsonModule": true in tsconfig. Adjust the path to where this file lives.
export type Translations = typeof enUS;

export const SUPPORTED_LANGS = ['en-US', 'zh-Hant', 'zh-Hans'] as const;

export type Lang = (typeof SUPPORTED_LANGS)[number];

export const I18nProvider = ({ children }: { children: ReactNode }) => {

    // null until localStorage has been read, so we never fetch a JSON we'll immediately replace
    const [lang, setLangState] = useState<Lang | null>(null);
    // Render English until the language JSON arrives
    const [i18n, setI18n] = useState<Translations>(enUS);

    useEffect(() => {
        setLangState(readStoredLang());
    }, []);

    useEffect(() => {
        if (lang === null) return;

        const controller = new AbortController();

        (async () => {
            let loaded = await loadTranslations(lang, controller.signal);

            // Fall back to en-US if this language's JSON failed to load
            if (!loaded && lang !== DEFAULT_LANG) {
                loaded = await loadTranslations(DEFAULT_LANG, controller.signal);
            }

            if (loaded && !controller.signal.aborted) {
                setI18n(loaded);
                document.documentElement.lang = lang;
            }
        })();

        // Switching language quickly cancels the stale request
        return () => controller.abort();
    }, [lang]);

    /**
     * @param next
     * @param persist false = preview only, nothing written to localStorage
     */
    const setLang = useCallback((next: Lang, persist: boolean = true) => {
        setLangState(next);
        if (!persist) {
            return;
        }

        try {
            window.localStorage.setItem(LOCALSTORAGE_LANG_KEY, next);
        } catch {
            // Storage unavailable: the choice still applies for this session
        }
    }, []);

    const value = useMemo(
        () => ({ i18n, lang: lang ?? DEFAULT_LANG, setLang }),
        [i18n, lang, setLang],
    );

    return (
        <I18nContext.Provider value={value}>
            {children}
        </I18nContext.Provider>
    )
}

export const useI18n = (): I18nContextValue => {
    const context = useContext(I18nContext);
    if (!context) {
        throw new Error('useI18n must be used inside <I18nProvider>');
    }
    return context;
}
