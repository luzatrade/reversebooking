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

## Batch 593 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Centro estivo Il Piccolo Paradiso
- **id:** `b8c3e183-82ff-4e7a-b92b-3b90e0703736`
- **source:** onboarding
- **slug:** `centro-estivo-il-piccolo-paradiso-amaseno`
- **città:** Sonnino
- **indirizzo:** Via Cerreto, 04010 Sonnino LT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/centro-estivo-il-piccolo-paradiso-amaseno
- **sito:** https://www.booking.com/hotel/it/il-piccolo-paradiso-provincia-di-latina.it.html?label=gen173nr-1DCAsocUInaWwtcGljY29sby1wYXJhZGlzby1wcm92aW5jaWEtZGktbGF0aW5hSBRYBGhxiAEBmAEUuAEYyAEM2AED6AEB-AEDiAIBqAIEuALhgoOHBsACAdICJDRjZGE5NGVlLWY3OTQtNGY5ZS1hMjQ5LWI3ZGMxYjRhMDk2N9gCBOACAQ;sid=d2ac1e6edefa1eecd3c65414bb800acf;dist=0&keep_landing=1&sb_price_type=total&type=total&
- **Google Maps:** https://maps.google.com/?cid=9244490368251578785&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/centro-estivo-il-piccolo-paradiso-amaseno.it.html

### 2. B&B Charme
- **id:** `09b7ca50-793c-4305-b887-eb07efb3ba92`
- **source:** onboarding
- **slug:** `b-b-charme-balsorano`
- **città:** Sora
- **indirizzo:** Via Barca S. Domenico, 37, 03039 Sora FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-charme-balsorano
- **sito:** https://visitcharme.it/
- **Google Maps:** https://maps.google.com/?cid=11855288030211133808&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-charme-balsorano.it.html

### 3. B&B Fratelli Baglione
- **id:** `fa29a9fe-7c5e-40b4-9c8f-7fbd84fc6f59`
- **source:** onboarding
- **slug:** `b-b-fratelli-baglione-sora`
- **città:** Sora
- **indirizzo:** Via San Domenico, 43/B/Interno 6, terzo piano, 03039 Sora FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-fratelli-baglione-sora
- **sito:** https://bebbaglionesora.it/
- **Google Maps:** https://maps.google.com/?cid=14696510600070922595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-fratelli-baglione-sora.it.html

### 4. B&B I melograni
- **id:** `1c63cad4-5633-4174-bccd-a823acdf166e`
- **source:** onboarding
- **slug:** `b-b-i-melograni-sora`
- **città:** Sora
- **indirizzo:** Via Dante Alighieri, 03039 Sora FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-melograni-sora
- **sito:** https://bb-i-melograni.italiapaesaggiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=5213739665953533862&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-melograni-sora.it.html

### 5. Bed & Breakfast Portella delle Fate
- **id:** `ca9530c1-27dc-4d7f-bb31-d93e7255a19f`
- **source:** onboarding
- **slug:** `bed-breakfast-portella-delle-fate-sora`
- **città:** Sora
- **indirizzo:** Piazza Cesare Baronio, 27, 03039 Sora FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-portella-delle-fate-sora
- **sito:** http://www.portelladellefate.it/
- **Google Maps:** https://maps.google.com/?cid=7158927802063101037&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-portella-delle-fate-sora.it.html

### 6. Casa Radiosa
- **id:** `18858b89-ed0e-4ee2-b8ee-31a6336aae0b`
- **source:** onboarding
- **slug:** `casa-radiosa-balsorano`
- **città:** Sora
- **indirizzo:** Via S. Vincenzo Ferreri, 80, 03039 Sora FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-radiosa-balsorano
- **sito:** https://www.casa-radiosa.it/it/
- **Google Maps:** https://maps.google.com/?cid=6237220364946393924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-radiosa-balsorano.it.html

### 7. Gelsi Luxury Suites
- **id:** `6c392c0a-06a9-410f-94aa-4a6e0a4c55aa`
- **source:** onboarding
- **slug:** `gelsi-luxury-suites-balsorano`
- **città:** Sora
- **indirizzo:** Via Gelsi, 6, 03039 Sora FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gelsi-luxury-suites-balsorano
- **sito:** https://gelsi-lux.com/
- **Google Maps:** https://maps.google.com/?cid=277329780511843372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gelsi-luxury-suites-balsorano.it.html

### 8. HOTEL OLIMPUS
- **id:** `494cb44a-0d4f-4f04-9c14-fb5966daf2d0`
- **source:** onboarding
- **slug:** `hotel-olimpus-sora`
- **città:** Sora
- **indirizzo:** Viale S. Domenico, 74, 03039 Sora FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-olimpus-sora
- **sito:** https://www.olimpussora.it/
- **Google Maps:** https://maps.google.com/?cid=11550148676536355293&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-olimpus-sora.it.html

### 9. Hotel Valentino
- **id:** `b6e4a282-1712-46bb-bae1-f34491ff5e4e`
- **source:** onboarding
- **slug:** `hotel-valentino-sora`
- **città:** Sora
- **indirizzo:** Viale S. Domenico, 1, 03039 Sora FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-valentino-sora
- **sito:** http://www.valentinohotel.it/
- **Google Maps:** https://maps.google.com/?cid=8854500582097820609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-valentino-sora.it.html

### 10. Morry's lodge guest house
- **id:** `07c3cd26-a57e-4bde-9bc7-b6cd99c58a45`
- **source:** onboarding
- **slug:** `morry-s-lodge-guest-house-sora`
- **città:** Sora
- **indirizzo:** Via Quarto, 4, 03039 Sora FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/morry-s-lodge-guest-house-sora
- **sito:** http://www.morryslodge.it/
- **Google Maps:** https://maps.google.com/?cid=12880512886137673017&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/morry-s-lodge-guest-house-sora.it.html

### 11. Residenza Nonna Saveria
- **id:** `6b43325a-26dd-4b81-bbdd-94ae761c13c5`
- **source:** onboarding
- **slug:** `residenza-nonna-saveria-balsorano`
- **città:** Sora
- **indirizzo:** Via Ponte Marziano, 1, 03039 Sora FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-nonna-saveria-balsorano
- **sito:** https://www.booking.com/hotel/it/nonna-saveria.it.html
- **Google Maps:** https://maps.google.com/?cid=2564122370863974897&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-nonna-saveria-balsorano.it.html

### 12. Locanda del Lupo
- **id:** `5ed16493-2873-4a8d-b076-5e305b85c863`
- **source:** onboarding
- **slug:** `locanda-del-lupo-soragna`
- **città:** Soragna
- **indirizzo:** Via Garibaldi, 64, 43019 Soragna PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-lupo-soragna
- **sito:** http://www.locandadellupo.it/
- **Google Maps:** https://maps.google.com/?cid=11230318815255219287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-lupo-soragna.it.html

### 13. Parco Hotel Granaro
- **id:** `8e516274-0afe-47ca-b383-018d408144b5`
- **source:** onboarding
- **slug:** `parco-hotel-granaro-sorbo-san-basile`
- **città:** Sorbo San Basile
- **indirizzo:** Contrada Granaro, 88050 Sorbo San Basile CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/parco-hotel-granaro-sorbo-san-basile
- **sito:** https://www.parcohotelgranaro.com/
- **Google Maps:** https://maps.google.com/?cid=5560164736148535549&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/parco-hotel-granaro-sorbo-san-basile.it.html

### 14. Borgo San Gregorio - Wine Resort
- **id:** `2d949b16-421c-4145-a7ce-59fba51d7fb3`
- **source:** onboarding
- **slug:** `borgo-san-gregorio-wine-resort-sorbo-serpico`
- **città:** Sorbo Serpico
- **indirizzo:** Località Cerza Grossa, snc, 83050 Sorbo Serpico AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-san-gregorio-wine-resort-sorbo-serpico
- **sito:** https://borgosangregorio.com/
- **Google Maps:** https://maps.google.com/?cid=1455272303450688316&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-san-gregorio-wine-resort-sorbo-serpico.it.html

### 15. Affittacamere Belvedere - da Renzo
- **id:** `1b14a673-3c56-4fcf-97dd-46ec3e98864e`
- **source:** onboarding
- **slug:** `affittacamere-belvedere-da-renzo-sordevolo`
- **città:** Sordevolo
- **indirizzo:** Via Camillo Vercellone, 44, 13817 Sordevolo BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-belvedere-da-renzo-sordevolo
- **sito:** http://www.affittacamere-sordevolo.it/
- **Google Maps:** https://maps.google.com/?cid=17048313647596335720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-belvedere-da-renzo-sordevolo.it.html

### 16. Affittacamere Belvedere - Double Room with Shared Bathroom
- **id:** `483da059-90f7-4cc6-bd08-620fd848a393`
- **source:** onboarding
- **slug:** `affittacamere-belvedere-double-room-with-shared-belvedere-langhe`
- **città:** Sordevolo
- **indirizzo:** 13817 Sordevolo BI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-belvedere-double-room-with-shared-belvedere-langhe
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2315492807793040559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-belvedere-double-room-with-shared-belvedere-langhe.it.html

### 17. Affittacamere Belvedere - Large Double Room with Shared Bathroom
- **id:** `cdbaa35e-02b9-47f6-b90c-e63fe1ff6eb1`
- **source:** onboarding
- **slug:** `affittacamere-belvedere-large-double-room-with-s-belvedere-langhe`
- **città:** Sordevolo
- **indirizzo:** 13817 Sordevolo BI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-belvedere-large-double-room-with-s-belvedere-langhe
- **sito:** https://www.bluepillow.it/search/58c6b7267c00cb04dc13bd57/152063803?dest=bkng&cat=House&lat=45.57544&lng=7.97507&language=it
- **Google Maps:** https://maps.google.com/?cid=12567389903212414294&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-belvedere-large-double-room-with-s-belvedere-langhe.it.html

### 18. IO&TE room and spa lo Spazio del Benessere
- **id:** `73956e61-7d5a-4355-8c07-82be665b9554`
- **source:** onboarding
- **slug:** `io-te-room-and-spa-lo-spazio-del-benessere-sordevolo`
- **città:** Sordevolo
- **indirizzo:** Via Martiri della Libertà, 19, 13817 Sordevolo BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/io-te-room-and-spa-lo-spazio-del-benessere-sordevolo
- **sito:** http://www.ioetespaziobenessere.it/
- **Google Maps:** https://maps.google.com/?cid=10714436188053554802&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/io-te-room-and-spa-lo-spazio-del-benessere-sordevolo.it.html

### 19. Hotel Sabrina
- **id:** `99f44f6f-d843-4c75-851f-ebefd476b69f`
- **source:** onboarding
- **slug:** `hotel-sabrina-bascap`
- **città:** Sordio
- **indirizzo:** Via Emilia, 4, 26858 Sordio LO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sabrina-bascap
- **sito:** https://www.hotelsabrina.eu/
- **Google Maps:** https://maps.google.com/?cid=13321679953625211855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sabrina-bascap.it.html

### 20. Agriturismo Antica Fornace
- **id:** `8a8b3f62-7178-42a9-9f42-77ab731201c6`
- **source:** onboarding
- **slug:** `agriturismo-antica-fornace-soresina`
- **città:** Soresina
- **indirizzo:** Via Bergamo, 9, 26015 Soresina CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-antica-fornace-soresina
- **sito:** https://www.anticafornacesoresina.it/
- **Google Maps:** https://maps.google.com/?cid=3291739642904124545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-antica-fornace-soresina.it.html

### 21. Albergo Escondido Ferrara Snc di Ferrara Santo & C.
- **id:** `82326cde-c4dc-4ff2-9b7a-327af37e73bd`
- **source:** onboarding
- **slug:** `albergo-escondido-ferrara-snc-di-ferrara-santo-c-soresina`
- **città:** Soresina
- **indirizzo:** Frazione Olzano, 2, 26015 Soresina CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-escondido-ferrara-snc-di-ferrara-santo-c-soresina
- **sito:** https://albergo-escondido.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=3231431415623059004&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-escondido-ferrara-snc-di-ferrara-santo-c-soresina.it.html

### 22. b&b family home
- **id:** `ecec9100-3784-41b1-8130-c5011acf41e6`
- **source:** onboarding
- **slug:** `b-b-family-home-soresina`
- **città:** Soresina
- **indirizzo:** Via Trento e Trieste, 24, 26015 Soresina CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-family-home-soresina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11804526921779387179&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-family-home-soresina.it.html

### 23. Hotel Soresina
- **id:** `507877a4-9bea-4955-b9f3-71b1159db2e7`
- **source:** onboarding
- **slug:** `hotel-soresina-soresina`
- **città:** Soresina
- **indirizzo:** Piazza della Repubblica, 13, 26015 Soresina CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-soresina-soresina
- **sito:** http://www.hotelsoresina.it/
- **Google Maps:** https://maps.google.com/?cid=9650077649104095622&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-soresina-soresina.it.html

### 24. Albergo-hotel Ristorante Villa Fiorita
- **id:** `981a7b0f-9fec-435e-9c03-400e6cfba92c`
- **source:** onboarding
- **slug:** `albergo-hotel-ristorante-villa-fiorita-ardauli`
- **città:** Sorgono
- **indirizzo:** Viale Europa, 2, 08038 Sorgono NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-hotel-ristorante-villa-fiorita-ardauli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6579046771873245612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-hotel-ristorante-villa-fiorita-ardauli.it.html

### 25. Bed & Breakfast Sa Lumenaria
- **id:** `38fff8c6-fc4c-47df-bb7e-3a0e804662be`
- **source:** onboarding
- **slug:** `bed-breakfast-sa-lumenaria-sorgono`
- **città:** Sorgono
- **indirizzo:** Viale Stazione, n°5, 08038 Sorgono NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-sa-lumenaria-sorgono
- **sito:** https://bed-breakfast-sa-lumenaria.viaggiareconstile.top/
- **Google Maps:** https://maps.google.com/?cid=3846925489879564072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-sa-lumenaria-sorgono.it.html

### 26. Pietro e Graziella
- **id:** `00034435-e99d-4519-b0a0-0cfa1e2f1532`
- **source:** onboarding
- **slug:** `pietro-e-graziella-aidomaggiore`
- **città:** Sorgono
- **indirizzo:** Via Emilia, 6, 08038 Sorgono NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pietro-e-graziella-aidomaggiore
- **sito:** http://bnbpietroegraziella.com.es/
- **Google Maps:** https://maps.google.com/?cid=10756784559997499683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pietro-e-graziella-aidomaggiore.it.html

### 27. Bosmi Bed&Language Liguria
- **id:** `5e85f81f-a2da-4fa9-817a-d0c698ce430f`
- **source:** onboarding
- **slug:** `bosmi-bed-language-liguria-sori`
- **città:** Sori
- **indirizzo:** Via B. Cairoli, 44, 16030 Sori GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bosmi-bed-language-liguria-sori
- **sito:** https://www.bedandlanguage.com/
- **Google Maps:** https://maps.google.com/?cid=168328410094568308&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bosmi-bed-language-liguria-sori.it.html

### 28. B&B Podere Pontepietra
- **id:** `7cc4a3a0-da43-4963-9128-fc39710487f6`
- **source:** onboarding
- **slug:** `b-b-podere-pontepietra-attigliano`
- **città:** Soriano nel Cimino
- **indirizzo:** Strada Provinciale Sorianese, 01038 Soriano nel Cimino VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-podere-pontepietra-attigliano
- **sito:** http://www.poderepontepietra.it/
- **Google Maps:** https://maps.google.com/?cid=102364216763698397&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-podere-pontepietra-attigliano.it.html

### 29. L' Orto di Hans - Bio Agriturismo
- **id:** `cbc88769-8010-43b4-8e52-a44bd33305c1`
- **source:** onboarding
- **slug:** `l-orto-di-hans-bio-agriturismo-soriano-nel-cimino`
- **città:** Soriano nel Cimino
- **indirizzo:** Strada Sant'Angelo, 01038 Soriano nel Cimino VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-orto-di-hans-bio-agriturismo-soriano-nel-cimino
- **sito:** https://lortodihans.com/
- **Google Maps:** https://maps.google.com/?cid=6193884766303043609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-orto-di-hans-bio-agriturismo-soriano-nel-cimino.it.html

### 30. Hotel Eremo
- **id:** `68dec620-f515-4d2b-96f1-012c43ce87ef`
- **source:** onboarding
- **slug:** `hotel-eremo-soriano-nel-cimino`
- **città:** Soriano Nel Cimino
- **indirizzo:** Via San Giorgio, 7, 01038 Soriano Nel Cimino VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eremo-soriano-nel-cimino
- **sito:** http://www.hoteleremo.it/
- **Google Maps:** https://maps.google.com/?cid=5381543127021247746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eremo-soriano-nel-cimino.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
