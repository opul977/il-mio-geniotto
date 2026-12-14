"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
    getStoredConsent,
    saveStoredConsent,
    OPEN_CONSENT_PREFERENCES_EVENT,
} from "@/lib/consent";

export default function CookieConsent() {
    const [isVisible, setIsVisible] = useState(false);
    const [showPreferences, setShowPreferences] = useState(false);
    const [advertisingEnabled, setAdvertisingEnabled] = useState(false);

    useEffect(() => {
        const stored = getStoredConsent();
        if (!stored) {
            setIsVisible(true);
        } else {
            setAdvertisingEnabled(stored.advertising);
        }

        const handleOpenPreferences = () => {
            const current = getStoredConsent();
            setAdvertisingEnabled(current?.advertising ?? false);
            setShowPreferences(true);
            setIsVisible(true);
        };

        window.addEventListener(OPEN_CONSENT_PREFERENCES_EVENT, handleOpenPreferences);
        return () => {
            window.removeEventListener(OPEN_CONSENT_PREFERENCES_EVENT, handleOpenPreferences);
        };
    }, []);

    const handleAcceptAll = () => {
        saveStoredConsent(true);
        setAdvertisingEnabled(true);
        setShowPreferences(false);
        setIsVisible(false);
    };

    const handleRejectNonEssential = () => {
        saveStoredConsent(false);
        setAdvertisingEnabled(false);
        setShowPreferences(false);
        setIsVisible(false);
    };

    const handleSavePreferences = () => {
        saveStoredConsent(advertisingEnabled);
        setShowPreferences(false);
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label="Preferenze sui cookie"
            className="fixed bottom-4 left-4 right-4 z-[200] animate-in slide-in-from-bottom-10 fade-in duration-500"
        >
            <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-xl p-6 md:p-7 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-blue-50 space-y-5">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                    <div className="flex-1 text-left space-y-2">
                        <h2 className="text-base font-black text-slate-800">
                            🍪 Gestione dei cookie e della privacy
                        </h2>
                        <p className="text-sm font-medium text-slate-600 leading-relaxed">
                            Utilizziamo cookie tecnici strettamente necessari per il funzionamento del sito
                            (autenticazione e preferenze di sessione) e, solo previo tuo consenso esplicito,
                            tecnologie pubblicitarie di terze parti (Google AdSense) sulle pagine editoriali.
                            Puoi modificare o revocare le tue scelte in qualsiasi momento dalla{" "}
                            <Link href="/cookie-policy" className="text-primary underline font-bold">
                                Cookie Policy
                            </Link>{" "}
                            e consultare la{" "}
                            <Link href="/privacy" className="text-primary underline font-bold">
                                Privacy Policy
                            </Link>
                            .
                        </p>
                    </div>

                    {!showPreferences && (
                        <div className="flex flex-wrap gap-3 shrink-0 w-full md:w-auto justify-end">
                            <button
                                type="button"
                                onClick={() => setShowPreferences(true)}
                                className="px-5 py-3 rounded-2xl font-bold text-sm border-2 border-slate-200 text-slate-700 hover:bg-slate-50 transition-all"
                            >
                                Gestisci preferenze
                            </button>
                            <button
                                type="button"
                                onClick={handleRejectNonEssential}
                                className="px-5 py-3 rounded-2xl font-bold text-sm border-2 border-slate-200 text-slate-700 hover:bg-slate-50 transition-all"
                            >
                                Rifiuta non essenziali
                            </button>
                            <button
                                type="button"
                                onClick={handleAcceptAll}
                                className="bg-primary text-white px-6 py-3 rounded-2xl font-black text-sm shadow-lg shadow-blue-200 hover:bg-blue-600 transition-all"
                            >
                                Accetta tutto
                            </button>
                        </div>
                    )}
                </div>

                {showPreferences && (
                    <div className="border-t border-slate-100 pt-5 space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                                <div className="flex items-center justify-between mb-1">
                                    <span className="font-black text-sm text-slate-800">
                                        Cookie tecnici / essenziali
                                    </span>
                                    <span className="text-[11px] font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                                        Sempre attivi
                                    </span>
                                </div>
                                <p className="text-xs text-slate-500 font-medium">
                                    Indispensabili per l&apos;accesso all&apos;account, la sicurezza e il salvataggio delle tue preferenze sul consenso.
                                </p>
                            </div>

                            <label className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col justify-between cursor-pointer">
                                <div className="flex items-center justify-between mb-1">
                                    <span className="font-black text-sm text-slate-800">
                                        Pubblicità (Google AdSense)
                                    </span>
                                    <input
                                        type="checkbox"
                                        checked={advertisingEnabled}
                                        onChange={(e) => setAdvertisingEnabled(e.target.checked)}
                                        className="w-5 h-5 accent-primary rounded cursor-pointer"
                                    />
                                </div>
                                <p className="text-xs text-slate-500 font-medium">
                                    Consente il caricamento degli annunci Google AdSense sulle pagine editoriali (con richiesta di annunci non personalizzati).
                                </p>
                            </label>
                        </div>

                        <div className="flex flex-wrap gap-3 justify-end">
                            <button
                                type="button"
                                onClick={handleRejectNonEssential}
                                className="px-5 py-2.5 rounded-2xl font-bold text-sm border-2 border-slate-200 text-slate-700 hover:bg-slate-50 transition-all"
                            >
                                Rifiuta non essenziali
                            </button>
                            <button
                                type="button"
                                onClick={handleSavePreferences}
                                className="px-6 py-2.5 rounded-2xl font-black text-sm bg-slate-800 text-white hover:bg-slate-900 transition-all"
                            >
                                Salva preferenze
                            </button>
                            <button
                                type="button"
                                onClick={handleAcceptAll}
                                className="px-6 py-2.5 rounded-2xl font-black text-sm bg-primary text-white hover:bg-blue-600 transition-all"
                            >
                                Accetta tutto
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
