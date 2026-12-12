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

## Batch 096 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. MD hotal olga
- **id:** `a8b75924-2f63-4bf3-b7a0-feafdf9f0475`
- **source:** onboarding
- **slug:** `md-hotal-olga-arzano`
- **città:** Arzano
- **indirizzo:** 80022 Arzano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/md-hotal-olga-arzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16890625779670266133&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/md-hotal-olga-arzano.it.html

### 2. Residence Hotel Felix
- **id:** `ba880f38-287a-4fef-bc01-cad489bfb8fb`
- **source:** onboarding
- **slug:** `residence-hotel-felix-arzano`
- **città:** Arzano
- **indirizzo:** Vico V Via Vittorio Emanuele III, 89867 Arzano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-hotel-felix-arzano
- **sito:** https://www.residencehotelfelix.com/
- **Google Maps:** https://maps.google.com/?cid=17515084174853734075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-hotel-felix-arzano.it.html

### 3. Suitebreak ARZANO
- **id:** `ff53db6e-4ba1-41cb-8254-b1b601a30e3c`
- **source:** onboarding
- **slug:** `suitebreak-arzano-arzano`
- **città:** Arzano
- **indirizzo:** Via Plauto, 6, 80144 Arzano NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suitebreak-arzano-arzano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=778592627302476091&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suitebreak-arzano-arzano.it.html

### 4. Albergo Trattoria alla Rampa
- **id:** `2219e116-7ccf-4134-8bde-d03800177d12`
- **source:** onboarding
- **slug:** `albergo-trattoria-alla-rampa-arzergrande`
- **città:** Arzergrande
- **indirizzo:** Via Provinciale Sud, 262, 30030 Sandon VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-trattoria-alla-rampa-arzergrande
- **sito:** http://www.allarampa.eu/
- **Google Maps:** https://maps.google.com/?cid=14416642512384532388&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-trattoria-alla-rampa-arzergrande.it.html

### 5. B&B Casa Boscolo
- **id:** `2807768f-9ee7-40cd-a682-1ed711c239be`
- **source:** onboarding
- **slug:** `b-b-casa-boscolo-arzergrande`
- **città:** Arzergrande
- **indirizzo:** Via Dante Alighieri, 2, 35028 Piove di Sacco PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-boscolo-arzergrande
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5463224516753004734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-boscolo-arzergrande.it.html

### 6. B&B Lella
- **id:** `b0224843-9950-49b6-87ae-7b5829bf5d59`
- **source:** onboarding
- **slug:** `b-b-lella-arzergrande`
- **città:** Arzergrande
- **indirizzo:** Via Cristo, 46/A, 35028 Arzerello PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lella-arzergrande
- **sito:** http://bnblella.com.es/
- **Google Maps:** https://maps.google.com/?cid=14270035205717624776&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lella-arzergrande.it.html

### 7. Hotel Florida
- **id:** `8e993f68-8dde-4f32-887c-6e6d5af7c52f`
- **source:** onboarding
- **slug:** `hotel-florida-arzergrande`
- **città:** Arzergrande
- **indirizzo:** Via Alessio Valerio, 43, 35028 Piove di Sacco PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-florida-arzergrande
- **sito:** http://www.floridahotel.eu/
- **Google Maps:** https://maps.google.com/?cid=3061874902749858122&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-florida-arzergrande.it.html

### 8. Il Glicine
- **id:** `8392b107-df48-4d8e-897a-68c90d15fed3`
- **source:** onboarding
- **slug:** `il-glicine-arzergrande`
- **città:** Arzergrande
- **indirizzo:** Via Generale C. A. dalla Chiesa, 14, 35020 Campagnola PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-glicine-arzergrande
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1099079787864047788&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-glicine-arzergrande.it.html

### 9. Agriturismo Da Celestina
- **id:** `cad7693f-c61e-4cd9-b7e0-62b149d356b8`
- **source:** onboarding
- **slug:** `agriturismo-da-celestina-arzignano`
- **città:** Arzignano
- **indirizzo:** Via Zini, 40, 36071 Arzignano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-da-celestina-arzignano
- **sito:** https://www.agricelestina.it/
- **Google Maps:** https://maps.google.com/?cid=8270730702257287680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-da-celestina-arzignano.it.html

### 10. Corte Di Emma
- **id:** `5d6706b2-6e2a-46d4-845e-4f9ee9c04b93`
- **source:** onboarding
- **slug:** `corte-di-emma-arzignano`
- **città:** Arzignano
- **indirizzo:** V. Vignaga, 37, 36071 Arzignano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-di-emma-arzignano
- **sito:** https://www.cortediemma.it/
- **Google Maps:** https://maps.google.com/?cid=11737421045269024008&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-di-emma-arzignano.it.html

### 11. Locanda Castagna
- **id:** `8ef4edb6-0308-45a2-8319-f0832d4a5520`
- **source:** onboarding
- **slug:** `locanda-castagna-arzignano`
- **città:** Arzignano
- **indirizzo:** Via Rio Torto, 50, 36071 Arzignano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-castagna-arzignano
- **sito:** http://www.locandacastagna.com/
- **Google Maps:** https://maps.google.com/?cid=5996387165783561959&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-castagna-arzignano.it.html

### 12. Ristorante Trattoria Albergo Isetta
- **id:** `9cc67642-ca3d-4ee4-9158-da195ca620ad`
- **source:** onboarding
- **slug:** `ristorante-trattoria-albergo-isetta-arzignano`
- **città:** Arzignano
- **indirizzo:** Contrada Pederiva, 96, 36044 Grancona VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-trattoria-albergo-isetta-arzignano
- **sito:** http://www.trattoriaisetta.com/
- **Google Maps:** https://maps.google.com/?cid=592004357513971860&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-trattoria-albergo-isetta-arzignano.it.html

### 13. Affittacamere Il Centenario
- **id:** `449821c9-ebc3-443b-bcb3-eca16c64bb16`
- **source:** onboarding
- **slug:** `affittacamere-il-centenario-ascea`
- **città:** Ascea
- **indirizzo:** Via XXIV Maggio, 1, 84046 Ascea SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-il-centenario-ascea
- **sito:** http://www.ilcentenario.com/
- **Google Maps:** https://maps.google.com/?cid=12763699729174684451&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-il-centenario-ascea.it.html

### 14. Agriturismo Terra di Elea
- **id:** `b0701424-c5c4-43fc-9969-65119d10bb79`
- **source:** onboarding
- **slug:** `agriturismo-terra-di-elea-ascea`
- **città:** Ascea
- **indirizzo:** Via Stampella 6 - S.P. 87, 84046 Ascea SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-terra-di-elea-ascea
- **sito:** http://www.terradielea.it/
- **Google Maps:** https://maps.google.com/?cid=14845639303805964138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-terra-di-elea-ascea.it.html

### 15. Albergo Elea
- **id:** `71e0106c-4322-4cfd-8358-efb34500c849`
- **source:** onboarding
- **slug:** `albergo-elea-ascea`
- **città:** Ascea
- **indirizzo:** Corso Elea, 69, 84046 Marina di Ascea SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-elea-ascea
- **sito:** http://www.albergoelea.it/
- **Google Maps:** https://maps.google.com/?cid=8604235004480937271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-elea-ascea.it.html

### 16. B&B La Chianarella
- **id:** `244cfbe0-3347-4b4b-8770-543092983dcc`
- **source:** onboarding
- **slug:** `b-b-la-chianarella-ascea`
- **città:** Ascea
- **indirizzo:** Via Porta Rosa, 17, 84046 Marina di Ascea SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-chianarella-ascea
- **sito:** https://www.lachianarella.com/
- **Google Maps:** https://maps.google.com/?cid=6233713447502220706&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-chianarella-ascea.it.html

### 17. Casa del Sole
- **id:** `0c83d5f7-7391-44b8-9a8b-671aa64d094b`
- **source:** onboarding
- **slug:** `casa-del-sole-ascea`
- **città:** Ascea
- **indirizzo:** 84052 Località Paradiso SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-sole-ascea
- **sito:** https://berenicastravelexperience.eu/casa-del-sole-ceraso-italy
- **Google Maps:** https://maps.google.com/?cid=4264692990354046061&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-sole-ascea.it.html

### 18. DonnaRumma Hotel
- **id:** `61908223-c3d4-4592-a31a-192ca30f8d4e`
- **source:** onboarding
- **slug:** `donnarumma-hotel-ascea`
- **città:** Ascea
- **indirizzo:** Via Nettuno, 1-5, 84040 Marina di Casal Velino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/donnarumma-hotel-ascea
- **sito:** https://www.donnarummahotel.it/
- **Google Maps:** https://maps.google.com/?cid=16665964526326975268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/donnarumma-hotel-ascea.it.html

### 19. Hotel Europa
- **id:** `b3dd61ee-2ebb-4cc5-a036-84adc7c054ab`
- **source:** onboarding
- **slug:** `hotel-europa-ascea`
- **città:** Ascea
- **indirizzo:** Via Velia, 2, 84040 Marina di Casal Velino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-ascea
- **sito:** https://www.htleuropa.eu/
- **Google Maps:** https://maps.google.com/?cid=2891564046592069490&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-ascea.it.html

### 20. Hotel Il Porto - Trattoria del Mar
- **id:** `24cdd7ac-6e65-4de3-b707-627e5c92dfbe`
- **source:** onboarding
- **slug:** `hotel-il-porto-trattoria-del-mar-ascea`
- **città:** Ascea
- **indirizzo:** Via Angelo Lista, 42, 84040 Marina di Casal Velino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-porto-trattoria-del-mar-ascea
- **sito:** http://hotelilporto.com/
- **Google Maps:** https://maps.google.com/?cid=12956945696783604126&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-porto-trattoria-del-mar-ascea.it.html

### 21. Hotel Porta Rosa
- **id:** `925ea044-0903-43a0-9e19-ba71c7e909db`
- **source:** onboarding
- **slug:** `hotel-porta-rosa-ascea`
- **città:** Ascea
- **indirizzo:** Viale Magna Graecia, 84046 Marina di Ascea SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-porta-rosa-ascea
- **sito:** http://www.hotelportarosa.it/
- **Google Maps:** https://maps.google.com/?cid=11539618052140756478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-porta-rosa-ascea.it.html

### 22. Hotel Villa Mar@dona
- **id:** `3be71651-8e90-4778-ba53-6ac234740e4c`
- **source:** onboarding
- **slug:** `hotel-villa-mar-dona-ascea`
- **città:** Ascea
- **indirizzo:** Via Nettuno, 84046 Ascea SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-mar-dona-ascea
- **sito:** https://www.villamaredona.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=17247884031440466297&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-mar-dona-ascea.it.html

### 23. HOTEL VILLAGGIO COPACABANA
- **id:** `8e442b7e-a79c-493f-9a50-571b9c4d30b8`
- **source:** onboarding
- **slug:** `hotel-villaggio-copacabana-ascea`
- **città:** Ascea
- **indirizzo:** Via Isola, 84040 Marina di Casal Velino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villaggio-copacabana-ascea
- **sito:** http://www.villaggiocopacabana.com/
- **Google Maps:** https://maps.google.com/?cid=724018180837889691&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villaggio-copacabana-ascea.it.html

### 24. Il Paradiso di Hyele
- **id:** `49a79f2b-213e-46f8-b1cd-692c76d109af`
- **source:** onboarding
- **slug:** `il-paradiso-di-hyele-ascea`
- **città:** Ascea
- **indirizzo:** Via contrada pennino,9, 84046 Ascea SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-paradiso-di-hyele-ascea
- **sito:** http://il-paradiso-di-hyele.org.es/
- **Google Maps:** https://maps.google.com/?cid=18444388671404364921&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-paradiso-di-hyele-ascea.it.html

### 25. MagicoMar Hotel
- **id:** `596d8b76-b4b4-49d5-9331-30b3779c9905`
- **source:** onboarding
- **slug:** `magicomar-hotel-ascea`
- **città:** Ascea
- **indirizzo:** Viale Esperia, 84046 Marina di Ascea SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/magicomar-hotel-ascea
- **sito:** http://www.magicomarhotel.it/
- **Google Maps:** https://maps.google.com/?cid=7898029425928730791&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/magicomar-hotel-ascea.it.html

### 26. Olimpia Cilento Resort
- **id:** `550ca376-919d-439c-b805-e0436479e163`
- **source:** onboarding
- **slug:** `olimpia-cilento-resort-ascea`
- **città:** Ascea
- **indirizzo:** Viale delle Sirene, 84046 Marina di Ascea SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/olimpia-cilento-resort-ascea
- **sito:** http://www.olimpiacilentoresort.com/
- **Google Maps:** https://maps.google.com/?cid=17147270890403435569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/olimpia-cilento-resort-ascea.it.html

### 27. Palazzo del Baglivo Hotel & Spa Cilento
- **id:** `f927ed62-497e-4bc2-a48d-3be47b8bab42`
- **source:** onboarding
- **slug:** `palazzo-del-baglivo-hotel-spa-cilento-ascea`
- **città:** Ascea
- **indirizzo:** Via Vittoria 16 Frazione Casigliano, 84074 Mercato Cilento SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-del-baglivo-hotel-spa-cilento-ascea
- **sito:** https://www.palazzodelbaglivo.it/
- **Google Maps:** https://maps.google.com/?cid=8026600371949605238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-del-baglivo-hotel-spa-cilento-ascea.it.html

### 28. Villa Laura Residence Hotel Apartments & Studios
- **id:** `d782ec8d-dcd1-41fe-a37b-46e1286e6b14`
- **source:** onboarding
- **slug:** `villa-laura-residence-hotel-apartments-studios-ascea`
- **città:** Ascea
- **indirizzo:** Via Dionisio, 84046 Marina di Ascea SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-laura-residence-hotel-apartments-studios-ascea
- **sito:** http://www.residencevillalaura.it/
- **Google Maps:** https://maps.google.com/?cid=12972971221598550144&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-laura-residence-hotel-apartments-studios-ascea.it.html

### 29. Agriturismo Dipinture
- **id:** `dab213c6-f708-43f0-aec4-b4526014fef2`
- **source:** onboarding
- **slug:** `agriturismo-dipinture-asciano`
- **città:** Asciano
- **indirizzo:** Via Grottoli, 36, 53041 Asciano SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-dipinture-asciano
- **sito:** http://www.dipinture.it/
- **Google Maps:** https://maps.google.com/?cid=8209272209759073570&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-dipinture-asciano.it.html

### 30. Agriturismo Il Molinello
- **id:** `86c7b8cb-9a4c-461f-bab2-21e6b3363966`
- **source:** onboarding
- **slug:** `agriturismo-il-molinello-asciano`
- **città:** Asciano
- **indirizzo:** Molinello, 53041 Asciano SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-molinello-asciano
- **sito:** http://www.molinello.com/
- **Google Maps:** https://maps.google.com/?cid=10888714770612307365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-molinello-asciano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
