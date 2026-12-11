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

## Batch 025 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Residence Ianua Coeli
- **id:** `5cf4e8ef-f87c-4888-acde-2b175e8cd8fe`
- **source:** onboarding
- **slug:** `b-b-residence-ianua-coeli-ailoche`
- **città:** Ailoche
- **indirizzo:** Localita' Caudana, 62, 13835 Pistolesa BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-residence-ianua-coeli-ailoche
- **sito:** http://www.ianuacoeli.com/
- **Google Maps:** https://maps.google.com/?cid=9107951661712932294&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-residence-ianua-coeli-ailoche.it.html

### 2. La Casa Verde B&B
- **id:** `d2492087-196a-4082-a25f-3792aea17560`
- **source:** onboarding
- **slug:** `la-casa-verde-b-b-ailoche`
- **città:** Ailoche
- **indirizzo:** Frazione Pratrivero, 274, 13835 Pratrivero BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-verde-b-b-ailoche
- **sito:** https://www.lacasaverdeitalia.com/
- **Google Maps:** https://maps.google.com/?cid=14881457676507202897&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-verde-b-b-ailoche.it.html

### 3. Casa Del Grande Vecchio
- **id:** `800fa642-f5e0-42dd-aea9-9830975d6486`
- **source:** onboarding
- **slug:** `casa-del-grande-vecchio-airasca`
- **città:** Airasca
- **indirizzo:** Via Roma, 83, 10060 Airasca TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-grande-vecchio-airasca
- **sito:** http://www.casadelgrandevecchio.it/
- **Google Maps:** https://maps.google.com/?cid=13872930937755909941&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-grande-vecchio-airasca.it.html

### 4. Glicini Hotel
- **id:** `a8c6ed59-0285-4008-8c7d-e92fb286de63`
- **source:** onboarding
- **slug:** `glicini-hotel-airasca`
- **città:** Airasca
- **indirizzo:** Via Val Pellice, 68, 10060 San Secondo di Pinerolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/glicini-hotel-airasca
- **sito:** https://www.glicinihotel.com/
- **Google Maps:** https://maps.google.com/?cid=15025640304813398173&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/glicini-hotel-airasca.it.html

### 5. Villaggio tranquillo BamBnB
- **id:** `c4ad97fb-9410-4640-bdee-ff495a7c0eed`
- **source:** onboarding
- **slug:** `villaggio-tranquillo-bambnb-airasca`
- **città:** Airasca
- **indirizzo:** Viale Piemonte, 11, 10048 Garino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaggio-tranquillo-bambnb-airasca
- **sito:** https://bambnb.it/
- **Google Maps:** https://maps.google.com/?cid=17335381764256146796&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaggio-tranquillo-bambnb-airasca.it.html

### 6. Zenit Park Hotel
- **id:** `ba4996aa-a239-48a4-8580-d04b7658c675`
- **source:** onboarding
- **slug:** `zenit-park-hotel-airasca`
- **città:** Airasca
- **indirizzo:** Via Giuseppe Griva, 75, 10040 Rivalta di Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zenit-park-hotel-airasca
- **sito:** http://www.zenitparkhotel.it/
- **Google Maps:** https://maps.google.com/?cid=2569074584437657077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zenit-park-hotel-airasca.it.html

### 7. Affittacamere "Al Castello"
- **id:** `85501517-f8e2-4365-a9b7-d67dd58ec5ae`
- **source:** onboarding
- **slug:** `affittacamere-al-castello-airola`
- **città:** Airola
- **indirizzo:** Via Monteoliveto, 29, 82011 Airola BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-al-castello-airola
- **sito:** https://www.affittacamerealcastello.it/
- **Google Maps:** https://maps.google.com/?cid=1819329505666175888&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-al-castello-airola.it.html

### 8. Agriturismo Gusto Nocciola
- **id:** `59df59cd-2da0-4791-a92a-a203884c5fa4`
- **source:** onboarding
- **slug:** `agriturismo-gusto-nocciola-airola`
- **città:** Airola
- **indirizzo:** Via Sanguinito, 26, 82019 Sant'Agata de' Goti BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-gusto-nocciola-airola
- **sito:** https://agriturismo-gusto-nocciola-2.jimdosite.com/
- **Google Maps:** https://maps.google.com/?cid=4587617498987896631&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-gusto-nocciola-airola.it.html

### 9. B&B Mamma Mia’s
- **id:** `0d9750fa-e590-4aab-85a5-093b9f5bd6e8`
- **source:** onboarding
- **slug:** `b-b-mamma-mia-s-airola`
- **città:** Airola
- **indirizzo:** Strada Comunale S. Giovanni, 1, 82011 Airola BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mamma-mia-s-airola
- **sito:** http://www.mammamiasbeb.it/
- **Google Maps:** https://maps.google.com/?cid=13703891479269257334&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mamma-mia-s-airola.it.html

### 10. Bed And Breakfast Il Sogno
- **id:** `170e885e-203f-4835-8560-7461a820d313`
- **source:** onboarding
- **slug:** `bed-and-breakfast-il-sogno-airola`
- **città:** Airola
- **indirizzo:** Corso Caudino, 218/220, 82011 Airola BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-il-sogno-airola
- **sito:** https://www.facebook.com/affittacamereilsogno/
- **Google Maps:** https://maps.google.com/?cid=7624525077479805801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-il-sogno-airola.it.html

### 11. Bed and breakfast Sogni Goti
- **id:** `7c007fbe-3840-4b2b-9386-1d80891beb25`
- **source:** onboarding
- **slug:** `bed-and-breakfast-sogni-goti-airola`
- **città:** Airola
- **indirizzo:** Piazza S. Alfonso, 82019 Sant'Agata de' Goti BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-sogni-goti-airola
- **sito:** https://sognigoti.wordpress.com/
- **Google Maps:** https://maps.google.com/?cid=1253234598352979861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-sogni-goti-airola.it.html

### 12. Dimora Cice B&B
- **id:** `1de41552-82aa-42bb-b9ca-8a4a1f29344d`
- **source:** onboarding
- **slug:** `dimora-cice-b-b-airola`
- **città:** Airola
- **indirizzo:** Contrada Restinola, 22, 82019 Sant'Agata de' Goti BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-cice-b-b-airola
- **sito:** https://www.dimoracice.it/
- **Google Maps:** https://maps.google.com/?cid=13854542364280768623&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-cice-b-b-airola.it.html

### 13. Hotel Villa Dei Fiori S.R.L.
- **id:** `83fd6a48-a350-48cd-9e40-4fe8d8881a0d`
- **source:** onboarding
- **slug:** `hotel-villa-dei-fiori-s-r-l-airola`
- **città:** Airola
- **indirizzo:** Contrada S. Giacomo, Moiano, BN 82010, 82011 Airola BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-dei-fiori-s-r-l-airola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14749989605339786703&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-dei-fiori-s-r-l-airola.it.html

### 14. La Collina dei Goti Agriturismo
- **id:** `65284320-8a2e-427c-b150-b45a96516c25`
- **source:** onboarding
- **slug:** `la-collina-dei-goti-agriturismo-airola`
- **città:** Airola
- **indirizzo:** 82019 San Tommaso BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-collina-dei-goti-agriturismo-airola
- **sito:** https://lacollinadeigoti.it/
- **Google Maps:** https://maps.google.com/?cid=16333750250594439077&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-collina-dei-goti-agriturismo-airola.it.html

### 15. My Place - Complesso Turistico Sportivo
- **id:** `b20d8edb-5f08-4b11-925e-d780a8dbef44`
- **source:** onboarding
- **slug:** `my-place-complesso-turistico-sportivo-airola`
- **città:** Airola
- **indirizzo:** Via Caracciano, 27, 82011 Airola BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/my-place-complesso-turistico-sportivo-airola
- **sito:** http://www.hotelpiscinebenevento.it/
- **Google Maps:** https://maps.google.com/?cid=4401591410507697360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/my-place-complesso-turistico-sportivo-airola.it.html

### 16. Vanvitelli's guest house affittacamere
- **id:** `fd747e1c-e6aa-49e5-ad80-0bad8abb51c1`
- **source:** onboarding
- **slug:** `vanvitelli-s-guest-house-affittacamere-airola`
- **città:** Airola
- **indirizzo:** Via Caudisi, 4, 82011 Airola BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vanvitelli-s-guest-house-affittacamere-airola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16664727884235342880&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vanvitelli-s-guest-house-affittacamere-airola.it.html

### 17. Agriturismo Vecchio Frantoio
- **id:** `ecfadd4f-0b3b-4727-9ffb-748c9b589953`
- **source:** onboarding
- **slug:** `agriturismo-vecchio-frantoio-airole`
- **città:** Airole
- **indirizzo:** Via Tenente Anfosso, 226, 18039 Villatella IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-vecchio-frantoio-airole
- **sito:** http://www.bbvecchiofrantoio.com/
- **Google Maps:** https://maps.google.com/?cid=15201577884670050171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-vecchio-frantoio-airole.it.html

### 18. Albergo Varase
- **id:** `437cf6ad-e570-41e5-b67b-103f79c143c3`
- **source:** onboarding
- **slug:** `albergo-varase-airole`
- **città:** Airole
- **indirizzo:** Via Comunale di Varase, 4c, 18039 Varase IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-varase-airole
- **sito:** http://www.albergovarase.it/
- **Google Maps:** https://maps.google.com/?cid=12179672296916821310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-varase-airole.it.html

### 19. "LA TAVERNA" B&B
- **id:** `e2723034-f93a-4fd9-8f6d-ae845a44faa2`
- **source:** onboarding
- **slug:** `la-taverna-b-b-airuno`
- **città:** Airuno
- **indirizzo:** Via S. Francesco, 11, 23881 Airuno LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-taverna-b-b-airuno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12062430552544022455&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-taverna-b-b-airuno.it.html

### 20. Agriturismo Prisma
- **id:** `f9b0e0a2-bec5-4f0e-b785-9c5d16130a06`
- **source:** onboarding
- **slug:** `agriturismo-prisma-airuno`
- **città:** Airuno
- **indirizzo:** Campo Novo, 1, 23851 Villa Vergano LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-prisma-airuno
- **sito:** https://www.instagram.com/agriturismoprisma_?igsh=eXZkaXk5eWRoOGdo
- **Google Maps:** https://maps.google.com/?cid=1100435038718477474&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-prisma-airuno.it.html

### 21. B & B Villa Paradis
- **id:** `348feaf6-58c7-4177-9904-63a0de0c6b3c`
- **source:** onboarding
- **slug:** `b-b-villa-paradis-airuno`
- **città:** Airuno
- **indirizzo:** Via Postale Vecchia, 23881 Airuno LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-paradis-airuno
- **sito:** https://villaparadis.it/
- **Google Maps:** https://maps.google.com/?cid=17057777398890429158&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-paradis-airuno.it.html

### 22. casa airuno
- **id:** `406da08b-c862-401a-a030-ed6e0df6db57`
- **source:** onboarding
- **slug:** `casa-airuno-airuno`
- **città:** Airuno
- **indirizzo:** Via Statale, 22, 23881 Airuno LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-airuno-airuno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16713855880187114150&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-airuno-airuno.it.html

### 23. Hotel Ristorante Due Platani
- **id:** `ea30fd2b-fad8-4321-91c3-2a01dcb28b0c`
- **source:** onboarding
- **slug:** `hotel-ristorante-due-platani-airuno`
- **città:** Airuno
- **indirizzo:** Via Statale, 18, 23881 Airuno LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-due-platani-airuno
- **sito:** http://www.hoteldueplatani.it/
- **Google Maps:** https://maps.google.com/?cid=4936902309963722632&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-due-platani-airuno.it.html

### 24. Locanda Blue Airuno
- **id:** `0ed77283-4a99-49c2-8921-c0be9962ce25`
- **source:** onboarding
- **slug:** `locanda-blue-airuno-airuno`
- **città:** Airuno
- **indirizzo:** Via Statale, 33, 23881 Airuno LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-blue-airuno-airuno
- **sito:** https://locandaairuno.it/
- **Google Maps:** https://maps.google.com/?cid=6463494531169555301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-blue-airuno-airuno.it.html

### 25. Teresa Delle Fragole - Azienda agricola e agriturismo vegetariano/vegano
- **id:** `9eedc8e6-3244-4503-947f-28fb8598e263`
- **source:** onboarding
- **slug:** `teresa-delle-fragole-azienda-agricola-e-agrituri-airuno`
- **città:** Airuno
- **indirizzo:** Via Piave, 16, 23897 Viganò LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/teresa-delle-fragole-azienda-agricola-e-agrituri-airuno
- **sito:** http://www.teresadellefragole.it/
- **Google Maps:** https://maps.google.com/?cid=1589751822880047440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/teresa-delle-fragole-azienda-agricola-e-agrituri-airuno.it.html

### 26. B&B La Rocca Bianca
- **id:** `05e3856b-a734-4ced-81ac-2a68ec657277`
- **source:** hotel
- **slug:** `b-b-la-rocca-bianca-aisone`
- **città:** Aisone
- **indirizzo:** Via Suor Benigna, 18, 12014, Frazione Festiona, Demonte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-rocca-bianca-aisone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15324219653630258307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-rocca-bianca-aisone.it.html

### 27. Ai Vellutai
- **id:** `8cc5754e-b495-4c40-abdd-e92968baaf92`
- **source:** onboarding
- **slug:** `ai-vellutai-ala`
- **città:** Ala
- **indirizzo:** Via Mario Soini, 34, 38061 Ala TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ai-vellutai-ala
- **sito:** https://aivellutai.it/
- **Google Maps:** https://maps.google.com/?cid=6374454971905867682&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ai-vellutai-ala.it.html

### 28. Aparthotel Bellavista
- **id:** `17a9ee89-7282-440c-8c3d-99be5fde8f8a`
- **source:** onboarding
- **slug:** `aparthotel-bellavista-ala`
- **città:** Ala
- **indirizzo:** Via Monte Vignola, 9, 38060 Polsa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aparthotel-bellavista-ala
- **sito:** https://bellavista.polsavacanze.it/
- **Google Maps:** https://maps.google.com/?cid=5742344050622260054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aparthotel-bellavista-ala.it.html

### 29. Azienda vitivinicola Alessandro Secchi
- **id:** `1e59e4b4-0b17-47df-af25-8ff29dba2671`
- **source:** onboarding
- **slug:** `azienda-vitivinicola-alessandro-secchi-ala`
- **città:** Ala
- **indirizzo:** Località Coleri, 10, 38061 Ala TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-vitivinicola-alessandro-secchi-ala
- **sito:** http://secchivini.it/
- **Google Maps:** https://maps.google.com/?cid=11754588943071072847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-vitivinicola-alessandro-secchi-ala.it.html

### 30. B&b Cà Ulivi
- **id:** `a60af478-0ec5-4390-a220-d5c02095c03f`
- **source:** onboarding
- **slug:** `b-b-ca-ulivi-ala`
- **città:** Ala
- **indirizzo:** Località Sgardaiolo, 20, 38061 Ala TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-ulivi-ala
- **sito:** https://caulivibedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=16689461793797391815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-ulivi-ala.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
