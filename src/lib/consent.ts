export const CONSENT_STORAGE_KEY = "geniotto_cookie_consent_v1";
export const CONSENT_UPDATED_EVENT = "geniotto-consent-updated";
export const OPEN_CONSENT_PREFERENCES_EVENT = "geniotto-open-cookie-preferences";

export interface ConsentPreferences {
    necessary: true;
    // Legacy field kept for type compatibility; always false since no ads are served.
    advertising: boolean;
    updatedAt: string;
}

export function getStoredConsent(): ConsentPreferences | null {
    if (typeof window === "undefined") return null;
    try {
        const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
        return {
            necessary: true,
            advertising: false,
            updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString(),
        };
    } catch {
        return null;
    }
}

export function saveStoredConsent(_accepted = false): ConsentPreferences {
    const prefs: ConsentPreferences = {
        necessary: true,
        advertising: false,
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

export function isEditorialAdRoute(_pathname: string | null): boolean {
    return false;
}
