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

## Batch 455 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Opera Relais R&B
- **id:** `ca0e55d6-51f3-4d98-b720-f8c3d19bbd78`
- **source:** onboarding
- **slug:** `opera-relais-r-b-messina`
- **città:** Messina
- **indirizzo:** Via I Settembre, 111, 98122 Messina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/opera-relais-r-b-messina
- **sito:** http://www.operabnb.com/
- **Google Maps:** https://maps.google.com/?cid=5111550198187398102&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/opera-relais-r-b-messina.it.html

### 2. Residence Acqua del Conte
- **id:** `ebd49956-b8f3-4fc5-bf73-b1e2d166372f`
- **source:** onboarding
- **slug:** `residence-acqua-del-conte-messina`
- **città:** Messina
- **indirizzo:** Viale Italia, 44, 98124 Messina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-acqua-del-conte-messina
- **sito:** https://www.hotelscheck-in.com/residenceacquadelconte/it/
- **Google Maps:** https://maps.google.com/?cid=17261174269497778932&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-acqua-del-conte-messina.it.html

### 3. Residence San Martino
- **id:** `bb61d437-c04b-49e0-bf9f-e73dd827b473`
- **source:** onboarding
- **slug:** `residence-san-martino-messina`
- **città:** Messina
- **indirizzo:** Via Crema, 2, 98124 Messina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-san-martino-messina
- **sito:** http://www.residencesanmartino.it/
- **Google Maps:** https://maps.google.com/?cid=5944245328585126580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-san-martino-messina.it.html

### 4. Royal Palace Hotel Messina
- **id:** `38307218-0aaf-4c9f-9529-cc66461f6990`
- **source:** onboarding
- **slug:** `royal-palace-hotel-messina-messina`
- **città:** Messina
- **indirizzo:** Via T. Cannizzaro, 3, 98123 Messina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/royal-palace-hotel-messina-messina
- **sito:** https://www.royalpalacemessina.it/?utm_source=Google-My-Business&utm_medium=scheda-GMB&utm_campaign=sito%20web
- **Google Maps:** https://maps.google.com/?cid=9620398102826435774&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/royal-palace-hotel-messina-messina.it.html

### 5. VMaison Hotel Messina
- **id:** `f613354c-8956-4ea2-aad7-4844d51a86d5`
- **source:** onboarding
- **slug:** `vmaison-hotel-messina-messina`
- **città:** Messina
- **indirizzo:** V.le Europa, 59, 98100 Messina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vmaison-hotel-messina-messina
- **sito:** https://www.vmaison.it/hotel-messina/
- **Google Maps:** https://maps.google.com/?cid=14009735387808933352&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vmaison-hotel-messina-messina.it.html

### 6. Agriturismo Gallo Nero
- **id:** `b85f513a-ef14-433d-85ad-eb185fe0bfd1`
- **source:** onboarding
- **slug:** `agriturismo-gallo-nero-mestrino`
- **città:** Mestrino
- **indirizzo:** Via Monte Cengio, 2, 35035 Mestrino PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-gallo-nero-mestrino
- **sito:** http://www.agriturismogallonero.it/
- **Google Maps:** https://maps.google.com/?cid=9221610572887631578&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-gallo-nero-mestrino.it.html

### 7. Albergo La Loggia
- **id:** `813dfb92-4e32-41ae-b8b3-dff7c6ea34bd`
- **source:** onboarding
- **slug:** `albergo-la-loggia-mestrino`
- **città:** Mestrino
- **indirizzo:** Via IV Novembre, 34, 35035 Mestrino PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-loggia-mestrino
- **sito:** http://www.hotellaloggia.it/
- **Google Maps:** https://maps.google.com/?cid=10181495808749912345&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-loggia-mestrino.it.html

### 8. Colombara Farmhouse
- **id:** `c45adb1b-5db6-4001-bec7-9b4c327dc310`
- **source:** onboarding
- **slug:** `colombara-farmhouse-mestrino`
- **città:** Mestrino
- **indirizzo:** Via S. Giovanni Battista, 29, 35035 Mestrino PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/colombara-farmhouse-mestrino
- **sito:** https://www.colombarafarmhouse.it/
- **Google Maps:** https://maps.google.com/?cid=6607002428006940655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/colombara-farmhouse-mestrino.it.html

### 9. Hotel Marco Effe
- **id:** `2f0a7f68-39a5-49ca-9932-ea0c3600ddc5`
- **source:** onboarding
- **slug:** `hotel-marco-effe-mestrino`
- **città:** Mestrino
- **indirizzo:** Via Marco Polo, 63, 35035 Mestrino PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marco-effe-mestrino
- **sito:** http://www.hotelmarcoeffe.it/
- **Google Maps:** https://maps.google.com/?cid=2934900714039565584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marco-effe-mestrino.it.html

### 10. Villa Pollio Bed and Breakfast Sorrento B&B
- **id:** `081caa3c-f334-40af-b570-d51210095a48`
- **source:** onboarding
- **slug:** `villa-pollio-bed-and-breakfast-sorrento-b-b-meta`
- **città:** Meta
- **indirizzo:** Via Guglielmo Marconi, 6, 80062 Meta NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-pollio-bed-and-breakfast-sorrento-b-b-meta
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8492559019054274502&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-pollio-bed-and-breakfast-sorrento-b-b-meta.it.html

### 11. Elsa House
- **id:** `72c01d86-da81-4140-b866-eb4b0b1af7f7`
- **source:** onboarding
- **slug:** `elsa-house-mezzanego`
- **città:** Mezzanego
- **indirizzo:** SP37, 14, 16046 Mezzanego GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/elsa-house-mezzanego
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18359568375055556651&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/elsa-house-mezzanego.it.html

### 12. RISTORANTE DELL'ANGELO
- **id:** `df5bbba3-d4d2-44eb-9f76-89f8a2d1dc0f`
- **source:** onboarding
- **slug:** `ristorante-dell-angelo-mezzanino`
- **città:** Mezzanino
- **indirizzo:** Via Tornello, 94, 27040 Mezzanino PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-dell-angelo-mezzanino
- **sito:** https://ristorantedellangelo.it/
- **Google Maps:** https://maps.google.com/?cid=17208638540643746205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-dell-angelo-mezzanino.it.html

### 13. Hotel Salgetti
- **id:** `dce5d400-7304-43be-8322-fefd218d8de1`
- **source:** onboarding
- **slug:** `hotel-salgetti-mezzano`
- **città:** Mezzano
- **indirizzo:** Via Roma, 149, 38050 Mezzano TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-salgetti-mezzano
- **sito:** http://www.hotelsalgetti.it/
- **Google Maps:** https://maps.google.com/?cid=5283107501517948926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-salgetti-mezzano.it.html

### 14. b&b Caravella Mezzojuso
- **id:** `72e8992e-1a5e-4fb2-ba28-c123416afe3b`
- **source:** onboarding
- **slug:** `b-b-caravella-mezzojuso-mezzojuso`
- **città:** Mezzojuso
- **indirizzo:** Corso Vittorio Emanuele 46, Via Ugo Bassi, 1, 90030 Mezzojuso PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-caravella-mezzojuso-mezzojuso
- **sito:** https://bb-caravella.italyexperience.top/
- **Google Maps:** https://maps.google.com/?cid=5545466204518158245&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-caravella-mezzojuso-mezzojuso.it.html

### 15. Albergo Ristorante Sole
- **id:** `22a1ca77-1ef5-462d-aabd-5e3f8014717f`
- **source:** onboarding
- **slug:** `albergo-ristorante-sole-mezzoldo`
- **città:** Mezzoldo
- **indirizzo:** Via Dottore Giuseppe Bonandrini, 4, 24010 Mezzoldo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-sole-mezzoldo
- **sito:** https://www.albergosolemezzoldo.com/
- **Google Maps:** https://maps.google.com/?cid=9954498602083536396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-sole-mezzoldo.it.html

### 16. Albergo Al Borghetto
- **id:** `22d4b3ef-1e4d-4f00-bcff-aaa7d7145865`
- **source:** onboarding
- **slug:** `albergo-al-borghetto-mezzolombardo`
- **città:** Mezzolombardo
- **indirizzo:** Via Emanuele de Varda, 10, 38017 Mezzolombardo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-al-borghetto-mezzolombardo
- **sito:** https://www.albergoborghetto.it/
- **Google Maps:** https://maps.google.com/?cid=17011643644920425250&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-al-borghetto-mezzolombardo.it.html

### 17. Casa Valletta
- **id:** `d1bde7fd-5949-4f0c-8005-eb02e9df7f31`
- **source:** onboarding
- **slug:** `casa-valletta-mezzomerico`
- **città:** Mezzomerico
- **indirizzo:** Via Valletta, 2, 28040 Mezzomerico NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-valletta-mezzomerico
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11741794288014315612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-valletta-mezzomerico.it.html

### 18. EAST Miami
- **id:** `fa258563-7df9-49c1-aa39-a9b757c923ff`
- **source:** onboarding
- **slug:** `east-miami`
- **città:** Miami
- **indirizzo:** 788 Brickell Plaza, Miami, FL 33131
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/east-miami
- **sito:** https://www.easthotels.com/en/miami/
- **Google Maps:** https://maps.google.com/?cid=12809933495477950732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/east-miami.it.html

### 19. Four Seasons Hotel Miami
- **id:** `fa41e181-0ca9-43a6-8a64-02a1b8f50f71`
- **source:** onboarding
- **slug:** `four-seasons-hotel-miami`
- **città:** Miami
- **indirizzo:** 1435 Brickell Ave, Miami, FL 33131
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/four-seasons-hotel-miami
- **sito:** https://www.fourseasons.com/miami/?utm_source=google&utm_medium=organicsearch&utm_campaign=tor-mia-hre-mid-seo-na&utm_content=na-na&utm_term=na
- **Google Maps:** https://maps.google.com/?cid=5282676923398874954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/four-seasons-hotel-miami.it.html

### 20. Novotel Miami Brickell
- **id:** `f28f5658-e5c0-492a-a116-9be491068c6a`
- **source:** onboarding
- **slug:** `novotel-miami-brickell-miami`
- **città:** Miami
- **indirizzo:** 1500 SW 1st Ave, Miami, FL 33129
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/novotel-miami-brickell-miami
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=B4Z0&merchantid=seo-maps-US-B4Z0&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=17619609078208105538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/novotel-miami-brickell-miami.it.html

### 21. Carillon Miami Wellness Resort
- **id:** `c8b8aad3-fd4b-4892-930f-c1e215f1684f`
- **source:** onboarding
- **slug:** `carillon-miami-wellness-resort-miami-beach`
- **città:** Miami Beach
- **indirizzo:** 6801 Collins Ave, Miami Beach, FL 33141
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/carillon-miami-wellness-resort-miami-beach
- **sito:** http://www.carillonhotel.com/
- **Google Maps:** https://maps.google.com/?cid=7302287367129413201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/carillon-miami-wellness-resort-miami-beach.it.html

### 22. Eden Roc Miami Beach
- **id:** `e2500a69-8940-4482-a5af-18e1ef4a8d61`
- **source:** onboarding
- **slug:** `eden-roc-miami-beach`
- **città:** Miami Beach
- **indirizzo:** 4525 Collins Ave, Miami Beach, FL 33140
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eden-roc-miami-beach
- **sito:** https://www.edenrochotelmiami.com/?utm_source=google-gbp&utm_medium=organic&utm_campaign=gbp
- **Google Maps:** https://maps.google.com/?cid=10082057293107775899&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eden-roc-miami-beach.it.html

### 23. Esmé Miami Beach
- **id:** `ef5d8344-7521-47e1-969c-e1cd3c5dfba4`
- **source:** onboarding
- **slug:** `esme-miami-beach`
- **città:** Miami Beach
- **indirizzo:** 1438 Washington Ave, Miami Beach, FL 33139
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/esme-miami-beach
- **sito:** https://www.esmehotel.com/?utm_source=local-listings&utm_medium=organic&utm_campaign=local-listings
- **Google Maps:** https://maps.google.com/?cid=6100229917995679722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/esme-miami-beach.it.html

### 24. Faena Miami Beach
- **id:** `eadbb053-5328-4d75-804c-56f6ad352439`
- **source:** onboarding
- **slug:** `faena-miami-beach`
- **città:** Miami Beach
- **indirizzo:** 3201 Collins Ave, Miami Beach, FL 33140
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/faena-miami-beach
- **sito:** https://www.faena.com/miami-beach?utm_source=google-gbp&utm_medium=organic&utm_campaign=gbp
- **Google Maps:** https://maps.google.com/?cid=3949431966883894716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/faena-miami-beach.it.html

### 25. Hotel Victor South Beach
- **id:** `a1cfe99e-57a5-435c-963b-4116618f26a0`
- **source:** onboarding
- **slug:** `hotel-victor-south-beach-miami-beach`
- **città:** Miami Beach
- **indirizzo:** 1144 Ocean Dr, Miami Beach, FL 33139
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-victor-south-beach-miami-beach
- **sito:** http://www.hotelvictorsouthbeach.com/
- **Google Maps:** https://maps.google.com/?cid=6012557856617917545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-victor-south-beach-miami-beach.it.html

### 26. Loews Miami Beach Hotel
- **id:** `2e74946d-5bf3-450f-85da-035072318a95`
- **source:** onboarding
- **slug:** `loews-miami-beach-hotel-miami-beach`
- **città:** Miami Beach
- **indirizzo:** 1601 Collins Ave, Miami Beach, FL 33139
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/loews-miami-beach-hotel-miami-beach
- **sito:** https://www.loewshotels.com/miami-beach
- **Google Maps:** https://maps.google.com/?cid=488698211093404342&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/loews-miami-beach-hotel-miami-beach.it.html

### 27. The Betsy Hotel
- **id:** `b30f0621-5743-4ed0-bd7f-1add0de5ba40`
- **source:** onboarding
- **slug:** `the-betsy-hotel-miami-beach`
- **città:** Miami Beach
- **indirizzo:** 1440 Ocean Dr, Miami Beach, FL 33139
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-betsy-hotel-miami-beach
- **sito:** https://www.thebetsyhotel.com/?utm_source=google-gbp&utm_medium=organic&utm_campaign=gbp
- **Google Maps:** https://maps.google.com/?cid=2565928008351548485&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-betsy-hotel-miami-beach.it.html

### 28. The Miami Beach EDITION
- **id:** `5b67a632-9473-4332-8cd5-f90c181126a2`
- **source:** onboarding
- **slug:** `the-miami-beach-edition-miami-beach`
- **città:** Miami Beach
- **indirizzo:** 2901 Collins Ave, Miami Beach, FL 33140
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-miami-beach-edition-miami-beach
- **sito:** https://www.marriott.com/en-us/hotels/miaeb-the-miami-beach-edition/overview/?scid=f2ae0541-1279-4f24-b197-a979c79310b0
- **Google Maps:** https://maps.google.com/?cid=6699436024639714662&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-miami-beach-edition-miami-beach.it.html

### 29. The Palms Hotel & Spa
- **id:** `351bb09b-570c-4cee-b914-e81588aabbdd`
- **source:** onboarding
- **slug:** `the-palms-hotel-spa-miami-beach`
- **città:** Miami Beach
- **indirizzo:** 3025 Collins Ave, Miami Beach, FL 33140
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-palms-hotel-spa-miami-beach
- **sito:** https://www.thepalmshotel.com/?utm_source=google&utm_medium=organic&utm_campaign=business-listing
- **Google Maps:** https://maps.google.com/?cid=11523436860225996090&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-palms-hotel-spa-miami-beach.it.html

### 30. The Ritz-Carlton, South Beach
- **id:** `690b5eb6-1259-4cd8-857c-0cdfb60c6ce1`
- **source:** onboarding
- **slug:** `the-ritz-carlton-south-beach-miami-beach`
- **città:** Miami Beach
- **indirizzo:** 1 Lincoln Rd, Miami Beach, FL 33139
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-ritz-carlton-south-beach-miami-beach
- **sito:** https://www.ritzcarlton.com/en/hotels/miasb-the-ritz-carlton-south-beach/overview/?scid=f2ae0541-1279-4f24-b197-a979c79310b0
- **Google Maps:** https://maps.google.com/?cid=4075001300530172851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-ritz-carlton-south-beach-miami-beach.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
