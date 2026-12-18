import { Picture as Image, LocalLink as Link } from '../components/ui';
import type { Locale } from '../types/locale';
import { useApi } from '../services/public';
import type { HomeData } from '../services/public';
import { State } from './public-pages';
import { PageLoader } from '../components/page-loader';
import { Bone } from '../components/content-skeletons';
import { ServicePreviews } from '../components/service-previews';
import { TravelIcon } from '../icon/travel-icons';
import { tr } from '../data/i18n';
import { MapPin } from 'lucide-react';
import './home-hero.css';
export function HomePage({ locale }: { locale: Locale }) {
  const id = locale === 'id';
  const response=useApi<HomeData>('/v1/homepage', locale);
  const query=''; const category='';
  const categories = (response.data?.categories||[]).map(c => ({slug:c.slug,description:c.description,name:!id?c.nameEn||c.name:c.name,services:c.services||[]}));
  const sections = categories.filter(c => !category || c.slug === category).map(c => ({...c,items:c.services.map(s=>({name:s.name,description:(!id?s.shortDescriptionEn||s.descriptionEn||s.shortDescription||s.description:s.shortDescription||s.description)||'',image:s.images?.[0]?.url,href:'/services/'+s.slug,sample:false}))}));
  const lists: Record<string, HomeData['featuredServices'] | undefined> = {
    'featured-services': response.data?.featuredServices,
    'recommended-services': response.data?.recommendedServices,
    attractions: response.data?.attractions,
    activities: response.data?.activities,
  };
  const intro = response.data?.sections.find(s => s.key === 'introduction');
  const latest = response.data?.sections.find(s => s.key === 'latest-articles');
  const hero=response.data?.sections.find(s=>s.key==='hero');
  const content={title:hero?(!id?hero.titleEn||hero.title:hero.title):undefined,body:hero?(!id?hero.subtitleEn||hero.subtitle:hero.subtitle):undefined};
  const heroTitle = id
    ? <>Temukan jalanmu<br />ke Tetebatu.</>
    : locale === 'de' ? <>Finde deinen Weg<br />nach Tetebatu.</>
    : locale === 'fr' ? <>Trouvez votre chemin<br />vers Tetebatu.</>
    : locale === 'nl' ? <>Vind je weg<br />naar Tetebatu.</>
    : locale === 'es' ? <>Encuentra tu camino<br />a Tetebatu.</>
    : <>Find your way<br />to Tetebatu.</>;
  const heroLead = tr(locale,
    'Kenali sisi lain Lombok lewat alam, kehidupan desa, dan pengalaman bersama warga lokal.',
    'Discover the hidden beauty of Lombok through nature, culture, and local experiences.',
    {
      de: 'Entdecke die verborgene Schönheit Lomboks durch Natur, Kultur und lokale Erlebnisse.',
      fr: 'Découvrez la beauté cachée de Lombok à travers la nature, la culture et des expériences locales.',
      nl: 'Ontdek de verborgen schoonheid van Lombok via natuur, cultuur en lokale ervaringen.',
      es: 'Descubre la belleza oculta de Lombok a través de la naturaleza, la cultura y experiencias locales.',
    });
  const places = [
    {
      slug: 'accommodation',
      image: '/images/generated/stay-v2.png',
      name: tr(locale, 'Penginapan', 'Accommodations', { de: 'Unterkünfte', fr: 'Hébergements', nl: 'Verblijven', es: 'Alojamientos' }),
    },
    {
      slug: 'restaurants',
      image: '/images/preview/food.webp',
      name: tr(locale, 'Restoran', 'Restaurants', { de: 'Restaurants', fr: 'Restaurants', nl: 'Restaurants', es: 'Restaurantes' }),
    },
    {
      slug: 'coffee-shops',
      image: '/images/generated/coffee-v2.png',
      name: tr(locale, 'Kedai kopi', 'Coffee shops', { de: 'Cafés', fr: 'Cafés', nl: 'Koffiebars', es: 'Cafeterías' }),
    },
    {
      slug: 'car-driver',
      image: '/images/generated/transport-v2.png',
      name: tr(locale, 'Transportasi', 'Transportation', { de: 'Transport', fr: 'Transport', nl: 'Vervoer', es: 'Transporte' }),
    },
  ].filter((p) => categories.some((c) => c.slug === p.slug));
  return (
    <div className="travel-home bg-[#faf8f3] text-[#17281d] font-['Libre_Franklin'] text-sm leading-[1.6] [&_h1]:font-['Source_Serif_4'] [&_h2]:font-['Source_Serif_4'] [&_h1]:font-medium [&_h2]:font-medium [&_h1]:tracking-[-.045em] [&_h2]:tracking-[-.045em] [&_button]:cursor-pointer **:focus-visible:outline-2 [&_:focus-visible]:outline-[#315c3e] [&_:focus-visible]:outline-offset-4 motion-reduce:[&_*]:transition-none motion-reduce:[&_*]:animate-none">
      <div className="public-page-content ">
        <section className="travel-hero relative isolate flex min-h-162.5 items-start text-white min-[601px]:h-162.5 min-[601px]:min-h-142.5 min-[601px]:items-center min-[1101px]:h-[min(730px,86vh)] min-[1101px]:min-h-152.5 min-[1500px]:h-185">
          <Image
            src="/images/generated/tetebatu-hero-v2.png"
            alt={
              id
                ? 'Ilustrasi lanskap sawah dan pegunungan terinspirasi Lombok'
                : 'Illustrated rice fields and mountain landscape inspired by Lombok'
            }
            fill
            priority
            sizes="100vw"
            className="travel-hero-photo -z-3 object-cover object-[58%_center] min-[601px]:object-[center_52%]"
          />
          <div className="travel-hero-shade absolute inset-0 -z-2 bg-[linear-gradient(90deg,#0b251c73,transparent_78%),linear-gradient(0deg,#12291c20,transparent_60%)] max-[600px]:bg-[linear-gradient(90deg,#102a1cc4,#102a1c22),linear-gradient(0deg,#122b1b55,transparent)]" />
          <div className="travel-wrap mx-auto w-[calc(100%-40px)] max-w-7xl min-[601px]:w-[calc(100%-72px)] min-[1101px]:w-[calc(100%-128px)] travel-hero-content pt-8 pb-24 min-[601px]:pb-16.25 [&_h1]:max-w-205 [&_h1]:text-[clamp(45px,11.5vw,65px)] [&_h1]:leading-[1.02] [&_h1]:text-balance min-[601px]:[&_h1]:text-[72px] min-[1101px]:[&_h1]:text-[clamp(56px,6.3vw,90px)] min-[601px]:[&_h1]:leading-[.98]">
            <p className="travel-hero-kicker mb-4.5 text-[10px] tracking-[.18em] text-[#d8e7cf]">
              <MapPin size={15} aria-hidden="true" className="min-[601px]:hidden" />
              {tr(locale, 'LOMBOK TIMUR, INDONESIA', 'EAST LOMBOK, INDONESIA', { de: 'OST-LOMBOK, INDONESIEN', fr: 'LOMBOK EST, INDONÉSIE', nl: 'OOST-LOMBOK, INDONESIË', es: 'LOMBOK ORIENTAL, INDONESIA' })}
            </p>
            <h1>
              {content?.title ?? heroTitle}
            </h1>
            <p className="travel-hero-lead mt-5 max-w-85 text-sm leading-[1.6] text-[#f2f4eb] min-[601px]:mt-6.25 min-[601px]:max-w-135 min-[601px]:text-lg min-[601px]:leading-[1.55]">
              {content?.body ?? heroLead}
            </p>
          </div>
        </section>
        {response.loading ? <PageLoader variant="section" layout="home" locale={locale} /> : response.error ? <State {...response} locale={locale} /> : <ServicePreviews key={category} sections={sections} locale={locale} query={query} />}
        {response.data?.sections.map(section => {
          const services = lists[section.key];
          if (!Array.isArray(services) || !services.length) return null;
          return <section key={section.key} className="travel-wrap mx-auto my-10 max-w-7xl px-5">
            <h2 className="text-3xl font-semibold">{id ? section.title : section.titleEn || section.title}</h2>
            <p className="mt-2 mb-5">{id ? section.subtitle : section.subtitleEn || section.subtitle}</p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.slice(0, 4).map(service => <Link key={service.id} href={'/services/' + service.slug}>
                {service.images?.[0]?.url && <img className="mb-3 aspect-[4/3] w-full rounded-xl object-cover" loading="lazy" src={service.images[0].url} alt="" />}
                <h3 className="font-semibold">{service.name}</h3>
                <p className="line-clamp-2 text-sm">{service.shortDescription || service.description}</p>
              </Link>)}
            </div>
          </section>;
        })}
        {intro && <section className="travel-wrap mx-auto my-10 max-w-3xl px-5">
          <h2 className="text-3xl font-semibold">{id ? intro.title : intro.titleEn || intro.title}</h2>
          <p className="my-3">{id ? intro.subtitle : intro.subtitleEn || intro.subtitle}</p>
          <p className="whitespace-pre-line">{id ? intro.content?.text : intro.content?.textEn || intro.content?.text}</p>
        </section>}
        <section id="about" className="travel-wrap mx-auto w-[calc(100%-40px)] max-w-7xl min-[601px]:w-[calc(100%-72px)] min-[1101px]:w-[calc(100%-128px)] travel-village relative isolate mt-8.5 flex min-h-87.5 items-center overflow-hidden rounded-2xl text-white min-[601px]:mt-12 min-[601px]:min-h-77.5 min-[601px]:rounded-[20px] [&>img]:-z-3 [&>img]:object-cover [&>img]:object-[65%_center] min-[601px]:[&>img]:object-[center_48%]">
          <Image
            src="/images/generated/village-v2.png"
            alt={
              id
                ? 'Ilustrasi petani di antara sawah hijau'
                : 'Illustration of a farmer among green rice fields'
            }
            fill
            sizes="(max-width:700px) 100vw, 90vw"
          />
          <div className="travel-village-shade absolute inset-0 -z-2 bg-[linear-gradient(90deg,#173622e8,#17362255)] min-[601px]:bg-[linear-gradient(90deg,#173622e8_0%,#173622ad_28%,transparent_75%)]" />
          <div className="travel-village-copy max-w-[560px] px-[25px] py-[30px] min-[601px]:p-9 min-[801px]:px-[50px] min-[801px]:py-10 [&>p:first-child]:mb-4 [&>p:first-child]:text-[#edf3e5] [&_h2]:text-[32px] min-[601px]:[&_h2]:text-[38px] [&_h2]:leading-[1.05] [&>h2+p]:mt-[15px] [&>h2+p]:mb-[22px] [&>h2+p]:max-w-[380px] [&>h2+p]:text-sm [&>h2+p]:leading-[1.5]">
            <p className="travel-eyebrow flex items-center gap-5 text-[11px] font-semibold leading-[1.4] tracking-[.09em] text-[#244f36] [&>span]:h-px [&>span]:max-w-20 [&>span]:flex-1 [&>span]:bg-[#bdcbbb] max-[600px]:gap-2.5 max-[600px]:text-[9px] max-[600px]:[&>span]:max-w-[25px]">
              {tr(locale, 'TENTANG TETEBATU', 'ABOUT TETEBATU', { de: 'ÜBER TETEBATU', fr: 'À PROPOS DE TETEBATU', nl: 'OVER TETEBATU', es: 'SOBRE TETEBATU' })}
            </p>
            <h2>
              {id ? (
                <>
                  Desa yang tenang.
                  <br />
                  Cerita yang hangat.
                </>
              ) : locale === 'de' ? (
                <>
                  Ein friedliches Dorf
                  <br />
                  im Herzen Lomboks.
                </>
              ) : locale === 'fr' ? (
                <>
                  Un village paisible
                  <br />
                  au cœur de Lombok.
                </>
              ) : locale === 'nl' ? (
                <>
                  Een rustig dorp
                  <br />
                  in het hart van Lombok.
                </>
              ) : locale === 'es' ? (
                <>
                  Un pueblo tranquilo
                  <br />
                  en el corazón de Lombok.
                </>
              ) : (
                <>
                  A peaceful village
                  <br />
                  in the heart of Lombok.
                </>
              )}
            </h2>
            <p>
              {tr(locale,
                'Hamparan sawah, air terjun, dan keramahan warga menanti perjalananmu.',
                'Rice fields, waterfalls, and warm local hospitality await you in Tetebatu.',
                {
                  de: 'Reisfelder, Wasserfälle und herzliche Gastfreundschaft erwarten dich in Tetebatu.',
                  fr: 'Rizières, cascades et hospitalité chaleureuse vous attendent à Tetebatu.',
                  nl: 'Rijstvelden, watervallen en warme gastvrijheid wachten op je in Tetebatu.',
                  es: 'Arrozales, cascadas y la calidez de sus gentes te esperan en Tetebatu.',
                })}
            </p>
            <Link
              href={'/' + locale + '/about-tetebatu'}
              className="travel-button inline-flex min-h-11 items-center justify-center gap-[18px] rounded-full border-0 bg-[#244f36] px-[23px] py-3 text-[13px] font-medium leading-[1.2] whitespace-nowrap text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#173c26] active:translate-y-0 light bg-[#faf8ef]! text-[#244a33]! hover:bg-[#e8ecdf]!"
            >
              {tr(locale, 'Kenali Tetebatu', 'Learn more', { de: 'Mehr erfahren', fr: 'En savoir plus', nl: 'Meer weten', es: 'Saber más' })} →
            </Link>
          </div>
        </section>
        <section className="travel-wrap mx-auto w-[calc(100%-40px)] max-w-[1280px] min-[601px]:w-[calc(100%-72px)] min-[1101px]:w-[calc(100%-128px)] travel-discover mt-10 mb-9 grid grid-cols-1 items-center gap-7 min-[601px]:mt-[62px] min-[601px]:mb-[60px] min-[801px]:grid-cols-[260px_minmax(0,1fr)] min-[801px]:gap-[30px] min-[1101px]:grid-cols-[320px_minmax(0,1fr)] min-[1101px]:gap-[52px] [&>div:first-child>a]:mt-[26px]">
          <div className="travel-section-intro [&_h2]:text-[35px] [&_h2]:leading-[1.05] [&_h2]:text-balance min-[601px]:[&_h2]:text-[32px] min-[1101px]:[&_h2]:text-[38px] [&>p:not(:first-child)]:mt-[18px] [&>p:not(:first-child)]:max-w-[460px] [&>p:not(:first-child)]:text-[13px] [&>p:not(:first-child)]:text-[#5f695e] [&>p:first-child]:mb-[18px] [&>h2+p]:mt-[18px] [&>h2+p]:text-[13px] [&>h2+p]:text-[#5f695e]">
            <p className="travel-eyebrow flex items-center gap-5 text-[11px] font-semibold leading-[1.4] tracking-[.09em] text-[#244f36] [&>span]:h-px [&>span]:max-w-20 [&>span]:flex-1 [&>span]:bg-[#bdcbbb] max-[600px]:gap-2.5 max-[600px]:text-[9px] max-[600px]:[&>span]:max-w-[25px]">
              {tr(locale, 'TEMUKAN TEMPAT LOKAL', 'DISCOVER LOCAL PLACES', { de: 'LOKALE ORTE ENTDECKEN', fr: 'DÉCOUVRIR LES LIEUX LOCAUX', nl: 'ONTDEK LOKALE PLEKKEN', es: 'DESCUBRE LUGARES LOCALES' })}
              <span />
            </p>
            <h2>
              {id ? (
                <>
                  Semua kebutuhan
                  <br />
                  perjalananmu.
                </>
              ) : locale === 'de' ? (
                <>
                  Alles, was du
                  <br />
                  in Tetebatu brauchst.
                </>
              ) : locale === 'fr' ? (
                <>
                  Tout ce dont vous avez
                  <br />
                  besoin à Tetebatu.
                </>
              ) : locale === 'nl' ? (
                <>
                  Alles wat je nodig hebt
                  <br />
                  in Tetebatu.
                </>
              ) : locale === 'es' ? (
                <>
                  Todo lo que necesitas
                  <br />
                  en Tetebatu.
                </>
              ) : (
                <>
                  Find everything
                  <br />
                  you need in Tetebatu.
                </>
              )}
            </h2>
            <p>
              {tr(locale,
                'Dari tempat singgah yang nyaman sampai rasa lokal yang ingin kamu coba.',
                'From cozy stays to delicious food, explore our directory of local services.',
                {
                  de: 'Von gemütlichen Unterkünften bis zu köstlichem Essen – entdecke unser Verzeichnis lokaler Dienste.',
                  fr: 'Des hébergements confortables à la cuisine locale, explorez notre répertoire de services.',
                  nl: 'Van gezellige verblijven tot heerlijk eten: ontdek ons overzicht van lokale diensten.',
                  es: 'Desde alojamientos acogedores hasta comida deliciosa, explora nuestro directorio de servicios.',
                })}
            </p>
            <Link href={'/' + locale + '/explore'} className="travel-button inline-flex min-h-11 items-center justify-center gap-[18px] rounded-full border-0 bg-[#244f36] px-[23px] py-3 text-[13px] font-medium leading-[1.2] whitespace-nowrap text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#173c26] active:translate-y-0">
              {tr(locale, 'Jelajahi direktori', 'Explore directory', { de: 'Verzeichnis entdecken', fr: 'Explorer le répertoire', nl: 'Ontdek het overzicht', es: 'Explorar el directorio' })} →
            </Link>
          </div>
          <div className="travel-place-grid grid grid-cols-2 gap-3.5 min-[601px]:grid-cols-4">
            {response.loading && [0,1,2,3].map(i => <div key={i} className="content-skeleton relative aspect-square overflow-hidden rounded-[14px] min-[601px]:aspect-[.9] min-[801px]:aspect-[.8]"><Bone height={1000}/></div>)}
            {places.map((p) => (
              <Link
                className="travel-place-card group relative isolate aspect-square overflow-hidden rounded-[14px] min-[601px]:aspect-[.9] min-[801px]:aspect-[.8] [&>img]:-z-2 [&>img]:object-cover [&>img]:transition-transform [&>img]:duration-300 hover:[&>img]:scale-[1.04] after:absolute after:inset-x-0 after:top-[35%] after:bottom-0 after:-z-1 after:bg-linear-to-b after:from-transparent after:to-[#102217cf] [&>span]:absolute [&>span]:right-2.5 [&>span]:bottom-[18px] [&>span]:left-[15px] [&>span]:flex [&>span]:items-center [&>span]:gap-[9px] [&>span]:text-xs [&>span]:text-white [&_svg]:size-5 [&_svg]:shrink-0"
                key={p.slug}
                href={'/' + locale + '/categories/' + p.slug}
              >
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes="(max-width:600px) 44vw, 18vw"
                />
                <span>
                  <TravelIcon kind={p.slug} />
                  {categories.find(c => c.slug === p.slug)?.name || p.name}
                </span>
              </Link>
            ))}
          </div>
        </section>
        {!response.data?.hiddenSections?.includes('latest-articles') && !!response.data?.latestArticles.length&&<section className="travel-wrap mx-auto w-[calc(100%-40px)] max-w-[1280px] min-[601px]:w-[calc(100%-72px)] min-[1101px]:w-[calc(100%-128px)] my-10"><div className="flex items-center justify-between mb-5"><h2 className="text-[32px]">{(id ? latest?.title : latest?.titleEn || latest?.title) || tr(locale,'Artikel & panduan wisata','Stories & travel guides',{de:'Geschichten & Reiseführer',fr:'Récits et guides de voyage',nl:'Verhalen & reisgidsen',es:'Historias y guías de viaje'})}</h2><Link href="/articles" className="text-xs underline">{tr(locale,'Semua artikel','All articles',{de:'Alle Artikel',fr:'Tous les articles',nl:'Alle artikelen',es:'Todos los artículos'})}</Link></div>{latest && <p className="mb-5">{id ? latest.subtitle : latest.subtitleEn || latest.subtitle}</p>}<div className="grid gap-4 sm:grid-cols-3">{response.data.latestArticles.map(a=><Link key={a.id} href={'/articles/'+a.slug} className="overflow-hidden rounded-[14px] bg-[#f1efe8] transition-transform hover:-translate-y-0.5">{a.coverImage&&<img src={a.coverImage} alt="" className="w-full h-40 object-cover" loading="lazy"/>}<div className="p-4"><h3 className="text-sm font-semibold">{id?a.title:a.titleEn||a.title}</h3><p className="mt-2 text-xs text-[#697064]">{id?a.excerpt:a.excerptEn||a.excerpt}</p></div></Link>)}</div></section>}
        <section id="plan" className="travel-wrap mx-auto w-[calc(100%-40px)] max-w-[1280px] min-[601px]:w-[calc(100%-72px)] min-[1101px]:w-[calc(100%-128px)] travel-trip relative flex flex-col items-start justify-between gap-5 overflow-hidden rounded-2xl bg-[#244a32] px-6 py-[27px] text-white min-[601px]:flex-row min-[601px]:items-center min-[601px]:gap-[30px] min-[601px]:rounded-[20px] min-[801px]:px-[52px] [&_h2]:text-[27px] [&_h2]:leading-[1.25] [&_h2]:tracking-[-.02em] [&_p]:mt-[5px] [&_p]:text-xs [&_p]:text-[#e7ecdd] before:pointer-events-none before:absolute before:-top-[35px] before:-left-[45px] before:size-[170px] before:rounded-full before:border-[24px] before:border-double before:border-[#68816730]">
          <div>
            <h2>
              {tr(locale,
                'Rencanakan perjalanan ke Tetebatu',
                'Plan your trip to Tetebatu',
                {
                  de: 'Plane deine Reise nach Tetebatu',
                  fr: 'Planifiez votre voyage à Tetebatu',
                  nl: 'Plan je reis naar Tetebatu',
                  es: 'Planifica tu viaje a Tetebatu',
                })}
            </h2>
            <p>
              {tr(locale,
                'Pilih pengalamanmu, lalu terhubung langsung dengan penyedia lokal.',
                'Choose your experience, then connect directly with local providers.',
                {
                  de: 'Wähle dein Erlebnis und kontaktiere lokale Anbieter direkt.',
                  fr: 'Choisissez votre expérience, puis contactez directement les prestataires locaux.',
                  nl: 'Kies je ervaring en neem direct contact op met lokale aanbieders.',
                  es: 'Elige tu experiencia y contacta directamente con proveedores locales.',
                })}
            </p>
          </div>
          <Link
            href={'/' + locale + '/explore'}
            className="travel-button inline-flex min-h-11 items-center justify-center gap-[18px] rounded-full border-0 bg-[#244f36] px-[23px] py-3 text-[13px] font-medium leading-[1.2] whitespace-nowrap text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#173c26] active:translate-y-0 light bg-[#faf8ef]! text-[#244a33]! hover:bg-[#e8ecdf]!"
          >
            {tr(locale, 'Mulai menjelajah', 'Start exploring', { de: 'Jetzt entdecken', fr: 'Commencer à explorer', nl: 'Begin met ontdekken', es: 'Empezar a explorar' })} →
          </Link>
        </section>
      </div>
    </div>
  );
}
