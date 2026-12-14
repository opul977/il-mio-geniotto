"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
    CONSENT_UPDATED_EVENT,
    getStoredConsent,
    isEditorialAdRoute,
} from "@/lib/consent";

interface AdSenseDisplayProps {
    type?: 'square' | 'horizontal' | 'vertical';
    slot?: string;
}

export default function AdSenseDisplay({ type = 'square', slot = "2038476836" }: AdSenseDisplayProps) {
    const pathname = usePathname();
    const hasLoaded = useRef(false);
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

    useEffect(() => {
        if (!canServeAds) {
            hasLoaded.current = false;
            return;
        }
        let isMounted = true;

        const initAd = () => {
            if (isMounted && !hasLoaded.current) {
                try {
                    window.adsbygoogle = window.adsbygoogle || [];
                    window.adsbygoogle.requestNonPersonalizedAds = 1;
                    window.adsbygoogle.push({});
                    hasLoaded.current = true;
                } catch (error) {
                    console.error("Errore AdSense:", error);
                }
            }
        };

        const timer = setTimeout(initAd, 150);
        return () => {
            isMounted = false;
            clearTimeout(timer);
        };
    }, [canServeAds]);

    if (!canServeAds) return null;

    const isHorizontal = type === 'horizontal';
    const isVertical = type === 'vertical';

    return (
        <div className={`relative w-full flex flex-col items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-blue-50/70 via-indigo-50/50 to-purple-50/70 border-2 border-indigo-100/60 p-4 shadow-inner 
            ${isHorizontal ? 'my-2 min-h-[120px]' : isVertical ? 'h-full min-h-[500px]' : 'my-4 min-h-[260px]'}`}>
            
            <div className="absolute top-2 left-3 flex items-center gap-1.5 opacity-60">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping"></span>
                <span className="text-[9px] text-indigo-900 font-black uppercase tracking-[0.2em]">Spazio Sponsor</span>
            </div>

            <ins className="adsbygoogle z-10 w-full"
                style={{ 
                    display: "block", 
                    width: "100%", 
                    height: isVertical ? "100%" : "auto"
                }}
                data-ad-client="ca-pub-1319471899981485"
                data-ad-slot={slot}
                data-ad-format={isHorizontal ? "horizontal" : isVertical ? "vertical" : "rectangle"}
                data-full-width-responsive="true"></ins>
        </div>
    );
}
