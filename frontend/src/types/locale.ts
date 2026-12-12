export type Locale = 'id' | 'en' | 'de' | 'fr' | 'nl' | 'es';

export const LOCALES: Locale[] = ['id', 'en', 'de', 'fr', 'nl', 'es'];

export const LOCALE_META: Record<Locale, { label: string; htmlLang: string; intl: string }> = {
  id: { label: 'Bahasa Indonesia', htmlLang: 'id', intl: 'id-ID' },
  en: { label: 'English', htmlLang: 'en', intl: 'en-US' },
  de: { label: 'Deutsch', htmlLang: 'de', intl: 'de-DE' },
  fr: { label: 'Français', htmlLang: 'fr', intl: 'fr-FR' },
  nl: { label: 'Nederlands', htmlLang: 'nl', intl: 'nl-NL' },
  es: { label: 'Español', htmlLang: 'es', intl: 'es-ES' },
};

export function isLocale(v: unknown): v is Locale {
  return typeof v === 'string' && (LOCALES as string[]).includes(v);
}

export function pickLocale<T>(locale: Locale, id: T, en: T, map?: Partial<Record<Locale, T>>): T {
  if (locale === 'id') return id;
  if (locale === 'en') return en;
  return (map && map[locale]) ?? en ?? id;
}
