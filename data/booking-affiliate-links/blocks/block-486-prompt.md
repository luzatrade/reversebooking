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

## Batch 486 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Villa Curte Nicia
- **id:** `b9cd9c6a-f4f7-4c1a-9556-c25e9f1c8f28`
- **source:** onboarding
- **slug:** `b-b-villa-curte-nicia-acqui-terme`
- **città:** Nizza Monferrato
- **indirizzo:** Strada Vecchia d'Asti, 96, 14049 Nizza Monferrato AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-curte-nicia-acqui-terme
- **sito:** http://www.villacurtenicia.com/
- **Google Maps:** https://maps.google.com/?cid=16037765252702301071&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-curte-nicia-acqui-terme.it.html

### 2. Palazzo Centro - Alloggi Vacanza
- **id:** `45525116-4f6e-416b-bc94-3bb3b4890d2c`
- **source:** onboarding
- **slug:** `palazzo-centro-alloggi-vacanza-nizza-monferrato`
- **città:** Nizza Monferrato
- **indirizzo:** Via Carlo Alberto, 25, 14049 Nizza Monferrato AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-centro-alloggi-vacanza-nizza-monferrato
- **sito:** http://www.palazzocentro.com/
- **Google Maps:** https://maps.google.com/?cid=752711658582918368&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-centro-alloggi-vacanza-nizza-monferrato.it.html

### 3. Albergo Gran Paradiso - centro benessere - ristorante - Noasca
- **id:** `5c67d17d-67f5-4cec-8add-41a791dcaf6e`
- **source:** onboarding
- **slug:** `albergo-gran-paradiso-centro-benessere-ristorant-noasca`
- **città:** Noasca
- **indirizzo:** Via, Corso Umberto I, 2, 10080 Noasca TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-gran-paradiso-centro-benessere-ristorant-noasca
- **sito:** http://www.hotelspagranparadiso.com/
- **Google Maps:** https://maps.google.com/?cid=11574358190097002949&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-gran-paradiso-centro-benessere-ristorant-noasca.it.html

### 4. Hotel la cascata
- **id:** `371ed7d8-23e5-4640-bb57-989267ad9579`
- **source:** onboarding
- **slug:** `hotel-la-cascata-noasca`
- **città:** Noasca
- **indirizzo:** Frazione Gere Sopra, 1, 10080 Noasca TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-cascata-noasca
- **sito:** http://www.lacascatahotel.it/
- **Google Maps:** https://maps.google.com/?cid=6696880274188901997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-cascata-noasca.it.html

### 5. NONNA CONCETTA B&B NOCERA
- **id:** `7c8c76cb-4cbb-46da-986f-9802df7c00dd`
- **source:** onboarding
- **slug:** `nonna-concetta-b-b-nocera-nocera-inferiore`
- **città:** Nocera Inferiore
- **indirizzo:** Via Carlo Cafiero, 14, 84014 Nocera Inferiore SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nonna-concetta-b-b-nocera-nocera-inferiore
- **sito:** https://nonna-concetta-bb-nocera.dreaminginrome.com/
- **Google Maps:** https://maps.google.com/?cid=4211590913587800591&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nonna-concetta-b-b-nocera-nocera-inferiore.it.html

### 6. Agriturismo Tenuta Don Carlo
- **id:** `b79e427e-dde0-497c-8131-148686f8de0d`
- **source:** onboarding
- **slug:** `agriturismo-tenuta-don-carlo-nocera-superiore`
- **città:** Nocera Superiore
- **indirizzo:** Via Cupa Belvedere, 84015 Nocera Superiore SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tenuta-don-carlo-nocera-superiore
- **sito:** https://agriturismotenutadoncarlo.it/
- **Google Maps:** https://maps.google.com/?cid=15285247570197727184&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tenuta-don-carlo-nocera-superiore.it.html

### 7. Palace Hotel Una Nuova Strada
- **id:** `b8f79428-dfa1-4d2b-81a3-3e0becf720cc`
- **source:** onboarding
- **slug:** `palace-hotel-una-nuova-strada-altilia`
- **città:** Nocera Terinese
- **indirizzo:** Viale Stazione, 88047 Nocera Terinese CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palace-hotel-una-nuova-strada-altilia
- **sito:** http://www.unanuovastrada.it/
- **Google Maps:** https://maps.google.com/?cid=11759200201242501710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palace-hotel-una-nuova-strada-altilia.it.html

### 8. Abate Masseria & Resort
- **id:** `f8ab1bc3-95c8-4a56-8d19-3084ec50be1b`
- **source:** onboarding
- **slug:** `abate-masseria-resort-cant`
- **città:** Noci
- **indirizzo:** Zona F, 83/C, 70015 Noci BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/abate-masseria-resort-cant
- **sito:** http://www.abatemasseria.it/
- **Google Maps:** https://maps.google.com/?cid=1049751980844003083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/abate-masseria-resort-cant.it.html

### 9. b&b in masseria Agli antichi trulli
- **id:** `b0bafb2f-3660-4852-8e81-67bdf85973c4`
- **source:** onboarding
- **slug:** `b-b-in-masseria-agli-antichi-trulli-cant`
- **città:** Noci
- **indirizzo:** S.P. 239, Strada Provinciale Noci Alberobello, 70015 Noci BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-in-masseria-agli-antichi-trulli-cant
- **sito:** http://www.agliantichitrulli.it/
- **Google Maps:** https://maps.google.com/?cid=16349062927019654169&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-in-masseria-agli-antichi-trulli-cant.it.html

### 10. B&B LA CASCATA
- **id:** `8e903638-87f5-4cc3-bfb3-91bb51a9fbe4`
- **source:** onboarding
- **slug:** `b-b-la-cascata-cant`
- **città:** Noci
- **indirizzo:** Zona F, 87/A, 70015 Noci BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-cascata-cant
- **sito:** https://lacascata.net/
- **Google Maps:** https://maps.google.com/?cid=9626017837210743083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-cascata-cant.it.html

### 11. Dimora Carucci
- **id:** `fca3c4ec-186f-4968-99af-364c6875fa69`
- **source:** onboarding
- **slug:** `dimora-carucci-cant`
- **città:** Noci
- **indirizzo:** Strada Provinciale per Castellaneta, 6/D, 70015 Noci BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-carucci-cant
- **sito:** https://newstay.eu/dimora-carucci-noci/
- **Google Maps:** https://maps.google.com/?cid=13826147079150458579&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-carucci-cant.it.html

### 12. Dimora dei Pentimi
- **id:** `567c858e-8e08-4586-bb66-da3962be3954`
- **source:** onboarding
- **slug:** `dimora-dei-pentimi-al`
- **città:** Noci
- **indirizzo:** Via Pentimi, 40, 70015 Noci BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-dei-pentimi-al
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2366152079969153171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-dei-pentimi-al.it.html

### 13. Dimora Pozzo Epifani
- **id:** `31a43c46-2ac4-438f-a725-4aa10f321e59`
- **source:** onboarding
- **slug:** `dimora-pozzo-epifani-cant`
- **città:** Noci
- **indirizzo:** Via Pozzo Epifani, 26, 70015 Noci BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-pozzo-epifani-cant
- **sito:** https://www.facebook.com/DimoraPozzoEpifani
- **Google Maps:** https://maps.google.com/?cid=11081500906932168376&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-pozzo-epifani-cant.it.html

### 14. Grotta Cilicia
- **id:** `71dcbe5f-a282-40ea-9ad2-8bcee5c8dff6`
- **source:** onboarding
- **slug:** `grotta-cilicia-basic`
- **città:** Noci
- **indirizzo:** Via Giulio Pastore, 70015 Noci BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grotta-cilicia-basic
- **sito:** http://www.grottacilicia.it/
- **Google Maps:** https://maps.google.com/?cid=17997229224655204741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grotta-cilicia-basic.it.html

### 15. Hotel Cavaliere
- **id:** `a8f55c2a-9361-4d9d-9d48-4fed66eb6fd1`
- **source:** onboarding
- **slug:** `hotel-cavaliere-noci`
- **città:** Noci
- **indirizzo:** Via Tommaso Siciliani, 47, 70015 Noci BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cavaliere-noci
- **sito:** http://www.hotelcavaliere.it/
- **Google Maps:** https://maps.google.com/?cid=12383356151001219279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cavaliere-noci.it.html

### 16. I trulli di eva
- **id:** `eb50b3c2-1d9e-4300-8ce5-cffa943c51f4`
- **source:** onboarding
- **slug:** `i-trulli-di-eva-cant`
- **città:** Noci
- **indirizzo:** Zona F, 89/C, 70015 Noci BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-trulli-di-eva-cant
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14745607878074039764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-trulli-di-eva-cant.it.html

### 17. Masseria Trulli&Stelle Bed & Breakfast
- **id:** `d37c6ecf-950f-4332-bfec-1c4914d2b13c`
- **source:** onboarding
- **slug:** `masseria-trulli-stelle-bed-breakfast-al`
- **città:** Noci
- **indirizzo:** Contrada Fongio Zona H 116, 70015 Noci BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-trulli-stelle-bed-breakfast-al
- **sito:** http://www.trulliestelle.it/
- **Google Maps:** https://maps.google.com/?cid=5104964838844159527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-trulli-stelle-bed-breakfast-al.it.html

### 18. Murr Luxury Rooms
- **id:** `1ffe36d8-4541-4bc2-b8da-ed849e7f217b`
- **source:** onboarding
- **slug:** `murr-luxury-rooms-al`
- **città:** Noci
- **indirizzo:** Via Aldo Moro, 14, 70015 Noci BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/murr-luxury-rooms-al
- **sito:** http://www.murrluxuryrooms.com/
- **Google Maps:** https://maps.google.com/?cid=811740592458489349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/murr-luxury-rooms-al.it.html

### 19. Santarosa Relais
- **id:** `d81ca342-669a-48e9-a043-82a1135ebd92`
- **source:** onboarding
- **slug:** `santarosa-relais-cant`
- **città:** Noci
- **indirizzo:** Via Santa Rosa, 5, 70015 Noci BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/santarosa-relais-cant
- **sito:** http://www.santarosarelais.it/
- **Google Maps:** https://maps.google.com/?cid=8611416155931086227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/santarosa-relais-cant.it.html

### 20. B&B Altebas
- **id:** `6870a925-c5be-44ad-93b8-d48701984af3`
- **source:** onboarding
- **slug:** `b-b-altebas-basiliano`
- **città:** Nogaredo
- **indirizzo:** Piazza S. Martino, 13, 33035 Nogaredo di Prato UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-altebas-basiliano
- **sito:** https://altebasbnb.it/
- **Google Maps:** https://maps.google.com/?cid=4901168363043828414&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-altebas-basiliano.it.html

### 21. Stasion Di Pueste
- **id:** `14aaffc4-1e16-4b52-b37d-1af871951400`
- **source:** onboarding
- **slug:** `stasion-di-pueste-aiello-del-friuli`
- **città:** Nogaredo
- **indirizzo:** Via Julia, 21, 33050 Nogaredo Al Torre UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/stasion-di-pueste-aiello-del-friuli
- **sito:** https://plantostay.it/stasion-di-pueste-nogaredo-al-torre
- **Google Maps:** https://maps.google.com/?cid=14086676397327194176&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/stasion-di-pueste-aiello-del-friuli.it.html

### 22. B&B Guest House Ai Cappuccini, Noicattaro Ba
- **id:** `43238f6f-2707-481c-afbb-de4c9912605d`
- **source:** onboarding
- **slug:** `b-b-guest-house-ai-cappuccini-noicattaro-ba-card`
- **città:** Noicattaro
- **indirizzo:** Via Cappuccini, 60, Via Antonio Salandra, 4, 70016 Noicattaro BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-guest-house-ai-cappuccini-noicattaro-ba-card
- **sito:** https://aicappuccini.it/
- **Google Maps:** https://maps.google.com/?cid=12469082576312378083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-guest-house-ai-cappuccini-noicattaro-ba-card.it.html

### 23. Bed breakfast "Albero del Miglio"
- **id:** `debaf2cb-0c98-4380-b7b3-130b1abf23e8`
- **source:** onboarding
- **slug:** `bed-breakfast-albero-del-miglio-alm`
- **città:** Noicattaro
- **indirizzo:** Contrada Scizzo, 28, 70016 Noicattaro BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-albero-del-miglio-alm
- **sito:** http://www.alberodelmiglio.it/
- **Google Maps:** https://maps.google.com/?cid=15042856795984707012&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-albero-del-miglio-alm.it.html

### 24. Lamapulia | Eventi & Suite con SPA Privata
- **id:** `460c83dc-55fa-4db1-9352-1a417e8b9606`
- **source:** onboarding
- **slug:** `lamapulia-eventi-suite-con-spa-privata-alm`
- **città:** Noicattaro
- **indirizzo:** SP57, 65, 70016 Noicattaro BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lamapulia-eventi-suite-con-spa-privata-alm
- **sito:** https://lamapulia.it/
- **Google Maps:** https://maps.google.com/?cid=3071973589600215521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lamapulia-eventi-suite-con-spa-privata-alm.it.html

### 25. B&B Castelcicala
- **id:** `e3292890-1e2c-48c7-b779-8732153aef12`
- **source:** onboarding
- **slug:** `b-b-castelcicala-nola`
- **città:** Nola
- **indirizzo:** Via S. Francesco, 192, 80035 Nola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-castelcicala-nola
- **sito:** http://www.castelcicala.com/
- **Google Maps:** https://maps.google.com/?cid=16504249853084915086&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-castelcicala-nola.it.html

### 26. B&B Nola
- **id:** `9379d5e9-ffa1-4cbc-8ad7-9c73449a8963`
- **source:** onboarding
- **slug:** `b-b-nola-baiano`
- **città:** Nola
- **indirizzo:** Vicolo P. Fellecchia, 47, 80035 Nola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nola-baiano
- **sito:** https://bb-nola.mipiacelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=10881208448023277092&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nola-baiano.it.html

### 27. B&B Nola Casa Hyria
- **id:** `d9c8fe1d-c65c-435c-8f73-a1073358ab1f`
- **source:** onboarding
- **slug:** `b-b-nola-casa-hyria-nola`
- **città:** Nola
- **indirizzo:** V. Nazionale delle Puglie, 160, 80035 Nola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nola-casa-hyria-nola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16722229730538568266&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nola-casa-hyria-nola.it.html

### 28. Bfor - Suite Experience
- **id:** `677523f3-e14e-47e9-82bf-2998f8be128b`
- **source:** onboarding
- **slug:** `bfor-suite-experience-avella`
- **città:** Nola
- **indirizzo:** Via Ruggero Leoncavallo, 17, 80035 Nola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bfor-suite-experience-avella
- **sito:** https://bfornola.it/
- **Google Maps:** https://maps.google.com/?cid=10479215653360608735&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bfor-suite-experience-avella.it.html

### 29. Crazy Suites
- **id:** `788658d0-9372-4768-b3c0-194a482c061d`
- **source:** onboarding
- **slug:** `crazy-suites-avella`
- **città:** Nola
- **indirizzo:** Via M. De Sena, 181, 80035 Nola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/crazy-suites-avella
- **sito:** https://www.crazysuites.it/
- **Google Maps:** https://maps.google.com/?cid=1488223379266143595&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/crazy-suites-avella.it.html

### 30. Favorite room
- **id:** `a08df847-4497-416b-8fcc-982852a7642b`
- **source:** onboarding
- **slug:** `favorite-room-avella`
- **città:** Nola
- **indirizzo:** Via dei Mille, 168, 80035 Nola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/favorite-room-avella
- **sito:** http://www.favoriteroominnola.com/
- **Google Maps:** https://maps.google.com/?cid=15739366539481188345&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/favorite-room-avella.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
