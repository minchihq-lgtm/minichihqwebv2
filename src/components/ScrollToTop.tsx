import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export default function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    // Report each in-site navigation to Google Tag Manager as a virtual page view.
    window.dataLayer?.push({
      event: 'page_view',
      page_path: pathname,
      page_title: document.title,
    });
  }, [pathname]);
  return null;
}
