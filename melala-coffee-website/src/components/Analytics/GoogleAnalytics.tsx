'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { initGA, trackPageView, isGAEnabled } from '@/lib/analytics';
import { getCoreWebVitalsChecker } from '@/utils/coreWebVitals';

interface GoogleAnalyticsProps {
  trackingId?: string;
}

export default function GoogleAnalytics({ trackingId }: GoogleAnalyticsProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Initialize Google Analytics
    if (isGAEnabled()) {
      initGA();
      
      // Track initial page view
      const url = `${pathname}${searchParams.toString() ? `?${searchParams.toString()}` : ''}`;
      trackPageView(url);
      
      // Initialize Web Vitals tracking
      getCoreWebVitalsChecker();
    }
  }, [pathname, searchParams]);

  // Track page changes
  useEffect(() => {
    if (isGAEnabled()) {
      const url = `${pathname}${searchParams.toString() ? `?${searchParams.toString()}` : ''}`;
      trackPageView(url);
    }
  }, [pathname, searchParams]);

  // Only render in production with valid tracking ID
  if (!isGAEnabled()) {
    return null;
  }

  return (
    <>
      {/* Google Analytics 4 Global Site Tag */}
      <script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_TRACKING_ID}`}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            
            gtag('config', '${process.env.NEXT_PUBLIC_GA_TRACKING_ID}', {
              page_title: document.title,
              page_location: window.location.href,
              custom_map: {
                'business_location': 'Wesen, Addis Ababa',
                'business_type': 'Ethiopian Coffee Shop',
                'website_language': 'en'
              }
            });
            
            // Enhanced measurement for coffee shop
            gtag('config', '${process.env.NEXT_PUBLIC_GA_TRACKING_ID}', {
              enhanced_measurement_settings: {
                scrolls: true,
                outbound_clicks: true,
                site_search: false,
                video_engagement: false,
                file_downloads: true,
                page_changes: true
              }
            });
          `,
        }}
      />
    </>
  );
}