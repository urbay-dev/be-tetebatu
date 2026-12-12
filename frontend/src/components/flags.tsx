import type { ReactNode } from 'react';
import type { Locale } from '../types/locale';

const FLAGS: Record<Locale, { label: string; viewBox: string; content: ReactNode }> = {
  id: {
    label: 'Bahasa Indonesia',
    viewBox: '0 0 24 16',
    content: (
      <>
        <rect width="24" height="8" fill="#e2231a" />
        <rect y="8" width="24" height="8" fill="#ffffff" />
      </>
    ),
  },
  en: {
    label: 'English',
    viewBox: '0 0 24 16',
    content: (
      <>
        <rect width="24" height="16" fill="#012169" />
        <path d="M0 0l24 16M24 0L0 16" stroke="#ffffff" strokeWidth="3.2" />
        <path d="M0 0l24 16M24 0L0 16" stroke="#c8102e" strokeWidth="1.6" />
        <path d="M12 0v16M0 8h24" stroke="#ffffff" strokeWidth="5.3" />
        <path d="M12 0v16M0 8h24" stroke="#c8102e" strokeWidth="3.2" />
      </>
    ),
  },
  de: {
    label: 'Deutsch',
    viewBox: '0 0 24 16',
    content: (
      <>
        <rect width="24" height="5.34" fill="#000000" />
        <rect y="5.33" width="24" height="5.34" fill="#dd0000" />
        <rect y="10.67" width="24" height="5.33" fill="#ffce00" />
      </>
    ),
  },
  fr: {
    label: 'Français',
    viewBox: '0 0 24 16',
    content: (
      <>
        <rect width="8" height="16" fill="#002395" />
        <rect x="8" width="8" height="16" fill="#ffffff" />
        <rect x="16" width="8" height="16" fill="#ed2939" />
      </>
    ),
  },
  nl: {
    label: 'Nederlands',
    viewBox: '0 0 24 16',
    content: (
      <>
        <rect width="24" height="5.34" fill="#ae1c28" />
        <rect y="5.33" width="24" height="5.34" fill="#ffffff" />
        <rect y="10.67" width="24" height="5.33" fill="#21468b" />
      </>
    ),
  },
  es: {
    label: 'Español',
    viewBox: '0 0 24 16',
    content: (
      <>
        <rect width="24" height="16" fill="#aa151b" />
        <rect y="4" width="24" height="8" fill="#f1bf00" />
      </>
    ),
  },
};

export function LocaleFlag({ locale, className = '' }: { locale: Locale; className?: string }) {
  const meta = FLAGS[locale];
  return (
    <svg
      viewBox={meta.viewBox}
      className={`inline-block shrink-0 overflow-hidden rounded-[2px] shadow-[0_0_0_1px_#00000018] ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      {meta.content}
    </svg>
  );
}
