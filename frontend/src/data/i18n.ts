import type { Locale } from '../types/locale';
import { pickLocale } from '../types/locale';

type Dict = Partial<Record<Locale, string>>;

export function tr(locale: Locale, id: string, en: string, map: Dict = {}): string {
  return pickLocale(locale, id, en, map);
}

export const ui = {
  skip: (l: Locale) => tr(l, 'Ke konten utama', 'Skip to content', { de: 'Zum Inhalt springen', fr: 'Aller au contenu', nl: 'Naar inhoud', es: 'Saltar al contenido' }),
  mainNav: (l: Locale) => tr(l, 'Menu utama', 'Main navigation', { de: 'Hauptnavigation', fr: 'Navigation principale', nl: 'Hoofdnavigatie', es: 'Navegación principal' }),
  mobileNav: (l: Locale) => tr(l, 'Menu ponsel', 'Mobile navigation', { de: 'Mobile Navigation', fr: 'Navigation mobile', nl: 'Mobiele navigatie', es: 'Navegación móvil' }),
  navMenu: (l: Locale) => tr(l, 'Menu navigasi', 'Navigation menu', { de: 'Navigationsmenü', fr: 'Menu de navigation', nl: 'Navigatiemenu', es: 'Menú de navegación' }),
  language: (l: Locale) => tr(l, 'Bahasa', 'Language', { de: 'Sprache', fr: 'Langue', nl: 'Taal', es: 'Idioma' }),
  footerNav: (l: Locale) => tr(l, 'Menu bawah', 'Footer navigation', { de: 'Fußnavigation', fr: 'Navigation de pied de page', nl: 'Footernavigatie', es: 'Navegación inferior' }),
  footerNote: (l: Locale) => tr(l, 'Visual ilustrasi dan inspirasi perjalanan.', 'Illustrative visuals and travel inspiration.', { de: 'Illustrative Bilder und Reiseinspiration.', fr: 'Visuels illustratifs et inspiration de voyage.', nl: 'Illustratieve beelden en reisinspiratie.', es: 'Imágenes ilustrativas e inspiración de viaje.' }),
  search: (l: Locale) => tr(l, 'Cari', 'Search', { de: 'Suchen', fr: 'Rechercher', nl: 'Zoeken', es: 'Buscar' }),
  searchServices: (l: Locale) => tr(l, 'Cari layanan', 'Search services', { de: 'Dienste suchen', fr: 'Rechercher des services', nl: 'Diensten zoeken', es: 'Buscar servicios' }),
  searchPlaceholder: (l: Locale) => tr(l, 'Apa yang ingin kamu temukan?', 'What are you looking for?', { de: 'Wonach suchen Sie?', fr: 'Que recherchez-vous ?', nl: 'Wat zoekt u?', es: '¿Qué estás buscando?' }),
  searchPlaceholderExplore: (l: Locale) => tr(l, 'Cari tempat atau layanan…', 'Search places or services…', { de: 'Orte oder Dienste suchen…', fr: 'Rechercher lieux ou services…', nl: 'Zoek plaatsen of diensten…', es: 'Buscar lugares o servicios…' }),
  category: (l: Locale) => tr(l, 'Kategori', 'Category', { de: 'Kategorie', fr: 'Catégorie', nl: 'Categorie', es: 'Categoría' }),
  allCategories: (l: Locale) => tr(l, 'Semua kategori', 'All categories', { de: 'Alle Kategorien', fr: 'Toutes les catégories', nl: 'Alle categorieën', es: 'Todas las categorías' }),
  all: (l: Locale) => tr(l, 'Semua', 'All', { de: 'Alle', fr: 'Tous', nl: 'Alle', es: 'Todos' }),
  location: (l: Locale) => tr(l, 'Lokasi', 'Location', { de: 'Ort', fr: 'Lieu', nl: 'Locatie', es: 'Ubicación' }),
  allLocations: (l: Locale) => tr(l, 'Semua lokasi', 'All locations', { de: 'Alle Orte', fr: 'Tous les lieux', nl: 'Alle locaties', es: 'Todas las ubicaciones' }),
  guests: (l: Locale) => tr(l, 'Tamu', 'Guests', { de: 'Gäste', fr: 'Invités', nl: 'Gasten', es: 'Huéspedes' }),
  guest: (l: Locale) => tr(l, 'tamu', 'guests', { de: 'Gäste', fr: 'invités', nl: 'gasten', es: 'huéspedes' }),
  sortBy: (l: Locale) => tr(l, 'Urutkan:', 'Sort by:', { de: 'Sortieren:', fr: 'Trier par :', nl: 'Sorteren op:', es: 'Ordenar por:' }),
  recommended: (l: Locale) => tr(l, 'Rekomendasi', 'Recommended', { de: 'Empfohlen', fr: 'Recommandé', nl: 'Aanbevolen', es: 'Recomendado' }),
  nameAZ: (l: Locale) => tr(l, 'Nama A–Z', 'Name A–Z', { de: 'Name A–Z', fr: 'Nom A–Z', nl: 'Naam A–Z', es: 'Nombre A–Z' }),
  saved: (l: Locale) => tr(l, 'Favorit', 'Saved', { de: 'Gespeichert', fr: 'Enregistrés', nl: 'Opgeslagen', es: 'Guardados' }),
  save: (l: Locale) => tr(l, 'Simpan', 'Save', { de: 'Speichern', fr: 'Enregistrer', nl: 'Opslaan', es: 'Guardar' }),
  viewDetails: (l: Locale) => tr(l, 'Lihat detail', 'View details', { de: 'Details ansehen', fr: 'Voir les détails', nl: 'Details bekijken', es: 'Ver detalles' }),
  noMatch: (l: Locale) => tr(l, 'Belum ada yang cocok', 'No matching stays', { de: 'Keine passenden Ergebnisse', fr: 'Aucun résultat correspondant', nl: 'Geen passende resultaten', es: 'No hay resultados' }),
  tryDifferent: (l: Locale) => tr(l, 'Coba kata kunci atau filter lain.', 'Try a different search or filter.', { de: 'Versuchen Sie eine andere Suche oder einen anderen Filter.', fr: 'Essayez une autre recherche ou un autre filtre.', nl: 'Probeer een andere zoekopdracht of filter.', es: 'Prueba otra búsqueda o filtro.' }),
  resetSearch: (l: Locale) => tr(l, 'Reset pencarian', 'Reset search', { de: 'Suche zurücksetzen', fr: 'Réinitialiser la recherche', nl: 'Zoekopdracht resetten', es: 'Restablecer búsqueda' }),
  previous: (l: Locale) => tr(l, 'Sebelumnya', 'Previous', { de: 'Zurück', fr: 'Précédent', nl: 'Vorige', es: 'Anterior' }),
  next: (l: Locale) => tr(l, 'Berikutnya', 'Next', { de: 'Weiter', fr: 'Suivant', nl: 'Volgende', es: 'Siguiente' }),
  planVisit: (l: Locale) => tr(l, 'Rencanakan kunjungan', 'Plan your visit', { de: 'Besuch planen', fr: 'Planifier votre visite', nl: 'Plan uw bezoek', es: 'Planifica tu visita' }),
  needHelp: (l: Locale) => tr(l, 'Butuh bantuan?', 'Need help?', { de: 'Brauchen Sie Hilfe?', fr: "Besoin d'aide ?", nl: 'Hulp nodig?', es: '¿Necesitas ayuda?' }),
  helpText: (l: Locale) => tr(l, 'Pilih layanan, lalu tanyakan ketersediaan langsung kepada penyedia.', 'Select a service and ask the provider about availability.', { de: 'Wählen Sie einen Dienst und fragen Sie den Anbieter direkt nach Verfügbarkeit.', fr: 'Sélectionnez un service et demandez la disponibilité au prestataire.', nl: 'Selecteer een dienst en vraag de aanbieder naar beschikbaarheid.', es: 'Selecciona un servicio y pregunta al proveedor por la disponibilidad.' }),
  yourSelection: (l: Locale) => tr(l, 'Pilihan layanan', 'Your selection', { de: 'Ihre Auswahl', fr: 'Votre sélection', nl: 'Uw selectie', es: 'Tu selección' }),
  chooseService: (l: Locale) => tr(l, 'Pilih layanan untuk melihat informasi dan kontak penyedia.', 'Choose a service to see provider information and contacts.', { de: 'Wählen Sie einen Dienst, um Anbieterinformationen und Kontakte zu sehen.', fr: 'Choisissez un service pour voir les informations et contacts du prestataire.', nl: 'Kies een dienst om informatie en contactgegevens van de aanbieder te zien.', es: 'Elige un servicio para ver información y contacto del proveedor.' }),
  fullDetails: (l: Locale) => tr(l, 'Lihat informasi lengkap', 'View full details', { de: 'Vollständige Details', fr: 'Voir tous les détails', nl: 'Volledige details bekijken', es: 'Ver detalles completos' }),
  loadingContacts: (l: Locale) => tr(l, 'Mencari kontak penyedia…', 'Finding provider contacts…', { de: 'Anbieterkontakte werden gesucht…', fr: 'Recherche des contacts du prestataire…', nl: 'Contactgegevens van aanbieder zoeken…', es: 'Buscando contactos del proveedor…' }),
  retryContacts: (l: Locale) => tr(l, 'Muat ulang kontak', 'Retry contacts', { de: 'Kontakte erneut laden', fr: 'Réessayer les contacts', nl: 'Contacten opnieuw laden', es: 'Reintentar contactos' }),
  noContacts: (l: Locale) => tr(l, 'Kontak penyedia belum tersedia.', 'Provider contacts are not available yet.', { de: 'Anbieterkontakte sind noch nicht verfügbar.', fr: 'Les contacts du prestataire ne sont pas encore disponibles.', nl: 'Contactgegevens van de aanbieder zijn nog niet beschikbaar.', es: 'Los contactos del proveedor aún no están disponibles.' }),
  askWhatsApp: (l: Locale) => tr(l, 'Tanya via WhatsApp', 'Ask via WhatsApp', { de: 'Per WhatsApp fragen', fr: 'Demander via WhatsApp', nl: 'Vraag via WhatsApp', es: 'Preguntar por WhatsApp' }),
  callProvider: (l: Locale) => tr(l, 'Telepon penyedia', 'Call provider', { de: 'Anbieter anrufen', fr: 'Appeler le prestataire', nl: 'Bel aanbieder', es: 'Llamar al proveedor' }),
  sendEmail: (l: Locale) => tr(l, 'Kirim email', 'Send email', { de: 'E-Mail senden', fr: 'Envoyer un e-mail', nl: 'E-mail sturen', es: 'Enviar correo' }),
  bookingNote: (l: Locale) => tr(l, 'Konfirmasi ketersediaan, harga akhir, dan pembayaran langsung dengan penyedia. Tidak ada biaya layanan dari website.', 'Confirm availability, final prices and payment directly with the provider. No website service fee.', { de: 'Bestätigen Sie Verfügbarkeit, Endpreise und Zahlung direkt beim Anbieter. Keine Website-Servicegebühr.', fr: 'Confirmez la disponibilité, les prix finaux et le paiement directement auprès du prestataire. Aucun frais de service du site.', nl: 'Bevestig beschikbaarheid, eindprijzen en betaling rechtstreeks bij de aanbieder. Geen servicekosten via de website.', es: 'Confirma disponibilidad, precios finales y pago directamente con el proveedor. Sin comisión del sitio web.' }),
  dateError: (l: Locale) => tr(l, 'Check-out harus setelah tanggal check-in.', 'Check-out must be after check-in.', { de: 'Der Check-out muss nach dem Check-in liegen.', fr: "Le départ doit être après l'arrivée.", nl: 'Uitchecken moet na inchecken zijn.', es: 'La salida debe ser posterior a la entrada.' }),
  listingDatesNote: (l: Locale) => tr(l, 'Tanggal dan jumlah tamu digunakan untuk pertanyaan reservasi. Konfirmasikan ketersediaan dan pembayaran langsung kepada penyedia.', 'Dates and guest counts are used for your inquiry. Confirm availability and payment directly with the provider.', { de: 'Daten und Gästeanzahl werden für Ihre Anfrage verwendet. Bestätigen Sie Verfügbarkeit und Zahlung direkt beim Anbieter.', fr: "Les dates et le nombre d'invités servent à votre demande. Confirmez la disponibilité et le paiement directement auprès du prestataire.", nl: 'Datums en aantal gasten worden gebruikt voor uw aanvraag. Bevestig beschikbaarheid en betaling rechtstreeks bij de aanbieder.', es: 'Las fechas y el número de huéspedes se usan para tu consulta. Confirma disponibilidad y pago directamente con el proveedor.' }),
};
