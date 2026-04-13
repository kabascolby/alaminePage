type AnalyticsParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    hj?: (...args: unknown[]) => void;
  }
}

const isBrowser = () => globalThis.window !== undefined && globalThis.document !== undefined;

const ensureScriptOnce = (attribute: string, value: string, factory: () => HTMLScriptElement) => {
  if (!isBrowser()) return;

  if (document.querySelector(`script[${attribute}="${value}"]`)) {
    return;
  }

  const script = factory();
  script.setAttribute(attribute, value);
  document.head.appendChild(script);
};

export const initAnalytics = () => {
  if (!isBrowser()) return;

  const browserWindow = globalThis.window;

  const measurementId = import.meta.env.VITE_GA4_MEASUREMENT_ID;
  if (measurementId) {
    ensureScriptOnce('data-ga4-id', measurementId, () => {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      return script;
    });

    if (!browserWindow.dataLayer) {
      browserWindow.dataLayer = [];
    }

    browserWindow.gtag = browserWindow.gtag || function gtag() {
      browserWindow.dataLayer?.push(arguments);
    };

    browserWindow.gtag('js', new Date());
    browserWindow.gtag('config', measurementId, { send_page_view: false });
  }

  const hotjarSiteId = import.meta.env.VITE_HOTJAR_SITE_ID;
  const hotjarVersion = import.meta.env.VITE_HOTJAR_VERSION || '6';

  if (hotjarSiteId) {
    ensureScriptOnce('data-hotjar-id', hotjarSiteId, () => {
      const script = document.createElement('script');
      script.innerHTML = `
        (function(h,o,t,j,a,r){
          h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
          h._hjSettings={hjid:${hotjarSiteId},hjsv:${hotjarVersion}};
          a=o.getElementsByTagName('head')[0];
          r=o.createElement('script');r.async=1;
          r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
          a.appendChild(r);
        })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
      `;
      return script;
    });
  }
};

export const trackEvent = (eventName: string, params: AnalyticsParams = {}) => {
  if (!isBrowser()) return;

  const browserWindow = globalThis.window;

  browserWindow.gtag?.('event', eventName, params);
  browserWindow.hj?.('event', eventName);
};

export const trackPageView = (pagePath: string, pageTitle: string, language: string) => {
  trackEvent('page_view', {
    page_path: pagePath,
    page_title: pageTitle,
    language,
  });
};