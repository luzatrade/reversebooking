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

## Batch 293 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Villa Patrizi Capri
- **id:** `027901fb-bbb7-4c40-9a12-e3216dd06132`
- **source:** onboarding
- **slug:** `villa-patrizi-capri-capri`
- **città:** Capri
- **indirizzo:** Via Marina Grande, n. 125, 800y73 Capri NA, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-patrizi-capri-capri
- **sito:** http://www.villapatrizicapri.it/
- **Google Maps:** https://maps.google.com/?cid=2914814500460355247&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-patrizi-capri-capri.it.html

### 2. Agricampeggio Alessandra Torrenova(ME), Case Vacanze, Camping Capo D'Orlando (ME)
- **id:** `c0d92c7d-3aa1-49e6-9301-1d8b051e9ff2`
- **source:** onboarding
- **slug:** `agricampeggio-alessandra-torrenova-me-case-vacan-capri-leone`
- **città:** Capri Leone
- **indirizzo:** Via del Mare, 98070 Zona Industriale Zappulla ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agricampeggio-alessandra-torrenova-me-case-vacan-capri-leone
- **sito:** http://www.agricampeggioalessandra.it/
- **Google Maps:** https://maps.google.com/?cid=8658074770536824124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agricampeggio-alessandra-torrenova-me-case-vacan-capri-leone.it.html

### 3. Agriturismo Villa Tecla
- **id:** `752949b1-8931-40ee-bc64-a2685a447279`
- **source:** onboarding
- **slug:** `agriturismo-villa-tecla-capri-leone`
- **città:** Capri Leone
- **indirizzo:** SP157, 98070 Capri Leone ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-tecla-capri-leone
- **sito:** http://www.villatecla.it/
- **Google Maps:** https://maps.google.com/?cid=2212145938349043806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-tecla-capri-leone.it.html

### 4. DOMUS LEONE - Nel Borgo di Capri Leone
- **id:** `196b84cc-ad5b-411a-80e5-7566abe7305e`
- **source:** onboarding
- **slug:** `domus-leone-nel-borgo-di-capri-leone-capri-leone`
- **città:** Capri Leone
- **indirizzo:** Via Risorgimento, 23, 98070 Capri Leone ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-leone-nel-borgo-di-capri-leone-capri-leone
- **sito:** https://www.facebook.com/profile.php?id=61550785348398
- **Google Maps:** https://maps.google.com/?cid=889832789769404500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-leone-nel-borgo-di-capri-leone-capri-leone.it.html

### 5. La Via del Carretto - B&B
- **id:** `1a7e169d-b36b-48e7-a338-a9b527a25862`
- **source:** onboarding
- **slug:** `la-via-del-carretto-b-b-capri-leone`
- **città:** Capri Leone
- **indirizzo:** Via Risorgimento, 28, 98070 Capri Leone ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-via-del-carretto-b-b-capri-leone
- **sito:** http://www.laviadelcarretto.com/
- **Google Maps:** https://maps.google.com/?cid=5471389830300613318&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-via-del-carretto-b-b-capri-leone.it.html

### 6. Ristorante - Hotel - Sala Ricevimenti "Antica Filanda"
- **id:** `062aeecf-d71f-4bbf-b4f3-22a15d2ae92f`
- **source:** onboarding
- **slug:** `ristorante-hotel-sala-ricevimenti-antica-filanda-capri-leone`
- **città:** Capri Leone
- **indirizzo:** Contrada da Raviola, SP157, 98070 Capri Leone ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-sala-ricevimenti-antica-filanda-capri-leone
- **sito:** http://www.anticafilanda.me/
- **Google Maps:** https://maps.google.com/?cid=12040100695334205031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-sala-ricevimenti-antica-filanda-capri-leone.it.html

### 7. Albergo Dolomiti
- **id:** `b1e5d9c1-e0ea-4caf-a5f6-be8735d77a5c`
- **source:** onboarding
- **slug:** `albergo-dolomiti-anterivo-altrei`
- **città:** Capriana
- **indirizzo:** Via Dallio G.Battista, 22, 38030 Capriana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-dolomiti-anterivo-altrei
- **sito:** http://www.hdolomiti.com/
- **Google Maps:** https://maps.google.com/?cid=18240694014935544353&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-dolomiti-anterivo-altrei.it.html

### 8. B&B nonna Rosa vista Lagorai
- **id:** `75f500d9-9f1f-42e3-a001-59588e445f75`
- **source:** onboarding
- **slug:** `b-b-nonna-rosa-vista-lagorai-anterivo-altrei`
- **città:** Capriana
- **indirizzo:** Via Domenica Lazzeri, 20A, 38030 Capriana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nonna-rosa-vista-lagorai-anterivo-altrei
- **sito:** https://www.bebnonnarosa.com/
- **Google Maps:** https://maps.google.com/?cid=6626948814290269461&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nonna-rosa-vista-lagorai-anterivo-altrei.it.html

### 9. B&B Signora Elvira
- **id:** `f93c5b8a-fd8e-488b-be89-1730a075726d`
- **source:** onboarding
- **slug:** `b-b-signora-elvira-anterivo-altrei`
- **città:** Capriana
- **indirizzo:** Via Gian Battista Dallio, 23, 38030 Capriana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-signora-elvira-anterivo-altrei
- **sito:** https://aloisstraveltips.com/b-amp-b-signora-elvira-capriana-italy
- **Google Maps:** https://maps.google.com/?cid=948475939525229760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-signora-elvira-anterivo-altrei.it.html

### 10. Fichtenhof
- **id:** `c9e425e9-97cb-48db-bbb1-20ee9f606064`
- **source:** onboarding
- **slug:** `fichtenhof-capriana`
- **città:** Capriana
- **indirizzo:** Gfrill, 23, 39040 Cauria Autonome Provinz Bozen - Südtirol
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fichtenhof-capriana
- **sito:** https://www.fichtenhof.it/
- **Google Maps:** https://maps.google.com/?cid=2519743802778471195&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fichtenhof-capriana.it.html

### 11. Hotel Garni Edy Daiano Cavalese
- **id:** `5abce650-33f0-431d-ae22-355194046289`
- **source:** onboarding
- **slug:** `hotel-garni-edy-daiano-cavalese-capriana`
- **città:** Capriana
- **indirizzo:** Via, Costa dall'Or, 15, 38099 Daiano TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garni-edy-daiano-cavalese-capriana
- **sito:** https://www.garniedy.it/
- **Google Maps:** https://maps.google.com/?cid=15692968599518905916&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garni-edy-daiano-cavalese-capriana.it.html

### 12. Maso Valfloriana
- **id:** `1f088524-ea32-49f8-a60c-8dbf952f6d48`
- **source:** onboarding
- **slug:** `maso-valfloriana-capriana`
- **città:** Capriana
- **indirizzo:** 30, 38040 Barcatta TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maso-valfloriana-capriana
- **sito:** https://masovalfloriana.com/
- **Google Maps:** https://maps.google.com/?cid=14653143460920007370&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maso-valfloriana-capriana.it.html

### 13. Pensione Maria
- **id:** `e95edca6-2a91-44ae-bfd3-b99f0838fb86`
- **source:** onboarding
- **slug:** `pensione-maria-capriana`
- **città:** Capriana
- **indirizzo:** di Sover, Via dei Lagorai, 30, 38048 Piscine TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-maria-capriana
- **sito:** https://pensione-maria.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=7804251331982272418&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-maria-capriana.it.html

### 14. Piccolo Hotel
- **id:** `2c7659e2-d2b3-4008-b110-57cfa9c77753`
- **source:** onboarding
- **slug:** `piccolo-hotel-capriana`
- **città:** Capriana
- **indirizzo:** Piazza Dolomiti, 44, 39040 Trodena nel Parco naturale BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piccolo-hotel-capriana
- **sito:** http://www.piccolohotelsanlugano.it/
- **Google Maps:** https://maps.google.com/?cid=8243112509181142517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piccolo-hotel-capriana.it.html

### 15. Zum Löwen-Post HOTEL
- **id:** `035b3e0a-496d-404b-918d-cb8bcd9c7aeb`
- **source:** onboarding
- **slug:** `zum-lowen-post-hotel-capriana`
- **città:** Capriana
- **indirizzo:** Piazza Chiesa S. Biagio, 2, 39040 Trodena nel parco naturale BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zum-lowen-post-hotel-capriana
- **sito:** http://www.loewen-post.it/
- **Google Maps:** https://maps.google.com/?cid=1790203470307441861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zum-lowen-post-hotel-capriana.it.html

### 16. "Piccola Corte Antica" Bed & Breakfast
- **id:** `4cc8d07f-6b0d-466f-83e0-34ef727e2aba`
- **source:** onboarding
- **slug:** `piccola-corte-antica-bed-breakfast-capriano-del-colle`
- **città:** Capriano del Colle
- **indirizzo:** Via Dante, 24, 25020 Corticelle BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piccola-corte-antica-bed-breakfast-capriano-del-colle
- **sito:** http://piccolacorteantica.it/
- **Google Maps:** https://maps.google.com/?cid=13355165184915419694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piccola-corte-antica-bed-breakfast-capriano-del-colle.it.html

### 17. Il Colle
- **id:** `f7e3642f-019b-406d-a6b2-e0713fd0a5a7`
- **source:** onboarding
- **slug:** `il-colle-capriano-del-colle`
- **città:** Capriano del Colle
- **indirizzo:** PIAZZA MAZZINI, 14, 25020 Capriano del Colle BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-colle-capriano-del-colle
- **sito:** http://www.ilcolleappartamenti.it/
- **Google Maps:** https://maps.google.com/?cid=14111509858218414038&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-colle-capriano-del-colle.it.html

### 18. Agriturismo Il Vecchio Portico
- **id:** `2228a4ee-4d5a-4d4e-9499-9f4ed8402055`
- **source:** onboarding
- **slug:** `agriturismo-il-vecchio-portico-capriata-d-orba`
- **città:** Capriata d'Orba
- **indirizzo:** Località San Bernardino, 5, 15060 Capriata d'Orba AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-vecchio-portico-capriata-d-orba
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5992408578524692764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-vecchio-portico-capriata-d-orba.it.html

### 19. B&B La Casa del Mugnaio
- **id:** `8522b9c4-d77e-49e6-a586-55ecac248878`
- **source:** onboarding
- **slug:** `b-b-la-casa-del-mugnaio-capriata-d-orba`
- **città:** Capriata d'Orba
- **indirizzo:** Via Provinciale, 27, 15060 Capriata d'Orba AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-del-mugnaio-capriata-d-orba
- **sito:** http://www.lacasadelmugnaio.it/
- **Google Maps:** https://maps.google.com/?cid=12691008923370491399&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-del-mugnaio-capriata-d-orba.it.html

### 20. B&B - B2in Suite and Office
- **id:** `f80d8e03-4b1b-45f0-ac38-ba8502f8682f`
- **source:** onboarding
- **slug:** `b-b-b2in-suite-and-office-capriate-san-gervasio`
- **città:** Capriate San Gervasio
- **indirizzo:** Via Vittorio Veneto, 46, 24042 Capriate San Gervasio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-b2in-suite-and-office-capriate-san-gervasio
- **sito:** http://www.b2in.it/
- **Google Maps:** https://maps.google.com/?cid=9739545818052287683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-b2in-suite-and-office-capriate-san-gervasio.it.html

### 21. B&B FAMILY FIRST, Piscina e Parco Giochi [Bed & Breakfast a Leolandia]
- **id:** `d6b19111-2184-4e36-bd4a-789bc89cb2c7`
- **source:** onboarding
- **slug:** `b-b-family-first-piscina-e-parco-giochi-bed-brea-capriate-san-gervasio`
- **città:** Capriate San Gervasio
- **indirizzo:** Via Don Nazzaro Villa, 26, 24042 Capriate San Gervasio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-family-first-piscina-e-parco-giochi-bed-brea-capriate-san-gervasio
- **sito:** http://www.bebfamilyfirst.it/
- **Google Maps:** https://maps.google.com/?cid=6882051900017489708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-family-first-piscina-e-parco-giochi-bed-brea-capriate-san-gervasio.it.html

### 22. B&B Villa & Garden
- **id:** `50971e48-05b0-49ac-86d7-9a5b90a5640a`
- **source:** onboarding
- **slug:** `b-b-villa-garden-capriate-san-gervasio`
- **città:** Capriate San Gervasio
- **indirizzo:** Via S. Rocco, 7, 24042 Capriate San Gervasio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-garden-capriate-san-gervasio
- **sito:** http://www.villaegarden.it/
- **Google Maps:** https://maps.google.com/?cid=14539051672254569746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-garden-capriate-san-gervasio.it.html

### 23. Cantina Al Silter - NatuRooms
- **id:** `d842bc33-f959-4ae7-b6b4-d22a639e6cb8`
- **source:** onboarding
- **slug:** `cantina-al-silter-naturooms-capriate-san-gervasio`
- **città:** Capriate San Gervasio
- **indirizzo:** Via Trieste, 27H, 24042 Capriate San Gervasio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cantina-al-silter-naturooms-capriate-san-gervasio
- **sito:** https://naturooms.com/cantina-al-silter
- **Google Maps:** https://maps.google.com/?cid=8291684097432183230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cantina-al-silter-naturooms-capriate-san-gervasio.it.html

### 24. Az. Agr. Sorve
- **id:** `1ee080d2-324e-4f6d-9e16-bfcfd05d6cf8`
- **source:** onboarding
- **slug:** `az-agr-sorve-capriati-a-volturno`
- **città:** Capriati a Volturno
- **indirizzo:** via Sorve, 11, 81014 Capriati A Volturno CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/az-agr-sorve-capriati-a-volturno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2296684567575383871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/az-agr-sorve-capriati-a-volturno.it.html

### 25. Bed and Breackfast La Vracia Rocchetta a Volturno
- **id:** `4fc57e68-3ddb-46bd-9cd9-c98c86e27e90`
- **source:** onboarding
- **slug:** `bed-and-breackfast-la-vracia-rocchetta-a-volturn-capriati-a-volturno`
- **città:** Capriati a Volturno
- **indirizzo:** Via Madonna delle Grotte, 84, 86070 Rocchetta Nuova IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breackfast-la-vracia-rocchetta-a-volturn-capriati-a-volturno
- **sito:** https://lakesit.cyou/breackfast-vracia-rocchetta-8avk7a
- **Google Maps:** https://maps.google.com/?cid=10408174644099865653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breackfast-la-vracia-rocchetta-a-volturn-capriati-a-volturno.it.html

### 26. Adagio Guesthouse
- **id:** `698de598-cbfe-4de3-8d13-914a87a2b2bd`
- **source:** onboarding
- **slug:** `adagio-guesthouse-caprie`
- **città:** Caprie
- **indirizzo:** Via Duca D'Aosta, 1, 10040 Novaretto TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/adagio-guesthouse-caprie
- **sito:** https://adagio-guesthouse.it/
- **Google Maps:** https://maps.google.com/?cid=5305409295378189100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/adagio-guesthouse-caprie.it.html

### 27. B&B A casa di Aurora
- **id:** `e67f5988-8ff7-4c29-9567-87b85e85eee5`
- **source:** onboarding
- **slug:** `b-b-a-casa-di-aurora-caprie`
- **città:** Caprie
- **indirizzo:** Via Don Beniamino Pagliarello, 12, 10040 Novaretto TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-di-aurora-caprie
- **sito:** https://www.facebook.com/profile.php?id=61570834710560
- **Google Maps:** https://maps.google.com/?cid=14499754055108594741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-di-aurora-caprie.it.html

### 28. Pera Rionda Bed & Breakfast
- **id:** `547e64fc-c39c-48b8-bbf0-37febac71fa2`
- **source:** onboarding
- **slug:** `pera-rionda-bed-breakfast-caprie`
- **città:** Caprie
- **indirizzo:** Via Pietra Rotonda, 49, 10040 Caprie TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pera-rionda-bed-breakfast-caprie
- **sito:** http://www.perariondabedbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=13275277531846158545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pera-rionda-bed-breakfast-caprie.it.html

### 29. B&B Cascina Dei Levrieri
- **id:** `8b4b87ee-18a8-420b-b56f-851f082550fb`
- **source:** onboarding
- **slug:** `b-b-cascina-dei-levrieri-capriglio`
- **città:** Capriglio
- **indirizzo:** Via Varo 6, 14014 Capriglio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-dei-levrieri-capriglio
- **sito:** http://www.imxprs.com/free/raselli/cascina-dei-levrieri
- **Google Maps:** https://maps.google.com/?cid=1049002258508655435&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-dei-levrieri-capriglio.it.html

### 30. Cascina Piola
- **id:** `8ff2226b-f48a-43b9-bf96-473ab42e3560`
- **source:** onboarding
- **slug:** `cascina-piola-capriglio`
- **città:** Capriglio
- **indirizzo:** Via Fontana, 2, 14014 Capriglio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-piola-capriglio
- **sito:** http://www.cascinapiola.it/
- **Google Maps:** https://maps.google.com/?cid=7590360392931030478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-piola-capriglio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
