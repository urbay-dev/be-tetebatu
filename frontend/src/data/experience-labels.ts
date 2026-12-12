import type { Locale } from '../types/locale';

// The public API supplies Indonesian and English content. The directory controls
// also follow the four additional languages offered in the site navigation.
const translations: Record<string, [string, string, string, string]> = {
  'Explore Experiences': ['Erlebnisse entdecken', 'Explorer les expériences', 'Ontdek ervaringen', 'Explorar experiencias'],
  'Discover various activities and authentic local experiences in Tetebatu, Lombok.': ['Entdecke Aktivitäten und lokale Erlebnisse in Tetebatu auf Lombok.', 'Découvrez les activités et la vie locale à Tetebatu, sur l’île de Lombok.', 'Ontdek activiteiten en het lokale leven in Tetebatu op Lombok.', 'Descubre actividades y experiencias locales en Tetebatu, Lombok.'],
  'Filter Experiences': ['Erlebnisse filtern', 'Filtrer les expériences', 'Ervaringen filteren', 'Filtrar experiencias'],
  'All Experiences': ['Alle Erlebnisse', 'Toutes les expériences', 'Alle ervaringen', 'Todas las experiencias'],
  'Activity Type': ['Aktivität', 'Type d’activité', 'Soort activiteit', 'Tipo de actividad'],
  'Clear All': ['Zurücksetzen', 'Effacer', 'Wissen', 'Borrar'],
  'All Types': ['Alle Arten', 'Tous les types', 'Alle soorten', 'Todos los tipos'],
  Duration: ['Dauer', 'Durée', 'Duur', 'Duración'],
  'Any Duration': ['Jede Dauer', 'Toutes les durées', 'Elke duur', 'Cualquier duración'],
  'Less than 2 hours': ['Unter 2 Stunden', 'Moins de 2 heures', 'Minder dan 2 uur', 'Menos de 2 horas'],
  '2–3 hours': ['2–3 Stunden', '2–3 heures', '2–3 uur', '2–3 horas'],
  '3–4 hours': ['3–4 Stunden', '3–4 heures', '3–4 uur', '3–4 horas'],
  'More than 4 hours': ['Über 4 Stunden', 'Plus de 4 heures', 'Meer dan 4 uur', 'Más de 4 horas'],
  'Price Range': ['Preisspanne', 'Fourchette de prix', 'Prijsbereik', 'Rango de precios'],
  'Minimum price': ['Mindestpreis', 'Prix minimum', 'Minimumprijs', 'Precio mínimo'],
  'Maximum price': ['Höchstpreis', 'Prix maximum', 'Maximumprijs', 'Precio máximo'],
  'Location / Area': ['Ort / Gebiet', 'Lieu / Secteur', 'Locatie / Gebied', 'Ubicación / Zona'],
  'Search experiences (e.g., rice field walk, waterfall, cooking class...)': ['Erlebnisse suchen (Reisfelder, Wasserfälle, Kochkurse …)', 'Rechercher une expérience (rizières, cascade, cuisine…)', 'Zoek ervaringen (rijstvelden, waterval, kookles…)', 'Buscar experiencias (arrozales, cascadas, cocina…)'],
  'areas selected': ['Gebiete ausgewählt', 'secteurs sélectionnés', 'gebieden geselecteerd', 'zonas seleccionadas'],
  Popular: ['Beliebt', 'Populaires', 'Populair', 'Popular'],
  'Lowest price': ['Niedrigster Preis', 'Prix croissant', 'Laagste prijs', 'Menor precio'],
  'Grid view': ['Rasteransicht', 'Vue en grille', 'Rasterweergave', 'Vista de cuadrícula'],
  'List view': ['Listenansicht', 'Vue en liste', 'Lijstweergave', 'Vista de lista'],
  'All tourism services': ['Alle Tourismusangebote', 'Tous les services touristiques', 'Alle toeristische diensten', 'Todos los servicios turísticos'],
  'Sample experiences, guides and prices for planning your visit.': ['Beispielerlebnisse, Guides und Preise zur Reiseplanung.', 'Exemples d’expériences, de guides et de tarifs pour préparer votre visite.', 'Voorbeelden van ervaringen, gidsen en prijzen om je bezoek te plannen.', 'Ejemplos de experiencias, guías y precios para planificar tu visita.'],
  'Reload live listings': ['Angebote neu laden', 'Recharger les offres', 'Aanbod opnieuw laden', 'Recargar el catálogo'],
  Close: ['Schließen', 'Fermer', 'Sluiten', 'Cerrar'],
  'Sample local guide': ['Beispielprofil eines Guides', 'Exemple de guide local', 'Voorbeeld van een lokale gids', 'Ejemplo de guía local'],
  'Browse local guides': ['Lokale Guides ansehen', 'Découvrir les guides locaux', 'Bekijk lokale gidsen', 'Ver guías locales'],
  'Local Guide': ['Lokaler Guide', 'Guide local', 'Lokale gids', 'Guía local'],
  'View Guide': ['Zum Guide', 'Voir le guide', 'Bekijk gids', 'Ver guía'],
  'Local service': ['Lokales Angebot', 'Service local', 'Lokale dienst', 'Servicio local'],
  'View details': ['Details ansehen', 'Voir les détails', 'Bekijk details', 'Ver detalles'],
  hours: ['Stunden', 'heures', 'uur', 'horas'],
  people: ['Personen', 'personnes', 'personen', 'personas'],
  'per person': ['pro Person', 'par personne', 'per persoon', 'por persona'],
  '{n} experiences in Tetebatu': ['{n} Erlebnisse in Tetebatu', '{n} expériences à Tetebatu', '{n} ervaringen in Tetebatu', '{n} experiencias en Tetebatu'],
};

const positions = { de: 0, fr: 1, nl: 2, es: 3 };
export function experienceText(locale: Locale, indonesian: string, english: string) {
  if (locale === 'id') return indonesian;
  if (locale === 'en') return english;
  return translations[english]?.[positions[locale]] ?? english;
}
