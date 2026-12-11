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

## Batch 611 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Bellofatto
- **id:** `f9e78d8d-98cb-405e-9133-593ac89e8ed4`
- **source:** onboarding
- **slug:** `agriturismo-bellofatto-torella-dei-lombardi`
- **città:** Torella dei Lombardi
- **indirizzo:** Contrada Pianomarotta, 18, 83057 Torella dei Lombardi AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bellofatto-torella-dei-lombardi
- **sito:** https://www.bellofatto.it/
- **Google Maps:** https://maps.google.com/?cid=15948677332704036712&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bellofatto-torella-dei-lombardi.it.html

### 2. B&B Il Cedro del Libano
- **id:** `39ef5932-8980-49a6-913d-87a33e73d297`
- **source:** onboarding
- **slug:** `b-b-il-cedro-del-libano-torgiano`
- **città:** Torgiano
- **indirizzo:** Via Ferriera 27/A, Miralduolo, 06089 Torgiano PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-cedro-del-libano-torgiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12793234734646799072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-cedro-del-libano-torgiano.it.html

### 3. Affittacamere Lo verdze
- **id:** `6e3ac62d-00a9-40c3-9c31-823aa0f5f49f`
- **source:** onboarding
- **slug:** `affittacamere-lo-verdze-torgnon`
- **città:** Torgnon
- **indirizzo:** Frazione Nozon, 80, 11020 Torgnon AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-lo-verdze-torgnon
- **sito:** http://www.loverdze.com/
- **Google Maps:** https://maps.google.com/?cid=15213727538053500379&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-lo-verdze-torgnon.it.html

### 4. Agriturismo La Clochette - dormire a Torgnon
- **id:** `cc9d5890-84c9-4df8-a23c-1e54687da1bb`
- **source:** onboarding
- **slug:** `agriturismo-la-clochette-dormire-a-torgnon-torgnon`
- **città:** Torgnon
- **indirizzo:** Frazione Nozon, 90/75, 11020 Torgnon AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-clochette-dormire-a-torgnon-torgnon
- **sito:** http://www.laclochette.it/
- **Google Maps:** https://maps.google.com/?cid=9878175060289704021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-clochette-dormire-a-torgnon-torgnon.it.html

### 5. Jour et Nuit Gorret Katia
- **id:** `a5d68335-e7f2-4b4e-a604-14bddad64cea`
- **source:** onboarding
- **slug:** `jour-et-nuit-gorret-katia-torgnon`
- **città:** Torgnon
- **indirizzo:** Frazione Verney, 2, 11020 Torgnon AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/jour-et-nuit-gorret-katia-torgnon
- **sito:** http://www.jouretnuit.it/
- **Google Maps:** https://maps.google.com/?cid=12983718428161456386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/jour-et-nuit-gorret-katia-torgnon.it.html

### 6. Affittacamere B&Biscuit
- **id:** `98314216-dd4f-4a33-ba9d-7b30ff3ec071`
- **source:** onboarding
- **slug:** `affittacamere-b-biscuit-torino`
- **città:** Torino
- **indirizzo:** Via Ellero, 31, 10126 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-b-biscuit-torino
- **sito:** http://www.bbiscuit.com/
- **Google Maps:** https://maps.google.com/?cid=1728800189886316544&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-b-biscuit-torino.it.html

### 7. Agorà - Boutique Stays
- **id:** `37e17af0-3ae8-417c-a8e5-cf837c0886be`
- **source:** onboarding
- **slug:** `agora-boutique-stays-torino`
- **città:** Torino
- **indirizzo:** Via XX Settembre, 41, 10121 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agora-boutique-stays-torino
- **sito:** https://boutiquehotelagora.com/
- **Google Maps:** https://maps.google.com/?cid=9160745170209072755&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agora-boutique-stays-torino.it.html

### 8. Agriturismo La Costa dei Trabocchi
- **id:** `661fb1bd-2e8c-469a-9b36-c93406114f8a`
- **source:** onboarding
- **slug:** `agriturismo-la-costa-dei-trabocchi-casalbordino`
- **città:** Torino
- **indirizzo:** Contrada Piana S. Tommaso, 66020 Torino di Sangro CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-costa-dei-trabocchi-casalbordino
- **sito:** http://lacostadeitrabocchi.it/
- **Google Maps:** https://maps.google.com/?cid=4036874571237699377&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-costa-dei-trabocchi-casalbordino.it.html

### 9. Albergo Avalon
- **id:** `ed5038ba-3d7e-4f94-b0e5-4422649f6812`
- **source:** onboarding
- **slug:** `albergo-avalon-torino`
- **città:** Torino
- **indirizzo:** Via dei Mille, 14, 10123 Torino TO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-avalon-torino
- **sito:** https://www.albergoavalon.com/
- **Google Maps:** https://maps.google.com/?cid=15442968635672650067&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-avalon-torino.it.html

### 10. Albergo Rey
- **id:** `976fe57c-bd1d-4f23-9bbb-b9a64813cb18`
- **source:** onboarding
- **slug:** `albergo-rey-torino`
- **città:** Torino
- **indirizzo:** Corso Novara, 16, 10152 Torino TO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-rey-torino
- **sito:** http://www.hotelreytorino.it/
- **Google Maps:** https://maps.google.com/?cid=10963978184912294599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-rey-torino.it.html

### 11. Albergo San Maurizio
- **id:** `20ce5d3c-97cd-40b0-98ea-554e7cc2e18a`
- **source:** onboarding
- **slug:** `albergo-san-maurizio-torino`
- **città:** Torino
- **indirizzo:** Corso S. Maurizio, 31, 10100 Torino TO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-san-maurizio-torino
- **sito:** http://www.albergosanmaurizio.it/
- **Google Maps:** https://maps.google.com/?cid=14161867430921023542&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-san-maurizio-torino.it.html

### 12. Albergo Taverna Dantesca
- **id:** `6fcb5957-76e5-4751-b827-cfac6ad11275`
- **source:** onboarding
- **slug:** `albergo-taverna-dantesca-torino`
- **città:** Torino
- **indirizzo:** Via S. Pio V, 0, 10125 Torino TO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-taverna-dantesca-torino
- **sito:** https://taverna-dantesca.worhot.com/
- **Google Maps:** https://maps.google.com/?cid=14485061850452143800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-taverna-dantesca-torino.it.html

### 13. Antica Villa del Nobile - Bed & Breakfast Torino
- **id:** `23cc40ba-e58b-43a8-ab61-f0fed461c12b`
- **source:** onboarding
- **slug:** `antica-villa-del-nobile-bed-breakfast-torino-torino`
- **città:** Torino
- **indirizzo:** Str. Vicinale del Nobile, 37/6, 10131 Torino TO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-villa-del-nobile-bed-breakfast-torino-torino
- **sito:** http://www.anticavilladelnobile.it/
- **Google Maps:** https://maps.google.com/?cid=18053455204025321673&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-villa-del-nobile-bed-breakfast-torino-torino.it.html

### 14. ART'To
- **id:** `5638c004-d2fa-4862-8860-f9e9140ad58c`
- **source:** onboarding
- **slug:** `art-to-torino`
- **città:** Torino
- **indirizzo:** Corso Carlo e Nello Rosselli, 1, 10128 Torino TO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/art-to-torino
- **sito:** http://www.art-to.it/
- **Google Maps:** https://maps.google.com/?cid=10297812286195435498&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/art-to-torino.it.html

### 15. B&B Colazione in Piazza Castello
- **id:** `be3aee45-3251-4d55-9a78-8c3d0233ca5d`
- **source:** onboarding
- **slug:** `b-b-colazione-in-piazza-castello-torino`
- **città:** Torino
- **indirizzo:** P.za Castello, 9, 10123 Torino TO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-colazione-in-piazza-castello-torino
- **sito:** http://www.colazioneinpiazzacastello.it/
- **Google Maps:** https://maps.google.com/?cid=5742348547257748037&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-colazione-in-piazza-castello-torino.it.html

### 16. B&B Da Lisa
- **id:** `c2dd4bdf-a545-4df6-96b9-b05bab3cbd44`
- **source:** onboarding
- **slug:** `b-b-da-lisa-torino`
- **città:** Torino
- **indirizzo:** Via Nizza, 29, 10125 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-lisa-torino
- **sito:** https://wa.me/393296462522
- **Google Maps:** https://maps.google.com/?cid=6770903369428621124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-lisa-torino.it.html

### 17. B&B HOTEL Torino Orbassano
- **id:** `01fead28-3fa0-408d-ad31-89d4633c8407`
- **source:** onboarding
- **slug:** `b-b-hotel-torino-orbassano-torino`
- **città:** Torino
- **indirizzo:** C.so Orbassano, 470, 10137 Torino TO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-torino-orbassano-torino
- **sito:** https://www.hotel-bb.com/it/hotel/torino-orbassano?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=7388413250832521730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-torino-orbassano-torino.it.html

### 18. B&B HOTEL Torino President
- **id:** `16fdc130-e316-45cc-a845-464c9781727d`
- **source:** onboarding
- **slug:** `b-b-hotel-torino-president-torino`
- **città:** Torino
- **indirizzo:** Via Antonio Cecchi, 67, 10152 Torino TO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-torino-president-torino
- **sito:** https://www.hotel-bb.com/it/hotel/torino-president?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=14216389315767732944&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-torino-president-torino.it.html

### 19. B&B Il Sogno
- **id:** `7849c583-6966-49a7-923b-49942a0ac5c1`
- **source:** onboarding
- **slug:** `b-b-il-sogno-torino`
- **città:** Torino
- **indirizzo:** Corso Palermo, 46, 10152 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-sogno-torino
- **sito:** https://www.hotelsitalian.com/bb-il-sogno/
- **Google Maps:** https://maps.google.com/?cid=11532955817641734770&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-sogno-torino.it.html

### 20. B&B La casa di Flora
- **id:** `803c388e-7314-4782-a25c-46fd916e4fbf`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-flora-torino`
- **città:** Torino
- **indirizzo:** Via le Chiuse, 85, 10144 Torino TO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-flora-torino
- **sito:** http://www.lacasadiflora.it/
- **Google Maps:** https://maps.google.com/?cid=17871901645494330838&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-flora-torino.it.html

### 21. B&B La Savoiarda
- **id:** `a0dd9fc1-3ff5-48fb-8369-ba933179b33d`
- **source:** onboarding
- **slug:** `b-b-la-savoiarda-torino`
- **città:** Torino
- **indirizzo:** V. della Consolata, 5, 10122 Torino TO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-savoiarda-torino
- **sito:** https://beb.it/lasavoiarda
- **Google Maps:** https://maps.google.com/?cid=17353867831033987327&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-savoiarda-torino.it.html

### 22. B&B ViviTorino
- **id:** `0b678bce-df4e-4625-8975-d727a85dcc74`
- **source:** onboarding
- **slug:** `b-b-vivitorino-torino`
- **città:** Torino
- **indirizzo:** Via Giuseppe Giacosa, 19, 10125 Torino TO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vivitorino-torino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7508695548204377511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vivitorino-torino.it.html

### 23. Be Mate Torino Centro
- **id:** `60073865-2b3e-45ad-b3b4-ce412ea67f29`
- **source:** onboarding
- **slug:** `be-mate-torino-centro-torino`
- **città:** Torino
- **indirizzo:** Via dell'Arsenale, 17, 10121 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/be-mate-torino-centro-torino
- **sito:** https://www.bemate.com/be-mate-torino-centro/
- **Google Maps:** https://maps.google.com/?cid=13797217283541167020&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/be-mate-torino-centro-torino.it.html

### 24. Bed & Breakfast Meucci
- **id:** `49275512-ea24-411b-a228-9bd288eacaeb`
- **source:** onboarding
- **slug:** `bed-breakfast-meucci-torino`
- **città:** Torino
- **indirizzo:** Via Antonio Meucci, 2, 10121 Torino TO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-meucci-torino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12287350135233785228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-meucci-torino.it.html

### 25. Bed And Breakfast Let e Colasion
- **id:** `b0faefb4-ca05-431c-968e-25686196d2ef`
- **source:** onboarding
- **slug:** `bed-and-breakfast-let-e-colasion-torino`
- **città:** Torino
- **indirizzo:** Corso Filippo Brunelleschi, 46, 10141 Torino TO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-let-e-colasion-torino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17714891992938589976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-let-e-colasion-torino.it.html

### 26. BED AND BREAKFAST PIAZZA VITTORIO
- **id:** `efaed3b8-9f7f-4623-940f-2abf66dbc194`
- **source:** onboarding
- **slug:** `bed-and-breakfast-piazza-vittorio-torino`
- **città:** Torino
- **indirizzo:** Via Eusebio Bava, 5, 10124 Torino TO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-piazza-vittorio-torino
- **sito:** http://www.bbpiazzavittorio.com/
- **Google Maps:** https://maps.google.com/?cid=3756221581732072755&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-piazza-vittorio-torino.it.html

### 27. Bed and Breakfast Villa Rosa Torino
- **id:** `c56ab3ab-50b7-48c5-b159-9e695da04242`
- **source:** onboarding
- **slug:** `bed-and-breakfast-villa-rosa-torino-torino`
- **città:** Torino
- **indirizzo:** V. Caraglio 127, 6, 10141 Torino TO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-villa-rosa-torino-torino
- **sito:** https://www.bb-villarosa.it/
- **Google Maps:** https://maps.google.com/?cid=13157784365152286542&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-villa-rosa-torino-torino.it.html

### 28. BnB Muriaglio - affitto appartamenti brevi periodi
- **id:** `e52be15f-e9a4-419d-9aad-685a6c641382`
- **source:** onboarding
- **slug:** `bnb-muriaglio-affitto-appartamenti-brevi-periodi-torino`
- **città:** Torino
- **indirizzo:** Via Muriaglio, 10, 10141 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bnb-muriaglio-affitto-appartamenti-brevi-periodi-torino
- **sito:** https://affitto.torinocitta.eu/
- **Google Maps:** https://maps.google.com/?cid=4634513312790468269&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bnb-muriaglio-affitto-appartamenti-brevi-periodi-torino.it.html

### 29. Boston Art Hotel Torino
- **id:** `daeb18eb-ea2a-447c-aab9-07aea521089a`
- **source:** onboarding
- **slug:** `boston-art-hotel-torino-torino`
- **città:** Torino
- **indirizzo:** Via Massena, 70, 10128 Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boston-art-hotel-torino-torino
- **sito:** https://hotelbostontorino.it/
- **Google Maps:** https://maps.google.com/?cid=13418073567403257792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boston-art-hotel-torino-torino.it.html

### 30. Casa Ganci
- **id:** `9ce96156-0204-4f1f-aa1e-c18da1b753da`
- **source:** onboarding
- **slug:** `casa-ganci-torino`
- **città:** Torino
- **indirizzo:** Via Modane, 15, 10141 Torino TO, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-ganci-torino
- **sito:** http://www.casaganci.it/
- **Google Maps:** https://maps.google.com/?cid=17257731819992069028&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-ganci-torino.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
