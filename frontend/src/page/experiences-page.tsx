import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Clock3, CookingPot, Footprints, Heart, Landmark, LayoutGrid, Leaf, List, ListFilter, MapPin, Mountain, Search, Sprout, Users, X, PencilRuler } from 'lucide-react';
import { activityTypes, exampleExperiences, loadExperienceServices, money, photoDir, publishedExperience, typeName } from '../data/experiences';
import type { ActivityType, Experience } from '../data/experiences';
import { ui } from '../data/i18n';
import { experienceText } from '../data/experience-labels';
import type { Locale } from '../types/locale';
import './experiences.css';
import { State } from './public-pages';

const icons = { nature: Mountain, culture: Landmark, farm: Sprout, food: CookingPot, craft: PencilRuler };
const toggle = <T,>(items: T[], value: T) => items.includes(value) ? items.filter(item => item !== value) : [...items, value];
const languages = (guide: string) => guide === 'Sari' ? 'EN' : 'EN, ID';

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return <details open className="exp-filter-group"><summary>{title}<ChevronDown size={15} /></summary>{children}</details>;
}

function ExperienceCard({ item, locale, favorite, onFavorite, onGuide }: {
  item: Experience; locale: Locale; favorite: boolean; onFavorite: () => void; onGuide: (name: string) => void;
}) {
  const t = (indo: string, english: string) => experienceText(locale, indo, english);
  const Icon = icons[item.types[0]];
  const guide = item.guide;
  return <article className="exp-card">
    <div className="exp-picture">
      <img src={item.image} alt="" loading="lazy" onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = photoDir + 'terraces.webp'; }} />
      <span className="exp-tag"><Icon size={14} />{typeName(item.types[0], locale)}</span>
      <button className="exp-heart" aria-label={ui.saved(locale) + ' · ' + item.name} aria-pressed={favorite} onClick={onFavorite}><Heart size={22} fill={favorite ? 'currentColor' : 'none'} /></button>
    </div>
    <div className="exp-card-content">
      <h2>{item.href ? <Link className="exp-detail-link" to={item.href}>{item.name}</Link> : item.name}</h2>
      <p className="exp-description">{item.description}</p>
      <div className="exp-facts">
        <div>{item.hours && <span><Clock3 />{item.hours.join('–')} {t('jam', 'hours')}</span>}
          {item.people && <span><Users />1–{item.people} {t('orang', 'people')}</span>}
          {!item.hours && item.area && <span><MapPin />{item.area}</span>}
        </div>
        <p className="exp-price"><strong>{item.priceLabel}</strong>{item.unit && <small>{item.unit}</small>}</p>
      </div>
      <footer className="exp-card-footer">
        {guide ? <>
          <img src={photoDir + guide.toLowerCase() + '.webp'} width="34" height="34" alt="" />
          <p><b>{guide}</b><small>{t('Pemandu lokal', 'Local Guide')} · {languages(guide)}</small></p>
          <button aria-label={t('Lihat Pemandu', 'View Guide') + ' · ' + guide} onClick={() => onGuide(guide)}>{t('Lihat Pemandu', 'View Guide')} <ArrowRight /></button>
        </> : <><span><Leaf size={15} />{t('Layanan lokal', 'Local service')}</span><Link to={item.href!}>{t('Lihat detail', 'View details')} <ArrowRight /></Link></>}
      </footer>
    </div>
  </article>;
}

export function ExperiencesPage({ locale }: { locale: Locale }) {
  const { data: services, isPending, isError, refetch } = useQuery({
    queryKey: ['experience-services'], queryFn: ({ signal }) => loadExperienceServices(signal), retry: false,
  });
  if (isPending || isError) return <State locale={locale} loading={isPending} error={isError} retry={() => void refetch()} en={locale !== 'id'} />;
  const items = (services ?? []).map(s => publishedExperience(s, locale));
  return <ExperienceDirectory locale={locale} items={items} examples={false} />;
}

function ExperienceDirectory({ locale, items, examples, retry }: {
  locale: Locale; items: Experience[]; examples: boolean; retry?: () => void;
}) {
  const t = (indo: string, english: string) => experienceText(locale, indo, english);
  const [query, setQuery] = useState('');
  const [types, setTypes] = useState<ActivityType[]>([]);
  const [areas, setAreas] = useState<string[]>([]);
  const [duration, setDuration] = useState(0);
  const [prices, setPrices] = useState<[number | null, number | null]>([null, null]);
  const [list, setList] = useState(false);
  const [sort, setSort] = useState('popular');
  const [expanded, setExpanded] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [saved, setSaved] = useState<string[]>(() => {
    try { const value = JSON.parse(localStorage.getItem('tetebatu-favorites') || '[]'); return Array.isArray(value) ? value.filter(s => typeof s === 'string') : []; }
    catch { return []; }
  });
  const [guide, setGuide] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (guide) dialog.current?.showModal(); }, [guide]);

  const locations = [...new Set(items.map(item => item.area).filter(Boolean))];
  const priced = items.flatMap(item => item.price == null ? [] : [item.price]);
  const floor = Math.min(50000, ...priced);
  const ceiling = Math.max(500000, ...priced);
  const low = Math.min(ceiling, Math.max(floor, prices[0] ?? floor));
  const high = Math.max(low, Math.min(ceiling, prices[1] ?? ceiling));
  const durations = [t('Semua durasi', 'Any Duration'), t('Kurang dari 2 jam', 'Less than 2 hours'), t('2–3 jam', '2–3 hours'), t('3–4 jam', '3–4 hours'), t('Lebih dari 4 jam', 'More than 4 hours')];
  const find = query.trim().toLocaleLowerCase();
  const results = items.filter(item => {
    const hours = item.hours?.[1];
    const bucket = hours == null ? null : hours < 2 ? 1 : hours <= 3 ? 2 : hours <= 4 ? 3 : 4;
    return (!types.length || item.types.some(type => types.includes(type))) &&
      (!areas.length || areas.includes(item.area)) && (!duration || bucket === duration) &&
      (low === floor && high === ceiling || item.price != null && item.price >= low && item.price <= high) &&
      (!savedOnly || saved.includes(item.id)) &&
      [item.name, item.description, item.area, item.guide, ...item.types.map(type => typeName(type, locale))].join(' ').toLocaleLowerCase().includes(find);
  });
  if (sort === 'name') results.sort((a, b) => a.name.localeCompare(b.name, locale));
  if (sort === 'price') results.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  const reset = () => { setQuery(''); setTypes([]); setAreas([]); setDuration(0); setPrices([null, null]); setSavedOnly(false); };
  const favorite = (key: string) => {
    const next = toggle(saved, key);
    setSaved(next);
    try { localStorage.setItem('tetebatu-favorites', JSON.stringify(next)); } catch { /* Keep session favorites. */ }
  };
  const all = t('Semua Pengalaman', 'All Experiences');
  const filters = t('Filter Pengalaman', 'Filter Experiences');

  return <div className="experience-directory">
    <section className="exp-hero">
      <div><h1>{t('Jelajahi Pengalaman', 'Explore Experiences')}</h1>
        <p>{t('Temukan beragam aktivitas dan pengalaman lokal di Tetebatu, Lombok.', 'Discover various activities and authentic local experiences in Tetebatu, Lombok.')}</p></div>
    </section>
    <div className="exp-layout">
      <button className="exp-mobile-filter" aria-expanded={expanded} aria-controls="experience-filters" onClick={() => setExpanded(!expanded)}><ListFilter />{filters}<ChevronDown size={16} /></button>
      <aside id="experience-filters" aria-label={filters} className={'exp-sidebar' + (expanded ? ' is-open' : '')}>
        <div className="exp-filter-heading"><ListFilter size={18} /><strong>{filters}</strong><button onClick={reset}>{t('Hapus semua', 'Clear All')}</button></div>
        <FilterGroup title={t('Jenis Aktivitas', 'Activity Type')}>
          <label><input type="checkbox" checked={!types.length} onChange={() => setTypes([])} />{t('Semua jenis', 'All Types')}</label>
          {activityTypes.map(type => <label key={type}><input type="checkbox" checked={types.includes(type)} onChange={() => setTypes(toggle(types, type))} />{typeName(type, locale)}</label>)}
        </FilterGroup>
        {items.some(i => i.hours) && <FilterGroup title={t('Durasi', 'Duration')}>{durations.map((label, i) => <label key={i}><input type="radio" name="exp-duration" checked={duration === i} onChange={() => setDuration(i)} />{label}</label>)}</FilterGroup>}
        {priced.length > 0 && <FilterGroup title={t('Rentang Harga', 'Price Range')}>
          <div className="exp-range">
            <div className="exp-range-track" style={{ left: (low - floor) / (ceiling - floor) * 100 + '%', right: (ceiling - high) / (ceiling - floor) * 100 + '%' }} />
            <input type="range" aria-label={t('Harga minimum', 'Minimum price')} min={floor} max={ceiling} step={1000} value={low} onChange={e => setPrices([Math.min(+e.target.value, high - 1000), prices[1]])} />
            <input type="range" aria-label={t('Harga maksimum', 'Maximum price')} min={floor} max={ceiling} step={1000} value={high} onChange={e => setPrices([prices[0], Math.max(+e.target.value, low + 1000)])} />
          </div>
          <p>{money(low, locale)} – {money(high, locale)}</p>
        </FilterGroup>}
        {locations.length > 0 && <FilterGroup title={t('Lokasi / Area', 'Location / Area')}>{locations.map(area => <label key={area}><input type="checkbox" checked={areas.includes(area)} onChange={() => setAreas(toggle(areas, area))} />{area}</label>)}</FilterGroup>}
      </aside>
      <section className="exp-main" aria-label={all}>
        <div className="exp-search-panel"><div className="exp-search" role="search">
          <label><Search size={18} /><input type="search" aria-label={ui.search(locale)} value={query} onChange={e => setQuery(e.target.value)} placeholder={t('Cari pengalaman (susur sawah, air terjun, kelas memasak...)', 'Search experiences (e.g., rice field walk, waterfall, cooking class...)')} /></label>
          <label className="exp-location"><MapPin size={16} /><select aria-label={ui.location(locale)} value={areas.length === 1 ? areas[0] : areas.length > 1 ? 'multiple' : ''} onChange={e => setAreas(e.target.value ? [e.target.value] : [])}>
            <option value="">Tetebatu, Lombok</option>{areas.length > 1 && <option value="multiple" disabled>{areas.length} {t('area dipilih', 'areas selected')}</option>}{locations.map(area => <option key={area}>{area}</option>)}
          </select></label>
        </div></div>
        <div className="exp-types" role="group" aria-label={t('Jenis aktivitas', 'Activity Type')}>
          <button aria-pressed={!types.length} onClick={() => setTypes([])}><Footprints />{all}</button>
          {activityTypes.map(type => { const Icon = type === 'nature' ? Leaf : icons[type]; return <button key={type} aria-pressed={types.length === 1 && types[0] === type} onClick={() => setTypes([type])}><Icon />{typeName(type, locale)}</button>; })}
        </div>
        <div className="exp-toolbar">
          <p role="status">{locale === 'en' ? 'Showing ' : ''}{t('Menampilkan {n} pengalaman di Tetebatu', '{n} experiences in Tetebatu').replace('{n}', String(results.length))}</p>
          <label>{ui.sortBy(locale)} <select aria-label={ui.sortBy(locale)} value={sort} onChange={e => setSort(e.target.value)}><option value="popular">{t('Populer', 'Popular')}</option><option value="price">{t('Harga terendah', 'Lowest price')}</option><option value="name">A–Z</option></select></label>
          <div className="exp-views"><button aria-label={t('Tampilan kisi', 'Grid view')} aria-pressed={!list} onClick={() => setList(false)}><LayoutGrid /></button><button aria-label={t('Tampilan daftar', 'List view')} aria-pressed={list} onClick={() => setList(true)}><List /></button></div>
        </div>
        <div className={'exp-grid' + (list ? ' is-list' : '')}>{results.map(item => <ExperienceCard key={item.id} item={item} locale={locale} favorite={saved.includes(item.id)} onFavorite={() => favorite(item.id)} onGuide={setGuide} />)}</div>
        {!results.length && <div className="exp-empty"><Search /><h2>{ui.noMatch(locale)}</h2><button onClick={reset}>{ui.resetSearch(locale)}</button></div>}
        <div className="exp-bottom"><button aria-pressed={savedOnly} onClick={() => setSavedOnly(!savedOnly)}><Heart size={15} />{ui.saved(locale)} ({items.filter(i => saved.includes(i.id)).length})</button><Link to="/services">{t('Semua layanan wisata', 'All tourism services')} <ArrowRight size={14} /></Link></div>
        {examples && <p className="exp-note">{t('Contoh pengalaman, pemandu, dan harga untuk gambaran perjalanan.', 'Sample experiences, guides and prices for planning your visit.')} {retry && <button onClick={retry}>{t('Muat ulang katalog', 'Reload live listings')}</button>}</p>}
      </section>
    </div>
    <dialog className="exp-dialog" ref={dialog} onClose={() => setGuide('')} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }} aria-labelledby="exp-guide-name">
      {guide && <div><button className="exp-close" aria-label={t('Tutup', 'Close')} onClick={() => dialog.current?.close()}><X /></button>
        <img width="40" height="40" src={photoDir + guide.toLowerCase() + '.webp'} alt="" /><h2 id="exp-guide-name">{guide}</h2>
        <p>{t('Contoh pemandu lokal', 'Sample local guide')} · {languages(guide)}</p>
        <ul>{exampleExperiences(locale).filter(item => item.guide === guide).map(item => <li key={item.id}>{item.name}</li>)}</ul>
        <Link to="/guides">{t('Lihat direktori pemandu lokal', 'Browse local guides')} <ArrowRight size={16} /></Link></div>}
    </dialog>
  </div>;
}
