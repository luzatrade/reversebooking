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

## Batch 605 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Locanda La Ruscoletta
- **id:** `93dc3ca3-eca7-4239-b1f8-c62ddea35d42`
- **source:** onboarding
- **slug:** `locanda-la-ruscoletta-telve`
- **città:** Telve
- **indirizzo:** Loc. Musiera 3, 38050 Telve TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-la-ruscoletta-telve
- **sito:** http://www.laruscoletta.it/
- **Google Maps:** https://maps.google.com/?cid=12765599249582835819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-la-ruscoletta-telve.it.html

### 2. Affitta Camere Monte Grappa
- **id:** `5f86e8dd-fcf4-4b73-9e1c-771726d892a6`
- **source:** onboarding
- **slug:** `affitta-camere-monte-grappa-tempio-pausania`
- **città:** Tempio Pausania
- **indirizzo:** Via Monte Grappa, 3, 07029 Tempio Pausania OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affitta-camere-monte-grappa-tempio-pausania
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18178886910868465464&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affitta-camere-monte-grappa-tempio-pausania.it.html

### 3. Agriturismo La Cerra Tempio Pausania
- **id:** `3f5ee213-f3de-49c0-8fec-eae7486aa470`
- **source:** onboarding
- **slug:** `agriturismo-la-cerra-tempio-pausania-tempio-pausania`
- **città:** Tempio Pausania
- **indirizzo:** Strada Statale 133 di Palau, km 12/500, 07029 Tempio Pausania OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-cerra-tempio-pausania-tempio-pausania
- **sito:** http://www.agriturismolacerra.it/
- **Google Maps:** https://maps.google.com/?cid=3337322710232747706&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-cerra-tempio-pausania-tempio-pausania.it.html

### 4. Al Vecchio Corso Locanda (B&B e Ristorante)
- **id:** `4e2093d4-542a-4ae6-ac00-5df881d77b42`
- **source:** onboarding
- **slug:** `al-vecchio-corso-locanda-b-b-e-ristorante-tempio-pausania`
- **città:** Tempio Pausania
- **indirizzo:** Via Roma, 96, 07029 Tempio Pausania OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-vecchio-corso-locanda-b-b-e-ristorante-tempio-pausania
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2741194582434496465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-vecchio-corso-locanda-b-b-e-ristorante-tempio-pausania.it.html

### 5. B&B Camera & Caffè
- **id:** `c0c6f084-89e6-42ec-9f98-f98502a2cb8f`
- **source:** onboarding
- **slug:** `b-b-camera-caffe-tempio-pausania`
- **città:** Tempio Pausania
- **indirizzo:** Via Mentana, 5, 07029 Tempio Pausania OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-camera-caffe-tempio-pausania
- **sito:** https://www.booking.com/hotel/it/b-b-camera-caffe.it.html
- **Google Maps:** https://maps.google.com/?cid=13618032796744345243&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-camera-caffe-tempio-pausania.it.html

### 6. B&b Da Silvestro
- **id:** `400ff47f-0681-4d10-8cbc-41cf25ade5c1`
- **source:** onboarding
- **slug:** `b-b-da-silvestro-tempio-pausania`
- **città:** Tempio Pausania
- **indirizzo:** Via Belluno, 53, 07029 Tempio Pausania OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-silvestro-tempio-pausania
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18422327599258479902&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-silvestro-tempio-pausania.it.html

### 7. B&B Il Gallo di Gallura
- **id:** `4b173afe-6566-4c79-b9f3-b2cce391eda9`
- **source:** onboarding
- **slug:** `b-b-il-gallo-di-gallura-tempio-pausania`
- **città:** Tempio Pausania
- **indirizzo:** Corso Giacomo Matteotti, 28, 07029 Tempio Pausania OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-gallo-di-gallura-tempio-pausania
- **sito:** https://bedbreakfast-rooster-of-gallura.comeviaggiare.top/
- **Google Maps:** https://maps.google.com/?cid=1017603444814207876&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-gallo-di-gallura-tempio-pausania.it.html

### 8. B&B Letto&Latte
- **id:** `c2b26757-20a7-48de-9ec8-955fce0a97db`
- **source:** onboarding
- **slug:** `b-b-letto-latte-tempio-pausania`
- **città:** Tempio Pausania
- **indirizzo:** Via Marsala, 11, 07029 Tempio Pausania OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-letto-latte-tempio-pausania
- **sito:** https://www.bblettolatte.com/
- **Google Maps:** https://maps.google.com/?cid=13069124122326575165&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-letto-latte-tempio-pausania.it.html

### 9. B&B Meladormo
- **id:** `30f82847-85b7-40ad-ae93-47958d34eb5e`
- **source:** onboarding
- **slug:** `b-b-meladormo-tempio-pausania`
- **città:** Tempio Pausania
- **indirizzo:** Località Lu Curosu, 07029 Tempio Pausania OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-meladormo-tempio-pausania
- **sito:** https://meladormo.vacation-bookings.com/
- **Google Maps:** https://maps.google.com/?cid=9554517435011068633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-meladormo-tempio-pausania.it.html

### 10. B&B Sole e Luna
- **id:** `f3c98040-cd63-48b6-a9cb-01319b8e92fc`
- **source:** onboarding
- **slug:** `b-b-sole-e-luna-tempio-pausania`
- **città:** Tempio Pausania
- **indirizzo:** Via Paolo Careddu, 14, 07029 Tempio Pausania OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sole-e-luna-tempio-pausania
- **sito:** http://bbsoleluna.com/
- **Google Maps:** https://maps.google.com/?cid=6734046071719113889&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sole-e-luna-tempio-pausania.it.html

### 11. Calycanto guest house
- **id:** `d4fe1f94-ab3d-4fff-983f-20047f2a20c7`
- **source:** onboarding
- **slug:** `calycanto-guest-house-tempio-pausania`
- **città:** Tempio Pausania
- **indirizzo:** Viale Valentino, 1, 07029 Tempio Pausania OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/calycanto-guest-house-tempio-pausania
- **sito:** https://roomsit.cyou/calycanto-lodge-fsw289
- **Google Maps:** https://maps.google.com/?cid=14735574416676549076&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/calycanto-guest-house-tempio-pausania.it.html

### 12. Conca Marina di Paolo Cuccu
- **id:** `cf936502-f79a-4c32-bb1e-d1a217a905ba`
- **source:** onboarding
- **slug:** `conca-marina-di-paolo-cuccu-tempio-pausania`
- **città:** Tempio Pausania
- **indirizzo:** Loc. Conca Marina S.S. 133, Km.2, 5, 07029 Tempio Pausania OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/conca-marina-di-paolo-cuccu-tempio-pausania
- **sito:** http://www.concamarina.it/
- **Google Maps:** https://maps.google.com/?cid=5175835045369623651&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/conca-marina-di-paolo-cuccu-tempio-pausania.it.html

### 13. Hotel Pausania Inn
- **id:** `abb68962-29ad-4e4b-93d2-fde3bc3b3b1f`
- **source:** onboarding
- **slug:** `hotel-pausania-inn-tempio-pausania`
- **città:** Tempio Pausania
- **indirizzo:** Strada Statale 133 di Palau, 07029 Tempio Pausania OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pausania-inn-tempio-pausania
- **sito:** http://www.hotelpausaniainn.com/
- **Google Maps:** https://maps.google.com/?cid=11546983106074786970&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pausania-inn-tempio-pausania.it.html

### 14. Kenza Rooms
- **id:** `f33130b0-c887-4d22-8771-192e9fb1a13a`
- **source:** onboarding
- **slug:** `kenza-rooms-tempio-pausania`
- **città:** Tempio Pausania
- **indirizzo:** Via Poerio, 5, 07029 Tempio Pausania OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kenza-rooms-tempio-pausania
- **sito:** https://kenzarooms.com/
- **Google Maps:** https://maps.google.com/?cid=1588549659570067387&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kenza-rooms-tempio-pausania.it.html

### 15. L'Agnata di De André
- **id:** `85e67bc2-7ea6-4ccb-b2e7-72e9ab3c08ee`
- **source:** onboarding
- **slug:** `l-agnata-di-de-andre-tempio-pausania`
- **città:** Tempio Pausania
- **indirizzo:** Località L'Agnata | San Bachisio, 07029 Tempio Pausania OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-agnata-di-de-andre-tempio-pausania
- **sito:** http://www.agnata.com/
- **Google Maps:** https://maps.google.com/?cid=14750722023941152270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-agnata-di-de-andre-tempio-pausania.it.html

### 16. La dolce vita
- **id:** `cb6b47e2-531b-405d-9b78-93d89c6fb487`
- **source:** onboarding
- **slug:** `la-dolce-vita-tempio-pausania`
- **città:** Tempio Pausania
- **indirizzo:** Via Fertilia, 6, 07029 Tempio Pausania OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dolce-vita-tempio-pausania
- **sito:** https://www.facebook.com/people/BB-Dolce-Vita-Tempio/100057357883269/
- **Google Maps:** https://maps.google.com/?cid=10083727092525709236&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dolce-vita-tempio-pausania.it.html

### 17. New Petit Hotel
- **id:** `acb5421f-e67d-462f-a3be-cf2b6338c28b`
- **source:** onboarding
- **slug:** `new-petit-hotel-tempio-pausania`
- **città:** Tempio Pausania
- **indirizzo:** Largo Alcide De Gasperi, 11, 07029 Tempio Pausania OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/new-petit-hotel-tempio-pausania
- **sito:** http://www.newpetithotel.com/
- **Google Maps:** https://maps.google.com/?cid=10376176645720025482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/new-petit-hotel-tempio-pausania.it.html

### 18. Vallicciola - Monte Limbara Nature Hotel
- **id:** `0e6354be-a726-4cdc-b0a6-91771c4c3384`
- **source:** onboarding
- **slug:** `vallicciola-monte-limbara-nature-hotel-tempio-pausania`
- **città:** Tempio Pausania
- **indirizzo:** Località Vallicciola, Monte Limbara, 07029 Tempio Pausania OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vallicciola-monte-limbara-nature-hotel-tempio-pausania
- **sito:** http://www.hotelvallicciola.com/
- **Google Maps:** https://maps.google.com/?cid=6897464352395136849&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vallicciola-monte-limbara-nature-hotel-tempio-pausania.it.html

### 19. AGRITUR SEDICI - Bed and Breakfast
- **id:** `b143e95d-cd61-4edd-94b3-356996a381b0`
- **source:** onboarding
- **slug:** `agritur-sedici-bed-and-breakfast-tenna`
- **città:** Tenna
- **indirizzo:** Via dei Pianari, 5, 38050 Tenna TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-sedici-bed-and-breakfast-tenna
- **sito:** http://www.agritur16.it/
- **Google Maps:** https://maps.google.com/?cid=1273280260557935750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-sedici-bed-and-breakfast-tenna.it.html

### 20. Residence Hotel da Remo
- **id:** `07d5cd11-e36c-49ba-bf35-345adc8bb599`
- **source:** onboarding
- **slug:** `residence-hotel-da-remo-tenna`
- **città:** Tenna
- **indirizzo:** Residence Hotel Da Remo, Via Alberè, 56, 38050 Tenna TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-hotel-da-remo-tenna
- **sito:** http://www.hoteldaremo.it/
- **Google Maps:** https://maps.google.com/?cid=10933387519939644377&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-hotel-da-remo-tenna.it.html

### 21. Agrit. Tenuta Monterosso
- **id:** `94b358c7-e45d-49ee-ac0c-def33f7963aa`
- **source:** onboarding
- **slug:** `agrit-tenuta-monterosso-teolo`
- **città:** Teolo
- **indirizzo:** Via Vergani, 35037 Teolo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agrit-tenuta-monterosso-teolo
- **sito:** https://www.tenutamonterosso.com/
- **Google Maps:** https://maps.google.com/?cid=9930884511157569820&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agrit-tenuta-monterosso-teolo.it.html

### 22. Agriturismo Ca Noale
- **id:** `6219e5c0-2d25-482e-b3a0-85948f81219d`
- **source:** onboarding
- **slug:** `agriturismo-ca-noale-teolo`
- **città:** Teolo
- **indirizzo:** Via Cicogna Pirio, 21, 35037 Teolo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-noale-teolo
- **sito:** http://www.canoale.it/
- **Google Maps:** https://maps.google.com/?cid=15737272737340612590&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-noale-teolo.it.html

### 23. Agriturismo Terre Bianche
- **id:** `e83f3631-593d-4c08-bebf-80bda69411df`
- **source:** onboarding
- **slug:** `agriturismo-terre-bianche-teolo`
- **città:** Teolo
- **indirizzo:** Via Pastorie, 23, 35037 Teolo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-terre-bianche-teolo
- **sito:** https://www.terrebianche.it/
- **Google Maps:** https://maps.google.com/?cid=5913010748252013516&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-terre-bianche-teolo.it.html

### 24. Azienda Agrituristica Monte Boscalbò
- **id:** `3891b9e9-ac82-4a97-9533-939b61a32da6`
- **source:** onboarding
- **slug:** `azienda-agrituristica-monte-boscalbo-teolo`
- **città:** Teolo
- **indirizzo:** Vicolo Boscalbo, 11, 35037 Teolo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-monte-boscalbo-teolo
- **sito:** http://www.montemoscalbo.it/
- **Google Maps:** https://maps.google.com/?cid=17611252471256543223&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-monte-boscalbo-teolo.it.html

### 25. Colle del Barbarossa
- **id:** `597eef4c-c110-4171-a5e0-5bda500191a8`
- **source:** onboarding
- **slug:** `colle-del-barbarossa-teolo`
- **città:** Teolo
- **indirizzo:** Via Guglielmo Marconi, 46, 35037 Teolo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/colle-del-barbarossa-teolo
- **sito:** http://www.colledelbarbarossa.com/
- **Google Maps:** https://maps.google.com/?cid=17566123986164631240&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/colle-del-barbarossa-teolo.it.html

### 26. Fattoria Busa dell'Oro B&B
- **id:** `eca6c581-0a9a-49a7-9daa-a00132c54e4f`
- **source:** onboarding
- **slug:** `fattoria-busa-dell-oro-b-b-agugliaro`
- **città:** Teolo
- **indirizzo:** Via Chiesa Tramonte, 18, 35037 Teolo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-busa-dell-oro-b-b-agugliaro
- **sito:** https://www.labusadelloro.com/
- **Google Maps:** https://maps.google.com/?cid=2420314119067847668&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-busa-dell-oro-b-b-agugliaro.it.html

### 27. Fattoria Valle delle Gombe
- **id:** `a4c482a5-6c16-4c2a-8514-9b093ff8157a`
- **source:** onboarding
- **slug:** `fattoria-valle-delle-gombe-teolo`
- **città:** Teolo
- **indirizzo:** Via Calti Pendice, 28, 35037 Teolo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-valle-delle-gombe-teolo
- **sito:** http://www.valledellegombe.it/
- **Google Maps:** https://maps.google.com/?cid=8298300229667651096&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-valle-delle-gombe-teolo.it.html

### 28. Hotel Ristorante Villa Lussana
- **id:** `a1ed56b6-4c3e-4606-995d-f063bfda8026`
- **source:** onboarding
- **slug:** `hotel-ristorante-villa-lussana-campiglia-dei-berici`
- **città:** Teolo
- **indirizzo:** Via Chiesa Teolo, 1, 35037 Teolo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-villa-lussana-campiglia-dei-berici
- **sito:** http://www.villalussana.com/
- **Google Maps:** https://maps.google.com/?cid=11740411284250512025&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-villa-lussana-campiglia-dei-berici.it.html

### 29. Villa De' Giacomi - Suites, SPA, Relax -
- **id:** `65a9b32a-eb4e-4c0e-a4f1-92f669e72703`
- **source:** onboarding
- **slug:** `villa-de-giacomi-suites-spa-relax-agugliaro`
- **città:** Teolo
- **indirizzo:** Via Tito Livio, 7, 35037 Teolo PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-de-giacomi-suites-spa-relax-agugliaro
- **sito:** https://www.villadegiacomi.it/
- **Google Maps:** https://maps.google.com/?cid=3328483512903845141&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-de-giacomi-suites-spa-relax-agugliaro.it.html

### 30. Albergo Rex di Misantoni G. e A. & C.
- **id:** `0aadb864-c1e0-46e9-a649-f45cddd03f2e`
- **source:** onboarding
- **slug:** `albergo-rex-di-misantoni-g-e-a-c-teramo`
- **città:** Teramo
- **indirizzo:** Via Cristoforo Colombo, 64100 Teramo TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-rex-di-misantoni-g-e-a-c-teramo
- **sito:** http://www.rexhotelteramo.it/
- **Google Maps:** https://maps.google.com/?cid=9620219293706028004&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-rex-di-misantoni-g-e-a-c-teramo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
