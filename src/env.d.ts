/// <reference types="astro/client" />
declare const __TARGET__: 'local' | 'github' | 'hostinger';

interface Window {
  dataLayer?: Record<string, unknown>[];
  gtag?: (...a: unknown[]) => void;
}
