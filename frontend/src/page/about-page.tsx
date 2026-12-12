import { Link } from 'react-router-dom';
import { ArrowRight, Car, Check, Coffee, MessageCircle, Mountain, Users, Utensils } from 'lucide-react';
import type { Locale } from '../types/locale';
import { tr } from '../data/i18n';

const wrap = 'mx-auto w-[calc(100%-40px)] max-w-[1280px] min-[601px]:w-[calc(100%-72px)] min-[1101px]:w-[calc(100%-128px)]';

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`flex items-center gap-4 text-[10.5px] font-semibold uppercase leading-[1.4] tracking-[.16em] ${light ? 'text-[#cfe0c9]' : 'text-[#244f36]'} [&>span]:h-px [&>span]:flex-1 [&>span]:bg-current [&>span]:opacity-40`}>
    {children}<span aria-hidden="true" />
  </p>;
}

export function AboutTetebatuPage({ locale }: { locale: Locale }) {
  const t = (id: string, en: string, map: Partial<Record<Locale, string>> = {}) => tr(locale, id, en, map);

  const facts = [
    { label: t('Lokasi', 'Location', { de: 'Ort', fr: 'Lieu', nl: 'Locatie', es: 'Ubicación' }), value: t('Sikur, Lombok Timur', 'Sikur, East Lombok', { de: 'Sikur, Ost-Lombok', fr: 'Sikur, Lombok oriental', nl: 'Sikur, Oost-Lombok', es: 'Sikur, Lombok Oriental' }) },
    { label: t('Pemandangan', 'Landscape', { de: 'Landschaft', fr: 'Paysage', nl: 'Landschap', es: 'Paisaje' }), value: t('Sawah & pegunungan', 'Rice fields & mountains', { de: 'Reisfelder & Berge', fr: 'Rizières et montagnes', nl: 'Rijstvelden & bergen', es: 'Arrozales y montañas' }) },
    { label: t('Budaya', 'Culture', { de: 'Kultur', fr: 'Culture', nl: 'Cultuur', es: 'Cultura' }), value: t('Masyarakat Sasak', 'Sasak community', { de: 'Sasak-Gemeinschaft', fr: 'Communauté sasak', nl: 'Sasak-gemeenschap', es: 'Comunidad sasak' }) },
    { label: t('Dikenal karena', 'Known for', { de: 'Bekannt für', fr: 'Connu pour', nl: 'Bekend om', es: 'Conocido por' }), value: t('Kopi & air terjun', 'Coffee & waterfalls', { de: 'Kaffee & Wasserfälle', fr: 'Café et cascades', nl: 'Koffie & watervallen', es: 'Café y cascadas' }) },
  ];

  const experiences = [
    {
      icon: Mountain,
      image: '/images/generated/waterfall-v2.png',
      href: '/explore?category=tourist-attractions',
      title: t('Air terjun & hutan', 'Waterfalls & forest', { de: 'Wasserfälle & Wald', fr: 'Cascades et forêt', nl: 'Watervallen & bos', es: 'Cascadas y bosque' }),
      desc: t('Jelajahi air terjun tersembunyi di antara pepohonan hutan tropis yang rimbun.', 'Explore hidden waterfalls among the lush trees of the tropical forest.', { de: 'Entdecke verborgene Wasserfälle zwischen den dichten Bäumen des Tropenwaldes.', fr: 'Explorez des cascades cachées parmi les arbres denses de la forêt tropicale.', nl: 'Ontdek verborgen watervallen tussen de weelderige bomen van het tropisch bos.', es: 'Explora cascadas escondidas entre los frondosos árboles del bosque tropical.' }),
    },
    {
      icon: Coffee,
      image: '/images/generated/coffee-v2.png',
      href: '/explore?category=coffee-shops',
      title: t('Kopi & kebun', 'Coffee & gardens', { de: 'Kaffee & Gärten', fr: 'Café et jardins', nl: 'Koffie & tuinen', es: 'Café y huertos' }),
      desc: t('Cicipi kopi lokal dan berjalan di antara kebun yang menghidupi desa.', 'Taste local coffee and walk among the gardens that sustain the village.', { de: 'Probiere lokalen Kaffee und wandle durch die Gärten, die das Dorf ernähren.', fr: 'Goûtez le café local et marchez parmi les jardins qui font vivre le village.', nl: 'Proef lokale koffie en wandel tussen de tuinen die het dorp voeden.', es: 'Prueba el café local y camina entre los huertos que sostienen al pueblo.' }),
    },
    {
      icon: Utensils,
      image: '/images/preview/food.webp',
      href: '/explore?category=restaurants',
      title: t('Kuliner lokal', 'Local food', { de: 'Lokale Küche', fr: 'Cuisine locale', nl: 'Lokale keuken', es: 'Comida local' }),
      desc: t('Hidangan sederhana dari warung keluarga, penuh rasa dan cerita.', 'Simple dishes from family kitchens, full of flavour and stories.', { de: 'Einfache Gerichte aus Familienküchen, voller Geschmack und Geschichten.', fr: 'Des plats simples de cuisines familiales, pleins de saveurs et d\'histoires.', nl: 'Eenvoudige gerechten uit familiekeukens, vol smaak en verhalen.', es: 'Platos sencillos de cocinas familiares, llenos de sabor e historias.' }),
    },
    {
      icon: Car,
      image: '/images/preview/scooter.webp',
      href: '/stays-transport',
      title: t('Keliling desa', 'Getting around', { de: 'Im Dorf unterwegs', fr: 'Se déplacer', nl: 'Rondreizen', es: 'Moverse' }),
      desc: t('Ojek dan pemandu lokal siap mengantar menyusuri pelosok Tetebatu.', 'Local rides and guides are ready to take you around the corners of Tetebatu.', { de: 'Lokale Fahrten und Guides bringen dich zu den Ecken Tetebatus.', fr: 'Trajets et guides locaux vous emmènent dans les recoins de Tetebatu.', nl: 'Lokale ritten en gidsen brengen je naar de hoeken van Tetebatu.', es: 'Viajes y guías locales te llevan por los rincones de Tetebatu.' }),
    },
  ];

  const values = [
    {
      icon: Users,
      title: t('Langsung ke penyedia lokal', 'Straight to local providers', { de: 'Direkt zu lokalen Anbietern', fr: 'Directement aux prestataires locaux', nl: 'Direct naar lokale aanbieders', es: 'Directo a proveedores locales' }),
      desc: t('Setiap pertanyaan, kesepakatan, dan pembayaran berjalan langsung antara kamu dan penyedia.', 'Every enquiry, agreement and payment happens directly between you and the provider.', { de: 'Jede Anfrage, Vereinbarung und Zahlung erfolgt direkt zwischen dir und dem Anbieter.', fr: 'Chaque demande, accord et paiement se fait directement entre vous et le prestataire.', nl: 'Elke aanvraag, afspraak en betaling gaat rechtstreeks tussen jou en de aanbieder.', es: 'Cada consulta, acuerdo y pago ocurre directamente entre tú y el proveedor.' }),
    },
    {
      icon: Check,
      title: t('Tanpa biaya tersembunyi', 'No hidden fees', { de: 'Keine versteckten Kosten', fr: 'Sans frais cachés', nl: 'Geen verborgen kosten', es: 'Sin cargos ocultos' }),
      desc: t('Website tidak memotong komisi atau memproses pembayaran. Harga disepakati dengan penyedia.', 'The website takes no commission and processes no payment. Prices are agreed with the provider.', { de: 'Die Website erhebt keine Provision und verarbeitet keine Zahlung. Preise werden mit dem Anbieter vereinbart.', fr: 'Le site ne prend aucune commission et ne traite aucun paiement. Les prix sont convenus avec le prestataire.', nl: 'De website rekent geen commissie en verwerkt geen betaling. Prijzen worden met de aanbieder afgesproken.', es: 'El sitio no cobra comisión ni procesa pagos. Los precios se acuerdan con el proveedor.' }),
    },
    {
      icon: MessageCircle,
      title: t('Informasi yang jujur', 'Honest information', { de: 'Ehrliche Informationen', fr: 'Des informations honnêtes', nl: 'Eerlijke informatie', es: 'Información honesta' }),
      desc: t('Detail layanan ditulis apa adanya oleh warga yang menjalankannya, agar kamu datang dengan bayangan yang tepat.', 'Service details are written plainly by the people who run them, so you arrive with the right picture.', { de: 'Dienstdetails werden ehrlich von den Betreibern beschrieben, damit du mit dem richtigen Bild ankommst.', fr: 'Les détails sont décrits simplement par ceux qui les gèrent, pour que vous arriviez avec la bonne idée.', nl: 'Dienstdetails worden eerlijk beschreven door de mensen die ze runnen, zodat je met het juiste beeld aankomt.', es: 'Los detalles los describen con sinceridad quienes los gestionan, para que llegues con la idea correcta.' }),
    },
  ];

  return <div className="bg-[#faf8f3] text-[#17281d]">
    <header className="relative isolate flex min-h-[clamp(500px,74vh,730px)] items-end overflow-hidden text-white">
      <img src="/images/generated/tetebatu-hero-v2.png" alt="" aria-hidden="true" className="absolute inset-0 -z-2 size-full object-cover object-[center_55%]" />
      <div className="absolute inset-0 -z-1 bg-[linear-gradient(180deg,#0c231744_0%,#0c231400_32%,#081f15d9_100%)]" />
      <div className={`${wrap} relative pb-12 pt-32 min-[601px]:pb-16 min-[601px]:pt-36`}>
        <p className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#d7e6cf]">{t('Tentang Tetebatu', 'About Tetebatu', { de: 'Über Tetebatu', fr: 'À propos de Tetebatu', nl: 'Over Tetebatu', es: 'Sobre Tetebatu' })}</p>
        <h1 className="mt-4 max-w-[15ch] text-[clamp(38px,6vw,68px)] font-medium leading-[1.02] tracking-[-.045em] text-white">
          {t('Desa kecil di kaki Gunung Rinjani.', 'A small village at the foot of Mount Rinjani.', { de: 'Ein kleines Dorf am Fuße des Rinjani.', fr: 'Un petit village au pied du mont Rinjani.', nl: 'Een klein dorp aan de voet van de Rinjani.', es: 'Un pequeño pueblo a los pies del monte Rinjani.' })}
        </h1>
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#e7efe1]">
          {t('Di antara sawah, hutan, dan kabut pagi, Tetebatu menawarkan sisi Lombok yang tenang dan autentik.', 'Between rice fields, forests and morning mist, Tetebatu offers a quiet, authentic side of Lombok.', { de: 'Zwischen Reisfeldern, Wäldern und Morgennebel zeigt Tetebatu eine ruhige, authentische Seite Lomboks.', fr: 'Entre rizières, forêts et brume matinale, Tetebatu révèle un Lombok paisible et authentique.', nl: 'Tussen rijstvelden, bossen en ochtendmist biedt Tetebatu een rustige, authentieke kant van Lombok.', es: 'Entre arrozales, bosques y niebla matinal, Tetebatu ofrece un lado tranquilo y auténtico de Lombok.' })}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/explore" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#f4f1e6] px-6 text-[13px] font-semibold text-[#173c26] transition duration-200 hover:-translate-y-0.5 hover:bg-white active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            {t('Jelajahi layanan', 'Explore services', { de: 'Dienste entdecken', fr: 'Explorer les services', nl: 'Diensten ontdekken', es: 'Explorar servicios' })}<ArrowRight size={16} />
          </Link>
          <Link to="/guides" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/45 px-6 text-[13px] font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            {t('Temui pemandu', 'Meet the guides', { de: 'Guides treffen', fr: 'Rencontrer les guides', nl: 'Ontmoet de gidsen', es: 'Conoce a los guías' })}
          </Link>
        </div>
      </div>
    </header>

    <section className={`${wrap} py-16 min-[801px]:py-20`}>
      <div className="grid items-center gap-10 min-[901px]:grid-cols-[1fr_1.02fr] min-[901px]:gap-16">
        <div>
          <Eyebrow>{t('Sikur · Lombok Timur', 'Sikur · East Lombok', { de: 'Sikur · Ost-Lombok', fr: 'Sikur · Lombok oriental', nl: 'Sikur · Oost-Lombok', es: 'Sikur · Lombok Oriental' })}</Eyebrow>
          <h2 className="mt-4 max-w-[18ch] text-[clamp(30px,3.4vw,42px)] font-medium leading-[1.08] tracking-[-.04em] text-[#1d3927]">
            {t('Kehidupan desa yang masih berdenyut pelan.', 'Village life that still moves at its own pace.', { de: 'Dorilleben, das noch in seinem eigenen Tempo pulsiert.', fr: 'Une vie de village qui suit encore son propre rythme.', nl: 'Dorpsleven dat nog in zijn eigen tempo voortkabbelt.', es: 'Una vida de pueblo que aún late a su propio ritmo.' })}
          </h2>
          <div className="mt-5 space-y-4 text-[14.5px] leading-[1.75] text-[#5b655a]">
            <p>{t('Tetebatu terletak di Kecamatan Sikur, Lombok Timur, di ketinggian yang sejuk dengan Gunung Rinjani di latar belakang. Jalan setapak menghubungkan rumah warga, kebun kopi, dan hamparan sawah yang menghijau sepanjang tahun.', 'Tetebatu sits in Sikur, East Lombok, on cool high ground with Mount Rinjani on the horizon. Footpaths link family homes, coffee gardens and rice fields that stay green all year.', { de: 'Tetebatu liegt in Sikur, Ost-Lombok, auf kühler Höhe mit dem Rinjani am Horizont. Fußwege verbinden Wohnhäuser, Kaffeegärten und Reisfelder, die das ganze Jahr grün bleiben.', fr: 'Tetebatu se trouve à Sikur, dans l\'est de Lombok, sur des hauteurs fraîches avec le Rinjani à l\'horizon. Des sentiers relient maisons, jardins de café et rizières verdoyantes toute l\'année.', nl: 'Tetebatu ligt in Sikur, Oost-Lombok, op koele hoogte met de Rinjani aan de horizon. Voetpaden verbinden woonhuizen, koffietuinen en rijstvelden die het hele jaar groen blijven.', es: 'Tetebatu se encuentra en Sikur, Lombok Oriental, en una altura fresca con el Rinjani en el horizonte. Senderos unen casas, cafetales y arrozales que permanecen verdes todo el año.' })}</p>
            <p>{t('Di sini wisata tumbuh bersama warga: pemandu lokal, homestay keluarga, dan warung kecil yang menyajikan hasil kebun sendiri. Datanglah perlahan — karena keindahan Tetebatu ada pada hal-hal kecil.', 'Here tourism grows with the community: local guides, family homestays and small kitchens serving produce from their own gardens. Come slowly — the beauty of Tetebatu lives in small things.', { de: 'Hier wächst der Tourismus mit der Gemeinschaft: lokale Guides, Familienunterkünfte und kleine Küchen mit eigenem Gartenerzeug. Komm langsam an – Tetebatus Schönheit liegt im Kleinen.', fr: 'Ici, le tourisme grandit avec les habitants : guides locaux, homestays familiaux et petites tables qui servent les produits du jardin. Venez doucement : la beauté de Tetebatu se niche dans les petites choses.', nl: 'Hier groeit toerisme samen met de gemeenschap: lokale gidsen, familievriendelijke homestays en kleine keukens met eigen tuinproducten. Kom langzaam – de schoonheid van Tetebatu zit in kleine dingen.', es: 'Aquí el turismo crece con la comunidad: guías locales, alojamientos familiares y pequeñas cocinas que sirven productos de sus propios huertos. Ven despacio: la belleza de Tetebatu está en las cosas pequeñas.' })}</p>
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#e4e1d7] pt-6">
            {facts.map(fact => <div key={fact.label}>
              <dt className="text-[10px] font-semibold uppercase tracking-[.13em] text-[#8b9385]">{fact.label}</dt>
              <dd className="mt-1 text-[14px] font-medium text-[#1d3927]">{fact.value}</dd>
            </div>)}
          </dl>
        </div>
        <figure className="relative">
          <div className="overflow-hidden rounded-[26px] bg-[#e7ecdf] shadow-[0_24px_50px_#203c2b1a]">
            <img src="/images/generated/village-v2.png" alt={t('Petani di antara sawah hijau Tetebatu', 'A farmer among the green rice fields of Tetebatu', { de: 'Ein Bauer zwischen den grünen Reisfeldern Tetebatus', fr: 'Un paysan parmi les rizières vertes de Tetebatu', nl: 'Een boer tussen de groene rijstvelden van Tetebatu', es: 'Un agricultor entre los arrozales verdes de Tetebatu' })} loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="pointer-events-none absolute -bottom-5 -left-5 -z-1 size-24 rounded-full border-[10px] border-double border-[#68816736] min-[901px]:-left-6 min-[901px]:size-32" aria-hidden="true" />
        </figure>
      </div>
    </section>

    <section className="bg-[#f2f0e7] py-16 min-[801px]:py-20">
      <div className={wrap}>
        <div className="max-w-2xl">
          <Eyebrow>{t('Pengalaman lokal', 'Local experiences', { de: 'Lokale Erlebnisse', fr: 'Expériences locales', nl: 'Lokale ervaringen', es: 'Experiencias locales' })}</Eyebrow>
          <h2 className="mt-4 text-[clamp(30px,3.4vw,42px)] font-medium leading-[1.08] tracking-[-.04em] text-[#1d3927]">
            {t('Apa yang bisa kamu temukan di Tetebatu.', 'What you can find in Tetebatu.', { de: 'Was du in Tetebatu entdecken kannst.', fr: 'Ce que vous pouvez trouver à Tetebatu.', nl: 'Wat je in Tetebatu kunt vinden.', es: 'Lo que puedes encontrar en Tetebatu.' })}
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[#5b655a]">
            {t('Dari air terjun yang sejuk sampai secangkir kopi kebun, semuanya dekat dan dikelola oleh warga setempat.', 'From cool waterfalls to a cup of garden coffee, it is all close by and run by local people.', { de: 'Von kühlen Wasserfällen bis zu einer Tasse Kaffee aus dem Garten – alles ist nah und wird von Einheimischen betrieben.', fr: 'Des cascades fraîches à une tasse de café du jardin, tout est proche et géré par les habitants.', nl: 'Van koele watervallen tot een kop koffie uit de tuin: alles is dichtbij en wordt gerund door dorpsbewoners.', es: 'De cascadas frescas a una taza de café del huerto, todo está cerca y lo gestionan los lugareños.' })}
          </p>
        </div>
        <div className="mt-10 grid gap-4 min-[601px]:grid-cols-2 min-[1101px]:grid-cols-4">
          {experiences.map(item => {
            const Icon = item.icon;
            return <Link key={item.title} to={item.href} className="group flex flex-col overflow-hidden rounded-2xl border border-[#e2ded2] bg-[#fffdf9] transition duration-200 hover:-translate-y-1 hover:border-[#c2d0bb] hover:shadow-[0_16px_34px_#203c2b14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315c3e]">
              <span className="block overflow-hidden">
                <img src={item.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
              </span>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <span className="inline-flex size-9 items-center justify-center rounded-xl bg-[#e7eddf] text-[#244f36]"><Icon size={18} /></span>
                <h3 className="mt-1 text-[16px] font-semibold leading-tight text-[#1d3927]">{item.title}</h3>
                <p className="text-[12.5px] leading-relaxed text-[#6a7266]">{item.desc}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-2 text-[11.5px] font-semibold text-[#244f36]">
                  {t('Lihat', 'View', { de: 'Ansehen', fr: 'Voir', nl: 'Bekijk', es: 'Ver' })}
                  <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>;
          })}
        </div>
      </div>
    </section>

    <section className="relative isolate overflow-hidden bg-[#244a32] text-white">
      <div className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full border-[26px] border-double border-[#6881672e]" aria-hidden="true" />
      <div className={`${wrap} relative py-16 text-center min-[801px]:py-24`}>
        <p className="text-[10.5px] font-semibold uppercase tracking-[.18em] text-[#cfe0c9]">{t('Pagi di Tetebatu', 'Morning in Tetebatu', { de: 'Morgen in Tetebatu', fr: 'Matin à Tetebatu', nl: 'Ochtend in Tetebatu', es: 'Mañana en Tetebatu' })}</p>
        <blockquote className="mx-auto mt-5 max-w-4xl text-[clamp(24px,3.4vw,40px)] font-medium leading-[1.24] tracking-[-.03em] text-[#f4f1e6]">
          “{t('Pagi dimulai dari kabut di atas sawah, suara air, dan kopi yang baru diseduh.', 'The morning begins with mist over the rice fields, the sound of water and freshly brewed coffee.', { de: 'Der Morgen beginnt mit Nebel über den Reisfeldern, dem Klang des Wassers und frisch gebrühtem Kaffee.', fr: 'Le matin commence par la brume sur les rizières, le bruit de l\'eau et un café fraîchement infusé.', nl: 'De ochtend begint met mist boven de rijstvelden, het geluid van water en vers gezette koffie.', es: 'La mañana empieza con la niebla sobre los arrozales, el sonido del agua y café recién hecho.' })}”
        </blockquote>
      </div>
    </section>

    <section className={`${wrap} py-16 min-[801px]:py-20`}>
      <div className="grid gap-10 min-[901px]:grid-cols-[0.85fr_1.15fr] min-[901px]:gap-16">
        <div>
          <Eyebrow>{t('Nilai kami', 'Our values', { de: 'Unsere Werte', fr: 'Nos valeurs', nl: 'Onze waarden', es: 'Nuestros valores' })}</Eyebrow>
          <h2 className="mt-4 max-w-[16ch] text-[clamp(30px,3.4vw,42px)] font-medium leading-[1.08] tracking-[-.04em] text-[#1d3927]">
            {t('Wisata yang tumbuh bersama warga.', 'Tourism that grows with the people.', { de: 'Tourismus, der mit den Menschen wächst.', fr: 'Un tourisme qui grandit avec les habitants.', nl: 'Toerisme dat samen met de mensen groeit.', es: 'Un turismo que crece con la gente.' })}
          </h2>
          <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-[#5b655a]">
            {t('Kami menghubungkan wisatawan dengan penyedia lokal secara langsung, tanpa perantara yang mengambil untung.', 'We connect travellers directly with local providers, with no middleman taking a cut.', { de: 'Wir verbinden Reisende direkt mit lokalen Anbietern, ohne Zwischenhändler.', fr: 'Nous mettons les voyageurs en relation directe avec les prestataires locaux, sans intermédiaire.', nl: 'We verbinden reizigers rechtstreeks met lokale aanbieders, zonder tussenpersoon.', es: 'Conectamos a los viajeros directamente con proveedores locales, sin intermediarios.' })}
          </p>
        </div>
        <ul className="divide-y divide-[#e4e1d7] border-y border-[#e4e1d7]">
          {values.map(item => {
            const Icon = item.icon;
            return <li key={item.title} className="flex gap-4 py-5">
              <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#e7eddf] text-[#244f36]"><Icon size={19} /></span>
              <div>
                <h3 className="text-[15px] font-semibold text-[#1d3927]">{item.title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-[#6a7266]">{item.desc}</p>
              </div>
            </li>;
          })}
        </ul>
      </div>
    </section>

    <section className={`${wrap} pb-20`}>
      <div className="relative isolate overflow-hidden rounded-[24px] bg-[#173622] px-6 py-12 text-center text-white min-[801px]:px-12 min-[801px]:py-16">
        <div className="pointer-events-none absolute -bottom-16 -left-10 -z-1 size-52 rounded-full border-[22px] border-double border-[#68816733]" aria-hidden="true" />
        <h2 className="mx-auto max-w-[20ch] text-[clamp(28px,3.6vw,42px)] font-medium leading-[1.08] tracking-[-.04em] text-[#f4f1e6]">
          {t('Rasakan Tetebatu bersama warga lokal.', 'Experience Tetebatu with local people.', { de: 'Erlebe Tetebatu mit den Einheimischen.', fr: 'Vivez Tetebatu avec les habitants.', nl: 'Ervaar Tetebatu met de dorpsbewoners.', es: 'Vive Tetebatu con la gente local.' })}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[14px] leading-relaxed text-[#dbe6d5]">
          {t('Pilih penginapan, pemandu, atau pengalaman yang cocok untuk perjalananmu — lalu hubungi penyedia langsung.', 'Choose a stay, a guide, or an experience that fits your trip — then contact the provider directly.', { de: 'Wähle Unterkunft, Guide oder Erlebnis für deine Reise – und kontaktiere den Anbieter direkt.', fr: 'Choisissez un hébergement, un guide ou une expérience adaptés à votre voyage, puis contactez le prestataire.', nl: 'Kies een verblijf, een gids of een ervaring die bij je reis past — en neem direct contact op met de aanbieder.', es: 'Elige un alojamiento, un guía o una experiencia que se ajuste a tu viaje y contacta directamente al proveedor.' })}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/explore" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#f4f1e6] px-6 text-[13px] font-semibold text-[#173c26] transition duration-200 hover:-translate-y-0.5 hover:bg-white active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            {t('Jelajahi layanan', 'Explore services', { de: 'Dienste entdecken', fr: 'Explorer les services', nl: 'Diensten ontdekken', es: 'Explorar servicios' })}<ArrowRight size={16} />
          </Link>
          <Link to="/stays-transport" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/40 px-6 text-[13px] font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            {t('Penginapan & transportasi', 'Stays & transport', { de: 'Unterkunft & Transport', fr: 'Séjour et transport', nl: 'Verblijf & vervoer', es: 'Alojamiento y transporte' })}
          </Link>
        </div>
      </div>
    </section>
  </div>;
}
