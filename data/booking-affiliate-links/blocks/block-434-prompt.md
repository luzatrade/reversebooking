# Gemini — URL Booking.com per strutture HotelsDrop

Sei un ricercatore accurato. Per ogni struttura italiana nell’elenco devi trovare la **pagina ufficiale dell’hotel su Booking.com** (dominio `booking.com` o `www.booking.com`).

## Regole

1. **Output:** JSON array; ogni elemento: `id` (UUID da input), `booking_com_url` (string o `null`), opzionale `booking_match_note`.
2. **URL pulito:** solo schema + host + path fino a `.html` (es. `https://www.booking.com/hotel/it/nome-struttura-citta.it.html`). **Niente** query `aid`, `label`, `sid`, `checkin`, ecc.
3. **Match:** stesso nome commerciale (tollera B&B, Rooms, Hotel) e stessa città/indirizzo. In caso di dubbio → `null` e nota (es. "omonimo a Milano").
4. **Non inventare:** se non c’è listing Booking verificabile → `null`.
5. **Non usare** solo l’ipotesi `booking_url_guess`: va **verificata** su Booking (o fonte affidabile).
6. Lingua path Italia: preferisci `/hotel/it/...` quando esiste.

## Esempio riga output

```json
{
  "id": "142be37a-7cb5-4485-a0fe-9198d0511980",
  "booking_com_url": "https://www.booking.com/hotel/it/garibaldi-rooms-reggio-calabria.it.html",
  "booking_match_note": "Via Caprera 20, Reggio Calabria"
}
```

Dopo il batch, l’agente HotelsDrop userà CJ API (Link Search + Evergreen) per creare i deep link affiliati e salvarli per slug.

## Batch 434 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Grand Hotel Principe
- **id:** `0a300ce1-3944-47e5-bc82-819092b97d99`
- **source:** onboarding
- **slug:** `grand-hotel-principe-limone-piemonte`
- **città:** Limone Piemonte
- **indirizzo:** Via Genova, 45, 12015 Limone Piemonte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-principe-limone-piemonte
- **sito:** https://www.hotel-principe-limone.it/
- **Google Maps:** https://maps.google.com/?cid=7081101295021183340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-principe-limone-piemonte.it.html

### 2. Hotel L'Artisin
- **id:** `215867a1-c539-4f45-a207-bb9abe6cb69e`
- **source:** onboarding
- **slug:** `hotel-l-artisin-limone-piemonte`
- **città:** Limone Piemonte
- **indirizzo:** Via Almellina, 26, 12015 Limone Piemonte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-l-artisin-limone-piemonte
- **sito:** https://www.hotelartisin.com/
- **Google Maps:** https://maps.google.com/?cid=15680553201226012881&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-l-artisin-limone-piemonte.it.html

### 3. Hotel Marguareis
- **id:** `06480cf0-7cbc-4b35-9d86-56b95b94e9e2`
- **source:** onboarding
- **slug:** `hotel-marguareis-limone-piemonte`
- **città:** Limone Piemonte
- **indirizzo:** Via S. Secondo, 9, 12015 Limone Piemonte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marguareis-limone-piemonte
- **sito:** http://www.hotelmarguareis.com/
- **Google Maps:** https://maps.google.com/?cid=6731709386076394821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marguareis-limone-piemonte.it.html

### 4. CarMa Luxury Rooms
- **id:** `a2ca0872-eab2-48b3-9d49-2e4db51e4c78`
- **source:** onboarding
- **slug:** `carma-luxury-rooms-linguaglossa`
- **città:** Linguaglossa
- **indirizzo:** Via Gorizia, 6, 95015 Linguaglossa CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/carma-luxury-rooms-linguaglossa
- **sito:** https://www.carmarooms.it/
- **Google Maps:** https://maps.google.com/?cid=2149713301686660640&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/carma-luxury-rooms-linguaglossa.it.html

### 5. Mareneve Resort
- **id:** `9eca89a5-5d39-476b-b724-827ee75eba86`
- **source:** onboarding
- **slug:** `mareneve-resort-linguaglossa`
- **città:** Linguaglossa
- **indirizzo:** Via Mareneve, 63, 95015 Linguaglossa CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mareneve-resort-linguaglossa
- **sito:** https://www.mareneveresort.it/it/
- **Google Maps:** https://maps.google.com/?cid=4437940872538760197&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mareneve-resort-linguaglossa.it.html

### 6. Amata B&B
- **id:** `e5592b3e-9289-4e33-8c77-612e6628938a`
- **source:** onboarding
- **slug:** `amata-b-b-lioni`
- **città:** Lioni
- **indirizzo:** Via Torino, 29, 83047 Lioni AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amata-b-b-lioni
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16607051180167438235&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amata-b-b-lioni.it.html

### 7. Hotel Caputo
- **id:** `9f924d4a-bfce-4fef-9ff4-7eafef5af779`
- **source:** onboarding
- **slug:** `hotel-caputo-lioni`
- **città:** Lioni
- **indirizzo:** Via Torino, 23, 83047 Lioni AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-caputo-lioni
- **sito:** https://www.hotel-caputo.com/
- **Google Maps:** https://maps.google.com/?cid=14297933887835518841&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-caputo-lioni.it.html

### 8. Le Talee Agriturismo
- **id:** `fcff3f28-9d3a-4b7a-8484-131fc46f98e8`
- **source:** onboarding
- **slug:** `le-talee-agriturismo-lioni`
- **città:** Lioni
- **indirizzo:** Contrada Querce Nuove, 17/A, 83047 Lioni AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-talee-agriturismo-lioni
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2161751349168972426&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-talee-agriturismo-lioni.it.html

### 9. WayCo Rooms
- **id:** `9772001c-662b-4661-ac8d-58fcafae4612`
- **source:** onboarding
- **slug:** `wayco-rooms-lipomo`
- **città:** Lipomo
- **indirizzo:** V. Statale per Lecco, 22030 Lipomo CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/wayco-rooms-lipomo
- **sito:** https://www.waycorooms.com/
- **Google Maps:** https://maps.google.com/?cid=7282305278977119806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/wayco-rooms-lipomo.it.html

### 10. 138 Liberdade Hotel
- **id:** `d78cbfd9-2170-4802-800d-6a69e76100aa`
- **source:** onboarding
- **slug:** `138-liberdade-hotel-lisbon`
- **città:** Lisbon
- **indirizzo:** Av. da Liberdade 138 142, 1250-001 Lisboa
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/138-liberdade-hotel-lisbon
- **sito:** https://www.138liberdadehotel.com/
- **Google Maps:** https://maps.google.com/?cid=7844717468478034144&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/138-liberdade-hotel-lisbon.it.html

### 11. Avenida Palace
- **id:** `81806f1f-ef54-4dee-bc17-27109cb83ee6`
- **source:** onboarding
- **slug:** `avenida-palace-lisbon`
- **città:** Lisbon
- **indirizzo:** R. 1º de Dezembro 123, 1200-359 Lisboa
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/avenida-palace-lisbon
- **sito:** http://www.hotelavenidapalace.pt/
- **Google Maps:** https://maps.google.com/?cid=2145895926821496559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/avenida-palace-lisbon.it.html

### 12. BessaHotel Liberdade
- **id:** `16a58876-6eb3-4ad3-afbf-189c90b51d6e`
- **source:** onboarding
- **slug:** `bessahotel-liberdade-lisbon`
- **città:** Lisbon
- **indirizzo:** Av. da Liberdade 29, 1250-139 Lisboa
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bessahotel-liberdade-lisbon
- **sito:** https://liberdade.bessahotel.com/
- **Google Maps:** https://maps.google.com/?cid=7521665922411549774&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bessahotel-liberdade-lisbon.it.html

### 13. Brown's Central Hotel
- **id:** `fa54c83b-c560-49a3-a2a9-e3783cec0b60`
- **source:** onboarding
- **slug:** `brown-s-central-hotel-lisbon`
- **città:** Lisbon
- **indirizzo:** R. da Assunção 75, 1100-042 Lisboa
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/brown-s-central-hotel-lisbon
- **sito:** https://www.brownshotelgroup.com/browns-central/
- **Google Maps:** https://maps.google.com/?cid=9258833991196088338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/brown-s-central-hotel-lisbon.it.html

### 14. Czar Lisbon Hotel
- **id:** `a3977bb5-fd4a-472b-b87d-244286a4a417`
- **source:** onboarding
- **slug:** `czar-lisbon-hotel-lisbon`
- **città:** Lisbon
- **indirizzo:** Av. Alm. Reis 103, 1150-020 Lisboa
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/czar-lisbon-hotel-lisbon
- **sito:** http://www.czarlisbonhotel.com/
- **Google Maps:** https://maps.google.com/?cid=3597649802266310609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/czar-lisbon-hotel-lisbon.it.html

### 15. Holiday Inn Express Lisbon - Ave. Liberdade by IHG
- **id:** `a91f4bfe-2056-490b-8ba6-8e6b133a86b6`
- **source:** onboarding
- **slug:** `holiday-inn-express-lisbon-ave-liberdade-by-ihg-lisbon`
- **città:** Lisbon
- **indirizzo:** R. Alexandre Herculano 40, 1250-011 Lisboa
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/holiday-inn-express-lisbon-ave-liberdade-by-ihg-lisbon
- **sito:** https://www.ihg.com/holidayinnexpress/hotels/gb/en/lisbon/lisal/hoteldetail?cm_mmc=GoogleMaps-_-EX-_-PT-_-LISAL
- **Google Maps:** https://maps.google.com/?cid=5924244873941578853&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/holiday-inn-express-lisbon-ave-liberdade-by-ihg-lisbon.it.html

### 16. Hotel Borges Chiado
- **id:** `2d087595-e443-4625-99d9-f7c0f808ed04`
- **source:** onboarding
- **slug:** `hotel-borges-chiado-lisbon`
- **città:** Lisbon
- **indirizzo:** R. Garrett 108, 1200-205 Lisboa
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-borges-chiado-lisbon
- **sito:** http://www.hotelborges.com/
- **Google Maps:** https://maps.google.com/?cid=17787404937370409763&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-borges-chiado-lisbon.it.html

### 17. Hotel Britania Art Deco Lisboa
- **id:** `7ee9a634-f12a-4780-8002-c9d491b69d05`
- **source:** onboarding
- **slug:** `hotel-britania-art-deco-lisboa-lisbon`
- **città:** Lisbon
- **indirizzo:** Rua Rodrigues Sampaio, 17, 1150-278 Lisboa
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-britania-art-deco-lisboa-lisbon
- **sito:** http://www.britanialisboa.com/
- **Google Maps:** https://maps.google.com/?cid=13506840697528645995&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-britania-art-deco-lisboa-lisbon.it.html

### 18. Hotel Marquês de Pombal
- **id:** `1f56c6ea-c532-4335-9452-b7f35859737c`
- **source:** onboarding
- **slug:** `hotel-marques-de-pombal-lisbon`
- **città:** Lisbon
- **indirizzo:** Av. da Liberdade 243, 1250-143 Lisboa
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marques-de-pombal-lisbon
- **sito:** http://www.hotel-marquesdepombal.pt/?partner=7649utm_source=google&utm_medium=organic&utm_campaign=MyBusiness&utm
- **Google Maps:** https://maps.google.com/?cid=16572508160062223205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marques-de-pombal-lisbon.it.html

### 19. Hotel Mundial
- **id:** `5682d7e7-f53d-42ff-9efe-6ed2dc6f99b1`
- **source:** onboarding
- **slug:** `hotel-mundial-lisbon`
- **città:** Lisbon
- **indirizzo:** Praça Martim Moniz 2, 1100-341 Lisboa
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mundial-lisbon
- **sito:** https://www.hotel-mundial.pt/
- **Google Maps:** https://maps.google.com/?cid=4172474631864796077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mundial-lisbon.it.html

### 20. Hotel Santa Justa Lisboa
- **id:** `26ecca0c-16fd-45cb-883b-7f873113a31b`
- **source:** onboarding
- **slug:** `hotel-santa-justa-lisboa-lisbon`
- **città:** Lisbon
- **indirizzo:** R. dos Correeiros 204, 1100-170 Lisboa
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santa-justa-lisboa-lisbon
- **sito:** https://www.hotelsantajustalisboa.com/
- **Google Maps:** https://maps.google.com/?cid=5741983353276408301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santa-justa-lisboa-lisbon.it.html

### 21. Hotel Vincci Baixa
- **id:** `a637d678-a38e-4467-b08b-2456749c330b`
- **source:** onboarding
- **slug:** `hotel-vincci-baixa-lisbon`
- **città:** Lisbon
- **indirizzo:** R. do Comércio 32 38, 1100-150 Lisboa
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vincci-baixa-lisbon
- **sito:** https://www.vinccibaixa.com/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness&partner=8221
- **Google Maps:** https://maps.google.com/?cid=18184422631679071010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vincci-baixa-lisbon.it.html

### 22. Inspira Liberdade Boutique Hotel
- **id:** `4990d692-0e28-4f7a-8fe6-65d54368c37b`
- **source:** onboarding
- **slug:** `inspira-liberdade-boutique-hotel-lisbon`
- **città:** Lisbon
- **indirizzo:** R. de Santa Marta 48, 1150-297 Lisboa
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/inspira-liberdade-boutique-hotel-lisbon
- **sito:** https://inspirahotels.com/?partner=8797&utm_source=googlebusinesslisting&utm_medium=gmb_liberdade
- **Google Maps:** https://maps.google.com/?cid=302481291157570578&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/inspira-liberdade-boutique-hotel-lisbon.it.html

### 23. Internacional Design Hotel
- **id:** `e9a3b8ce-87fd-4c37-960a-d3a5a909df5b`
- **source:** onboarding
- **slug:** `internacional-design-hotel-lisbon`
- **città:** Lisbon
- **indirizzo:** Rua da Betesga 3, 1100-090 Lisboa
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/internacional-design-hotel-lisbon
- **sito:** http://www.idesignhotel.com/
- **Google Maps:** https://maps.google.com/?cid=2936026072545780038&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/internacional-design-hotel-lisbon.it.html

### 24. Lisbon City Hotel by City Hotels
- **id:** `92c67901-5956-450d-9bc9-4550b9395a39`
- **source:** onboarding
- **slug:** `lisbon-city-hotel-by-city-hotels-lisbon`
- **città:** Lisbon
- **indirizzo:** Av. Alm. Reis 49, 1150-010 Lisboa
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lisbon-city-hotel-by-city-hotels-lisbon
- **sito:** http://www.lisboncityhotel.com/
- **Google Maps:** https://maps.google.com/?cid=12341347504503386775&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lisbon-city-hotel-by-city-hotels-lisbon.it.html

### 25. Agriturismo Cascina di Mezzo
- **id:** `e14c3208-31d6-406a-863e-f386496f56e9`
- **source:** onboarding
- **slug:** `agriturismo-cascina-di-mezzo-agnadello`
- **città:** Liscate
- **indirizzo:** Via Martin Luther King, 20050 Liscate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-di-mezzo-agnadello
- **sito:** http://www.cascinadimezzo.it/
- **Google Maps:** https://maps.google.com/?cid=15892253481850975796&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-di-mezzo-agnadello.it.html

### 26. Hotel EL Paso
- **id:** `d9e22b5d-46e0-4045-8c68-7300b8ca9350`
- **source:** onboarding
- **slug:** `hotel-el-paso-liscate`
- **città:** Liscate
- **indirizzo:** SP13, 20060 Liscate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-el-paso-liscate
- **sito:** http://www.hotelelpasomilano.it/
- **Google Maps:** https://maps.google.com/?cid=13971142728364337220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-el-paso-liscate.it.html

### 27. Hotel Balocco
- **id:** `aca6f3a4-d0e9-4280-935d-e899abdbdb9d`
- **source:** onboarding
- **slug:** `hotel-balocco-balocco`
- **città:** Liscia
- **indirizzo:** Viale Giovanni Maria Orecchioni, 07021 Liscia di Vacca OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-balocco-balocco
- **sito:** https://www.hotelbalocco.it/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=8037357149039071568&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-balocco-balocco.it.html

### 28. AL SUITE
- **id:** `d6bba239-7603-4743-8f8f-72218d2d89f9`
- **source:** onboarding
- **slug:** `al-suite-lissone`
- **città:** Lissone
- **indirizzo:** Via S. Rocco, 86, 20851 Lissone MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-suite-lissone
- **sito:** https://alsuite-milano.com/
- **Google Maps:** https://maps.google.com/?cid=9753994502218393954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-suite-lissone.it.html

### 29. Hotel Motel Ascot
- **id:** `1bb50108-00c5-4462-a463-5a1bc608beb9`
- **source:** onboarding
- **slug:** `hotel-motel-ascot-lissone`
- **città:** Lissone
- **indirizzo:** Via Giulio Colzani, 10, 20851 Lissone MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-ascot-lissone
- **sito:** http://www.motelascot.com/
- **Google Maps:** https://maps.google.com/?cid=7840498315652563028&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-ascot-lissone.it.html

### 30. Hotel Re
- **id:** `fdcf3116-a76d-4902-b9b9-f74293e82371`
- **source:** onboarding
- **slug:** `hotel-re-lissone`
- **città:** Lissone
- **indirizzo:** Via Nuova Valassina, 110, 20851 Lissone MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-re-lissone
- **sito:** http://www.hotelre.it/
- **Google Maps:** https://maps.google.com/?cid=13823455544019743466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-re-lissone.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
