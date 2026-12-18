import { z } from 'zod';

export const translations = (...fields: string[]) => {
  const values = z.object(Object.fromEntries(fields.map(field => [field, z.string().trim().optional()]))).strict();
  return z.object({
    en: values.optional(), de: values.optional(), fr: values.optional(),
    nl: values.optional(), es: values.optional(),
  }).strict().optional();
};

export function translationSearch(search: string, fields: string[]) {
  return ['en', 'de', 'fr', 'nl', 'es'].flatMap(locale => fields.map(field => ({
    translations: { path: [locale, field], string_contains: search },
  })));
}
