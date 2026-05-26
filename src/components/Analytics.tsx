'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    gtag?: {
      config?: (id: string, options: any) => void;
      event?: (action: string, options: any) => void;
    };
  }
}

export function Analytics() {
  useEffect(() => {
    // Get GA ID from environment
    const gaId = process.env.NEXT_PUBLIC_GA_ID;

    if (!gaId) {
      console.warn('NEXT_PUBLIC_GA_ID is not configured');
      return;
    }

    // Load Google Analytics script
    const script1 = document.createElement('script');
    script1.async = true;
    script1.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    document.head.appendChild(script1);

    // Configure Google Analytics
    const script2 = document.createElement('script');
    script2.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${gaId}', {
        page_path: window.location.pathname,
      });
    `;
    document.head.appendChild(script2);

    // Track page views
    const handleRouteChange = () => {
      if (window.gtag) {
        window.gtag('config', gaId, {
          page_path: window.location.pathname,
        });
      }
    };

    window.addEventListener('popstate', handleRouteChange);

    return () => {
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  return null;
}
