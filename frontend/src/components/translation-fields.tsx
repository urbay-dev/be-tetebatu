import { useState } from 'react';
import { LOCALES, LOCALE_META, type Locale } from '../types/locale';
import { updateTranslation, type Translatable } from '../types/translations';

type Language = Exclude<Locale, 'id'>;
const languages = LOCALES.filter((code): code is Language => code !== 'id');

export function TranslationFields<T extends Translatable>({ value, onChange, fields, english = [] }: {
  value: T;
  english?: string[];
  onChange: (next: T) => void;
  fields: [key: string, label: string, rows?: number][];
}) {
  const [language, setLanguage] = useState<Language>('en');
  const { translations } = value;
  const read = (code: Language, key: string) =>
    translations?.[code]?.[key] ?? (code === 'en' ? String(Reflect.get(value, key + 'En') ?? '') : '');

  function update(key: string, text: string) {
    onChange(updateTranslation(value, language, key, text, english.includes(key)));
  }

  return <details className="rounded-xl border border-[#dbe4da] bg-[#f8faf7] p-4 text-sm">
    <summary className="cursor-pointer font-semibold text-[#285039]">Terjemahan (opsional)</summary>
    <div className="mt-3 grid gap-3">
      <label>Bahasa konten
        <select className="mt-1 block w-full rounded-lg border bg-white p-2" value={language}
          onChange={event => setLanguage(event.target.value as Language)}>
          {languages.map(code => <option key={code} value={code}>
            {LOCALE_META[code].label} · {fields.filter(([key]) => read(code, key).trim()).length}/{fields.length}
          </option>)}
        </select>
      </label>
      <p className="text-xs text-[#526457]">Isi teks Indonesia di atas. Kolom kosong akan memakai versi Inggris atau Indonesia.</p>
      {fields.map(([key, label, rows]) => {
        const props = {
          className: 'mt-1 block w-full rounded-lg border bg-white p-2',
          lang: language, value: read(language, key),
          onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => update(key, event.target.value),
        };
        return <label key={key}>{label} ({language.toUpperCase()})
          {rows ? <textarea rows={rows} {...props}/> : <input {...props}/>}
        </label>;
      })}
    </div>
  </details>;
}
