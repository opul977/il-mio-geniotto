"use client";

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
    CONSENT_UPDATED_EVENT,
    getStoredConsent,
    isEditorialAdRoute,
} from '@/lib/consent';

type AdBannerProps = {
    dataAdSlot: string;
    dataAdFormat?: string;
    fullWidthResponsive?: boolean;
};

export default function AdBanner({
    dataAdSlot,
    dataAdFormat = 'auto',
    fullWidthResponsive = true
}: AdBannerProps) {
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

    useEffect(() => {
        if (!canServeAds) return;
        try {
            window.adsbygoogle = window.adsbygoogle || [];
            window.adsbygoogle.requestNonPersonalizedAds = 1;
            window.adsbygoogle.push({});
        } catch (err) {
            console.error("AdSense Error:", err);
        }
    }, [canServeAds]);

    if (!canServeAds) return null;

    return (
        <div className="ad-container my-6 overflow-hidden flex justify-center w-full">
            <ins
                className="adsbygoogle"
                style={{ display: 'block' }}
                data-ad-client="ca-pub-1319471899981485"
                data-ad-slot={dataAdSlot}
                data-ad-format={dataAdFormat}
                data-full-width-responsive={fullWidthResponsive.toString()}
            />
        </div>
    );
}
