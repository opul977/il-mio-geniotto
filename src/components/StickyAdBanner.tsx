"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import AdSenseDisplay from "./AdSenseDisplay";
import {
    CONSENT_UPDATED_EVENT,
    getStoredConsent,
    isEditorialAdRoute,
} from "@/lib/consent";

export default function StickyAdBanner() {
    const pathname = usePathname();
    const [canServeAds, setCanServeAds] = useState(false);

    useEffect(() => {
        const updateEligibility = () => {
            const stored = getStoredConsent();
            setCanServeAds(stored?.advertising === true && isEditorialAdRoute(pathname));
        };

        updateEligibility();
        window.addEventListener(CONSENT_UPDATED_EVENT, updateEligibility);
        return () => {
            window.removeEventListener(CONSENT_UPDATED_EVENT, updateEligibility);
        };
    }, [pathname]);

    if (!canServeAds) return null;

    return (
        <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white/40 backdrop-blur-md border border-white/50 rounded-2xl overflow-hidden shadow-sm">
                    <AdSenseDisplay type="horizontal" />
                    <div className="px-4 pb-2 text-center">
                        <p className="text-[8px] font-black text-slate-300 uppercase tracking-[0.3em]">
                            Grazie per il tuo supporto! ❤️ Geniotto resta gratis grazie a questi sponsor.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
