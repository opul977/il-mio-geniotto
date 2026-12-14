export const CONSENT_STORAGE_KEY = "geniotto_cookie_consent_v1";
export const CONSENT_UPDATED_EVENT = "geniotto-consent-updated";
export const OPEN_CONSENT_PREFERENCES_EVENT = "geniotto-open-cookie-preferences";

export interface ConsentPreferences {
    necessary: true;
    advertising: boolean;
    updatedAt: string;
}

export function getStoredConsent(): ConsentPreferences | null {
    if (typeof window === "undefined") return null;
    try {
        const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
        if (typeof parsed.advertising !== "boolean") return null;
        return {
            necessary: true,
            advertising: parsed.advertising,
            updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString(),
        };
    } catch {
        return null;
    }
}

export function saveStoredConsent(advertising: boolean): ConsentPreferences {
    const prefs: ConsentPreferences = {
        necessary: true,
        advertising,
        updatedAt: new Date().toISOString(),
    };
    if (typeof window !== "undefined") {
        window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(prefs));
        window.dispatchEvent(new CustomEvent(CONSENT_UPDATED_EVENT, { detail: prefs }));
    }
    return prefs;
}

export function openCookiePreferences(): void {
    if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent(OPEN_CONSENT_PREFERENCES_EVENT));
    }
}

/**
 * Restituisce true solo per le pagine con contenuti editoriali/informativi
 * adatte a mostrare annunci AdSense. Esclude chat privata, login, registrazione,
 * pagine admin, informative legali e pagine di errore.
 */
export function isEditorialAdRoute(pathname: string | null): boolean {
    if (!pathname) return false;
    const normalized = pathname.length > 1 && pathname.endsWith("/")
        ? pathname.slice(0, -1)
        : pathname;
    if (
        normalized === "/" ||
        normalized === "/come-funziona" ||
        normalized === "/chi-siamo" ||
        normalized === "/contatti" ||
        normalized === "/articoli"
    ) {
        return true;
    }
    return (
        normalized.startsWith("/articoli/") ||
        normalized.startsWith("/guide/") ||
        normalized.startsWith("/materie/")
    );
}
