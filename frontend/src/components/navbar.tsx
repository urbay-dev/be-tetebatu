import { LocalLink } from './ui';
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { TravelBrand } from '../icon/travel-icons';
import { getNavigationLinks } from '../data/navigation';
import type { NavigationLink } from '../data/navigation';
import type { Locale } from '../types/locale';
import { LOCALES, LOCALE_META, pickLocale } from '../types/locale';
import { LocaleFlag } from './flags';
import { ui } from '../data/i18n';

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
  onSelect?: () => void;
  mobile?: boolean;
};

function LanguageDropdown({ locale, onLocaleChange, onSelect, mobile = false }: LanguageDropdownProps) {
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
  const choose = (next: Locale) => {
    onLocaleChange(next);
    if (ref.current) ref.current.open = false;
    onSelect?.();
  };
  return (
    <details
      ref={ref}
      onKeyDown={event => { if (event.key === 'Escape') { if (ref.current) ref.current.open = false; ref.current?.querySelector('summary')?.focus(); } }}
      className={`site-language relative ${mobile ? 'min-[501px]:hidden w-full border-b border-[#e4e8de] px-1 py-3' : 'hidden min-[501px]:block'} [&_summary]:flex [&_summary]:cursor-pointer [&_summary]:list-none [&_summary]:items-center [&_summary]:gap-2 [&_summary]:rounded-full [&_summary]:border [&_summary]:border-[#d8dfd1] [&_summary]:bg-[#fffdf9] [&_summary]:px-2.5 [&_summary]:py-2 [&_summary]:transition hover:[&_summary]:bg-[#f0f2eb] [&_summary::-webkit-details-marker]:hidden [&[open]_summary]:bg-[#f0f2eb] [&[open]_.lang-caret]:rotate-180`}
    >
      <summary aria-label={ui.language(locale)} title={LOCALE_META[locale].label}>
        <LocaleFlag locale={locale} className="h-[15px] w-[22px]" />
        <svg className="lang-caret size-3.5 text-[#3e5a46] transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </summary>
      <div className={`${mobile ? 'mt-3 grid grid-cols-2 gap-2' : 'absolute right-0 top-[calc(100%+10px)] z-20 min-w-[210px] rounded-2xl border border-[#dfe6d8] bg-[#fffdf9] p-2 shadow-[0_18px_30px_#203d3116]'}`}>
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
  const menu = useRef<HTMLDetailsElement>(null);
  const { pathname } = useLocation();
  const experienceNav = pathname === '/explore' || pathname === '/experiences';
  const navLinks = experienceNav ? links.flatMap(link => link.href === '/stays-transport' ? [
    { href: '/stays-transport#stay', label: pickLocale(locale, 'Penginapan', 'Stays', { de: 'Unterkünfte', fr: 'Séjours', nl: 'Verblijven', es: 'Alojamientos' }) },
    { href: '/stays-transport#transport', label: pickLocale(locale, 'Transportasi', 'Transport', { es: 'Transporte', nl: 'Vervoer' }) },
  ] : [link]) : links;
  const closeMenu = () => { if (menu.current) menu.current.open = false; };
  return (
    <header className={`${experienceNav ? 'exp-nav ' : ''}public-navbar font-['Libre_Franklin'] text-sm leading-[1.6] [&_button]:cursor-pointer **:focus-visible:outline-2 **:focus-visible:outline-[#315c3e] **:focus-visible:outline-offset-4 motion-reduce:**:transition-none sticky top-0 z-50 border-b border-[#284c3212] bg-[#fffdf9f5] text-[#203c2b] backdrop-blur-[14px] [&_.travel-brand_svg]:h-11 [&_.travel-brand_svg]:w-21.5 max-[850px]:[&_.travel-brand_svg]:w-15`}><div className="public-nav-inner max-[380px]:gap-2 mx-auto flex min-h-17 w-[calc(100%-40px)] max-w-7xl items-center justify-between gap-4.5 min-[851px]:min-h-19 min-[601px]:w-[calc(100%-72px)] min-[1101px]:w-[calc(100%-128px)] min-[1101px]:gap-7.5"><LocalLink className="site-skip fixed left-[18px] -top-20 z-100 rounded-lg bg-[#fffdf9] px-[18px] py-3 text-[#254c33] focus:top-2.5" href={`#${mainContentId}`}>{ui.skip(locale)}</LocalLink><LocalLink className="travel-brand max-[380px]:gap-1 max-[380px]:[&_svg]:!w-10 max-[380px]:[&_strong]:!text-sm inline-flex shrink-0 items-center gap-[9px] [&_span]:grid [&_span]:leading-[1.1] [&_strong]:text-[22px] [&_strong]:tracking-[.08em] [&_small]:mt-1 [&_small]:text-[10px] [&_small]:tracking-[.06em] max-[600px]:[&_strong]:text-[17px] max-[600px]:[&_small]:text-[9px] max-[600px]:[&_svg]:w-[60px]" href={homeHref} aria-label="Tetebatu"><TravelBrand className="h-9 max-[600px]:h-8 min-[851px]:h-10" /></LocalLink><nav className="public-nav-links hidden items-center gap-4 min-[851px]:flex min-[1101px]:gap-6.5 [&>a]:relative [&>a]:pt-[27px] [&>a]:pb-6 [&>a]:text-xs min-[1101px]:[&>a]:text-[13px] [&>a]:whitespace-nowrap [&>a]:text-[#536055] [&>a]:transition-colors [&>a:hover]:text-[#214c31] [&>a]:after:absolute [&>a]:after:inset-x-0 [&>a]:after:bottom-[18px] [&>a]:after:h-0.5 [&>a]:after:origin-left [&>a]:after:scale-x-0 [&>a]:after:bg-[#315c3e] [&>a]:after:transition-transform [&>a:hover]:after:scale-x-100" aria-label={ui.mainNav(locale)}>{navLinks.map(link => <LocalLink key={link.href} aria-current={experienceNav && link.href === '/explore' ? 'page' : undefined} href={link.href}>{link.label}</LocalLink>)}</nav><div className="public-nav-tools flex items-center gap-1.5 min-[501px]:gap-2.5 min-[851px]:gap-5"><LanguageDropdown locale={locale} onLocaleChange={onLocaleChange} />{experienceNav && <LocalLink href="/guides" className="exp-contact" aria-label={locale === 'id' ? 'Hubungi pemandu lokal' : 'Contact local guides'}><MessageCircle size={15} />{pickLocale(locale, 'Kontak', 'Contact', { de: 'Kontakt', es: 'Contacto' })}</LocalLink>}<details className="public-mobile-nav block min-[851px]:hidden [&_summary]:flex [&_summary]:h-11 [&_summary]:w-10 [&_summary]:cursor-pointer [&_summary]:list-none [&_summary]:flex-col [&_summary]:justify-center [&_summary]:gap-1.5 [&_summary::-webkit-details-marker]:hidden [&_summary_span]:block [&_summary_span]:h-[1.5px] [&_summary_span]:w-[23px] [&_summary_span]:bg-[#254c33] [&_summary_span]:transition-transform [&[open]_summary_span:first-child]:translate-y-[3.75px] [&[open]_summary_span:first-child]:rotate-45 [&[open]_summary_span:last-child]:-translate-y-[3.75px] [&[open]_summary_span:last-child]:-rotate-45 [&>nav]:absolute [&>nav]:inset-x-0 [&>nav]:top-full [&>nav]:max-h-[calc(100dvh-68px)] [&>nav]:overflow-auto [&>nav]:bg-[#fffdf9] [&>nav]:px-6 [&>nav]:pt-3 [&>nav]:pb-7 [&>nav]:shadow-[0_18px_22px_#203d3112] [&_nav>a]:flex [&_nav>a]:justify-between [&_nav>a]:border-b [&_nav>a]:border-[#e4e8de] [&_nav>a]:px-1 [&_nav>a]:py-[18px] [&_nav>a]:text-[17px]" ref={menu} onKeyDown={event => {if(event.key==='Escape'){closeMenu();menu.current?.querySelector('summary')?.focus();}}}><summary aria-label={ui.navMenu(locale)}><span /><span /></summary><nav aria-label={ui.mobileNav(locale)}><LanguageDropdown locale={locale} onLocaleChange={onLocaleChange} onSelect={closeMenu} mobile />{navLinks.map(link => <LocalLink key={link.href} aria-current={experienceNav && link.href === '/explore' ? 'page' : undefined} href={link.href} onClick={closeMenu}>{link.label}<span>↗</span></LocalLink>)}</nav></details></div></div></header>
  );
}
