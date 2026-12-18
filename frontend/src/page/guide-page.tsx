import { localize } from '../types/translations';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import api from '../services/api';
import './guides.css';
import { Award, Languages, Mail, MapPin, MessageCircle, Phone, Users } from 'lucide-react';
import { State } from './public-pages';
import { useApi, safeUrl, contactHref } from '../services/public';
import type { Guide } from '../services/guide.service';
import type { Locale } from '../types/locale';
import { tr } from '../data/i18n';

export function Guides({ locale }: { locale: Locale }) {
  const en = locale !== 'id';
  const r = useApi<Guide[]>('/v1/guides', locale);
  const [query, setQuery] = useState('');

  const t = (id: string, english: string, map: Partial<Record<Locale, string>> = {}) => tr(locale, id, english, map);
  const guides = (r.data || []).filter(guide => {
    const haystack = `${guide.name} ${guide.title || ''} ${guide.titleEn || ''} ${guide.languages || ''} ${guide.specialties || ''}`.toLowerCase();
    return haystack.includes(query.trim().toLowerCase());
  });

  return <section className="wrap section guide-directory">
    <div className="guides-banner">
    <span className="eyebrow">{t('Pemandu lokal', 'Local guides', { de: 'Lokale Guides', fr: 'Guides locaux', nl: 'Lokale gidsen', es: 'Guías locales' })}</span>
    <h1>{t('Jelajahi Tetebatu bersama pemandu lokal', 'Explore Tetebatu with local guides', { de: 'Entdecken Sie Tetebatu mit lokalen Guides', fr: 'Explorez Tetebatu avec des guides locaux', nl: 'Ontdek Tetebatu met lokale gidsen', es: 'Explora Tetebatu con guías locales' })}</h1>
    <p className="lead">{t('Kenali desa melalui cerita, jalur trekking, dan pengalaman bersama warga yang tumbuh di sini. Hubungi pemandu langsung untuk mengatur perjalanan Anda.', 'Discover the village through stories, trekking routes, and experiences with people who grew up here. Contact a guide directly to plan your trip.', { de: 'Entdecken Sie das Dorf durch Geschichten, Trekkingrouten und Erlebnisse mit Menschen, die hier aufgewachsen sind. Kontaktieren Sie einen Guide direkt für Ihre Reise.', fr: 'Découvrez le village à travers des histoires, des sentiers de randonnée et des expériences avec des habitants. Contactez un guide directement pour organiser votre voyage.', nl: 'Ontdek het dorp via verhalen, wandelroutes en ervaringen met mensen die hier zijn opgegroeid. Neem direct contact op met een gids voor uw reis.', es: 'Descubre el pueblo a través de historias, rutas de senderismo y experiencias con personas que crecieron aquí. Contacta directamente con un guía para planificar tu viaje.' })}</p>

    </div>
    {!r.data ? <State locale={locale} {...r} en={en} /> : <>
      <div className="guide-toolbar">
        <label className="guide-search">
          <Search size={18} />
          <span className="sr-only">{t('Cari pemandu', 'Search guides', { de: 'Guides suchen', fr: 'Rechercher des guides', nl: 'Gidsen zoeken', es: 'Buscar guías' })}</span>
          <input value={query} onChange={event => setQuery(event.target.value)} placeholder={t('Cari nama, bahasa, atau keahlian…', 'Search name, language, or specialty…', { de: 'Name, Sprache oder Spezialität suchen…', fr: 'Rechercher un nom, une langue ou une spécialité…', nl: 'Zoek naam, taal of specialiteit…', es: 'Buscar nombre, idioma o especialidad…' })} />
        </label>
        <span className="guide-count">{guides.length} {t('pemandu', 'guides', { de: 'Guides', fr: 'guides', nl: 'gidsen', es: 'guías' })}</span>
      </div>

      {guides.length ? <div className="service-grid guide-grid">
        {guides.map(guide => {
          const image = safeUrl(guide.images?.[0]?.url);
          const whatsapp = contactHref('WHATSAPP', guide.whatsapp || guide.phone || '', guide.name, en);
          const phone = contactHref('PHONE', guide.phone || '', guide.name, en);
          const email = contactHref('EMAIL', guide.email || '', guide.name, en);
          const title = en ? guide.titleEn || guide.title : guide.title;
          const bio = en ? guide.bioEn || guide.bio : guide.bio;
          return <article className="listing guide-card" key={guide.id}>
            <div className="listing-photo">
              {image ? <img loading="lazy" src={image} alt={guide.images?.[0]?.alt || guide.name} onError={event => { event.currentTarget.style.display = 'none'; }} /> : <Users size={42} />}
            </div>
            <div className="listing-body">
              {title && <span className="eyebrow">{title}</span>}
              <h3><Link to={'/guides/' + encodeURIComponent(guide.slug)}>{guide.name}</Link></h3>
              {bio && <p>{bio}</p>}
              <div className="guide-meta">
                {guide.languages && <span><Languages size={15} />{guide.languages}</span>}
                {guide.specialties && <span><MapPin size={15} />{guide.specialties}</span>}
                {guide.experienceYears != null && <span><Award size={15} />{guide.experienceYears} {t('tahun pengalaman', 'years of experience', { de: 'Jahre Erfahrung', fr: "ans d'expérience", nl: 'jaar ervaring', es: 'años de experiencia' })}</span>}
              </div>
              {(whatsapp || phone || email) && <div className="guide-contact">
                {whatsapp && <a href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={15} />WhatsApp</a>}
                {phone && <a href={phone}><Phone size={15} />{t('Telepon', 'Call', { de: 'Anrufen', fr: 'Appeler', nl: 'Bellen', es: 'Llamar' })}</a>}
                {email && <a href={email}><Mail size={15} />Email</a>}
              </div>}
              {!whatsapp && !phone && !email && <p className="guide-contact-empty">{t('Kontak belum tersedia.', 'Contact details are not available yet.', { de: 'Kontaktdaten sind noch nicht verfügbar.', fr: 'Les coordonnées ne sont pas encore disponibles.', nl: 'Contactgegevens zijn nog niet beschikbaar.', es: 'Los datos de contacto aún no están disponibles.' })}</p>}
              <Link className="guide-profile-link" to={'/guides/' + encodeURIComponent(guide.slug)}>{t('Kenali pemandu', 'Meet your guide', {de:'Guide kennenlernen',fr:'Découvrir le guide',nl:'Ontmoet je gids',es:'Conoce al guía'})}<ArrowRight size={17} /></Link>
            </div>
          </article>;
        })}
      </div> : <div className="admin-panel guide-empty">
        <Users size={36} strokeWidth={1.4} />
        <h2>{query ? t('Pemandu tidak ditemukan', 'No guides found', { de: 'Keine Guides gefunden', fr: 'Aucun guide trouvé', nl: 'Geen gidsen gevonden', es: 'No se encontraron guías' }) : t('Belum ada pemandu', 'No guides yet', { de: 'Noch keine Guides', fr: 'Pas encore de guides', nl: 'Nog geen gidsen', es: 'Aún no hay guías' })}</h2>
        <p>{query ? t('Coba kata kunci lain.', 'Try a different search.', { de: 'Versuchen Sie eine andere Suche.', fr: 'Essayez une autre recherche.', nl: 'Probeer een andere zoekopdracht.', es: 'Prueba otra búsqueda.' }) : t('Data pemandu akan tampil di sini setelah ditambahkan oleh admin.', 'Guide profiles will appear here once added by an admin.', { de: 'Guide-Profile erscheinen hier, sobald ein Admin sie hinzufügt.', fr: 'Les profils de guides apparaîtront ici après leur ajout par un administrateur.', nl: 'Gidsprofielen verschijnen hier zodra een beheerder ze toevoegt.', es: 'Los perfiles de guías aparecerán aquí cuando un administrador los añada.' })}</p>
      </div>}
    </>}
  </section>;
}

export function GuideDetail({ locale }: { locale: Locale }) {
  const { slug = '' } = useParams();
  const en = locale !== 'id';
  const t = (id: string, english: string) => tr(locale, id, english);
  const result = useQuery({
    queryKey: ['guide', slug],
    queryFn: async ({ signal }) => (await api.get<{ data: Guide }>('/v1/guides/' + encodeURIComponent(slug), { signal })).data.data,
    retry: false,
  });
  const guide = localize(result.data, locale);
  const missing = result.error && 'response' in result.error && (result.error.response as { status?: number })?.status === 404;
  if (!guide) return <section className="wrap section guide-detail"><Link className="guide-back" to="/guides"><ArrowLeft size={16} />{t('Semua pemandu', 'All guides')}</Link>
    {missing ? <div className="guide-unavailable"><Users size={36} /><h1>{t('Pemandu tidak ditemukan', 'Guide not found')}</h1><p>{t('Profil ini sudah tidak tersedia. Temukan pemandu lain di direktori.', 'This profile is no longer available. Browse the directory to find another guide.')}</p></div> : <State locale={locale} loading={result.isPending} error={result.isError} retry={() => void result.refetch()} en={en} />}
  </section>;
  const title = en ? guide.titleEn || guide.title : guide.title;
  const bio = en ? guide.bioEn || guide.bio : guide.bio;
  const photos = (guide.images || []).filter(image => safeUrl(image.url));
  const whatsapp = contactHref('WHATSAPP', guide.whatsapp || guide.phone || '', guide.name, en);
  const phone = contactHref('PHONE', guide.phone || '', guide.name, en);
  const email = contactHref('EMAIL', guide.email || '', guide.name, en);
  return <section className="wrap section guide-detail">
    <Link className="guide-back" to="/guides"><ArrowLeft size={16} />{t('Semua pemandu', 'All guides')}</Link>
    <div className="guide-detail-layout">
      <div className="guide-portrait">{photos[0] ? <img src={photos[0].url} alt={photos[0].alt || guide.name} onError={e => { e.currentTarget.style.display = 'none'; }} /> : <Users size={70} />}</div>
      <div className="guide-introduction"><span className="eyebrow">{t('Pemandu lokal · Tetebatu', 'Local guide · Tetebatu')}</span><h1>{guide.name}</h1>{title && <p className="guide-title">{title}</p>}
        <div className="guide-detail-facts">
          {guide.languages && <div><Languages /><span><small>{t('Bahasa', 'Languages')}</small>{guide.languages}</span></div>}
          {guide.experienceYears != null && <div><Award /><span><small>{t('Pengalaman', 'Experience')}</small>{guide.experienceYears} {t('tahun', 'years')}</span></div>}
        </div>
        <div className="guide-about"><h2>{t('Kenali ' + guide.name, 'Meet ' + guide.name)}</h2><p>{bio || t('Hubungi pemandu untuk mengenal lebih jauh pengalaman dan aktivitas yang ditawarkan.', 'Contact this guide to learn more about their experience and activities.')}</p></div>
        {guide.specialties && <div className="guide-specialties"><h2>{t('Keahlian & aktivitas', 'Specialties & activities')}</h2><div>{guide.specialties.split(/[,;\n]/).filter(Boolean).map((item, i) => <span key={i}><MapPin size={14} />{item.trim()}</span>)}</div></div>}
      </div>
      <aside className="guide-book"><MessageCircle size={26} /><h2>{t('Rencanakan perjalananmu', 'Plan your visit')}</h2><p>{t('Diskusikan tanggal, rute, jumlah peserta, dan biaya langsung bersama pemandu.', 'Discuss dates, routes, group size and prices directly with your guide.')}</p>
        {whatsapp && <a className="guide-whatsapp" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17} />WhatsApp</a>}
        {phone && <a href={phone}><Phone size={16} />{t('Telepon pemandu', 'Call your guide')}</a>}
        {email && <a href={email}><Mail size={16} />Email</a>}
        {!whatsapp && !phone && !email && <p>{t('Kontak belum tersedia.', 'Contact details are not available yet.')}</p>}
      </aside>
    </div>
    {photos.length > 1 && <div className="guide-gallery"><h2>{t('Bersama pemandumu', 'With your guide')}</h2><div>{photos.slice(1).map(photo => <img key={photo.id} src={photo.url} alt={photo.alt || guide.name} loading="lazy" />)}</div></div>}
  </section>;
}
