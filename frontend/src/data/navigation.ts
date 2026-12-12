import type { Locale } from '../types/locale';
import { pickLocale } from '../types/locale';

export type NavigationLink = { href: string; label: string };

export function getNavigationLinks(locale: Locale, _homePath = '/'): NavigationLink[] {
  return [
    { href: '/#home', label: pickLocale(locale, 'Beranda', 'Home', { de: 'Startseite', fr: 'Accueil', nl: 'Home', es: 'Inicio' }) },
    { href: '/explore', label: pickLocale(locale, 'Pengalaman', 'Experiences', { de: 'Erlebnisse', fr: 'Expériences', nl: 'Ervaringen', es: 'Experiencias' }) },
    { href: '/guides', label: pickLocale(locale, 'Pemandu', 'Guides', { de: 'Reiseführer', fr: 'Guides', nl: 'Gidsen', es: 'Guías' }) },
    { href: '/stays-transport', label: pickLocale(locale, 'Penginapan & Transportasi', 'Stay & Transport', { de: 'Unterkunft & Transport', fr: 'Séjour & Transport', nl: 'Verblijf & Vervoer', es: 'Alojamiento y Transporte' }) },
    { href: '/about', label: pickLocale(locale, 'Tentang', 'About', { de: 'Über uns', fr: 'À propos', nl: 'Over ons', es: 'Acerca de' }) },
  ];
}
