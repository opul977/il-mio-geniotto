import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';

export const isSupabaseConfigured =
    !supabaseUrl.includes('placeholder') && !supabaseAnonKey.includes('placeholder');

// Durante il build di Next.js, le variabili d'ambiente potrebbero non essere caricate.
// Usiamo dei placeholder per evitare che il build fallisca, ma avvertiamo in console.
if (!isSupabaseConfigured) {
    console.warn("ATTENZIONE: Supabase URL non trovato nel build. Assicurati di caricarlo su Vercel!");
}

const SUPABASE_FETCH_TIMEOUT_MS = 5000;

/**
 * Fetch wrapper with AbortController timeout so stalled Supabase sockets
 * are aborted cleanly instead of hanging serverless invocations.
 */
async function fetchWithTimeout(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), SUPABASE_FETCH_TIMEOUT_MS);

    const externalSignal = init?.signal;
    const onExternalAbort = () => controller.abort();
    if (externalSignal) {
        if (externalSignal.aborted) {
            controller.abort();
        } else {
            externalSignal.addEventListener('abort', onExternalAbort, { once: true });
        }
    }

    try {
        return await fetch(input, {
            ...init,
            signal: controller.signal,
        });
    } finally {
        clearTimeout(timeoutId);
        externalSignal?.removeEventListener('abort', onExternalAbort);
    }
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    global: {
        fetch: fetchWithTimeout,
    },
});

/**
 * Races any PromiseLike (including Supabase PostgREST builders) against a timeout
 * and clears the timer as soon as it settles.
 */
export function withTimeout<T>(promise: PromiseLike<T>, ms: number): Promise<T> {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    const timeoutPromise = new Promise<T>((_, reject) => {
        timeoutId = setTimeout(() => reject(new Error(`Timeout after ${ms}ms`)), ms);
    });

    return Promise.race([Promise.resolve(promise), timeoutPromise]).finally(() => {
        if (timeoutId !== undefined) clearTimeout(timeoutId);
    });
}

export function getItalianDateString(date: Date = new Date()): string {
    return date.toLocaleDateString('en-CA', { timeZone: 'Europe/Rome' });
}

export const ADMIN_EMAILS = [
    "admin@geniotto.it",
    "admin2@geniotto.it",
    "admin@ilmiogeniotto.it",
    "opul977@gmail.com",
    "crociolina@gmail.com",
] as const;

export function isAdminEmail(email?: string | null): boolean {
    return Boolean(email && (ADMIN_EMAILS as readonly string[]).includes(email));
}

export function getClientIp(headers: Headers): string {
    const forwarded = headers.get("x-forwarded-for");
    return forwarded ? forwarded.split(',')[0].trim() : "127.0.0.1";
}
