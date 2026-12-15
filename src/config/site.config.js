const rawSiteUrl =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL
    ? String(import.meta.env.VITE_SITE_URL).trim().replace(/\/+$/, '')
    : 'https://artefino.xyz';

export const SITE_CONFIG = {
  siteUrl: rawSiteUrl,
  defaultLocale: 'en_IN',
  projectSlug: 'artefino-thaltej',
};
