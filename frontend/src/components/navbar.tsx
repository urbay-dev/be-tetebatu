import { LocalLink } from './ui';
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { BedDouble, Bus, ChevronRight, Compass, House, Info, Menu, MessageCircle, Users, X } from 'lucide-react';
import { TravelBrand } from '../icon/travel-icons';
import { getNavigationLinks } from '../data/navigation';
import type { NavigationLink } from '../data/navigation';
import type { Locale } from '../types/locale';
import { LOCALES, LOCALE_META, pickLocale } from '../types/locale';
import { LocaleFlag } from './flags';
import { ui } from '../data/i18n';
import './navbar.css';

const menuIcons = new Map([
  ['/#home', House], ['/explore', Compass], ['/guides', Users],
  ['/stays-transport', BedDouble], ['/stays-transport#stay', BedDouble],
  ['/stays-transport#transport', Bus], ['/about', Info],
]);

export type NavbarProps = {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  links?: readonly NavigationLink[];
  homeHref?: string;
  mainContentId?: string;
};

type LanguageDropdownProps = {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
};

function useDismissibleDetails() {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const onDocumentClick = (event: MouseEvent) => {
      if (!node.contains(event.target as Node)) node.open = false;
    };
    document.addEventListener('click', onDocumentClick);
    return () => document.removeEventListener('click', onDocumentClick);
  }, []);
  const close = () => { if (ref.current) ref.current.open = false; };
  const onKeyDown = (event: React.KeyboardEvent<HTMLDetailsElement>) => {
    if (event.key !== 'Escape') return;
    close();
    ref.current?.querySelector('summary')?.focus();
  };
  return { ref, close, onKeyDown };
}

function LanguageDropdown({ locale, onLocaleChange }: LanguageDropdownProps) {
  const { ref, close, onKeyDown } = useDismissibleDetails();
  const choose = (next: Locale) => {
    onLocaleChange(next);
    close();
  };
  return (
    <details
      ref={ref}
      onKeyDown={onKeyDown}
      className={`site-language relative [&_summary]:flex [&_summary]:cursor-pointer [&_summary]:list-none [&_summary]:items-center [&_summary]:gap-2 [&_summary]:rounded-full [&_summary]:border [&_summary]:border-[#d8dfd1] [&_summary]:bg-[#fffdf9] [&_summary]:px-2.5 [&_summary]:py-2 [&_summary]:transition hover:[&_summary]:bg-[#f0f2eb] [&_summary::-webkit-details-marker]:hidden [&[open]_summary]:bg-[#f0f2eb] [&[open]_.lang-caret]:rotate-180`}
    >
      <summary aria-label={ui.language(locale)} title={LOCALE_META[locale].label}>
        <LocaleFlag locale={locale} className="h-[15px] w-[22px]" />
        <span className="text-xs font-semibold uppercase min-[851px]:hidden">{locale}</span>
        <svg className="lang-caret size-3.5 text-[#3e5a46] transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </summary>
      <div className="absolute right-0 top-[calc(100%+10px)] z-20 min-w-[210px] rounded-2xl border border-[#dfe6d8] bg-[#fffdf9] p-2 shadow-[0_18px_30px_#203d3116]">
        {LOCALES.map(l => (
          <button
            key={l}
            type="button"
            aria-pressed={l === locale}
            aria-label={LOCALE_META[l].label}
            onClick={() => choose(l)}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[12px] text-[#294133] transition hover:bg-[#f0f2eb] ${l === locale ? 'bg-[#e8eee2] font-medium' : ''}`}
          >
            <LocaleFlag locale={l} className="h-[15px] w-[22px]" />
            <span className="min-w-0 flex-1">{LOCALE_META[l].label}</span>
            {l === locale && <span aria-hidden="true" className="text-[#315c3e]">●</span>}
          </button>
        ))}
      </div>
    </details>
  );
}

export function Navbar({ locale, onLocaleChange, links = getNavigationLinks(locale), homeHref = '/#home', mainContentId = 'main' }: NavbarProps) {
  const { ref: menu, close: closeMenu, onKeyDown } = useDismissibleDetails();
  const { pathname } = useLocation();
  const experienceNav = pathname === '/explore' || pathname === '/experiences';
  const navLinks = experienceNav ? links.flatMap(link => link.href === '/stays-transport' ? [
    { href: '/stays-transport#stay', label: pickLocale(locale, 'Penginapan', 'Stays', { de: 'Unterkünfte', fr: 'Séjours', nl: 'Verblijven', es: 'Alojamientos' }) },
    { href: '/stays-transport#transport', label: pickLocale(locale, 'Transportasi', 'Transport', { es: 'Transporte', nl: 'Vervoer' }) },
  ] : [link]) : links;
  return (
    <header className={`${experienceNav ? 'exp-nav ' : ''}public-navbar font-['Libre_Franklin'] text-sm leading-[1.6] [&_button]:cursor-pointer **:focus-visible:outline-2 **:focus-visible:outline-[#315c3e] **:focus-visible:outline-offset-4 motion-reduce:**:transition-none sticky top-0 z-50 border-b border-[#284c3212] bg-[#fffdf9f5] text-[#203c2b] backdrop-blur-[14px] [&_.travel-brand_svg]:h-11 [&_.travel-brand_svg]:w-21.5 max-[850px]:[&_.travel-brand_svg]:w-15`}>
      <div className="public-nav-inner max-[380px]:gap-2 mx-auto flex min-h-17 w-[calc(100%-40px)] max-w-7xl items-center justify-between gap-4.5 min-[851px]:min-h-19 min-[601px]:w-[calc(100%-72px)] min-[1101px]:w-[calc(100%-128px)] min-[1101px]:gap-7.5">
        <LocalLink className="site-skip fixed left-[18px] -top-20 z-100 rounded-lg bg-[#fffdf9] px-[18px] py-3 text-[#254c33] focus:top-2.5" href={`#${mainContentId}`}>{ui.skip(locale)}</LocalLink>
        <LocalLink className="travel-brand max-[380px]:gap-1 max-[380px]:[&_svg]:!w-10 max-[380px]:[&_strong]:!text-sm inline-flex shrink-0 items-center gap-[9px] [&_span]:grid [&_span]:leading-[1.1] [&_strong]:text-[22px] [&_strong]:tracking-[.08em] [&_small]:mt-1 [&_small]:text-[10px] [&_small]:tracking-[.06em] max-[600px]:[&_strong]:text-[17px] max-[600px]:[&_small]:text-[9px] max-[600px]:[&_svg]:w-[60px]" href={homeHref} aria-label="Tetebatu"><TravelBrand className="h-9 max-[600px]:h-8 min-[851px]:h-10" /></LocalLink>
        <nav className="public-nav-links hidden items-center gap-4 min-[851px]:flex min-[1101px]:gap-6.5 [&>a]:relative [&>a]:pt-[27px] [&>a]:pb-6 [&>a]:text-xs min-[1101px]:[&>a]:text-[13px] [&>a]:whitespace-nowrap [&>a]:text-[#536055] [&>a]:transition-colors [&>a:hover]:text-[#214c31] [&>a]:after:absolute [&>a]:after:inset-x-0 [&>a]:after:bottom-[18px] [&>a]:after:h-0.5 [&>a]:after:origin-left [&>a]:after:scale-x-0 [&>a]:after:bg-[#315c3e] [&>a]:after:transition-transform [&>a:hover]:after:scale-x-100" aria-label={ui.mainNav(locale)}>{navLinks.map(link => <LocalLink key={link.href} aria-current={experienceNav && link.href === '/explore' ? 'page' : undefined} href={link.href}>{link.label}</LocalLink>)}</nav>
        <div className="public-nav-tools flex items-center gap-1.5 min-[501px]:gap-2.5 min-[851px]:gap-5">
          <LanguageDropdown locale={locale} onLocaleChange={onLocaleChange} />
          {experienceNav && <LocalLink href="/guides" className="exp-contact" aria-label={locale === 'id' ? 'Hubungi pemandu lokal' : 'Contact local guides'}><MessageCircle size={15} />{pickLocale(locale, 'Kontak', 'Contact', { de: 'Kontakt', es: 'Contacto' })}</LocalLink>}
          <details className="public-mobile-nav min-[851px]:hidden" ref={menu} onKeyDown={onKeyDown}>
            <summary aria-label={ui.navMenu(locale)}>
              <Menu size={22} aria-hidden="true" />
              <X size={22} aria-hidden="true" />
            </summary>
            <nav aria-label={ui.mobileNav(locale)}>
              {navLinks.map(link => {
                const Icon = menuIcons.get(link.href) ?? Compass;
                const active = link.href === '/explore' ? experienceNav : link.href.split('#')[0] === pathname;
                return (
                  <LocalLink key={link.href} aria-current={active ? 'page' : undefined} href={link.href} onClick={closeMenu}>
                    <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                    {link.label}
                    <ChevronRight size={16} aria-hidden="true" />
                  </LocalLink>
                );
              })}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
