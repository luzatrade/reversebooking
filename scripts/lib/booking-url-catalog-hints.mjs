/**
 * Nome + città per URL Booking quando l'input è solo il link (slug Booking ambigui).
 * Chiave: pathname canonico /hotel/xx/slug.html
 */
export const BOOKING_URL_HINTS = {
  "/hotel/it/cortina-cortina-d-ampezzo.it.html": {
    name: "Hotel Cortina",
    city: "Cortina d'Ampezzo",
  },
  "/hotel/it/touring-livigno.it.html": {
    name: "Hotel Touring",
    city: "Livigno",
    address: "Via Plan 117, 23041 Livigno SO",
    latitude: 46.539625,
    longitude: 10.136306,
  },
  "/hotel/it/montana-madonna-di-campiglio.it.html": {
    name: "Hotel Montana",
    city: "Madonna di Campiglio",
    skip: "already_catalog",
  },
  "/hotel/it/val.it.html": { name: "Hotel Val", city: "Selva di Val Gardena" },
  "/hotel/it/hotelcourmayeur.it.html": { name: "Hotel Courmayeur", city: "Courmayeur" },
  "/hotel/it/funivia.it.html": {
    name: "Hotel Funivia",
    city: "Bardonecchia",
    address: "Viale della Vittoria, 10052 Bardonecchia TO",
    latitude: 45.0725,
    longitude: 6.6995,
  },
  "/hotel/it/grand-sestriere.it.html": { name: "Grand Hotel Sestriere", city: "Sestriere" },
  "/hotel/it/breuil.it.html": { name: "Hotel Breuil", city: "Breuil-Cervinia" },
  "/hotel/it/albergo-canazei.it.html": { name: "Albergo Canazei", city: "Canazei" },
  "/hotel/it/san-martino-san-martino-di-castrozza.it.html": {
    name: "Hotel San Martino",
    city: "San Martino di Castrozza",
  },
  "/hotel/it/roccaraso-relais.it.html": {
    name: "Relais Roccaraso",
    city: "Roccaraso",
    address: "Via Chiesa, 67037 Roccaraso AQ",
    latitude: 41.8578,
    longitude: 14.0872,
  },
  "/hotel/it/camigliatello-camigliatello-silano.it.html": {
    name: "Hotel Camigliatello",
    city: "Camigliatello Silano",
  },
  "/hotel/it/therme-meran.it.html": { name: "Therme Meran", city: "Merano" },
  "/hotel/it/bus.it.html": {
    name: "Hotel Greif",
    city: "Bolzano",
    address: "Via Rovigo 28, 39100 Bolzano",
    latitude: 46.4982,
    longitude: 11.3548,
  },
  "/hotel/it/b-amp-b-bolzano.it.html": { name: "B&B Bolzano", city: "Bolzano" },
  "/hotel/it/bruneck.it.html": { name: "Hotel Post Bruneck", city: "Brunico" },
  "/hotel/it/klammer.it.html": {
    name: "Familienhotel Klammer",
    city: "Fiè allo Sciliar",
    address: "Via Sciliar 6, 39050 Fiè allo Sciliar BZ",
    latitude: 46.5168,
    longitude: 11.5022,
  },
  "/hotel/it/terme-di-saturnia-srl.it.html": {
    name: "Terme di Saturnia",
    city: "Saturnia",
  },
  "/hotel/it/firenze-capitale.it.html": { name: "Hotel Firenze Capitale", city: "Firenze" },
  "/hotel/it/suite-armony.it.html": {
    name: "Suite Armony",
    city: "Firenze",
    address: "Via dell'Orto 49, 50125 Firenze FI",
    latitude: 43.7625,
    longitude: 11.2448,
  },
  "/hotel/at/hotelinnsbruck.it.html": { name: "Hotel Innsbruck", city: "Innsbruck" },
  "/hotel/at/nhsalzburg.it.html": { name: "NH Collection Salzburg City", city: "Salzburg" },
  "/hotel/ch/parkhotel-beau-site.it.html": { name: "Parkhotel Beau Site", city: "Zermatt" },
  "/hotel/fr/la-folie-douce-chamonix.it.html": {
    name: "La Folie Douce Chamonix",
    city: "Chamonix-Mont-Blanc",
  },
  "/hotel/fi/santa-claus-holiday-village.it.html": {
    name: "Santa Claus Holiday Village",
    city: "Rovaniemi",
  },
  "/hotel/no/tromso-camping.it.html": { name: "Tromsø Camping", city: "Tromsø" },
  "/hotel/is/reykjavik-lights.it.html": { name: "Reykjavik Lights", city: "Reykjavík" },
  "/hotel/at/vienna-suites.it.html": { name: "Vienna Suites", city: "Vienna" },
  "/hotel/cz/praguecentreplaza.it.html": { name: "Prague Centre Plaza", city: "Prague" },
  "/hotel/es/tenerife-holidays.it.html": {
    name: "Tenerife Holidays",
    city: "Playa de las Américas",
    address: "Calle Londres 12, 38660 Adeje, Santa Cruz de Tenerife",
    latitude: 28.0632,
    longitude: -16.7319,
  },
};