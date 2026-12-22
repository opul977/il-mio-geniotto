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

    useEffect(() => {
        const stored = getStoredConsent();
        if (!stored) {
            setIsVisible(true);
        }

        const handleOpenPreferences = () => {
            setIsVisible(true);
        };

        window.addEventListener(OPEN_CONSENT_PREFERENCES_EVENT, handleOpenPreferences);
        return () => {
            window.removeEventListener(OPEN_CONSENT_PREFERENCES_EVENT, handleOpenPreferences);
        };
    }, []);

    const handleAcknowledge = () => {
        saveStoredConsent(false);
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label="Informativa sui cookie tecnici"
            className="fixed bottom-4 left-4 right-4 z-[200] animate-in slide-in-from-bottom-10 fade-in duration-500"
        >
            <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-xl p-6 md:p-7 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-blue-50">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                    <div className="flex-1 text-left space-y-2">
                        <h2 className="text-base font-black text-slate-800">
                            🍪 Cookie tecnici e archiviazione locale
                        </h2>
                        <p className="text-sm font-medium text-slate-600 leading-relaxed">
                            Questo sito utilizza esclusivamente cookie tecnici essenziali (necessari
                            per l&apos;autenticazione e la sessione) e la memoria locale del browser (
                            <code>localStorage</code>) per salvare la tua presa visione e la cronologia
                            locale delle chat. Non utilizziamo cookie pubblicitari, di profilazione o
                            analitici di terze parti. Consulta la{" "}
                            <Link href="/cookie-policy" className="text-primary underline font-bold">
                                Cookie Policy
                            </Link>{" "}
                            e la{" "}
                            <Link href="/privacy" className="text-primary underline font-bold">
                                Privacy Policy
                            </Link>
                            .
                        </p>
                    </div>

                    <div className="flex shrink-0 w-full md:w-auto justify-end">
                        <button
                            type="button"
                            onClick={handleAcknowledge}
                            className="bg-primary text-white px-6 py-3 rounded-2xl font-black text-sm shadow-lg shadow-blue-200 hover:bg-blue-600 transition-all"
                        >
                            Ho capito
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
