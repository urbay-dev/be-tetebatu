import { useMemo, useState } from 'react';
import { useApi, priceText, contactHref } from '../services/public';
import type { Service } from '../services/service.service';
import type { Locale } from '../types/locale';
import { TravelIcon } from '../icon/travel-icons';
import { ExploreIcon } from '../icon/explore-icon';
import { LocalLink } from '../components/ui';
import { State } from './public-pages';
import { tr } from '../data/i18n';
import './stays-transport.css';

const wrap = 'mx-auto w-[calc(100%-40px)] max-w-[1280px] min-[601px]:w-[calc(100%-72px)] min-[1101px]:w-[calc(100%-128px)]';
const STAY_SLUGS = ['accommodation'];
const TRANSPORT_SLUGS = ['car-driver', 'car-drivers', 'motorcycle-taxi', 'motorcycle-taxis', 'transport', 'transportation'];

const checkIcon = <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 text-[#4c7a58]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m20 6-11 11-5-5" /></svg>;

function categoryLabel(service: Service, id: boolean) {
  return service.category ? (id ? service.category.name : service.category.nameEn || service.category.name) : '';
}

function serviceDescription(service: Service, id: boolean) {
  return (id ? service.shortDescription || service.description : service.shortDescriptionEn || service.descriptionEn || service.description) || '';
}

function priceLabel(service: Service, id: boolean) {
  const price = service.prices?.[0];
  return price ? priceText(price, !id) : tr(id ? 'id' : 'en', 'Hubungi untuk harga', 'Contact for price');
}

function ServiceCard({ service, locale, icon }: { service: Service; locale: Locale; icon: string }) {
  const id = locale === 'id';
  const image = service.images?.[0]?.url;
  const description = serviceDescription(service, id);
  const facilities = (service.facilities || []).map(f => (id ? f.name : f.nameEn || f.name)).filter(Boolean).slice(0, 3);
  const contact = (service.contacts || [])[0];
  const contactLink = (contact && contactHref(contact.type, contact.value, service.name, !id)) || `/services/${service.slug}#svc-book`;
  const area = service.area?.name || service.address || tr(locale, 'Lokasi belum diisi', 'Location not provided', { de: 'Ort nicht angegeben', fr: 'Lieu non renseigné', nl: 'Locatie niet opgegeven', es: 'Ubicación no indicada' });
  const badge = service.isFeatured
    ? tr(locale, 'Unggulan', 'Featured', { de: 'Empfohlen', fr: 'En vedette', nl: 'Uitgelicht', es: 'Destacado' })
    : service.isRecommended
      ? tr(locale, 'Rekomendasi', 'Recommended', { de: 'Empfohlen', fr: 'Recommandé', nl: 'Aanbevolen', es: 'Recomendado' })
      : '';
  return (
    <article className="st-card group flex flex-col overflow-hidden rounded-[18px] border border-[#e6e3da] bg-[#fffdf9] transition duration-200 hover:-translate-y-1 hover:border-[#c6d3bf] hover:shadow-[0_18px_40px_#203c2b14]">
      <div className="st-photo relative aspect-[4/3] overflow-hidden bg-[#e7ecdf]">
        {image ? (
          <img src={image} alt={service.images?.[0]?.alt || service.name} loading="lazy" className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-[1.04]" onError={event => { event.currentTarget.style.visibility = 'hidden'; }} />
        ) : (
          <div className="grid size-full place-items-center text-[#7b8c73]">
            <TravelIcon kind={icon} className="size-10" />
          </div>
        )}
        {badge && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#244f36]/95 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">
            <span aria-hidden="true">★</span>{badge}
          </span>
        )}
        <span className="st-photo-price absolute bottom-3 right-3 rounded-full bg-[#fffdf9f0] px-3 py-1 text-[11px] font-semibold text-[#1d3927] shadow-sm backdrop-blur">{priceLabel(service, id)}</span>
      </div>
      <div className="st-info flex flex-1 flex-col gap-2 p-4 min-[601px]:p-5">
        <p className="flex items-center gap-1.5 text-[11px] text-[#6a7266]">
          <TravelIcon kind="location" className="size-3.5 shrink-0" />
          <span className="truncate">{area}</span>
        </p>
        <h3 className="text-[17px] font-semibold leading-snug text-[#1d3927]">{service.name}</h3>
        {description && <p className="line-clamp-2 text-[12.5px] leading-relaxed text-[#6a7266]">{description}</p>}
        {facilities.length > 0 && (
          <ul className="mt-1 flex flex-wrap gap-1.5">
            {facilities.map(facility => (
              <li key={facility} className="inline-flex items-center gap-1 rounded-full bg-[#f1f0e8] px-2 py-0.5 text-[10px] text-[#4c5a49]">
                {checkIcon}{facility}
              </li>
            ))}
          </ul>
        )}
        <div className="st-actions mt-auto flex items-center gap-2 pt-3"><strong className="st-price">{priceLabel(service, id)}</strong>
          <a href={contactLink} target={contactLink.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full border border-[#c9d3c4] px-3 text-[11.5px] font-semibold text-[#234a33] transition hover:bg-[#edf1e6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315c3e]">
            <ExploreIcon name="people" className="size-3.5" />
            {tr(locale, 'Kontak', 'Contact', { de: 'Kontakt', fr: 'Contact', nl: 'Contact', es: 'Contacto' })}
          </a>
          <LocalLink href={`/services/${service.slug}`} className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#244f36] px-3 text-[11.5px] font-semibold text-white transition hover:bg-[#173c26] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315c3e]">
            {tr(locale, 'Detail', 'Details', { de: 'Details', fr: 'Détails', nl: 'Details', es: 'Detalles' })}
            <ExploreIcon name="arrow" className="size-3.5" />
          </LocalLink>
        </div>
      </div>
    </article>
  );
}

type DirectoryProps = {
  id: string;
  icon: string;
  kicker: string;
  title: string;
  description: string;
  services: Service[];
  locale: Locale;
  trustBadges: string[];
  viewAllHref: string;
  viewAllLabel: string;
  muted?: boolean;
};

function Directory({ id, icon, kicker, title, description, services, locale, trustBadges, viewAllHref, viewAllLabel, muted = false }: DirectoryProps) {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('all');
  const [price, setPrice] = useState('all');
  const [sort, setSort] = useState('popular');

  const typeOptions = useMemo(() => {
    const seen = new Map<string, string>();
    services.forEach(service => {
      const slug = service.category?.slug;
      if (slug && !seen.has(slug)) seen.set(slug, categoryLabel(service, locale === 'id'));
    });
    return [...seen.entries()];
  }, [services, locale]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    let list = services.filter(service => {
      if (type !== 'all' && service.category?.slug !== type) return false;
      if (needle && !`${service.name} ${service.description || ''}`.toLowerCase().includes(needle)) return false;
      if (price !== 'all') {
        if (service.prices?.[0]?.minPrice == null) return false;
        const value = Number(service.prices[0].minPrice);
        if (price === 'low' && value >= 300000) return false;
        if (price === 'mid' && (value < 300000 || value > 750000)) return false;
        if (price === 'high' && value <= 750000) return false;
      }
      return true;
    });
    list = [...list].sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : Number(b.isRecommended) - Number(a.isRecommended)));
    return list;
  }, [services, query, type, price, sort]);

  return (
    <section id={id} className={`st-directory scroll-mt-24 ${muted ? 'bg-[#f2f0e7]' : ''}`}>
      <div className={`${wrap} st-directory-inner py-14 min-[801px]:py-20`}>
        <div className="st-section-heading flex flex-col gap-6 min-[901px]:flex-row min-[901px]:items-end min-[901px]:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-[10.5px] font-semibold uppercase leading-[1.4] tracking-[.16em] text-[#244f36]">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#e7eddf] text-[#244f36]"><TravelIcon kind={icon} className="size-5" /></span>
              {kicker}
            </p>
            <h2 className="mt-4 text-[clamp(30px,3.4vw,42px)] font-medium leading-[1.08] tracking-[-.04em] text-[#1d3927]">{kicker}</h2>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-[#5b655a]">{description}</p>
          </div>
          {trustBadges.length > 0 && (
            <ul className="flex flex-wrap gap-2 min-[901px]:max-w-[300px] min-[901px]:justify-end">
              {trustBadges.map(badge => (
                <li key={badge} className="inline-flex items-center gap-1.5 rounded-full border border-[#dfe5d6] bg-[#f4f6ee] px-2.5 py-1 text-[10px] font-medium text-[#3b5340]">
                  {checkIcon}{badge}
                </li>
              ))}
            </ul>
          )}
        </div>

        <form role="search" onSubmit={event => event.preventDefault()} className="st-search mt-7 flex flex-col gap-2 rounded-2xl border border-[#e6e3da] bg-[#fffdfa] p-2 min-[701px]:flex-row min-[701px]:items-center">
          <label className="flex min-h-11 min-w-0 flex-1 items-center gap-2.5 rounded-xl px-3 text-[#5f6b5c]">
            <TravelIcon kind="search" className="size-4 shrink-0" />
            <span className="sr-only">{tr(locale, `Cari ${title.toLowerCase()}`, `Search ${title.toLowerCase()}`)}</span>
            <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={locale === 'id' ? `Cari ${title.toLowerCase()}…` : `Search ${title.toLowerCase()}…`} className="min-w-0 flex-1 border-0 bg-transparent text-[13px] outline-none" />
          </label>
          {typeOptions.length > 0 && (
            <select aria-label={tr(locale, 'Jenis', 'Type', { de: 'Typ', fr: 'Type', nl: 'Type', es: 'Tipo' })} value={type} onChange={event => setType(event.target.value)} className="min-h-11 rounded-xl border border-[#ece9e0] bg-transparent px-3 text-[11.5px] text-[#3d4f3f]">
              <option value="all">{tr(locale, 'Semua jenis', 'All types', { de: 'Alle Typen', fr: 'Tous les types', nl: 'Alle types', es: 'Todos los tipos' })}</option>
              {typeOptions.map(([slug, name]) => <option key={slug} value={slug}>{name}</option>)}
            </select>
          )}
          <select aria-label={tr(locale, 'Harga', 'Price', { de: 'Preis', fr: 'Prix', nl: 'Prijs', es: 'Precio' })} value={price} onChange={event => setPrice(event.target.value)} className="min-h-11 rounded-xl border border-[#ece9e0] bg-transparent px-3 text-[11.5px] text-[#3d4f3f]">
            <option value="all">{tr(locale, 'Semua harga', 'All prices', { de: 'Alle Preise', fr: 'Tous les prix', nl: 'Alle prijzen', es: 'Todos los precios' })}</option>
            <option value="low">{tr(locale, '< 300rb', '< 300k', { de: '< 300 Tsd.', fr: '< 300k', nl: '< 300k', es: '< 300k' })}</option>
            <option value="mid">300rb – 750rb</option>
            <option value="high">{tr(locale, '> 750rb', '> 750k', { de: '> 750 Tsd.', fr: '> 750k', nl: '> 750k', es: '> 750k' })}</option>
          </select>
        </form>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p role="status" aria-live="polite" className="text-[11.5px] text-[#657063]">
            {tr(locale, `${results.length} ${title.toLowerCase()} ditemukan`, `${results.length} ${title.toLowerCase()} found`, { de: `${results.length} ${title.toLowerCase()} gefunden`, fr: `${results.length} ${title.toLowerCase()} trouvés`, nl: `${results.length} ${title.toLowerCase()} gevonden`, es: `${results.length} ${title.toLowerCase()} encontrados` })}
          </p>
          <label className="flex items-center gap-2 text-[11px] text-[#657063]">
            {tr(locale, 'Urutkan:', 'Sort by:', { de: 'Sortieren:', fr: 'Trier :', nl: 'Sorteren:', es: 'Ordenar:' })}
            <select aria-label={tr(locale, 'Urutkan', 'Sort by', { de: 'Sortieren', fr: 'Trier', nl: 'Sorteren', es: 'Ordenar' })} value={sort} onChange={event => setSort(event.target.value)} className="min-h-9 rounded-full border border-[#ece9e0] bg-transparent px-3 text-[11px]">
              <option value="popular">{tr(locale, 'populer', 'popular', { de: 'beliebt', fr: 'populaires', nl: 'populair', es: 'populares' })}</option>
              <option value="name">{tr(locale, 'nama', 'name', { de: 'Name', fr: 'nom', nl: 'naam', es: 'nombre' })}</option>
            </select>
          </label>
        </div>

        {results.length > 0 ? (
          <div className="st-results mt-5 grid gap-4 min-[601px]:grid-cols-2 min-[1101px]:grid-cols-3">
            {results.map(service => <ServiceCard key={service.id} service={service} locale={locale} icon={icon} />)}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-[#cbd5c4] bg-[#fffdfa]/60 p-10 text-center">
            <TravelIcon kind={icon} className="mx-auto size-8 text-[#8a9a83]" />
            <p className="mt-3 text-[13px] text-[#6e7666]">{tr(locale, 'Belum ada yang cocok dengan pencarianmu.', 'Nothing matches your search yet.', { de: 'Noch nichts passt zu deiner Suche.', fr: 'Rien ne correspond encore à votre recherche.', nl: 'Nog niets komt overeen met je zoekopdracht.', es: 'Nada coincide todavía con tu búsqueda.' })}</p>
            <button type="button" onClick={() => { setQuery(''); setType('all'); setPrice('all'); }} className="mt-4 inline-flex min-h-10 items-center rounded-full bg-[#244f36] px-5 text-[11.5px] font-semibold text-white transition hover:bg-[#173c26]">
              {tr(locale, 'Reset pencarian', 'Reset search', { de: 'Suche zurücksetzen', fr: 'Réinitialiser la recherche', nl: 'Zoekopdracht resetten', es: 'Restablecer búsqueda' })}
            </button>
          </div>
        )}

        <div className="mt-6">
          <LocalLink href={viewAllHref} className="inline-flex min-h-10 items-center gap-1.5 text-[12px] font-semibold text-[#244f36] underline underline-offset-4 transition hover:text-[#173c26]">
            {viewAllLabel}
            <ExploreIcon name="arrow" className="size-3.5" />
          </LocalLink>
        </div>
      </div>
    </section>
  );
}

export function StaysTransportPage({ locale }: { locale: Locale }) {
  const id = locale === 'id';
  const response = useApi<Service[]>('/v1/services?limit=100&sort=isRecommended&order=desc', locale);
  const services = response.data ?? [];
  const stays = services.filter(service => STAY_SLUGS.includes(service.category?.slug));
  const transports = services.filter(service => TRANSPORT_SLUGS.includes(service.category?.slug));

  const trustPoints = [
    tr(locale, 'Mendukung warga lokal', 'Supports local families', { de: 'Unterstützt Einheimische', fr: 'Soutient les habitants', nl: 'Steunt dorpsbewoners', es: 'Apoya a las familias locales' }),
    tr(locale, 'Bayar langsung ke penyedia', 'Pay the provider directly', { de: 'Direkt an den Anbieter zahlen', fr: 'Payez directement le prestataire', nl: 'Betaal direct aan de aanbieder', es: 'Paga directamente al proveedor' }),
    tr(locale, 'Tanpa akun, tanpa komisi', 'No account, no commission', { de: 'Kein Konto, keine Provision', fr: 'Sans compte, sans commission', nl: 'Geen account, geen commissie', es: 'Sin cuenta, sin comisión' }),
  ];

  return (
    <div className="st-page bg-[#faf8f3] text-[#17281d]">
      <section className="st-hero relative isolate flex min-h-[clamp(440px,62vh,580px)] items-end overflow-hidden text-white">
        <img src="/images/generated/tetebatu-hero-v2.png" alt="" aria-hidden="true" className="absolute inset-0 -z-2 size-full object-cover object-[center_58%]" />
        <div className="absolute inset-0 -z-1 bg-[linear-gradient(180deg,#0c231744_0%,#0c231400_30%,#081f15e0_100%)]" />
        <div className={`${wrap} relative pb-14 pt-28 min-[601px]:pb-16`}>
          <p className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#d7e6cf]">{tr(locale, 'Desa Tetebatu, Lombok', 'Tetebatu village, Lombok', { de: 'Dorf Tetebatu, Lombok', fr: 'Village de Tetebatu, Lombok', nl: 'Dorp Tetebatu, Lombok', es: 'Pueblo de Tetebatu, Lombok' })}</p>
          <h1 className="mt-3 max-w-[18ch] text-[clamp(34px,5.4vw,58px)] font-medium leading-[1.02] tracking-[-.045em] text-white">
            {tr(locale, 'Penginapan & Transportasi', 'Stays & Transportation', { de: 'Unterkunft & Transport', fr: 'Séjour et transport', nl: 'Verblijf & vervoer', es: 'Alojamiento y transporte' })}
          </h1>
          <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-[#e7efe1]">
            {tr(locale, 'Temukan penginapan yang nyaman dan transportasi lokal yang andal untuk menemani perjalananmu di Tetebatu.', 'Find comfortable places to stay and reliable local transport to support your journey in Tetebatu.', { de: 'Finde gemütliche Unterkünfte und zuverlässigen lokalen Transport für deine Reise in Tetebatu.', fr: 'Trouvez des hébergements confortables et des transports locaux fiables pour votre voyage à Tetebatu.', nl: 'Vind comfortabele verblijven en betrouwbaar lokaal vervoer voor je reis in Tetebatu.', es: 'Encuentra alojamientos cómodos y transporte local fiable para tu viaje en Tetebatu.' })}
          </p>
          <div className="st-old-tabs mt-7 inline-flex rounded-full border border-white/25 bg-white/10 p-1 backdrop-blur-sm">
            <a href="#stay" className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#f4f1e6] px-4 text-[11.5px] font-semibold text-[#173c26] transition hover:bg-white">{tr(locale, 'Penginapan', 'Accommodation', { de: 'Unterkunft', fr: 'Hébergement', nl: 'Verblijf', es: 'Alojamiento' })}</a>
            <a href="#transport" className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 text-[11.5px] font-semibold text-white transition hover:bg-white/10">{tr(locale, 'Transportasi', 'Transportation', { de: 'Transport', fr: 'Transport', nl: 'Vervoer', es: 'Transporte' })}</a>
          </div>
        </div>
      </section>

      <div className={`${wrap} st-switchbar relative z-10 -mt-7`}>
<nav aria-label={tr(locale, 'Bagian layanan', 'Service sections')}><a href="#stay"><TravelIcon kind="accommodation" />{tr(locale, 'Penginapan', 'Accommodation')}</a><a href="#transport"><TravelIcon kind="car-drivers" />{tr(locale, 'Transportasi', 'Transportation')}</a></nav>
        <ul className="grid gap-2 rounded-2xl border border-[#e6e3da] bg-[#fffdfa] p-2.5 shadow-[0_14px_30px_#203c2b10] min-[701px]:grid-cols-3">
          {trustPoints.map(point => (
            <li key={point} className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[11.5px] font-medium text-[#3b5340]">
              <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[#e7eddf]">{checkIcon}</span>
              {point}
            </li>
          ))}
        </ul>
      </div>

      {response.loading || response.error ? (
        <div>
          <State locale={locale} loading={response.loading} error={response.error} retry={response.retry} en={!id} />
        </div>
      ) : (
        <div className="st-columns">
          <Directory
            id="stay"
            icon="accommodation"
            kicker={tr(locale, 'Penginapan', 'Accommodation', { de: 'Unterkunft', fr: 'Hébergement', nl: 'Verblijf', es: 'Alojamiento' })}
            title={tr(locale, 'Tempat menginap di Tetebatu', 'Places to stay in Tetebatu', { de: 'Unterkünfte in Tetebatu', fr: 'Où séjourner à Tetebatu', nl: 'Verblijven in Tetebatu', es: 'Dónde alojarse en Tetebatu' })}
            description={tr(locale, 'Dari homestay keluarga hingga villa pribadi, pilih tempat menginap yang nyaman dan autentik di tengah desa.', 'From family homestays to private villas, choose a comfortable and authentic place to stay in the heart of the village.', { de: 'Von Familienunterkünften bis zu privaten Villen – wähle eine komfortable und authentische Unterkunft im Herzen des Dorfes.', fr: 'Des homestays familiaux aux villas privées, choisissez un hébergement confortable et authentique au cœur du village.', nl: 'Van familievriendelijke homestays tot privévilla\'s: kies een comfortabel en authentiek verblijf midden in het dorp.', es: 'Desde alojamientos familiares hasta villas privadas, elige un lugar cómodo y auténtico en el corazón del pueblo.' })}
            services={stays}
            locale={locale}
            trustBadges={[
              tr(locale, 'Mendukung warga lokal', 'Support local community', { de: 'Unterstützt die Dorfgemeinschaft', fr: 'Soutient la communauté', nl: 'Steunt de gemeenschap', es: 'Apoya a la comunidad' }),
              tr(locale, 'Penyedia terpercaya', 'Trusted providers', { de: 'Vertrauenswürdige Anbieter', fr: 'Prestataires de confiance', nl: 'Betrouwbare aanbieders', es: 'Proveedores de confianza' }),
              tr(locale, 'Pengalaman asli Tetebatu', 'Authentic Tetebatu experience', { de: 'Authentisches Tetebatu-Erlebnis', fr: 'Expérience authentique de Tetebatu', nl: 'Authentieke Tetebatu-ervaring', es: 'Experiencia auténtica de Tetebatu' }),
            ]}
            viewAllHref="/explore?category=accommodation"
            viewAllLabel={tr(locale, 'Lihat semua penginapan', 'View all accommodation', { de: 'Alle Unterkünfte ansehen', fr: 'Voir tous les hébergements', nl: 'Alle verblijven bekijken', es: 'Ver todos los alojamientos' })}
          />
          <Directory
            id="transport"
            icon="car-drivers"
            kicker={tr(locale, 'Transportasi', 'Transportation', { de: 'Transport', fr: 'Transport', nl: 'Vervoer', es: 'Transporte' })}
            title={tr(locale, 'Transportasi lokal', 'Local transport', { de: 'Lokaler Transport', fr: 'Transport local', nl: 'Lokaal vervoer', es: 'Transporte local' })}
            description={tr(locale, 'Sewa mobil dengan driver atau ojek lokal untuk menjelajahi Tetebatu dan sekitarnya dengan mudah.', 'Hire a car with a driver or a local motorbike taxi to explore Tetebatu and the surrounding area with ease.', { de: 'Miete ein Auto mit Fahrer oder ein lokales Motorradtaxi, um Tetebatu und Umgebung bequem zu erkunden.', fr: 'Louez une voiture avec chauffeur ou un taxi-moto local pour explorer Tetebatu et ses environs facilement.', nl: 'Huur een auto met chauffeur of een lokale motortaxi om Tetebatu en omgeving makkelijk te verkennen.', es: 'Alquila un coche con conductor o un taxi-moto local para explorar Tetebatu y sus alrededores con facilidad.' })}
            services={transports}
            locale={locale}
            trustBadges={[
              tr(locale, 'Driver lokal', 'Local drivers', { de: 'Lokale Fahrer', fr: 'Chauffeurs locaux', nl: 'Lokale chauffeurs', es: 'Conductores locales' }),
              tr(locale, 'Harga transparan', 'Transparent pricing', { de: 'Transparente Preise', fr: 'Prix transparents', nl: 'Transparante prijzen', es: 'Precios transparentes' }),
              tr(locale, 'Antar-jemput', 'Pick-up & drop-off', { de: 'Abholung & Transfer', fr: 'Prise en charge', nl: 'Ophalen & wegbrengen', es: 'Recogida y traslado' }),
            ]}
            viewAllHref="/explore?category=car-driver"
            viewAllLabel={tr(locale, 'Lihat semua transportasi', 'View all transportation', { de: 'Alle Transporte ansehen', fr: 'Voir tous les transports', nl: 'Al het vervoer bekijken', es: 'Ver todo el transporte' })}
            muted
          />

        </div>
      )}
    </div>
  );
}
