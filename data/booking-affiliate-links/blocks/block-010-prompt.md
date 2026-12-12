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

## Batch 010 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La cascina della grotta di tufo
- **id:** `9e0401cf-9aa4-46cf-aeb2-9c3f9eda6384`
- **source:** onboarding
- **slug:** `la-cascina-della-grotta-di-tufo-acquapendente`
- **città:** Acquapendente
- **indirizzo:** Località Pratolungo, 4B, 58010 Pratolungo GR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cascina-della-grotta-di-tufo-acquapendente
- **sito:** http://la-cascina-della-grotta-di-tufo.org.es/
- **Google Maps:** https://maps.google.com/?cid=4561166812336263463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cascina-della-grotta-di-tufo-acquapendente.it.html

### 2. Ristorante-Albergo Nuovo Castello
- **id:** `85db073c-73be-4039-be74-6d4e8c451fec`
- **source:** onboarding
- **slug:** `ristorante-albergo-nuovo-castello-acquapendente`
- **città:** Acquapendente
- **indirizzo:** Via Vincenzo Cardarelli, 6, 01021 Torre Alfina VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-nuovo-castello-acquapendente
- **sito:** https://nuovocastello.it/
- **Google Maps:** https://maps.google.com/?cid=12447582919536035500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-nuovo-castello-acquapendente.it.html

### 3. A Due Passi Dal Mare B&B
- **id:** `40b2222a-00b6-42f1-b3da-a35d5b526b4b`
- **source:** onboarding
- **slug:** `a-due-passi-dal-mare-b-b-acquappesa`
- **città:** Acquappesa
- **indirizzo:** Via C. Colombo, 13, 87020 Marina di Acquappesa CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-due-passi-dal-mare-b-b-acquappesa
- **sito:** https://www.hotelscheck-in.com/aduepassidalmarebnb/it/
- **Google Maps:** https://maps.google.com/?cid=13706279097859792052&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-due-passi-dal-mare-b-b-acquappesa.it.html

### 4. Albergo Bed And Breakfast Terme Luigiane
- **id:** `f9259e67-c21a-4f84-a0ad-2ba374cf90a2`
- **source:** onboarding
- **slug:** `albergo-bed-and-breakfast-terme-luigiane-acquappesa`
- **città:** Acquappesa
- **indirizzo:** Contrada Pantana, 14, 87020 Terme Luigiane CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-bed-and-breakfast-terme-luigiane-acquappesa
- **sito:** http://www.bbtermeluigiane.it/
- **Google Maps:** https://maps.google.com/?cid=3577424826141136165&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-bed-and-breakfast-terme-luigiane-acquappesa.it.html

### 5. Albergo Marina Blu
- **id:** `a337c7d3-96cb-4be1-af42-a8e093644d43`
- **source:** onboarding
- **slug:** `albergo-marina-blu-acquappesa`
- **città:** Acquappesa
- **indirizzo:** Via Strada Statale 18, 211, 87020 Marina CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-marina-blu-acquappesa
- **sito:** https://hotelmarinablu.com/
- **Google Maps:** https://maps.google.com/?cid=14687158956295660695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-marina-blu-acquappesa.it.html

### 6. Athena Palace Hotel
- **id:** `8ec0e668-d364-4f9c-8370-8401a3fb87f4`
- **source:** onboarding
- **slug:** `athena-palace-hotel-acquappesa`
- **città:** Acquappesa
- **indirizzo:** Via del Mare, 2, 87020 Intavolata CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/athena-palace-hotel-acquappesa
- **sito:** http://athenapalacehotel.it/
- **Google Maps:** https://maps.google.com/?cid=7311356196532094461&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/athena-palace-hotel-acquappesa.it.html

### 7. B&B Antico Casale
- **id:** `55ed34f5-02a4-4a33-8d0d-cc26c9bd4fa4`
- **source:** onboarding
- **slug:** `b-b-antico-casale-acquappesa`
- **città:** Acquappesa
- **indirizzo:** Via S. Croce, 12, 87024 Scarcelli CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antico-casale-acquappesa
- **sito:** https://www.booking.com/hotel/it/b-amp-b-antico-casale-scarcelli.it.html?aid=397646;label=yho748jc-1FCAEoggI46AdIM1gDaHGIAQGYARS4ARjIAQzYAQHoAQH4AQyIAgGoAgS4AumBtPoFwAIB0gIkOGM0MjI4OWYtNWZkZS00ZmY0LWFjMjktY2IzMjg4NzEzNzg52AIG4AIB;sid=8ccc139208333e4bb0dca38c171c01eb;all_sr_blocks=666565502_273551084_1_1_0;checkin=2020-08-31;checkout=2020-09-01;dest_id=-118098;dest_type=city;dist=0;from_beach_non_key_ufi_sr=1;group_adults=1;group_children=0;hapos=1;highlighted_blocks=666565502_273551084_1_1_0;hpos=1;no_rooms=1;req_adults=1;req_children=0;room1=A;sb_price_type=total;show_room=666565502;sr_order=popularity;sr_pri_blocks=666565502_273551084_1_1_0__3922;srepoch=1598882043;srpvid=245d61bd0bca02f6;type=total;ucfs=1&#RD666565502
- **Google Maps:** https://maps.google.com/?cid=15464467210132687888&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antico-casale-acquappesa.it.html

### 8. B&B Verzavò
- **id:** `a83a997f-95c9-4745-8628-f6c091edf7c3`
- **source:** onboarding
- **slug:** `b-b-verzavo-acquappesa`
- **città:** Acquappesa
- **indirizzo:** Località, n, 8, 87022 Ponte Arenazza CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-verzavo-acquappesa
- **sito:** http://www.verzavo.com/
- **Google Maps:** https://maps.google.com/?cid=6448146967801868474&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-verzavo-acquappesa.it.html

### 9. Hotel Le Mimose
- **id:** `56f0f8fe-0439-4b60-8d1b-3102c2653dcc`
- **source:** onboarding
- **slug:** `hotel-le-mimose-acquappesa`
- **città:** Acquappesa
- **indirizzo:** Contrada Pantana, 9, 87020 Acquappesa CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-mimose-acquappesa
- **sito:** https://www.albergotermeguardia.it/
- **Google Maps:** https://maps.google.com/?cid=6128644533143726377&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-mimose-acquappesa.it.html

### 10. Hotel Parco delle Rose
- **id:** `134caeb5-79e5-4d91-91d6-b4df38248b09`
- **source:** onboarding
- **slug:** `hotel-parco-delle-rose-acquappesa`
- **città:** Acquappesa
- **indirizzo:** Contrada Pantana, 87020 Terme Luigiane CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-parco-delle-rose-acquappesa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5350124441178516323&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-parco-delle-rose-acquappesa.it.html

### 11. Hotel Piccolo Mondo
- **id:** `e81e466a-2c08-4d04-8fee-f840b3974bcd`
- **source:** onboarding
- **slug:** `hotel-piccolo-mondo-acquappesa`
- **città:** Acquappesa
- **indirizzo:** km 302, SS 18 Tirrena Inferiore, 16, 87020 Acquappesa CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-piccolo-mondo-acquappesa
- **sito:** http://www.ilpiccolomondohotel.it/
- **Google Maps:** https://maps.google.com/?cid=5633372183644526449&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-piccolo-mondo-acquappesa.it.html

### 12. HOTEL Rodian
- **id:** `d78e92bb-4b67-40af-8644-b71591f0665c`
- **source:** onboarding
- **slug:** `hotel-rodian-acquappesa`
- **città:** Acquappesa
- **indirizzo:** Contrada Pantana, 69, 87020 Terme Luigiane CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rodian-acquappesa
- **sito:** https://hotelrodian.wixsite.com/hotelrodian
- **Google Maps:** https://maps.google.com/?cid=5342577766184740476&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rodian-acquappesa.it.html

### 13. Hotel Sea Garden
- **id:** `60794223-f6d7-4437-9469-088b554d2f4d`
- **source:** onboarding
- **slug:** `hotel-sea-garden-acquappesa`
- **città:** Acquappesa
- **indirizzo:** Via C. Colombo, 40, 87020 Acquappesa CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sea-garden-acquappesa
- **sito:** http://www.hotelseagarden.com/
- **Google Maps:** https://maps.google.com/?cid=15814335771354055312&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sea-garden-acquappesa.it.html

### 14. Hotel Valeria del Mar
- **id:** `68f2d92a-da2c-4c93-913a-de8621e3619a`
- **source:** onboarding
- **slug:** `hotel-valeria-del-mar-acquappesa`
- **città:** Acquappesa
- **indirizzo:** Via Ser Luca, 87021 Serluca-calabaia Isola Palazza, CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-valeria-del-mar-acquappesa
- **sito:** https://www.hotelvaleriadelmar.it/
- **Google Maps:** https://maps.google.com/?cid=6016780039338887851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-valeria-del-mar-acquappesa.it.html

### 15. Larus Hotel
- **id:** `bac652c2-f175-436d-aa0a-00c5b8729ce5`
- **source:** onboarding
- **slug:** `larus-hotel-acquappesa`
- **città:** Acquappesa
- **indirizzo:** Viale Aldo Moro, V Traversa Lungomare, 87020 Sangineto Lido CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/larus-hotel-acquappesa
- **sito:** http://www.larushotel.it/
- **Google Maps:** https://maps.google.com/?cid=4453188875260297291&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/larus-hotel-acquappesa.it.html

### 16. B&B Il Girasole
- **id:** `16ca9c8a-2d04-4fe5-a3b9-3ca43a9521f8`
- **source:** onboarding
- **slug:** `b-b-il-girasole-acquaro-2`
- **città:** Acquaro
- **indirizzo:** Via Umberto I, 146, 89852 Paravati VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-girasole-acquaro-2
- **sito:** http://www.bebilgirasole.eu/
- **Google Maps:** https://maps.google.com/?cid=5027577308256788507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-girasole-acquaro-2.it.html

### 17. B&B Via del Sole
- **id:** `838af5f1-36ed-4161-8d50-b5b36a82efa2`
- **source:** onboarding
- **slug:** `b-b-via-del-sole-acquaro`
- **città:** Acquaro
- **indirizzo:** Strada Statale 18, 324, 89851 Vena VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-via-del-sole-acquaro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13417560684302030275&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-via-del-sole-acquaro.it.html

### 18. Bed and Breakfast Amarcord
- **id:** `699a0969-1fe3-4808-9687-9c9af657fd7d`
- **source:** onboarding
- **slug:** `bed-and-breakfast-amarcord-acquaro`
- **città:** Acquaro
- **indirizzo:** Via Arno, 89023 Laureana di Borrello RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-amarcord-acquaro
- **sito:** http://bed-and-breakfast-amarcord.org.es/
- **Google Maps:** https://maps.google.com/?cid=5373032433889467446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-amarcord-acquaro.it.html

### 19. BnB Nonna Cristina
- **id:** `384fb3c4-9aca-47e5-bd83-12456688b14a`
- **source:** onboarding
- **slug:** `bnb-nonna-cristina-acquaro`
- **città:** Acquaro
- **indirizzo:** Via Cassiodoro, 12, 89824 Vecchio Abitato VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bnb-nonna-cristina-acquaro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13296249292358601528&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bnb-nonna-cristina-acquaro.it.html

### 20. Passo Del Falco S.R.L.
- **id:** `b724765c-55ed-48c8-91dc-29da85e0aa75`
- **source:** onboarding
- **slug:** `passo-del-falco-s-r-l-acquaro`
- **città:** Acquaro
- **indirizzo:** Via Nazionale, 33, 89831 Fago-Savini VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/passo-del-falco-s-r-l-acquaro
- **sito:** http://bedandbreakfastpassodelfalco.it/dove_siamo.html
- **Google Maps:** https://maps.google.com/?cid=14113736743455279481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/passo-del-falco-s-r-l-acquaro.it.html

### 21. Tenuta del Barone
- **id:** `67d6f49f-c324-433d-9c87-22a8a54b6bd0`
- **source:** onboarding
- **slug:** `tenuta-del-barone-acquaro`
- **città:** Acquaro
- **indirizzo:** Str. Marzano, 89832 Dasà VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-del-barone-acquaro
- **sito:** https://www.tenutadelbaronemarzano.it/
- **Google Maps:** https://maps.google.com/?cid=6943038811383934705&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-del-barone-acquaro.it.html

### 22. Agriturismo Il Roccolo
- **id:** `eb68f8d5-68df-4e79-bfc7-95ef5d530ee3`
- **source:** onboarding
- **slug:** `agriturismo-il-roccolo-acquasanta-terme`
- **città:** Acquasanta Terme
- **indirizzo:** Frazione Pomaro, 15/A, 63095 Acquasanta Terme AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-roccolo-acquasanta-terme
- **sito:** http://www.ilroccolo.com/
- **Google Maps:** https://maps.google.com/?cid=12394233254342530674&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-roccolo-acquasanta-terme.it.html

### 23. B&B La Piazzetta
- **id:** `b077c7a6-cad1-49ef-b8e5-81f292c0a9b9`
- **source:** onboarding
- **slug:** `b-b-la-piazzetta-acquasanta-terme`
- **città:** Acquasanta Terme
- **indirizzo:** Via Roma, 2Z, 63095 Acquasanta Terme AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-piazzetta-acquasanta-terme
- **sito:** http://lapiazzettabb.weebly.com/
- **Google Maps:** https://maps.google.com/?cid=9589404219135718461&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-piazzetta-acquasanta-terme.it.html

### 24. Dimora storica Castel di Luco
- **id:** `6869a1da-fae7-4ddc-9271-a9523785867d`
- **source:** onboarding
- **slug:** `dimora-storica-castel-di-luco-acquasanta-terme`
- **città:** Acquasanta Terme
- **indirizzo:** 63095 Luco AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-storica-castel-di-luco-acquasanta-terme
- **sito:** https://www.casteldiluco.it/
- **Google Maps:** https://maps.google.com/?cid=16923808659920298687&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-storica-castel-di-luco-acquasanta-terme.it.html

### 25. Hotel - Ristorante Tre Lanterne & SPA
- **id:** `cbf8a6e4-07b3-4d12-984e-92a2d77f286b`
- **source:** onboarding
- **slug:** `hotel-ristorante-tre-lanterne-spa-acquasanta-terme`
- **città:** Acquasanta Terme
- **indirizzo:** Frazione Cagnano, SNC, 63095 Acquasanta Terme AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-tre-lanterne-spa-acquasanta-terme
- **sito:** https://tre-lanterne.italiabella.top/
- **Google Maps:** https://maps.google.com/?cid=11802941378759439191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-tre-lanterne-spa-acquasanta-terme.it.html

### 26. Hotel Ristorante Monastero Valledacqua di Acquasante Terme
- **id:** `5cc00213-dddf-4925-9b76-3e2b801bb58e`
- **source:** onboarding
- **slug:** `hotel-ristorante-monastero-valledacqua-di-acquas-acquasanta-terme`
- **città:** Acquasanta Terme
- **indirizzo:** Località Valledacqua, 18, 63095 Acquasanta Terme AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-monastero-valledacqua-di-acquas-acquasanta-terme
- **sito:** https://www.hotel-monastero-valledacqua.it/
- **Google Maps:** https://maps.google.com/?cid=4739411711353153321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-monastero-valledacqua-di-acquas-acquasanta-terme.it.html

### 27. Ristorante Hotel Terme
- **id:** `a2072095-0d7a-4aca-99b8-d5bdb7dc104f`
- **source:** onboarding
- **slug:** `ristorante-hotel-terme-accumoli`
- **città:** Acquasanta Terme
- **indirizzo:** P.za Terme, 20, 63095 Acquasanta Terme AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-terme-accumoli
- **sito:** http://www.albergoterme.it/
- **Google Maps:** https://maps.google.com/?cid=13635272927315055254&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-terme-accumoli.it.html

### 28. Terme di Acquasanta Hotel Italia & Spa
- **id:** `ad95a65b-7d43-47b7-9ef2-26e4d73ed11a`
- **source:** onboarding
- **slug:** `terme-di-acquasanta-hotel-italia-spa-accumoli`
- **città:** Acquasanta Terme
- **indirizzo:** Via delle Terme, 59, 63095 Acquasanta Terme AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terme-di-acquasanta-hotel-italia-spa-accumoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=20814933566784943&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terme-di-acquasanta-hotel-italia-spa-accumoli.it.html

### 29. Villa Giovannozzi
- **id:** `31d2c198-ba6d-4930-a74c-9059660de2b1`
- **source:** onboarding
- **slug:** `villa-giovannozzi-acquasanta-terme`
- **città:** Acquasanta Terme
- **indirizzo:** Strada per Rosara Frazione Monte di, 63100 Rosara AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-giovannozzi-acquasanta-terme
- **sito:** https://tripstay.eu/villa-giovannozzi-ascoli-piceno/
- **Google Maps:** https://maps.google.com/?cid=11502290680992375070&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-giovannozzi-acquasanta-terme.it.html

### 30. Antico Portale Bed & Breakfast e Guest House
- **id:** `d16baef3-e6f6-47fc-9e3c-71b0486c0ed7`
- **source:** onboarding
- **slug:** `antico-portale-bed-breakfast-e-guest-house-acquasparta`
- **città:** Acquasparta
- **indirizzo:** Via Colonna, 13, 05021 Acquasparta TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-portale-bed-breakfast-e-guest-house-acquasparta
- **sito:** http://www.anticoportale.com/
- **Google Maps:** https://maps.google.com/?cid=14974865885293542624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-portale-bed-breakfast-e-guest-house-acquasparta.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
