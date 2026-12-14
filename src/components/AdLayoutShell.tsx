"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import AdSenseDisplay from "@/components/AdSenseDisplay";
import {
    CONSENT_UPDATED_EVENT,
    getStoredConsent,
    isEditorialAdRoute,
} from "@/lib/consent";

declare global {
    interface Window {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        adsbygoogle?: any[] & { requestNonPersonalizedAds?: number };
    }
}

export default function AdLayoutShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [hasAdConsent, setHasAdConsent] = useState(false);

    useEffect(() => {
        const syncConsent = () => {
            const stored = getStoredConsent();
            setHasAdConsent(stored?.advertising === true);
        };

        syncConsent();
        window.addEventListener(CONSENT_UPDATED_EVENT, syncConsent);
        return () => {
            window.removeEventListener(CONSENT_UPDATED_EVENT, syncConsent);
        };
    }, []);

    const isEditorial = isEditorialAdRoute(pathname);
    const canShowAds = isEditorial && hasAdConsent;

    useEffect(() => {
        if (canShowAds && typeof window !== "undefined") {
            // Segnala annunci non personalizzati (NPA) per tutela minori
            window.adsbygoogle = window.adsbygoogle || [];
            window.adsbygoogle.requestNonPersonalizedAds = 1;
        }
    }, [canShowAds]);

    return (
        <>
            {canShowAds && (
                <Script
                    id="google-adsense-script"
                    async
                    src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1319471899981485"
                    crossOrigin="anonymous"
                    strategy="afterInteractive"
                />
            )}

            <div className="flex min-h-screen w-full">
                {canShowAds && (
                    <aside className="hidden xl:flex w-[180px] flex-col p-4 sticky top-0 h-screen border-r border-slate-50">
                        <div className="h-full w-full flex items-center justify-center">
                            <AdSenseDisplay type="vertical" slot="2038476836" />
                        </div>
                    </aside>
                )}

                <main className="flex-1 w-full max-w-full overflow-x-hidden">
                    {children}
                </main>

                {canShowAds && (
                    <aside className="hidden xl:flex w-[180px] flex-col p-4 sticky top-0 h-screen border-l border-slate-50">
                        <div className="h-full w-full flex items-center justify-center">
                            <AdSenseDisplay type="vertical" slot="2038476836" />
                        </div>
                    </aside>
                )}
            </div>
        </>
    );
}
