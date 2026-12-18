import { localize } from '../types/translations';
import api from '../services/api';
import { experienceText } from './experience-labels';
import { priceText, type PageData } from '../services/public';
import type { Service } from '../services/service.service';
import { LOCALE_META, type Locale } from '../types/locale';

export const photoDir = '/images/experiences/';
export const activityTypes = ['nature', 'culture', 'farm', 'food', 'craft'] as const;
export type ActivityType = typeof activityTypes[number];
const typeNames = {
  nature: ['Alam & Petualangan', 'Nature & Adventure', 'Natur & Abenteuer', 'Nature et aventure', 'Natuur & avontuur', 'Naturaleza y aventura'],
  culture: ['Budaya & Tradisi', 'Culture & Tradition', 'Kultur & Tradition', 'Culture et traditions', 'Cultuur & traditie', 'Cultura y tradición'],
  farm: ['Agrowisata', 'Agrotourism', 'Agrotourismus', 'Agrotourisme', 'Agrotoerisme', 'Agroturismo'],
  food: ['Kuliner', 'Food & Culinary', 'Kulinarik', 'Gastronomie', 'Eten & drinken', 'Gastronomía'],
  craft: ['Lokakarya & Kerajinan', 'Workshop & Craft', 'Kunsthandwerk', 'Ateliers et artisanat', 'Workshops & ambacht', 'Talleres y artesanía'],
};
const languageIndex = { id: 0, en: 1, de: 2, fr: 3, nl: 4, es: 5 };
export const typeName = (type: ActivityType, locale: Locale) => typeNames[type][languageIndex[locale]];
export const money = (value: number, locale: Locale) => new Intl.NumberFormat(LOCALE_META[locale].intl, {
  style: 'currency', currency: 'IDR', maximumFractionDigits: 0,
}).format(value);

export type Experience = {
  id: string;
  name: string;
  description: string;
  image: string;
  types: ActivityType[];
  area: string;
  price?: number;
  priceLabel: string;
  unit?: string;
  hours?: [number, number];
  people?: number;
  guide?: string;
  href?: string;
};

const itineraries = [
  { key: 'rice-walk', title: ['Susur Sawah Tetebatu', 'Rice Field Walking Tour'], text: ['Susuri pematang sawah Tetebatu bersama pemandu lokal.', 'Walk the narrow paths between Tetebatu’s rice terraces with a local guide.'], types: ['nature'], area: 'Tetebatu', hours: [2, 3], people: 8, price: 150000, guide: 'Budi' },
  { key: 'waterfall', title: ['Jelajah Air Terjun', 'Waterfall Exploration'], text: ['Ikuti aliran sungai menuju air terjun di antara tebing hijau.', 'Follow the river to a waterfall tucked between moss-covered cliffs.'], types: ['nature'], area: 'Jeruk Manis', hours: [3, 4], people: 6, price: 200000, guide: 'Lalu' },
  { key: 'forest', title: ['Trekking Hutan', 'Forest Trekking'], text: ['Kenali tumbuhan lokal di sepanjang jalur hutan tropis Tetebatu.', 'Walk beneath the forest canopy and learn to spot the plants along the trail.'], types: ['nature'], area: 'Kembang Kuning', hours: [3, 4], people: 6, price: 250000, guide: 'Sari' },
  { key: 'cooking', title: ['Kelas Memasak Lombok', 'Lombok Cooking Class'], text: ['Racik bumbu dan masak hidangan khas Lombok dari bahan segar desa.', 'Grind fresh spices and prepare a traditional Lombok meal with village produce.'], types: ['food'], area: 'Tetebatu', hours: [2, 3], people: 6, price: 175000, guide: 'Budi' },
  { key: 'weaving', title: ['Mengenal Budaya Sasak', 'Local Culture Experience'], text: ['Duduk bersama perajin dan kenali tradisi tenun masyarakat Sasak.', 'Meet local weavers and see how Sasak patterns take shape on a wooden loom.'], types: ['culture', 'craft'], area: 'Suradadi', hours: [2, 3], people: 8, price: 100000, guide: 'Sari' },
  { key: 'coffee', title: ['Tur Kebun Kopi', 'Coffee Farm Tour'], text: ['Lihat buah kopi di kebun dan nikmati secangkir kopi Tetebatu.', 'See coffee cherries on the branch, then enjoy a cup of Tetebatu coffee.'], types: ['farm'], area: 'Kembang Kuning', hours: [2, 3], people: 6, price: 150000, guide: 'Lalu' },
] as const;

export function exampleExperiences(locale: Locale): Experience[] {
  const lang = locale === 'id' ? 0 : 1;
  return itineraries.map(item => ({
    id: 'example-' + item.key, name: item.title[lang], description: item.text[lang],
    types: [...item.types], hours: [...item.hours], people: item.people, guide: item.guide,
    area: item.area, image: photoDir + item.key + '.webp', price: item.price,
    priceLabel: money(item.price, locale), unit: experienceText(locale, 'per orang', 'per person'),
  }));
}

const catalogTypes: Record<string, ActivityType> = {
  'tourist-attractions': 'nature', 'tours-activities': 'nature', 'coffee-shops': 'farm',
  restaurants: 'food', nature: 'nature', culture: 'culture', agrotourism: 'farm',
  culinary: 'food', workshop: 'craft',
};
const typePhotos = { nature: 'forest', culture: 'weaving', craft: 'weaving', food: 'cooking', farm: 'coffee' };

export async function loadExperienceServices(signal: AbortSignal) {
  const services: Service[] = [];
  let page = 1;
  let totalPages: number;
  do {
    const { data } = await api.get<PageData<Service>>('/v1/services', {
      params: { page, limit: 100, sort: 'isRecommended', order: 'desc' }, signal,
    });
    services.push(...data.data.filter(s => catalogTypes[s.category?.slug]));
    totalPages = data.meta.totalPages;
    page++;
  } while (page <= totalPages);
  return services;
}

export function publishedExperience(source: Service, locale: Locale): Experience {
  const en = locale !== 'id';
  const service = localize(source, locale);
  const price = service.prices?.[0];
  const type = catalogTypes[service.category?.slug];
  const types: ActivityType[] = [type];
  if (/budaya|sasak|culture/i.test(source.name)) types.unshift('culture');
  if (/tenun|weaving|kerajinan|craft/i.test([source.name, ...(source.features ?? []).map(f => f.name)].join(' '))) types.push('craft');
  return {
    id: service.id, name: service.name, types: [...new Set(types)], area: service.area?.name || '',
    description: (en && (service.shortDescriptionEn || service.descriptionEn)) || service.shortDescription || service.description || '',
    image: service.images?.[0]?.url || photoDir + typePhotos[types[0]] + '.webp',
    price: price?.type === 'FREE' ? 0 : price?.minPrice != null && price.currency === 'IDR' ? Number(price.minPrice) : undefined,
    priceLabel: price ? priceText({ ...price, unit: '', unitEn: '' }, en) : en ? 'Ask for price' : 'Tanyakan harga',
    unit: price && (en ? price.unitEn || price.unit : price.unit), href: '/services/' + service.slug,
  };
}
