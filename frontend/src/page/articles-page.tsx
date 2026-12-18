import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Clock3 } from 'lucide-react';
import { useApi, safeUrl, type Article } from '../services/public';
import { State } from './public-pages';
import { tr } from '../data/i18n';
import { LOCALE_META, type Locale } from '../types/locale';
import './articles.css';

const labels = {
  all: ['Semua cerita', 'All stories', 'Alle Geschichten', 'Tous les récits', 'Alle verhalen', 'Todas las historias'],
  ARTICLE: ['Cerita desa', 'Village stories', 'Dorfgeschichten', 'Récits du village', 'Dorpsverhalen', 'Historias del pueblo'],
  GUIDE: ['Panduan wisata', 'Travel guides', 'Reiseführer', 'Guides de voyage', 'Reisgidsen', 'Guías de viaje'],
  CULTURE: ['Budaya', 'Culture', 'Kultur', 'Culture', 'Cultuur', 'Cultura'],
  EVENT: ['Acara', 'Events', 'Veranstaltungen', 'Événements', 'Evenementen', 'Eventos'],
};
const languageIndex = { id: 0, en: 1, de: 2, fr: 3, nl: 4, es: 5 };
function typeLabel(type: string, locale: Locale) {
  return labels[type as keyof typeof labels]?.[languageIndex[locale]] || type;
}
function articleText(article: Article, field: 'title' | 'excerpt' | 'content', locale: Locale) {
  return (locale !== 'id' && article[(field + 'En') as 'titleEn' | 'excerptEn' | 'contentEn']) || article[field] || '';
}
function ArticleMeta({ article, locale }: { article: Article; locale: Locale }) {
  const date = article.publishedAt ? new Date(article.publishedAt) : null;
  return <div className="journal-meta"><span>{typeLabel(article.type, locale)}</span>
    {date && !Number.isNaN(date.getTime()) && <time dateTime={article.publishedAt}>{new Intl.DateTimeFormat(LOCALE_META[locale].intl, { day: 'numeric', month: 'long', year: 'numeric' }).format(date)}</time>}
  </div>;
}
function ArticlePhoto({ article, priority = false }: { article: Article; priority?: boolean }) {
  const image = safeUrl(article.coverImage);
  return <div className="journal-photo"><BookOpen aria-hidden="true" size={42}/>{image && <img src={image} alt="" loading={priority ? 'eager' : 'lazy'} onError={e => { e.currentTarget.style.display = 'none'; }}/>}</div>;
}
function JournalCard({ article, locale, featured = false }: { article: Article; locale: Locale; featured?: boolean }) {
  return <article className={featured ? 'journal-card journal-featured' : 'journal-card'}>
    <ArticlePhoto article={article} priority={featured}/>
    <div className="journal-card-copy"><ArticleMeta article={article} locale={locale}/>
      <h2><Link to={'/articles/' + encodeURIComponent(article.slug)}>{articleText(article, 'title', locale)}</Link></h2>
      <p>{articleText(article, 'excerpt', locale)}</p>
      <span className="journal-read">{tr(locale,'Baca cerita','Read story',{de:'Geschichte lesen',fr:'Lire le récit',nl:'Lees het verhaal',es:'Leer historia'})}<ArrowRight size={17}/></span>
    </div>
  </article>;
}

export function Articles({ locale }: { locale: Locale }) {
  const [params, setParams] = useSearchParams();
  const rawPage = Number(params.get('page'));
  const page = Number.isSafeInteger(rawPage) && rawPage > 0 ? rawPage : 1;
  const type = params.get('type') || 'all';
  const selected = Object.hasOwn(labels, type) ? type : 'all';
  const query = new URLSearchParams({ view: 'page', page: String(page), limit: '7' });
  if (selected !== 'all') query.set('type', selected);
  const result = useApi<{ items: Article[]; totalPages: number }>('/v1/articles?' + query, locale);
  const items = result.data?.items || [];
  return <section className="journal wrap">
    <header className="journal-heading"><span className="eyebrow">Tetebatu Journal</span>
      <h1>{tr(locale,'Cerita dari Tetebatu','Stories from Tetebatu',{de:'Geschichten aus Tetebatu',fr:'Récits de Tetebatu',nl:'Verhalen uit Tetebatu',es:'Historias de Tetebatu'})}</h1>
      <p>{tr(locale,'Kenali kehidupan desa, temukan tradisi lokal, dan siapkan perjalananmu melalui cerita dari Tetebatu.','Explore village life, discover local traditions, and plan your visit through stories from Tetebatu.',{de:'Entdecke das Dorfleben, lokale Traditionen und Ideen für deine Reise nach Tetebatu.',fr:'Découvrez la vie du village, les traditions locales et préparez votre visite à Tetebatu.',nl:'Ontdek het dorpsleven, lokale tradities en ideeën voor je bezoek aan Tetebatu.',es:'Descubre la vida del pueblo, las tradiciones locales e ideas para visitar Tetebatu.'})}</p>
    </header>
    <div className="journal-filters" role="group" aria-label={tr(locale,'Kategori artikel','Article categories')}>{Object.keys(labels).map(key=><button key={key} aria-pressed={selected===key} onClick={()=>setParams(key==='all'?{}:{type:key})}>{typeLabel(key,locale)}</button>)}</div>
    {result.loading || result.error ? <State {...result} locale={locale}/> : items.length ? <>
      <JournalCard article={items[0]} locale={locale} featured/>
      {items.length > 1 && <div className="journal-grid">{items.slice(1).map(article=><JournalCard key={article.id} article={article} locale={locale}/>)}</div>}
      {result.data!.totalPages > 1 && <nav className="journal-pagination" aria-label={tr(locale,'Halaman artikel','Article pages')}><button disabled={page<=1} onClick={()=>setParams({...Object.fromEntries(params),page:String(page-1)})}><ArrowLeft size={17}/>{tr(locale,'Sebelumnya','Previous')}</button><span>{page} / {result.data!.totalPages}</span><button disabled={page>=result.data!.totalPages} onClick={()=>setParams({...Object.fromEntries(params),page:String(page+1)})}>{tr(locale,'Berikutnya','Next')}<ArrowRight size={17}/></button></nav>}
    </> : <div className="journal-empty"><BookOpen size={36}/><h2>{tr(locale,'Cerita akan hadir di sini','Stories will appear here')}</h2><p>{tr(locale,'Belum ada artikel dalam kategori ini.','There are no published articles in this category yet.')}</p></div>}
  </section>;
}

export function ArticleDetail({ locale }: { locale: Locale }) {
  const { slug = '' } = useParams();
  const result = useApi<Article>('/v1/articles/' + encodeURIComponent(slug), locale);
  const article = result.data;
  const content = article ? articleText(article,'content',locale) : '';
  const minutes = Math.max(1,Math.ceil(content.trim().split(/\s+/).length/200));
  return <article className="journal-story wrap">
    <Link to="/articles" className="journal-back"><ArrowLeft size={16}/>{typeLabel('all',locale)}</Link>
    {!article ? <State {...result} locale={locale}/> : <>
      <header className="journal-story-heading"><ArticleMeta article={article} locale={locale}/><h1>{articleText(article,'title',locale)}</h1><p>{articleText(article,'excerpt',locale)}</p>
        <span className="journal-reading-time"><Clock3 size={15}/>{tr(locale,`${minutes} menit baca`,`${minutes} min read`,{de:`${minutes} Min. Lesezeit`,fr:`${minutes} min de lecture`,nl:`${minutes} min leestijd`,es:`${minutes} min de lectura`})}</span>
      </header>
      {safeUrl(article.coverImage) && <ArticlePhoto article={article} priority/>}
      <div className="journal-body">{content.split(/\n\s*\n/).filter(Boolean).map((paragraph,index)=><p key={index}>{paragraph}</p>)}</div>
      <footer className="journal-story-footer"><BookOpen size={22}/><Link to="/articles">{tr(locale,'Jelajahi cerita lainnya','Explore more stories',{de:'Weitere Geschichten entdecken',fr:'Découvrir d’autres récits',nl:'Ontdek meer verhalen',es:'Explorar más historias'})}<ArrowRight size={17}/></Link></footer>
    </>}
  </article>;
}
