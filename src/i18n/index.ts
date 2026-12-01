export type Locale = 'en' | 'ja';
export type Localized = Record<Locale, string>;
export const bi = (en: string, ja: string): Localized => ({ en, ja });
export const urlFor = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
