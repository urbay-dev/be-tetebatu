import { localize } from '../types/translations';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApi, priceText } from '../services/public';
import type { Category, PageData } from '../services/public';
import type { Service } from '../services/service.service';
import type { Stay } from '../data/stays';
import api from '../services/api';
import { State } from './public-pages';
import type { Locale } from '../types/locale';
import { StayCard, primaryButton } from '../components/stay-card';
import { BookingSummary } from '../components/booking-summary';
import { ExploreIcon } from '../icon/explore-icon';
import { TravelIcon } from '../icon/travel-icons';
import { tr, ui } from '../data/i18n';

const wrap = 'mx-auto w-[calc(100%-40px)] max-w-[1376px] sm:w-[calc(100%-72px)] xl:w-[calc(100%-112px)]';

const categoryIconPalette = ['tourist-attractions', 'accommodation', 'restaurants', 'coffee-shops', 'tours-activities', 'car-drivers', 'motorcycle-taxis', 'grid', 'globe', 'location'];
const categoryIcons: Record<string, string> = {
  'tourist-attractions': 'tourist-attractions',
  accommodation: 'accommodation',
  restaurants: 'restaurants',
  'coffee-shops': 'coffee-shops',
  'tours-activities': 'tours-activities',
  'car-drivers': 'car-drivers',
  'car-driver': 'car-drivers',
  'motorcycle-taxis': 'motorcycle-taxis',
  'motorcycle-taxi': 'motorcycle-taxis',
};
function categoryIcon(slug: string, index = 0) {
  return categoryIcons[slug] ?? categoryIconPalette[Math.max(0, index) % categoryIconPalette.length];
}

export function ExplorePage({ locale }: { locale: Locale }) {
  const id = locale === 'id';
  const [query, setQuery] = useState(() => new URLSearchParams(location.search).get('q') ?? '');
  const [search, setSearch] = useState(query);
  const [area, setArea] = useState('');
  const [params,setParams]=useSearchParams();
  const type=params.get('category')||'All';
  const setType=(value:string)=>{setPage(1);setParams(value==='All'?{}:{category:value})};
  const categories=useApi<Category[]>('/v1/categories', locale);
  const areas=useApi<{id:string;name:string}[]>('/v1/areas', locale);
  const [page,setPage]=useState(1),[data,setData]=useState<PageData<Service>>(),[loading,setLoading]=useState(true),[error,setError]=useState(false),[attempt,setAttempt]=useState(0); 
  const [sort, setSort] = useState('recommended');
  const [savedOnly, setSavedOnly] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(() => { try { return JSON.parse(localStorage.getItem('tetebatu-favorites') ?? '[]'); } catch { return []; } });
  const [selectedId,setSelectedId]=useState('');
  const selectedCategory=categories.data?.find(c=>c.slug===type);
  const stays:Stay[]=localize(data?.data||[], locale).map(s=>({id:s.id,name:s.name,type:s.category?.slug,area:s.area?.name||s.address||tr(locale,'Lokasi belum diisi','Location not provided',{de:'Ort nicht angegeben',fr:'Lieu non renseigné',nl:'Locatie niet opgegeven',es:'Ubicación no indicada'}),image:s.images?.[0]?.url||'',price:s.prices?.[0]?.minPrice!=null?Number(s.prices[0].minPrice):NaN,rating:0,reviews:0,amenities:[],badge:s.isRecommended?'choice':undefined,source:s,priceLabel:s.prices?.[0]?priceText(s.prices[0],!id):tr(locale,'Tanyakan harga','Ask for price',{de:'Preis auf Anfrage',fr:'Prix sur demande',nl:'Prijs op aanvraag',es:'Precio a consultar'})}));
  const selected=stays.find(s=>s.id===selectedId)||stays[0];
  const setSelected=(stay:Stay)=>setSelectedId(stay.id);
  const [arrival, setArrival] = useState('');
  const [departure, setDeparture] = useState('');
  const [guests, setGuests] = useState('2');
  const [today] = useState(() => { const now = new Date(); return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`; });
  useEffect(()=>{const c=new AbortController();setLoading(true);setError(false);const q=new URLSearchParams({page:String(page),limit:'12',search,sort:sort==='name'?'name':'isRecommended',order:sort==='name'?'asc':'desc'});if(type!=='All')q.set('category',type);if(area)q.set('area',area);api.get('/v1/services?'+q,{signal:c.signal}).then(r=>setData(r.data)).catch(()=>{if(!c.signal.aborted)setError(true)}).finally(()=>{if(!c.signal.aborted)setLoading(false)});return()=>c.abort()},[search,type,area,sort,page,attempt]);
  const invalid = Boolean(arrival && departure && departure <= arrival);
  const results = stays.filter(stay=>!savedOnly||favorites.includes(stay.id));
  function toggleFavorite(key: string) { const next = favorites.includes(key) ? favorites.filter(x => x !== key) : [...favorites, key]; setFavorites(next); try { localStorage.setItem('tetebatu-favorites', JSON.stringify(next)); } catch { /* Saving remains available for this session. */ } }
  return <div className="pb-8">
    <section className="relative isolate min-h-67 overflow-hidden pb-14 pt-8 text-white sm:pt-7">
      <img src="/images/generated/tetebatu-hero-v2.png" alt={tr(locale, 'Ilustrasi lanskap Tetebatu', 'Illustrated Tetebatu landscape', { de: 'Illustrierte Landschaft von Tetebatu', fr: 'Paysage illustré de Tetebatu', nl: 'Geïllustreerd landschap van Tetebatu', es: 'Paisaje ilustrado de Tetebatu' })} fetchPriority="high" className="absolute inset-0 -z-20 size-full object-cover object-[center_52%]" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#153a25eb] via-[#16352255] to-transparent" />
      <div className={wrap}>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 py-1 pl-2 pr-3 text-xs backdrop-blur-sm"><TravelIcon kind={selectedCategory ? categoryIcon(selectedCategory.slug, categories.data?.findIndex(c => c.slug === type)) : 'grid'} className="size-4" />{selectedCategory?(id?selectedCategory.name:selectedCategory.nameEn||selectedCategory.name):tr(locale,'Layanan wisata','Tourism services',{de:'Tourismusangebote',fr:'Services touristiques',nl:'Toeristische diensten',es:'Servicios turísticos'})}</span>
        <h1 className="mt-2 text-[44px] leading-[.98] sm:text-[58px]">{tr(locale, 'Temukan tempatmu', 'Find your experience', { de: 'Finde dein Erlebnis', fr: 'Trouvez votre expérience', nl: 'Vind jouw ervaring', es: 'Encuentra tu experiencia' })}<br />{tr(locale, 'di Tetebatu', 'in Tetebatu', { de: 'in Tetebatu', fr: 'à Tetebatu', nl: 'in Tetebatu', es: 'en Tetebatu' })}</h1>
        <p className="mt-3 max-w-xl text-xs text-white/90 sm:text-sm">{tr(locale, 'Temukan layanan wisata dan hubungi penyedia lokal secara langsung.', 'Discover tourism services and connect directly with local providers.', { de: 'Entdecke Tourismusangebote und kontaktiere lokale Anbieter direkt.', fr: 'Découvrez les services touristiques et contactez directement les prestataires locaux.', nl: 'Ontdek toeristische diensten en neem direct contact op met lokale aanbieders.', es: 'Descubre servicios turísticos y contacta directamente con proveedores locales.' })}</p>
      </div>
    </section>
    <div className={wrap}>
      <form role="search" aria-label={ui.searchServices(locale)} onSubmit={e => { e.preventDefault(); setSearch(query); setPage(1); }} className="relative z-10 -mt-7 grid grid-cols-2 items-center gap-3 rounded-[20px] bg-[#fffdfa] p-4 shadow-[0_6px_25px_#21331b12] sm:grid-cols-2 lg:grid-cols-[minmax(160px,1fr)_150px_130px_130px_120px_110px] lg:gap-0 lg:p-2.5 [&_input]:min-w-0 [&_input]:w-full [&_input]:bg-transparent [&_input]:text-xs [&_select]:min-w-0 [&_select]:w-full [&_select]:bg-transparent [&_select]:text-xs">
        <label className="flex min-h-11 items-center gap-3 px-3 col-span-2 lg:col-span-1"><TravelIcon kind="search" /><span className="sr-only">{ui.searchServices(locale)}</span><input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder={ui.searchPlaceholderExplore(locale)} /></label>
        <label className="col-span-2 flex min-h-11 items-center gap-2 border-[#e5e3dc] px-3 lg:col-span-1 lg:border-l"><TravelIcon kind="location" className="size-[18px]" /><span className="sr-only">{ui.location(locale)}</span><select value={area} onChange={e => {setArea(e.target.value); setPage(1)}}><option value="">{ui.allLocations(locale)}</option>{areas.data?.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}</select></label>
        <label className="block border-[#e5e3dc] px-3 text-[10px] text-[#71756a] lg:border-l">{tr(locale, 'Check-in', 'Check-in', { de: 'Check-in', fr: 'Arrivée', nl: 'Check-in', es: 'Llegada' })}<input aria-label="Check-in" type="date" min={today} value={arrival} onChange={e => setArrival(e.target.value)} className="block min-h-8 text-[#253b29]" /></label>
        <label className="block border-[#e5e3dc] px-3 text-[10px] text-[#71756a] lg:border-l">{tr(locale, 'Check-out', 'Check-out', { de: 'Check-out', fr: 'Départ', nl: 'Check-out', es: 'Salida' })}<input aria-label="Check-out" type="date" min={arrival || today} value={departure} onChange={e => setDeparture(e.target.value)} aria-invalid={invalid} aria-describedby={invalid ? 'date-error' : undefined} className="block min-h-8 text-[#253b29]" /></label>
        <label className="flex min-h-11 items-center gap-2 border-[#e5e3dc] px-3 lg:border-l"><ExploreIcon name="people" /><span className="sr-only">{ui.guests(locale)}</span><select value={guests} onChange={e => setGuests(e.target.value)}>{[1, 2, 3, 4, 5, 6].map(n => <option value={n} key={n}>{n} {ui.guest(locale)}</option>)}</select></label>
        <button type="submit" className={primaryButton}>{ui.search(locale)} <ExploreIcon name="arrow" /></button>
      </form>
      {invalid && <p id="date-error" role="alert" className="mt-3 text-xs text-red-700">{ui.dateError(locale)}</p>}
      <div className="mt-7 grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_270px] xl:gap-10">
        <section aria-label={tr(locale, 'Daftar layanan', 'Service listings', { de: 'Dienstangebote', fr: 'Liste des services', nl: 'Dienstenoverzicht', es: 'Listado de servicios' })}>
          {(loading||error)&&<State locale={locale} loading={loading} error={error} retry={()=>setAttempt(n=>n+1)} en={!id}/>}<h2 className="sr-only">{tr(locale, 'Daftar layanan', 'Service listings', { de: 'Dienstangebote', fr: 'Liste des services', nl: 'Dienstenoverzicht', es: 'Listado de servicios' })}</h2>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2" role="group" aria-label={tr(locale, 'Kategori layanan', 'Service category', { de: 'Dienstkategorie', fr: 'Catégorie de service', nl: 'Dienstcategorie', es: 'Categoría de servicio' })}>
              {['All', ...(categories.data || []).map(c => c.slug)].map((value, index) => (
                <button type="button" key={value} aria-pressed={type === value} onClick={() => setType(value)} className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 text-[11px] transition hover:border-[#789375] ${type === value ? 'border-[#294f37] bg-[#294f37] text-white' : 'border-[#e2dfd7] bg-[#fffdf9] text-[#343d32]'}`}>
                  {value !== 'All' && <TravelIcon kind={categoryIcon(value, index - 1)} className="size-3.5" />}
                  {value === 'All' ? ui.all(locale) : (() => { const c = categories.data?.find(c => c.slug === value); return id ? c?.name : c?.nameEn || c?.name; })()}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 text-[11px]">{ui.sortBy(locale)}<select aria-label={ui.sortBy(locale)} value={sort} onChange={e => setSort(e.target.value)} className="min-h-10 max-w-37.5 rounded-full border border-[#e2dfd7] bg-transparent px-3"><option value="recommended">{ui.recommended(locale)}</option><option value="name">{ui.nameAZ(locale)}</option></select></label>
          </div>
          <div hidden={loading||error} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{results.map(stay => <StayCard key={stay.id} stay={stay} locale={locale} favorite={favorites.includes(stay.id)} selected={selected?.id === stay.id} onFavorite={() => toggleFavorite(stay.id)} onSelect={() => { setSelected(stay); if (matchMedia('(max-width:1023px)').matches) document.getElementById('booking')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth' }); }} />)}</div>
          {!loading&&!error&&results.length === 0 && <div className="rounded-2xl border border-dashed border-[#cbd5c4] p-10 text-center"><h2 className="text-2xl">{ui.noMatch(locale)}</h2><p className="mt-2 text-sm text-[#6e7666]">{ui.tryDifferent(locale)}</p><button className={`${primaryButton} mt-5`} onClick={() => { setQuery(''); setSearch(''); setArea(''); setType('All'); setSavedOnly(false); }}>{ui.resetSearch(locale)}</button></div>}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[11px]"><p role="status" aria-live="polite">{tr(locale, `Menampilkan ${results.length} dari ${data?.meta.total||0} layanan`, `Showing ${results.length} of ${data?.meta.total||0} services`, { de: `${results.length} von ${data?.meta.total||0} Diensten`, fr: `${results.length} sur ${data?.meta.total||0} services`, nl: `${results.length} van ${data?.meta.total||0} diensten`, es: `${results.length} de ${data?.meta.total||0} servicios` })}</p><button aria-pressed={savedOnly} className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 transition hover:bg-[#e7eddf] ${savedOnly ? 'border-[#31573c] bg-[#e7eddf]' : 'border-[#dfdfd4]'}`} onClick={() => setSavedOnly(!savedOnly)}><ExploreIcon name="heart" className="size-4" />{ui.saved(locale)} ({favorites.length})</button></div>
          <p className="mt-3 text-[10px] text-[#65695f]">{ui.listingDatesNote(locale)}</p>
          {!loading&&!error&&(data?.meta.totalPages||0)>1&&<div className="flex items-center justify-center gap-4 mt-6"><button className={primaryButton} disabled={page<=1} onClick={()=>setPage(p=>p-1)}>{ui.previous(locale)}</button><span>{page} / {data?.meta.totalPages}</span><button className={primaryButton} disabled={page>=data!.meta.totalPages} onClick={()=>setPage(p=>p+1)}>{ui.next(locale)}</button></div>}
        </section>
        <BookingSummary stay={!loading&&!error?selected:undefined} locale={locale} arrival={arrival} departure={departure} guests={guests} />
      </div>
    </div>

  </div>;
}
