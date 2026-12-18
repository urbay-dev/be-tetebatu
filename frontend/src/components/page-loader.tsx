import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import type { Locale } from '../types/locale';
import './page-loader.css';
import { HomeServicesSkeleton, ExperienceSkeleton, StaysSkeleton, GuidesSkeleton, GuideDetailSkeleton, ServiceDetailSkeleton } from './content-skeletons';

export type SkeletonLayout = 'home' | 'cards' | 'experiences' | 'stays' | 'guides' | 'guide-detail' | 'service-detail' | 'journal' | 'article' | 'rows' | 'dashboard';

export function routeSkeleton(path: string): SkeletonLayout {
  if (path === '/') return 'home';
  if (path.startsWith('/guides/')) return 'guide-detail';
  if (path === '/guides') return 'guides';
  if (path.startsWith('/services/')) return 'service-detail';
  if (path === '/explore' || path === '/experiences') return 'experiences';
  if (path === '/stays-transport') return 'stays';
  if (path.replace(/\/$/, '') === '/articles') return 'journal';
  if (path.startsWith('/articles/')) return 'article';
  if (path === '/admin') return 'dashboard';
  if (path.startsWith('/admin/')) return 'rows';
  return 'cards';
}

function SkeletonLines() {
  return <div className="sk-lines"><span /><span /><span /></div>;
}

function SkeletonCards({ count = 3 }: { count?: number }) {
  return <div className="page-skeleton__cards">{Array.from({ length: count }, (_, n) => <div className="page-skeleton__card" key={n}><div /><SkeletonLines /></div>)}</div>;
}

function ContentSkeleton({ layout, full }: { layout: SkeletonLayout; full: boolean }) {
  if (layout === 'journal') return <div className="journal-card journal-featured"><div className="journal-photo" /><div className="journal-card-copy"><SkeletonLines /><SkeletonLines /></div></div>;
  if (layout === 'home') return <HomeServicesSkeleton />;
  if (layout === 'experiences') return <ExperienceSkeleton />;
  if (layout === 'stays') return <StaysSkeleton />;
  if (layout === 'guides') return <GuidesSkeleton />;
  if (layout === 'guide-detail') return <GuideDetailSkeleton />;
  if (layout === 'service-detail') return <ServiceDetailSkeleton />;
  const heading = <div className="page-skeleton__hero"><span /><span /></div>;
  const toolbar = <div className="page-skeleton__toolbar"><span /><span /></div>;
  if (layout === 'article') return <div className="sk-article"><SkeletonLines /><div className="sk-article-photo" /><SkeletonLines /><SkeletonLines /></div>;
  if (layout === 'dashboard') return <><div className="sk-stats">{[0,1,2,3].map(n => <SkeletonLines key={n} />)}</div><div className="sk-chart" /><div className="sk-rows"><SkeletonLines /><SkeletonLines /></div></>;
  if (layout === 'rows') return <div className="sk-rows">{[0,1,2,3].map(n => <SkeletonLines key={n} />)}</div>;
  return <>{full && heading}{toolbar}<SkeletonCards /></>;
}

export function RouteLoader({ locale }: { locale: Locale }) {
  const { pathname } = useLocation();
  return <PageLoader locale={locale} layout={routeSkeleton(pathname)} />;
}

const COPY: Record<Locale, Record<string, string>> = {
  id: {
    page: 'Menyiapkan pengalamanmu…',
    section: 'Memuat informasi…',
    dashboard: 'Menyiapkan dashboard…',
    cards: 'Mencari pilihan terbaik…',
    inline: 'Memuat…',
  },
  en: {
    page: 'Curating your experience…',
    section: 'Gathering information…',
    dashboard: 'Preparing your dashboard…',
    cards: 'Finding the best stays…',
    inline: 'Loading…',
  },
  de: {
    page: 'Dein Erlebnis wird vorbereitet…',
    section: 'Informationen werden geladen…',
    dashboard: 'Dashboard wird vorbereitet…',
    cards: 'Die besten Aufenthalte werden gesucht…',
    inline: 'Wird geladen…',
  },
  fr: {
    page: 'Préparation de votre expérience…',
    section: 'Chargement des informations…',
    dashboard: 'Préparation du tableau de bord…',
    cards: 'Recherche des meilleurs séjours…',
    inline: 'Chargement…',
  },
  nl: {
    page: 'Uw ervaring wordt voorbereid…',
    section: 'Informatie laden…',
    dashboard: 'Dashboard voorbereiden…',
    cards: 'Beste verblijven zoeken…',
    inline: 'Laden…',
  },
  es: {
    page: 'Preparando tu experiencia…',
    section: 'Cargando información…',
    dashboard: 'Preparando el panel…',
    cards: 'Buscando los mejores alojamientos…',
    inline: 'Cargando…',
  },
};

export function RouteTransition({ children, className = '' }: { children: ReactNode; className?: string }) {
  const location = useLocation();
  return <div key={location.pathname} className={`page-transition ${className}`.trim()}>{children}</div>;
}

export function LoadingDots({
  size = 'md',
  label,
  locale = 'id',
}: {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  locale?: Locale;
}) {
  return <span className={`loader-dots loader-dots--${size}`} role="status" aria-live="polite" aria-label={label ?? COPY[locale].inline}>
    <i /><i /><i />
    {label ? <span className="loader-dots__label">{label}</span> : null}
  </span>;
}

export function PageLoader({
  variant = 'page',
  label,
  locale = 'id',
  layout = variant === 'dashboard' ? 'dashboard' : 'cards',
}: {
  variant?: 'page' | 'section' | 'dashboard' | 'compact';
  layout?: SkeletonLayout;
  label?: string;
  locale?: Locale;
}) {
  const text = label ?? COPY[locale][variant === 'compact' ? 'inline' : variant];
  return <div className={`page-loader page-loader--${variant} page-loader--${layout}`} aria-busy="true">
    {createPortal(<div className="loading-notice"><LoadingDots size="sm" label={text} locale={locale} /></div>, document.body)}
    {variant !== 'compact' && <div className="page-skeleton" aria-hidden="true">
      <ContentSkeleton layout={layout} full={variant === 'page'} />
    </div>}
  </div>;
}

export function LoadingInline({ label, locale = 'id' }: { label?: string; locale?: Locale }) {
  return <LoadingDots size="sm" label={label} locale={locale} />;
}
