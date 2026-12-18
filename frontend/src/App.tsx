import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Outlet, Link, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/auth-context';
import { ProtectedRoute, PublicRoute } from './components/route-guards';
import { LoginPage } from './page/login-page';
import { AdminLayout } from './components/admin-layout';
import { PageLoader, RouteLoader, RouteTransition } from './components/page-loader';
import { CategoryAdminPage } from './page/category-admin';
import { ServiceAdminPage } from './page/service-admin';
import { GuideAdminPage } from './page/guide-admin';
import { ContentAdmin, HomepageAdmin, AreaAdmin, SettingsAdmin } from './page/content-admin';
import { HomePage } from './page/home-page';
import { StaysTransportPage } from './page/stays-transport-page';
const ExplorePage = lazy(() => import('./page/explore-page').then(m => ({ default: m.ExplorePage })));
const ExperiencesPage = lazy(() => import('./page/experiences-page').then(m => ({ default: m.ExperiencesPage })));

function ExperienceRoute({ locale }: { locale: Locale }) {
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  if (params.has('category') || params.has('q')) return <Navigate replace to={'/services' + search} />;
  return <ExperiencesPage locale={locale} />;
}

import { Footer } from './components/footer';
import { Navbar } from './components/navbar';
import { ServiceDetail, About, ScrollTop } from './page/public-pages';
import { Articles, ArticleDetail } from './page/articles-page';
import { AboutTetebatuPage } from './page/about-page';
import { Guides, GuideDetail } from './page/guide-page';
import { getNavigationLinks } from './data/navigation';
import type { Locale } from './types/locale';
import { isLocale, LOCALE_META, pickLocale } from './types/locale';

const Dashboard = lazy(() => import('./page/admin-dashboard').then(m => ({ default: m.AdminDashboard })));

function AdminDashboard({ locale }: { locale: Locale }) {
  return <Suspense fallback={<PageLoader variant="dashboard" label={pickLocale(locale, 'Menyiapkan dashboard…', 'Preparing your dashboard…', { de: 'Dashboard wird vorbereitet…', fr: 'Préparation du tableau de bord…', nl: 'Dashboard voorbereiden…', es: 'Preparando el panel…' })} locale={locale} />}>
    <Dashboard />
  </Suspense>;
}

function PublicShell({ locale, onLocaleChange }: { locale: Locale; onLocaleChange: (locale: Locale) => void }) {
  const links = getNavigationLinks(locale);
  return <div className="travel-home bg-[#faf8f3] text-[#17281d] font-['Libre_Franklin'] text-sm leading-[1.6] [&_h1]:font-['Source_Serif_4'] [&_h2]:font-['Source_Serif_4'] [&_h1]:font-medium [&_h2]:font-medium [&_h1]:tracking-[-.045em] [&_h2]:tracking-[-.045em] [&_button]:cursor-pointer [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-[#315c3e] [&_:focus-visible]:outline-offset-4 motion-reduce:[&_*]:transition-none motion-reduce:[&_*]:animate-none min-h-screen" id="home">
    <Navbar locale={locale} onLocaleChange={onLocaleChange} links={links} homeHref="/#home" />
    <main id="main" tabIndex={-1} className="outline-none scroll-mt-[90px]">
      <Suspense fallback={<RouteLoader locale={locale} />}><RouteTransition><Outlet /></RouteTransition></Suspense>
    </main>
    <Footer locale={locale} links={[...links, { href: '/articles', label: pickLocale(locale, 'Artikel', 'Articles', { de: 'Artikel', fr: 'Articles', nl: 'Artikelen', es: 'Artículos' }) }, { href: '/about-platform', label: pickLocale(locale, 'Tentang platform', 'About platform', { de: 'Über die Plattform', fr: 'À propos de la plateforme', nl: 'Over het platform', es: 'Sobre la plataforma' }) }]} homeHref="/#home" />
  </div>;
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const v = localStorage.getItem('tetebatu-locale');
      return isLocale(v) ? v : 'id';
    } catch {
      return 'id';
    }
  });
  useEffect(() => {
    document.documentElement.lang = LOCALE_META[locale].htmlLang;
    try {
      localStorage.setItem('tetebatu-locale', locale);
    } catch {}
  }, [locale]);

  return <AuthProvider>
    <BrowserRouter>
      <ScrollTop />
      <Suspense fallback={<RouteLoader locale={locale} />}>
        <Routes>
          <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
          <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
            <Route index element={<AdminDashboard locale={locale} />} />
            <Route path="categories" element={<CategoryAdminPage />} />
            <Route path="services" element={<ServiceAdminPage />} />
            <Route path="guides" element={<GuideAdminPage />} />
            <Route path="areas" element={<AreaAdmin />} />
            <Route path="articles" element={<ContentAdmin />} />
            <Route path="homepage" element={<HomepageAdmin />} />
            <Route path="settings" element={<SettingsAdmin />} />
          </Route>
          <Route element={<PublicShell locale={locale} onLocaleChange={setLocale} />}>
            <Route index element={<HomePage locale={locale} />} />
            <Route path="stays-transport" element={<StaysTransportPage locale={locale} />} />
            <Route path="about" element={<AboutTetebatuPage locale={locale} />} />
            <Route path="explore" element={<ExperienceRoute locale={locale} />} />
            <Route path="experiences" element={<ExperiencesPage locale={locale} />} />
            <Route path="services" element={<ExplorePage locale={locale} />} />
            <Route element={<div className="new-pages"><Outlet /></div>}>
              <Route path="services/:slug" element={<ServiceDetail locale={locale} />} />
              <Route path="guides" element={<Guides locale={locale} />} />
              <Route path="guides/:slug" element={<GuideDetail locale={locale} />} />
              <Route path="articles" element={<Articles locale={locale} />} />
              <Route path="articles/:slug" element={<ArticleDetail locale={locale} />} />
              <Route path="about-platform" element={<About locale={locale} platform />} />
              <Route path="*" element={<div className="wrap section">
                <h1>{pickLocale(locale, 'Halaman tidak ditemukan', 'Page not found', { de: 'Seite nicht gefunden', fr: 'Page introuvable', nl: 'Pagina niet gevonden', es: 'Página no encontrada' })}</h1>
                <Link className="btn" to="/">{pickLocale(locale, 'Kembali ke beranda', 'Back to home', { de: 'Zurück zur Startseite', fr: "Retour à l'accueil", nl: 'Terug naar home', es: 'Volver al inicio' })}</Link>
              </div>} />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  </AuthProvider>;
}
