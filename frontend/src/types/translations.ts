import type { Locale } from './locale';

export type Translations = Partial<Record<Exclude<Locale, 'id'>, Record<string, string>>>;
export interface Translatable {
  translations?: Translations;
}

export function updateTranslation<T extends Translatable>(
  value: T, language: Exclude<Locale, 'id'>, key: string, text: string, hasEnglishColumn: boolean,
): T {
  const translations = { ...value.translations };
  const fields = { ...translations[language] };
  translations[language] = fields;
  if (language === 'en' && hasEnglishColumn) {
    // Keep the original English columns authoritative for existing API clients.
    delete fields[key];
    return { ...value, [key + 'En']: text, translations };
  }
  fields[key] = text;
  return { ...value, translations };
}

// Only project display text. Keep slugs, IDs, links and cached API data intact.
const fields = [
  'name', 'title', 'subtitle', 'excerpt', 'content', 'text', 'bio', 'languages',
  'specialties', 'description', 'shortDescription', 'directions', 'address',
  'vehicleType', 'label', 'unit',
];

export function localize<T>(data: T, locale: Locale): T {
  if (locale === 'id' || !data || typeof data !== 'object') return data;
  if (Array.isArray(data)) return data.map(item => localize(item, locale)) as T;
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(data)) {
    result[key] = key === 'translations' ? value : localize(value, locale);
  }
  const translations = (data as Translatable).translations;
  if (translations) {
    for (const key of fields) {
      const english = result[key + 'En'];
      const value = translations[locale]?.[key]?.trim() || translations.en?.[key]?.trim()
        || (typeof english === 'string' && english.trim());
      if (!value) continue;
      // The introduction stores its body inside the section content.
      if (key === 'text' && result.key === 'introduction') {
        result.content = { ...Object(result.content), text: value, textEn: value };
      } else if (typeof result[key] === 'string' || result[key] === null) {
        result[key] = value;
        if (Object.hasOwn(result, key + 'En')) result[key + 'En'] = value;
      }
    }
  }
  return result as T;
}
