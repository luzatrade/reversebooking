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

## Batch 627 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Miramonti
- **id:** `0bb34cfd-b04c-48e9-abff-9f861291574e`
- **source:** onboarding
- **slug:** `hotel-miramonti-val-masino`
- **città:** Val Masino
- **indirizzo:** V. Zocca, 12, 23010 Val Masino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miramonti-val-masino
- **sito:** http://www.miramontivalmasino.com/
- **Google Maps:** https://maps.google.com/?cid=7391608552081646726&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miramonti-val-masino.it.html

### 2. Hotel Rustichella
- **id:** `ecceb90f-ec15-4ef7-9e4c-eb89002ea0ae`
- **source:** onboarding
- **slug:** `hotel-rustichella-val-masino`
- **città:** Val Masino
- **indirizzo:** Via Moss, 5, 23010 Val Masino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rustichella-val-masino
- **sito:** https://www.albergorustichellavalmasino.com/
- **Google Maps:** https://maps.google.com/?cid=8709942296304455703&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rustichella-val-masino.it.html

### 3. Hotel Sasso Remenno
- **id:** `fd73e41c-fd35-4990-a5ee-53ec06108d0b`
- **source:** onboarding
- **slug:** `hotel-sasso-remenno-val-masino`
- **città:** Val Masino
- **indirizzo:** 21, V. Zocca, 23010 Val Masino SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sasso-remenno-val-masino
- **sito:** http://www.hotelsassoremenno.it/
- **Google Maps:** https://maps.google.com/?cid=12431151572577466175&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sasso-remenno-val-masino.it.html

### 4. b&b Al vecchio Molino
- **id:** `60c2c296-947f-47dc-b178-8917987115c4`
- **source:** onboarding
- **slug:** `b-b-al-vecchio-molino-valbrembo`
- **città:** Valbrembo
- **indirizzo:** Via Guglielmo Marconi, 16, 24030 Valbrembo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-vecchio-molino-valbrembo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9346323692799329857&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-vecchio-molino-valbrembo.it.html

### 5. Hotel Le Cornelle
- **id:** `16f9d851-ac86-45e9-a6e9-d7a28865f8ce`
- **source:** onboarding
- **slug:** `hotel-le-cornelle-valbrembo`
- **città:** Valbrembo
- **indirizzo:** Via Cornelle, 18, 24030 Valbrembo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-cornelle-valbrembo
- **sito:** https://www.hotellecornelle.it/
- **Google Maps:** https://maps.google.com/?cid=16835028620083013969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-cornelle-valbrembo.it.html

### 6. Albergo Ristorante Sala - Spa
- **id:** `bbd2ed40-80d1-4551-be57-2e028bcf6549`
- **source:** onboarding
- **slug:** `albergo-ristorante-sala-spa-valbrona`
- **città:** Valbrona
- **indirizzo:** Via Vittorio Veneto, 21, 22039 Valbrona CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-sala-spa-valbrona
- **sito:** http://albergosala.com/
- **Google Maps:** https://maps.google.com/?cid=1166041400647562313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-sala-spa-valbrona.it.html

### 7. Narciso B&B Valbrona
- **id:** `80b07a80-8165-4acc-93b1-e3e2a8ff7dee`
- **source:** onboarding
- **slug:** `narciso-b-b-valbrona-bosisio-parini`
- **città:** Valbrona
- **indirizzo:** Via L. Ortalli, 6, 22039 Valbrona CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/narciso-b-b-valbrona-bosisio-parini
- **sito:** http://beb.it/narcisovalbrona
- **Google Maps:** https://maps.google.com/?cid=16046262413860744307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/narciso-b-b-valbrona-bosisio-parini.it.html

### 8. Albergo Ristorante Roma
- **id:** `de36bb81-6638-4be6-a9ca-c07ecb3fd047`
- **source:** onboarding
- **slug:** `albergo-ristorante-roma-valdagno`
- **città:** Valdagno
- **indirizzo:** Via Garibaldi, 12, 36078 Valdagno VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-roma-valdagno
- **sito:** http://hotelromavaldagno.it/
- **Google Maps:** https://maps.google.com/?cid=10687998592635900020&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-roma-valdagno.it.html

### 9. B&B Ca' Panisacco
- **id:** `779e9345-ea07-407a-bb9c-6c268ca8efbf`
- **source:** onboarding
- **slug:** `b-b-ca-panisacco-valdagno`
- **città:** Valdagno
- **indirizzo:** c.da Frati di Santa Maria 2, 36078 Valdagno VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-panisacco-valdagno
- **sito:** https://www.capanisacco.com/
- **Google Maps:** https://maps.google.com/?cid=991232709977579616&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-panisacco-valdagno.it.html

### 10. B&B Villa Ca'Praja
- **id:** `dcb40c1e-9967-4c37-8dc0-20a58d75d0ed`
- **source:** onboarding
- **slug:** `b-b-villa-ca-praja-capo-di-ponte`
- **città:** Valdaone
- **indirizzo:** via per Gianala, località Risech, 1, 38091 Valdaone TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-ca-praja-capo-di-ponte
- **sito:** https://www.villacapraja.it/
- **Google Maps:** https://maps.google.com/?cid=13229315114085782840&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-ca-praja-capo-di-ponte.it.html

### 11. Il Talucco: Bed & Breakfast
- **id:** `9797b817-bcc0-4f3a-9e4b-62066234a424`
- **source:** onboarding
- **slug:** `il-talucco-bed-breakfast-valdengo`
- **città:** Valdengo
- **indirizzo:** Via Raffaello Sanzio, 31, 13855 Valdengo BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-talucco-bed-breakfast-valdengo
- **sito:** http://www.iltalucco.com/
- **Google Maps:** https://maps.google.com/?cid=16134842028895360730&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-talucco-bed-breakfast-valdengo.it.html

### 12. Albergo Baglio Santacroce
- **id:** `dc0d01da-4b32-47ce-a1a6-0e84a133660d`
- **source:** onboarding
- **slug:** `albergo-baglio-santacroce-valderice`
- **città:** Valderice
- **indirizzo:** S.S. 187, km 12, 300, 91019 Valderice TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-baglio-santacroce-valderice
- **sito:** http://www.bagliosantacroce.it/
- **Google Maps:** https://maps.google.com/?cid=7674853781847252951&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-baglio-santacroce-valderice.it.html

### 13. Bed & Breakfast Val di Erice
- **id:** `6e9bef73-6acf-424f-8974-be5fa1e5b698`
- **source:** onboarding
- **slug:** `bed-breakfast-val-di-erice-valderice`
- **città:** Valderice
- **indirizzo:** Via Antonino Carollo, 7, 91019 Valderice TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-val-di-erice-valderice
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16778458649307141874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-val-di-erice-valderice.it.html

### 14. History Hotel
- **id:** `f7422596-b931-4ca3-bc14-21d9be4090c7`
- **source:** onboarding
- **slug:** `history-hotel-valderice`
- **città:** Valderice
- **indirizzo:** Via Salemi, 5, 91019 Valderice TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/history-hotel-valderice
- **sito:** http://www.historyhotel.it/
- **Google Maps:** https://maps.google.com/?cid=9800509512824490711&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/history-hotel-valderice.it.html

### 15. Hotel Venere di Erice Resort e Spa
- **id:** `201e401d-ca5b-495d-8f65-c1765bf697e3`
- **source:** onboarding
- **slug:** `hotel-venere-di-erice-resort-e-spa-valderice`
- **città:** Valderice
- **indirizzo:** Via Erice, snc/Km 1, 91019 Valderice TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-venere-di-erice-resort-e-spa-valderice
- **sito:** https://www.resortveneredierice.it/
- **Google Maps:** https://maps.google.com/?cid=15160746788822074211&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-venere-di-erice-resort-e-spa-valderice.it.html

### 16. MANZIL Country House (La locanda del Viandante)
- **id:** `be3ea87a-3924-4a14-9025-bd038b243fbd`
- **source:** onboarding
- **slug:** `manzil-country-house-la-locanda-del-viandante-valderice`
- **città:** Valderice
- **indirizzo:** Via SP Lenzi - Tangi snc, Tangi Sottana, 91019 Valderice TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/manzil-country-house-la-locanda-del-viandante-valderice
- **sito:** https://www.manzil.it/
- **Google Maps:** https://maps.google.com/?cid=5603482173514622971&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/manzil-country-house-la-locanda-del-viandante-valderice.it.html

### 17. PARCO DEGLI AROMI RESORT e SPA
- **id:** `26caa949-94de-479c-91ad-294f621e2aa5`
- **source:** onboarding
- **slug:** `parco-degli-aromi-resort-e-spa-valderice`
- **città:** Valderice
- **indirizzo:** c/da linciasella, 91019 Valderice TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/parco-degli-aromi-resort-e-spa-valderice
- **sito:** http://www.hoteltrapaniparcodegliaromi.it/
- **Google Maps:** https://maps.google.com/?cid=9070038623680435703&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/parco-degli-aromi-resort-e-spa-valderice.it.html

### 18. Residence Fior d'Alpe
- **id:** `a32dac36-ff37-4782-895e-af0c2ba524dd`
- **source:** onboarding
- **slug:** `residence-fior-d-alpe-valdidentro`
- **città:** Valdidentro
- **indirizzo:** Via Madonnina, 6, 23038 Valdidentro SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-fior-d-alpe-valdidentro
- **sito:** https://www.residencefiordalpe.it/
- **Google Maps:** https://maps.google.com/?cid=2966261681001556580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-fior-d-alpe-valdidentro.it.html

### 19. Locanda dei Tigli
- **id:** `77ea15fa-619e-43e7-9151-8267e194f85b`
- **source:** onboarding
- **slug:** `locanda-dei-tigli-arborio`
- **città:** Valdilana
- **indirizzo:** Frazione Ponzone, 260, 13835 Valdilana BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-dei-tigli-arborio
- **sito:** https://locanda-dei-tigli.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=8570121010174802746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-dei-tigli-arborio.it.html

### 20. Elga Residence - Relax in Alta Valtellina
- **id:** `8350c690-1707-4df6-83f4-3640625c7a61`
- **source:** onboarding
- **slug:** `elga-residence-relax-in-alta-valtellina-valdisotto`
- **città:** Valdisotto
- **indirizzo:** Via Nazionale, 31, 23030 Valdisotto SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/elga-residence-relax-in-alta-valtellina-valdisotto
- **sito:** http://www.elgaresidence.com/
- **Google Maps:** https://maps.google.com/?cid=8519413613510693497&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/elga-residence-relax-in-alta-valtellina-valdisotto.it.html

### 21. Azienda Agricola Campion
- **id:** `335bf3db-8982-46b9-99e7-a9768c3feafe`
- **source:** onboarding
- **slug:** `azienda-agricola-campion-campione-d-italia`
- **città:** Valdobbiadene
- **indirizzo:** Via Campion, 2, 31049 Valdobbiadene TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-campion-campione-d-italia
- **sito:** https://www.campionspumanti.it/?utm_source=google&utm_medium=organic&utm_campaign=gm_website
- **Google Maps:** https://maps.google.com/?cid=9484496262890952418&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-campion-campione-d-italia.it.html

### 22. Casa Valduggia
- **id:** `69611c03-d084-4a34-98e5-3dabc59f9dfd`
- **source:** onboarding
- **slug:** `casa-valduggia-ailoche`
- **città:** Valduggia
- **indirizzo:** Via Roma, 27, 13018 Valduggia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-valduggia-ailoche
- **sito:** http://casavalduggia.it/
- **Google Maps:** https://maps.google.com/?cid=4603216433998590169&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-valduggia-ailoche.it.html

### 23. La Mela Rosa
- **id:** `d1c5c490-aac5-45a1-9b36-cbd3ce8f4320`
- **source:** onboarding
- **slug:** `la-mela-rosa-valentano`
- **città:** Valentano
- **indirizzo:** Via Roma, 33, 01018 Valentano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-mela-rosa-valentano
- **sito:** http://www.lamelarosa.eu/
- **Google Maps:** https://maps.google.com/?cid=4849788015421404737&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-mela-rosa-valentano.it.html

### 24. Suite-tti
- **id:** `2b6f4bab-fb12-4e2c-98e6-cddd0c316a8f`
- **source:** onboarding
- **slug:** `suite-tti-valentano`
- **città:** Valentano
- **indirizzo:** Via Cialdini, 19, 01018 Valentano VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suite-tti-valentano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17425395975986390867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suite-tti-valentano.it.html

### 25. Cà degli Ovi
- **id:** `8eb5426a-87d8-4bae-b46c-f6e9a7a33765`
- **source:** onboarding
- **slug:** `ca-degli-ovi-valenza`
- **città:** Valenza
- **indirizzo:** STRADA DELLE ROCCHE, 4, 15048 Valenza AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-degli-ovi-valenza
- **sito:** https://www.cadegliovi.com/
- **Google Maps:** https://maps.google.com/?cid=14838316330280257826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-degli-ovi-valenza.it.html

### 26. Hermoso Housing HH Valenza
- **id:** `fa35fea0-1d6c-44e3-854c-9dbbb6f4b778`
- **source:** onboarding
- **slug:** `hermoso-housing-hh-valenza-valenza`
- **città:** Valenza
- **indirizzo:** Corso Giuseppe Garibaldi, 61, 15048 Valenza AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hermoso-housing-hh-valenza-valenza
- **sito:** https://www.hhsuite.com/it/rooms/808371.html
- **Google Maps:** https://maps.google.com/?cid=405091375029193557&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hermoso-housing-hh-valenza-valenza.it.html

### 27. B&B Albaluna
- **id:** `9994416d-6c9d-4dc9-9964-4c92effeec20`
- **source:** onboarding
- **slug:** `b-b-albaluna-valenzano`
- **città:** Valenzano
- **indirizzo:** Via Bari, 359, 70010 Valenzano BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-albaluna-valenzano
- **sito:** http://www.albaluna.net/
- **Google Maps:** https://maps.google.com/?cid=18315585491809579993&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-albaluna-valenzano.it.html

### 28. Casa Gnoni Bed a d Breakfast
- **id:** `57c8f4c3-4b34-483a-a29e-fc945f585a75`
- **source:** onboarding
- **slug:** `casa-gnoni-bed-a-d-breakfast-valenzano`
- **città:** Valenzano
- **indirizzo:** Via Bari, 14, 70010 Valenzano BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-gnoni-bed-a-d-breakfast-valenzano
- **sito:** https://casa-gnoni-bed-a-d-breakfast.italiabella.top/
- **Google Maps:** https://maps.google.com/?cid=16053315034985787536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-gnoni-bed-a-d-breakfast-valenzano.it.html

### 29. Hotel&Residence Federiciano
- **id:** `9feab9e1-97a2-4abf-ae73-75f75ddfb373`
- **source:** onboarding
- **slug:** `hotel-residence-federiciano-valenzano`
- **città:** Valenzano
- **indirizzo:** Via Giovanni Laterza, 28, 70010 Valenzano BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-federiciano-valenzano
- **sito:** https://www.hotelfedericiano.it/en/home/
- **Google Maps:** https://maps.google.com/?cid=6515941221201956687&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-federiciano-valenzano.it.html

### 30. Valentino S.R.L.
- **id:** `11ae3f0d-2788-4e3d-b7c8-83a0a4c12143`
- **source:** onboarding
- **slug:** `valentino-s-r-l-valenzano`
- **città:** Valenzano
- **indirizzo:** Via Casamassima, 22, 70010 Valenzano BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/valentino-s-r-l-valenzano
- **sito:** http://www.albergovalentino.com/
- **Google Maps:** https://maps.google.com/?cid=15913867834252141761&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/valentino-s-r-l-valenzano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
