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

## Batch 621 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Locazione turistica Ca' Gemma
- **id:** `461ae0ff-2e3a-4810-960b-2a3cfd63a998`
- **source:** onboarding
- **slug:** `locazione-turistica-ca-gemma-treviso`
- **città:** Treviso
- **indirizzo:** Via Cal di Breda, 118, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locazione-turistica-ca-gemma-treviso
- **sito:** http://cagemma.it/
- **Google Maps:** https://maps.google.com/?cid=8141456484189396971&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locazione-turistica-ca-gemma-treviso.it.html

### 2. Palazzina 300
- **id:** `a4cd61a3-6f2d-483f-8bc7-8c476849ec7c`
- **source:** onboarding
- **slug:** `palazzina-300-treviso`
- **città:** Treviso
- **indirizzo:** P.za dei Signori, 8, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzina-300-treviso
- **sito:** https://www.palazzina300.com/
- **Google Maps:** https://maps.google.com/?cid=6603965029498091574&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzina-300-treviso.it.html

### 3. TERZOPIANO
- **id:** `3b91bee9-4066-401a-a105-e780f521337c`
- **source:** onboarding
- **slug:** `terzopiano-treviso`
- **città:** Treviso
- **indirizzo:** Via dei Dall'Oro, 24, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terzopiano-treviso
- **sito:** http://www.bbtreviso.com/
- **Google Maps:** https://maps.google.com/?cid=11908360307365175938&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terzopiano-treviso.it.html

### 4. Travellers Lodge B&B
- **id:** `1ca2cb73-8f70-40d8-a6cd-fefe11dba913`
- **source:** onboarding
- **slug:** `travellers-lodge-b-b-treviso`
- **città:** Treviso
- **indirizzo:** Viale Brigata Treviso, 32, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/travellers-lodge-b-b-treviso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=953968538946303244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/travellers-lodge-b-b-treviso.it.html

### 5. Trevisi27
- **id:** `34b6623e-63cd-48ce-a512-226b0a348ce1`
- **source:** onboarding
- **slug:** `trevisi27-treviso`
- **città:** Treviso
- **indirizzo:** Vicolo Trevisi, 27, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trevisi27-treviso
- **sito:** https://trevisi27.it/
- **Google Maps:** https://maps.google.com/?cid=5945854510130124518&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trevisi27-treviso.it.html

### 6. B&B La Vittoria
- **id:** `3b5634d4-1594-41f2-b858-b64739e7fcb6`
- **source:** onboarding
- **slug:** `b-b-la-vittoria-treviso-bresciano`
- **città:** Treviso Bresciano
- **indirizzo:** Via Roma, 7, 25070 Treviso Bresciano BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-vittoria-treviso-bresciano
- **sito:** https://bnblavittoria.com/
- **Google Maps:** https://maps.google.com/?cid=16119068719238079687&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-vittoria-treviso-bresciano.it.html

### 7. Aquarius
- **id:** `025cb70f-fae4-4850-8584-53c4789864bf`
- **source:** onboarding
- **slug:** `aquarius-trezzano-sul-naviglio`
- **città:** Trezzano sul Naviglio
- **indirizzo:** Via Morona, 73, 20090 Trezzano sul Naviglio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aquarius-trezzano-sul-naviglio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9274931450390727788&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aquarius-trezzano-sul-naviglio.it.html

### 8. DANDT HOME
- **id:** `3965eaa8-1276-4180-ace5-f5697aa35296`
- **source:** onboarding
- **slug:** `dandt-home-trezzano-sul-naviglio`
- **città:** Trezzano sul Naviglio
- **indirizzo:** Via Enrico Fermi, 2, 20090 Trezzano sul Naviglio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dandt-home-trezzano-sul-naviglio
- **sito:** http://www.dandt-home.it/
- **Google Maps:** https://maps.google.com/?cid=5339968660474194365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dandt-home-trezzano-sul-naviglio.it.html

### 9. Hotel Motel 2000
- **id:** `4494c6fe-5f57-42c0-bfd4-b1e4a289986d`
- **source:** onboarding
- **slug:** `hotel-motel-2000-trezzano-sul-naviglio`
- **città:** Trezzano sul Naviglio
- **indirizzo:** Viale Cristoforo Colombo, 55, 20090 Trezzano sul Naviglio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel-2000-trezzano-sul-naviglio
- **sito:** http://www.motel2000.it/
- **Google Maps:** https://maps.google.com/?cid=7017689433448390213&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel-2000-trezzano-sul-naviglio.it.html

### 10. Hotel Tiffany Milano
- **id:** `f65e6428-fd78-4865-96ca-02de741a6ea8`
- **source:** onboarding
- **slug:** `hotel-tiffany-milano-trezzano-sul-naviglio`
- **città:** Trezzano sul Naviglio
- **indirizzo:** Viale Leonardo da Vinci, 209, 20090 Trezzano sul Naviglio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tiffany-milano-trezzano-sul-naviglio
- **sito:** http://www.hoteltiffanymilano.com/
- **Google Maps:** https://maps.google.com/?cid=6965779294226865316&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tiffany-milano-trezzano-sul-naviglio.it.html

### 11. iH Hotels Milano Blu Visconti
- **id:** `9387eec3-f508-4075-8bc3-5c33bf9965c4`
- **source:** onboarding
- **slug:** `ih-hotels-milano-blu-visconti-trezzano-sul-naviglio`
- **città:** Trezzano sul Naviglio
- **indirizzo:** Via Carlo Goldoni, 49, 20090 Trezzano sul Naviglio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ih-hotels-milano-blu-visconti-trezzano-sul-naviglio
- **sito:** https://ih-hotels.com/city-hotel/milano/ih-hotels-milano-blu-visconti/
- **Google Maps:** https://maps.google.com/?cid=4232330599986126306&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ih-hotels-milano-blu-visconti-trezzano-sul-naviglio.it.html

### 12. iH Hotels Milano Eur - Trezzano sul Naviglio
- **id:** `f70e1fb8-3dc0-4fdf-a0d7-04e840eee49e`
- **source:** onboarding
- **slug:** `ih-hotels-milano-eur-trezzano-sul-naviglio-trezzano-sul-naviglio`
- **città:** Trezzano sul Naviglio
- **indirizzo:** Viale Leonardo da Vinci, 36 A, 20090 Trezzano sul Naviglio MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ih-hotels-milano-eur-trezzano-sul-naviglio-trezzano-sul-naviglio
- **sito:** https://ih-hotels.com/city-hotel/milano/ih-hotels-milano-eur/
- **Google Maps:** https://maps.google.com/?cid=647347416782283019&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ih-hotels-milano-eur-trezzano-sul-naviglio-trezzano-sul-naviglio.it.html

### 13. Elysium Hotel Self Check-In a Trezzo sull’Adda
- **id:** `d84216d2-762e-45aa-a253-17833fa2aee1`
- **source:** onboarding
- **slug:** `elysium-hotel-self-check-in-a-trezzo-sull-adda-aicurzio`
- **città:** Trezzo sull'Adda
- **indirizzo:** Viale Lombardia, 70, 20056 Trezzo sull'Adda MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/elysium-hotel-self-check-in-a-trezzo-sull-adda-aicurzio
- **sito:** https://elysiumclub.it/
- **Google Maps:** https://maps.google.com/?cid=10247692928176661319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/elysium-hotel-self-check-in-a-trezzo-sull-adda-aicurzio.it.html

### 14. Villa Appiani
- **id:** `377b7ba3-4cc7-4fa4-a18b-04ec7aa4f7f4`
- **source:** onboarding
- **slug:** `villa-appiani-bottanuco`
- **città:** Trezzo sull'Adda
- **indirizzo:** Via Adriano Sala, 17, 20056 Trezzo sull'Adda MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-appiani-bottanuco
- **sito:** http://www.villappiani.it/
- **Google Maps:** https://maps.google.com/?cid=3144131959815801904&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-appiani-bottanuco.it.html

### 15. Al Noceto
- **id:** `63963b8a-1fe0-4a06-b752-bb94aa193fef`
- **source:** onboarding
- **slug:** `al-noceto-tribano`
- **città:** Tribano
- **indirizzo:** Via Talpe, 16, 35020 Tribano PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-noceto-tribano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18122302787982517354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-noceto-tribano.it.html

### 16. Fenì Home Bed & Breakfast Tricarico
- **id:** `ec27917d-4a1a-4164-83f1-b561f114769b`
- **source:** onboarding
- **slug:** `feni-home-bed-breakfast-tricarico-tricarico`
- **città:** Tricarico
- **indirizzo:** Via Scotellaro Rocco, 68, 75019 Tricarico MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/feni-home-bed-breakfast-tricarico-tricarico
- **sito:** http://www.fenihome.it/
- **Google Maps:** https://maps.google.com/?cid=14794708706982913990&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/feni-home-bed-breakfast-tricarico-tricarico.it.html

### 17. Gianmaria B&B
- **id:** `2b0b2c3a-d26c-45d8-aac5-fd4b42f8cab6`
- **source:** onboarding
- **slug:** `gianmaria-b-b-tricarico`
- **città:** Tricarico
- **indirizzo:** Via Fratelli Cervi, 1, 75019 Tricarico MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gianmaria-b-b-tricarico
- **sito:** https://m.facebook.com/gianmariabb/?locale2=it_IT
- **Google Maps:** https://maps.google.com/?cid=6349880430165491864&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gianmaria-b-b-tricarico.it.html

### 18. Palazzo Laureano - Dimora Storica
- **id:** `20535ff1-928e-408c-9476-d8bbf3c3996c`
- **source:** onboarding
- **slug:** `palazzo-laureano-dimora-storica-tricarico`
- **città:** Tricarico
- **indirizzo:** Via Duomo, 8, 75019 Tricarico MT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-laureano-dimora-storica-tricarico
- **sito:** https://www.palazzolaureano.it/
- **Google Maps:** https://maps.google.com/?cid=13554897212617939427&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-laureano-dimora-storica-tricarico.it.html

### 19. Hotel Adriatico
- **id:** `eae1ce08-d0bd-441b-bd11-27dc5ac80dd4`
- **source:** onboarding
- **slug:** `hotel-adriatico-tricase`
- **città:** Tricase
- **indirizzo:** Via Giuseppe Tartini, 34, 73039 Tricase LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-adriatico-tricase
- **sito:** http://www.adriaticotricase.it/
- **Google Maps:** https://maps.google.com/?cid=808198603237926836&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-adriatico-tricase.it.html

### 20. Sirio13
- **id:** `c1549975-ee21-487f-acb5-7427d8777e6c`
- **source:** onboarding
- **slug:** `sirio13-tricase`
- **città:** Tricase
- **indirizzo:** Corso Roma, Via Enrico Toti, 8, 73039 Tricase LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sirio13-tricase
- **sito:** https://www.booking.com/hotel/it/sirio13.it.html
- **Google Maps:** https://maps.google.com/?cid=6913777718508647741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sirio13-tricase.it.html

### 21. Albergo Ristorante Belvedere
- **id:** `5a8a7082-c5da-4ab9-9f0f-8d15dde4b45b`
- **source:** onboarding
- **slug:** `albergo-ristorante-belvedere-tricesimo`
- **città:** Tricesimo
- **indirizzo:** Via Belvedere, 21, 33019 Tricesimo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-belvedere-tricesimo
- **sito:** https://www.belvederemorandini.it/
- **Google Maps:** https://maps.google.com/?cid=9120692996818704826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-belvedere-tricesimo.it.html

### 22. B&B HOTEL Trieste
- **id:** `8ee36542-7a2a-43c3-88a5-6d0d80bd545c`
- **source:** onboarding
- **slug:** `b-b-hotel-trieste-trieste`
- **città:** Trieste
- **indirizzo:** Via Sant'Anastasio, 1, 34132 Trieste TS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-trieste-trieste
- **sito:** https://www.hotel-bb.com/it/hotel/trieste?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=6320762619023757989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-trieste-trieste.it.html

### 23. DoubleTree by Hilton Trieste
- **id:** `2146329b-fe9d-43d1-a6a9-9c53b4b22d18`
- **source:** onboarding
- **slug:** `doubletree-by-hilton-trieste-trieste`
- **città:** Trieste
- **indirizzo:** Piazza della Repubblica, 1, 34122 Trieste TS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/doubletree-by-hilton-trieste-trieste
- **sito:** https://www.hilton.com/en/hotels/trsdtdi-doubletree-trieste/?SEO_id=GMB-EMEA-DI-TRSDTDI
- **Google Maps:** https://maps.google.com/?cid=17496354358054867044&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/doubletree-by-hilton-trieste-trieste.it.html

### 24. Forvm Boutique Hotel
- **id:** `4fd5975b-3157-4a37-bd40-f9d1074650b8`
- **source:** onboarding
- **slug:** `forvm-boutique-hotel-trieste`
- **città:** Trieste
- **indirizzo:** Via Valdirivo, 30, 34122 Trieste TS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/forvm-boutique-hotel-trieste
- **sito:** https://www.forvmboutiquehotel.it/
- **Google Maps:** https://maps.google.com/?cid=13302667767358703143&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/forvm-boutique-hotel-trieste.it.html

### 25. Grand Hotel Duchi d'Aosta - Trieste
- **id:** `26a64243-f6f0-4d5d-84e7-687ea043806b`
- **source:** onboarding
- **slug:** `grand-hotel-duchi-d-aosta-trieste-trieste`
- **città:** Trieste
- **indirizzo:** Piazza Unità d'Italia, 2/1, 34121 Trieste TS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-duchi-d-aosta-trieste-trieste
- **sito:** http://www.duchidaosta.com/
- **Google Maps:** https://maps.google.com/?cid=8531742692752081179&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-duchi-d-aosta-trieste-trieste.it.html

### 26. Hotel NH Trieste
- **id:** `40ff6ed3-5d64-4393-b229-f913a0702af4`
- **source:** onboarding
- **slug:** `hotel-nh-trieste-trieste`
- **città:** Trieste
- **indirizzo:** Corso Camillo Benso Conte di Cavour, 7, 34132 Trieste TS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nh-trieste-trieste
- **sito:** https://www.nh-hotels.com/en/hotel/nh-trieste?utm_campaign=local-gmb&utm_medium=organic_search&utm_source=google_gmb
- **Google Maps:** https://maps.google.com/?cid=4298036976387126541&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nh-trieste-trieste.it.html

### 27. Hotel Roma
- **id:** `b1926cad-8d76-4f11-8c56-c5f14f3d3119`
- **source:** onboarding
- **slug:** `hotel-roma-trieste`
- **città:** Trieste
- **indirizzo:** Via Carlo Ghega, 7, 34132 Trieste TS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-roma-trieste
- **sito:** http://hotelroma-trieste.it/
- **Google Maps:** https://maps.google.com/?cid=1711599360033617979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-roma-trieste.it.html

### 28. Hotel San Giusto
- **id:** `4ede0383-8a40-434c-bccb-45d6e6fdd1fa`
- **source:** onboarding
- **slug:** `hotel-san-giusto-trieste`
- **città:** Trieste
- **indirizzo:** Via Cristoforo Belli, 1, 34137 Trieste TS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-giusto-trieste
- **sito:** http://www.hotelsangiusto.it/
- **Google Maps:** https://maps.google.com/?cid=2440370520352154761&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-giusto-trieste.it.html

### 29. Hotel Vis à Vis - Trieste
- **id:** `4609ee12-47b2-4a0d-bac8-6c388cada908`
- **source:** onboarding
- **slug:** `hotel-vis-a-vis-trieste-trieste`
- **città:** Trieste
- **indirizzo:** Piazza dello Squero Vecchio, 1, 34121 Trieste TS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vis-a-vis-trieste-trieste
- **sito:** http://www.hotelvisavis.net/
- **Google Maps:** https://maps.google.com/?cid=18075046635243672313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vis-a-vis-trieste-trieste.it.html

### 30. LOCANDA AL VOLO Tommaseo
- **id:** `5a14e427-8367-478f-a3ac-bb2120da97a6`
- **source:** onboarding
- **slug:** `locanda-al-volo-tommaseo-trieste`
- **città:** Trieste
- **indirizzo:** Piazza Nicolò Tommaseo, 4, 34121 Trieste TS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-al-volo-tommaseo-trieste
- **sito:** http://locandaalvolo.com/
- **Google Maps:** https://maps.google.com/?cid=13122647085888712694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-al-volo-tommaseo-trieste.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
