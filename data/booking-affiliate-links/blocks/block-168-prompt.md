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

## Batch 168 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&b Regina Elena
- **id:** `d0766fcb-9395-48df-a5ee-1efbbbb23656`
- **source:** onboarding
- **slug:** `b-b-regina-elena-caraffa-del-bianco`
- **città:** Bianco
- **indirizzo:** Via Regina Elena, 19, 89032 Bianco RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-regina-elena-caraffa-del-bianco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10393854464915768022&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-regina-elena-caraffa-del-bianco.it.html

### 2. Corte Vena
- **id:** `d59fcb38-e169-43c4-8c81-53bbf15ed6bc`
- **source:** onboarding
- **slug:** `corte-vena-bianco`
- **città:** Bianco
- **indirizzo:** Contrada Grazia, 89032 Bianco RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-vena-bianco
- **sito:** http://www.cortevena.com/
- **Google Maps:** https://maps.google.com/?cid=14863812452235186486&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-vena-bianco.it.html

### 3. Hotel Maria Bianco (RC)
- **id:** `7dfc7d25-06e3-4691-bea0-2a3f1d1259cf`
- **source:** onboarding
- **slug:** `hotel-maria-bianco-rc-bianco`
- **città:** Bianco
- **indirizzo:** via Nazionale, 89032 Bianco RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-maria-bianco-rc-bianco
- **sito:** https://www.hotelmariabianco.com/
- **Google Maps:** https://maps.google.com/?cid=14155343167534282455&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-maria-bianco-rc-bianco.it.html

### 4. Lovely Bianco - Rooms & Apartment
- **id:** `0c1d3435-ad95-48f4-9e6c-462e222663ab`
- **source:** onboarding
- **slug:** `lovely-bianco-rooms-apartment-bianco`
- **città:** Bianco
- **indirizzo:** Via C. Colombo, 99, 89032 Bianco RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lovely-bianco-rooms-apartment-bianco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4688295270870217363&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lovely-bianco-rooms-apartment-bianco.it.html

### 5. Villaggio Jonio Blu - Kalabrien
- **id:** `395f6040-7006-477e-8945-ed7422155720`
- **source:** onboarding
- **slug:** `villaggio-jonio-blu-kalabrien-bianco`
- **città:** Bianco
- **indirizzo:** Via C. Colombo, 8, 89032 Bianco RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaggio-jonio-blu-kalabrien-bianco
- **sito:** https://www.jonioblu.it/
- **Google Maps:** https://maps.google.com/?cid=4317628775111653275&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaggio-jonio-blu-kalabrien-bianco.it.html

### 6. Motel Piranha
- **id:** `c2142a73-66d7-4bb5-bd06-a6bc2af3a6d2`
- **source:** onboarding
- **slug:** `motel-piranha-biandrate`
- **città:** Biandrate
- **indirizzo:** Strada Reg. 11 Novara-Vercelli, Snc, 28060 Orfengo NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motel-piranha-biandrate
- **sito:** https://motelpiranha.com/?utm_source=mybusiness&utm_medium=search&utm_campaign=search
- **Google Maps:** https://maps.google.com/?cid=8581258760090068801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motel-piranha-biandrate.it.html

### 7. B&B Art Garage Varese
- **id:** `ca988b65-fc60-408b-8095-69095f8bb5da`
- **source:** onboarding
- **slug:** `b-b-art-garage-varese-biandronno`
- **città:** Biandronno
- **indirizzo:** Via Rimembranze, 21, 21024 Biandronno VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-art-garage-varese-biandronno
- **sito:** https://www.artgaragevarese.com/
- **Google Maps:** https://maps.google.com/?cid=14607593481615559493&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-art-garage-varese-biandronno.it.html

### 8. Green Hotel
- **id:** `e6f4ab56-4025-40aa-a9c5-d6f1018ed780`
- **source:** onboarding
- **slug:** `green-hotel-biandronno`
- **città:** Biandronno
- **indirizzo:** di Vergiate VA IT, Via S. Rocco, 29, 21029 Corgeno VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/green-hotel-biandronno
- **sito:** https://www.greenhotel.info/motel/
- **Google Maps:** https://maps.google.com/?cid=15143859982475669320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/green-hotel-biandronno.it.html

### 9. B&B Notte e Dì
- **id:** `fd93576f-988a-45d5-89ef-ea678c0c2eed`
- **source:** onboarding
- **slug:** `b-b-notte-e-di-bianzano`
- **città:** Bianzano
- **indirizzo:** Via Armando Diaz, 32, 24060 Spinone Al Lago BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-notte-e-di-bianzano
- **sito:** http://www.bebnotteedi.it/
- **Google Maps:** https://maps.google.com/?cid=6732336695656269021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-notte-e-di-bianzano.it.html

### 10. Hotel Ristorante Pizzeria Azzurra
- **id:** `ec8ef2f9-2583-40ca-9129-28333b750d1b`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-azzurra-bianzano`
- **città:** Bianzano
- **indirizzo:** Via Nazionale, 25, 24060 Spinone al Lago BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-azzurra-bianzano
- **sito:** http://www.hotelristoranteazzurra.it/
- **Google Maps:** https://maps.google.com/?cid=2131803882213187932&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-azzurra-bianzano.it.html

### 11. Tenuta Favorita
- **id:** `0a977771-fe60-4b2b-88ce-3ed9bf539f3c`
- **source:** onboarding
- **slug:** `tenuta-favorita-bianz`
- **città:** Bianzè
- **indirizzo:** Strada della Favorita, 1, 13040 Fontanetto Po VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-favorita-bianz
- **sito:** http://www.tenutafavorita.com/
- **Google Maps:** https://maps.google.com/?cid=10624818338200206637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-favorita-bianz.it.html

### 12. Agriturismo prada
- **id:** `d73c905a-f983-4bba-b81b-1f65a0486d67`
- **source:** onboarding
- **slug:** `agriturismo-prada-bianzone`
- **città:** Bianzone
- **indirizzo:** Via Prada, 21, 23030 Bianzone SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-prada-bianzone
- **sito:** http://www.agriturismopradabianzone.it/
- **Google Maps:** https://maps.google.com/?cid=13083941081730650117&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-prada-bianzone.it.html

### 13. Antico Filare
- **id:** `3819be17-ba8c-4f5d-b8da-6b21c259df6f`
- **source:** onboarding
- **slug:** `antico-filare-bianzone`
- **città:** Bianzone
- **indirizzo:** Via Gianotti, 1, 23030 Bianzone SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-filare-bianzone
- **sito:** http://www.anticofilare.it/
- **Google Maps:** https://maps.google.com/?cid=17842161750267900354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-filare-bianzone.it.html

### 14. B&B Il Grappolo Valtellina
- **id:** `767ef0f2-724a-47f7-941b-b06c30e98b52`
- **source:** onboarding
- **slug:** `b-b-il-grappolo-valtellina-bianzone`
- **città:** Bianzone
- **indirizzo:** Via Stelvio, 34, 23030 Bianzone SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-grappolo-valtellina-bianzone
- **sito:** http://www.bbilgrappolovaltellina.it/
- **Google Maps:** https://maps.google.com/?cid=4523274448704592295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-grappolo-valtellina-bianzone.it.html

### 15. Foresteria Stazzona
- **id:** `6982a54f-6923-4e60-9bc3-2e1cff87aef7`
- **source:** onboarding
- **slug:** `foresteria-stazzona-bianzone`
- **città:** Bianzone
- **indirizzo:** Via Giambonelli, 23030 Villa di Tirano SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-stazzona-bianzone
- **sito:** https://foresteriastazzona.bookpage.io/
- **Google Maps:** https://maps.google.com/?cid=14712527839678526505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-stazzona-bianzone.it.html

### 16. La Vita in Campagna
- **id:** `91930e6c-51b1-42aa-987c-48cffdcdc5c3`
- **source:** onboarding
- **slug:** `la-vita-in-campagna-bianzone`
- **città:** Bianzone
- **indirizzo:** Via Campagna, 61, 23030 Villa di Tirano SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vita-in-campagna-bianzone
- **sito:** http://www.lavitaincampagna.com/
- **Google Maps:** https://maps.google.com/?cid=6520755651067156875&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vita-in-campagna-bianzone.it.html

### 17. B&B Circuito
- **id:** `30c29bc2-fb0b-4d80-a319-a4c000b0fb63`
- **source:** onboarding
- **slug:** `b-b-circuito-besana-in-brianza`
- **città:** Biassono
- **indirizzo:** Via Roma, 21, 20853 Biassono MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-circuito-besana-in-brianza
- **sito:** http://www.bed-and-breakfast-circuito.it/
- **Google Maps:** https://maps.google.com/?cid=14414875536368193997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-circuito-besana-in-brianza.it.html

### 18. B&B dell'olmo
- **id:** `562de864-5476-43d6-86e0-05dc705b6163`
- **source:** onboarding
- **slug:** `b-b-dell-olmo-arcore`
- **città:** Biassono
- **indirizzo:** Via dell'Olmo, 55, 20853 Biassono MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dell-olmo-arcore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4089444622109334786&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dell-olmo-arcore.it.html

### 19. Ramona B&B
- **id:** `13eb773e-eb5d-4358-baf8-fdd32e25e66e`
- **source:** onboarding
- **slug:** `ramona-b-b-arcore`
- **città:** Biassono
- **indirizzo:** Via Casiraghi e Riboldi, 17, 20853 Biassono MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ramona-b-b-arcore
- **sito:** http://www.ramonabnb.it/
- **Google Maps:** https://maps.google.com/?cid=5259618756052920946&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ramona-b-b-arcore.it.html

### 20. Agriturismo Il Filare
- **id:** `2cc74714-df0c-40b4-aeb2-f50d6f98db9b`
- **source:** onboarding
- **slug:** `agriturismo-il-filare-bibbiano`
- **città:** Bibbiano
- **indirizzo:** Strada Monte Rosso, 2, 43024 Bazzano PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-filare-bibbiano
- **sito:** http://www.agriturismoilfilare.it/
- **Google Maps:** https://maps.google.com/?cid=9952355717387801647&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-filare-bibbiano.it.html

### 21. B&B - Corte Bebbi
- **id:** `460f42b0-62f6-468f-a101-976fd2471ee2`
- **source:** onboarding
- **slug:** `b-b-corte-bebbi-bibbiano`
- **città:** Bibbiano
- **indirizzo:** Via Lazzaro Spallanzani, 119 - Loc, Via Spallanzani Lazzaro, 119, 42021 Barco RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-corte-bebbi-bibbiano
- **sito:** http://www.cortebebbi.it/
- **Google Maps:** https://maps.google.com/?cid=14341968625137015869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-corte-bebbi-bibbiano.it.html

### 22. BORGODIECI Camere e Colazione
- **id:** `563a8477-8cb5-4d2d-bbff-7e61786abaa4`
- **source:** onboarding
- **slug:** `borgodieci-camere-e-colazione-bibbiano`
- **città:** Bibbiano
- **indirizzo:** Via Don Pasquino Borghi, 10, 42021 Bibbiano RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgodieci-camere-e-colazione-bibbiano
- **sito:** http://www.borgodieci.it/
- **Google Maps:** https://maps.google.com/?cid=13429441942135814021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgodieci-camere-e-colazione-bibbiano.it.html

### 23. Hotel Barabba
- **id:** `2fd5bec6-3cca-40f3-9644-d21bd9dbc41f`
- **source:** onboarding
- **slug:** `hotel-barabba-bibbiano`
- **città:** Bibbiano
- **indirizzo:** Via Filippo Turati, 29, 42020 Roncolo RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-barabba-bibbiano
- **sito:** https://turismo.comune.re.it/it/quattro-castella/ospitalita/dove-dormire/alberghi2stelle/hotel-barabba
- **Google Maps:** https://maps.google.com/?cid=11960736583043902875&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-barabba-bibbiano.it.html

### 24. Hotel Corte Business
- **id:** `26790da5-cab2-4977-87c1-251699afdfb1`
- **source:** onboarding
- **slug:** `hotel-corte-business-bibbiano`
- **città:** Bibbiano
- **indirizzo:** Via Bruno Buozzi, 7, 42025 Corte Tegge RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-corte-business-bibbiano
- **sito:** http://www.hotelcortebusiness.eu/
- **Google Maps:** https://maps.google.com/?cid=1821359283851724798&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-corte-business-bibbiano.it.html

### 25. Hotel Tricolore
- **id:** `2e49885a-5850-468c-a797-993e356b27d5`
- **source:** onboarding
- **slug:** `hotel-tricolore-bibbiano`
- **città:** Bibbiano
- **indirizzo:** Via I. Newton, 9/A, 42124 Villa Gaida RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tricolore-bibbiano
- **sito:** http://www.hoteltricolore.com/
- **Google Maps:** https://maps.google.com/?cid=11168901358904531545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tricolore-bibbiano.it.html

### 26. Albergo Ristorante Brogi di Garbuglia Mario
- **id:** `5aee8df7-6321-4f7d-92ff-f1815d8ac7fa`
- **source:** onboarding
- **slug:** `albergo-ristorante-brogi-di-garbuglia-mario-bibbiena`
- **città:** Bibbiena
- **indirizzo:** Via Selvaggia Mazzoni, 7, 52011 Bibbiena AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-brogi-di-garbuglia-mario-bibbiena
- **sito:** https://albergo-ristorante-brogi-di-garbuglia-mario.italiabella.top/
- **Google Maps:** https://maps.google.com/?cid=18100467469518319695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-brogi-di-garbuglia-mario-bibbiena.it.html

### 27. B&B I Due Portali
- **id:** `cfaccf5f-e1cf-4d72-a493-1d72949fce4d`
- **source:** onboarding
- **slug:** `b-b-i-due-portali-bibbiena`
- **città:** Bibbiena
- **indirizzo:** Via Bernardo Dovizi, 15, 52011 Bibbiena AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-due-portali-bibbiena
- **sito:** https://www.bedandbreakfastidueportali.it/
- **Google Maps:** https://maps.google.com/?cid=391058870748090607&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-due-portali-bibbiena.it.html

### 28. B&B La Casa d'Artista
- **id:** `5180d9b1-a496-4814-b6cb-e88600fa3200`
- **source:** onboarding
- **slug:** `b-b-la-casa-d-artista-bibbiena`
- **città:** Bibbiena
- **indirizzo:** Via Molino, 10, 52010 Ortignano AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-d-artista-bibbiena
- **sito:** http://bblacasadartista.com/
- **Google Maps:** https://maps.google.com/?cid=7822865822855495292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-d-artista-bibbiena.it.html

### 29. Borgo Romena
- **id:** `b7cbdf15-322e-4f8e-b3c8-059bc55b35e4`
- **source:** onboarding
- **slug:** `borgo-romena-bibbiena`
- **città:** Bibbiena
- **indirizzo:** Località Romena, 15, 52015 Pratovecchio AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-romena-bibbiena
- **sito:** http://www.borgoromena.it/
- **Google Maps:** https://maps.google.com/?cid=2961750935388426355&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-romena-bibbiena.it.html

### 30. Fattoria di Marena - Agriturismo - Family Holidays
- **id:** `01448fe5-4510-4a37-88a8-345e0cd9bbb1`
- **source:** onboarding
- **slug:** `fattoria-di-marena-agriturismo-family-holidays-bibbiena`
- **città:** Bibbiena
- **indirizzo:** loc. Fattoria di Marena, 52011 Bibbiena AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fattoria-di-marena-agriturismo-family-holidays-bibbiena
- **sito:** https://www.fattoriamarena.it/
- **Google Maps:** https://maps.google.com/?cid=13080708200419104640&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fattoria-di-marena-agriturismo-family-holidays-bibbiena.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
