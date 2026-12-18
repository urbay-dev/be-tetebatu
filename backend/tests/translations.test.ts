import assert from 'node:assert/strict';
import test from 'node:test';
import { articleSchema, articleUpdateSchema } from '../src/utils/article.validation.js';
import { serviceSchema } from '../src/utils/service.validation.js';
import { localize, updateTranslation } from '../../frontend/src/types/translations.ts';

test('switching languages preserves other drafts and the original article', () => {
  const article = { title: 'Desa', titleEn: '', content: 'Isi', translations: {} };
  let draft = article;
  const titles = { en: 'Village', fr: 'Le village', de: 'Dorf', nl: 'Dorp', es: 'Pueblo' };
  for (const code of Object.keys(titles) as (keyof typeof titles)[]) {
    draft = updateTranslation(draft, code, 'title', titles[code], true);
  }
  const saved = articleSchema.parse(JSON.parse(JSON.stringify(draft)));
  for (const code of Object.keys(titles) as (keyof typeof titles)[]) {
    assert.equal(localize(saved, code).title, titles[code]);
  }
  assert.equal(localize(saved, 'id').title, 'Desa');
  assert.deepEqual(article.translations, {});
  assert.equal(article.titleEn, '');
  assert.deepEqual(articleUpdateSchema.parse({ title: 'Baru' }), { title: 'Baru' });
});

test('nested service translations fall back per field and preserve identifiers', () => {
  const service = serviceSchema.parse({
    name: 'Tur', categoryId: 'category', slug: 'tur',
    translations: { en: { name: 'Tour' }, fr: { name: 'Visite' } },
    facilities: [{ name: 'Kolam', icon: null, translations: { fr: { name: 'Piscine' } } }],
    prices: [{ type: 'FIXED', label: 'Tiket', labelEn: 'Ticket', unit: 'orang',
      translations: { fr: { label: '  ', unit: 'personne' } } }],
  });
  const fr = localize(service, 'fr');
  assert.equal(fr.slug, 'tur');
  assert.equal(fr.name, 'Visite');
  assert.equal(fr.facilities?.[0].name, 'Piscine');
  assert.equal(fr.prices?.[0].label, 'Ticket');
  assert.equal(fr.prices?.[0].unit, 'personne');
  assert.equal(localize(service, 'de').name, 'Tour');
  assert.equal(localize(service, 'de').facilities?.[0].name, 'Kolam');
  assert.equal(service.prices?.[0].label, 'Tiket');
});

test('homepage translation retains image and validation rejects unsupported fields', () => {
  const section = { key: 'introduction', content: { image: 'cover', text: 'Desa' },
    translations: { de: { text: 'Dorf' } } };
  assert.equal(localize(section, 'de').content.text, 'Dorf');
  assert.equal(localize(section, 'de').content.image, 'cover');
  for (const translations of [{ de: { slug: 'other' } }, { xx: { title: 'Title' } }]) {
    assert.equal(articleUpdateSchema.safeParse({ translations }).success, false);
  }
});
