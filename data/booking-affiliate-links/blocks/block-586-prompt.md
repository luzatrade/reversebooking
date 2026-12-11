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

## Batch 586 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Ristorante Ferranti
- **id:** `c484401d-f669-47f2-81cb-ffb5f1232c98`
- **source:** onboarding
- **slug:** `hotel-ristorante-ferranti-serrapetrona`
- **città:** Serrapetrona
- **indirizzo:** Via Nazionale, 60, 62020 Serrapetrona MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-ferranti-serrapetrona
- **sito:** https://www.hotelferranti.it/
- **Google Maps:** https://maps.google.com/?cid=16532206897296386887&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-ferranti-serrapetrona.it.html

### 2. E Turre Agriturismo
- **id:** `0cf50afe-f114-496d-99fd-b02eb076a1f1`
- **source:** onboarding
- **slug:** `e-turre-agriturismo-serrastretta`
- **città:** Serrastretta
- **indirizzo:** C.da Viterale, 61, 88040 Serrastretta CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/e-turre-agriturismo-serrastretta
- **sito:** http://www.eturre.it/
- **Google Maps:** https://maps.google.com/?cid=1079170658448574428&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/e-turre-agriturismo-serrastretta.it.html

### 3. La casa di Talin
- **id:** `2b7bcf3d-4cbc-4ee4-b531-c700ea594a8e`
- **source:** onboarding
- **slug:** `la-casa-di-talin-serravalle-langhe`
- **città:** Serravalle Langhe
- **indirizzo:** località baraccone, 4, 12050 Serravalle Langhe CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-talin-serravalle-langhe
- **sito:** http://lacasaditalin.it/
- **Google Maps:** https://maps.google.com/?cid=11144912774076321401&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-talin-serravalle-langhe.it.html

### 4. B&B Casa Adele
- **id:** `055c7136-e081-46c7-865e-4f4c7755061d`
- **source:** onboarding
- **slug:** `b-b-casa-adele-serravalle-scrivia`
- **città:** Serravalle Scrivia
- **indirizzo:** Via G. Brodolini, 18, 15069 Serravalle Scrivia AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-adele-serravalle-scrivia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13709859996105204829&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-adele-serravalle-scrivia.it.html

### 5. Capriccio Art Hotel
- **id:** `de16e929-8b4d-4cd9-b20e-ea4d3c6ded13`
- **source:** onboarding
- **slug:** `capriccio-art-hotel-serravalle-scrivia`
- **città:** Serravalle Scrivia
- **indirizzo:** Via Novi, 20, 15069 Serravalle Scrivia AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/capriccio-art-hotel-serravalle-scrivia
- **sito:** http://www.capriccioserravalleoutlet.com/
- **Google Maps:** https://maps.google.com/?cid=12262653257117164352&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/capriccio-art-hotel-serravalle-scrivia.it.html

### 6. Tenuta San Giorgio
- **id:** `8b53f194-429c-4b65-8819-8cf45111704c`
- **source:** onboarding
- **slug:** `tenuta-san-giorgio-serravalle-scrivia`
- **città:** Serravalle Scrivia
- **indirizzo:** SP35ter, 15069 Serravalle Scrivia AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-san-giorgio-serravalle-scrivia
- **sito:** https://tenutasangiorgioserravalle.it/
- **Google Maps:** https://maps.google.com/?cid=17858203683636351048&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-san-giorgio-serravalle-scrivia.it.html

### 7. B&b Lo scoiattolo e la noce
- **id:** `aba324fc-6fc9-40e6-93c4-380ecbf33602`
- **source:** onboarding
- **slug:** `b-b-lo-scoiattolo-e-la-noce-serravalle-sesia`
- **città:** Serravalle Sesia
- **indirizzo:** Corso G. Matteotti, 329, 13037 Serravalle Sesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lo-scoiattolo-e-la-noce-serravalle-sesia
- **sito:** http://www.loscoiattololanoce.it/
- **Google Maps:** https://maps.google.com/?cid=15579633205331353588&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lo-scoiattolo-e-la-noce-serravalle-sesia.it.html

### 8. Guest House Maiori
- **id:** `55be388e-8473-498d-974f-1b6aed2d76b8`
- **source:** onboarding
- **slug:** `guest-house-maiori-serravalle-sesia`
- **città:** Serravalle Sesia
- **indirizzo:** Corso G. Matteotti, 328, 13037 Serravalle Sesia VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-maiori-serravalle-sesia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2846894370976692923&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-maiori-serravalle-sesia.it.html

### 9. Antico Granaione B&B Residenza d'Epoca IT052026B9LCNLYMEY
- **id:** `c75a13bc-2658-4218-a8b3-50e9f63afb21`
- **source:** onboarding
- **slug:** `antico-granaione-b-b-residenza-d-epoca-it052026b-asciano`
- **città:** Serre
- **indirizzo:** Via Fratelli Rosselli, 53040 Serre di Rapolano SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-granaione-b-b-residenza-d-epoca-it052026b-asciano
- **sito:** https://www.anticogranaione.com/
- **Google Maps:** https://maps.google.com/?cid=16597976324994369981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-granaione-b-b-residenza-d-epoca-it052026b-asciano.it.html

### 10. Bed and Breakfast Casa Titty
- **id:** `b64085fb-4655-44b2-9a4f-91a2f15a49bb`
- **source:** onboarding
- **slug:** `bed-and-breakfast-casa-titty-asciano`
- **città:** Serre
- **indirizzo:** Via della Fraschetta, 22, 53040 Serre di Rapolano SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-casa-titty-asciano
- **sito:** http://www.casatitty.com/
- **Google Maps:** https://maps.google.com/?cid=11306117355269639794&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-casa-titty-asciano.it.html

### 11. Casa Agricola Scorziello
- **id:** `446bd638-8be1-4593-98bb-d5e6ed322061`
- **source:** onboarding
- **slug:** `casa-agricola-scorziello-serre`
- **città:** Serre
- **indirizzo:** S.da Statale 19 delle Calabrie, 84028 Serre SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-agricola-scorziello-serre
- **sito:** http://www.casaagricolascorziello.it/
- **Google Maps:** https://maps.google.com/?cid=13796220207944729905&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-agricola-scorziello-serre.it.html

### 12. Le Colonne Resort
- **id:** `83c1b45d-7e60-4d6b-8645-f80b5dbbe159`
- **source:** onboarding
- **slug:** `le-colonne-resort-bellino`
- **città:** Serre
- **indirizzo:** Borgata Serre, 2, 12020 Serre CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-colonne-resort-bellino
- **sito:** http://www.lecolonneresort.it/
- **Google Maps:** https://maps.google.com/?cid=10284019203449169914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-colonne-resort-bellino.it.html

### 13. Palazzo Bizzarri
- **id:** `b46f900e-e6b7-4a27-b3d0-eb4a70587729`
- **source:** onboarding
- **slug:** `palazzo-bizzarri-asciano`
- **città:** Serre
- **indirizzo:** Via Giacomo Matteotti, 5, 53040 Serre di Rapolano SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-bizzarri-asciano
- **sito:** http://www.palazzobizzarri.com/
- **Google Maps:** https://maps.google.com/?cid=4866939312591832963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-bizzarri-asciano.it.html

### 14. Relais Colle Buono
- **id:** `9632a32e-eac2-4785-90ae-d5ccb0a88f9c`
- **source:** onboarding
- **slug:** `relais-colle-buono-alvito`
- **città:** Serre
- **indirizzo:** Via Colle Buono, 2, 03041 Serre di Conca FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-colle-buono-alvito
- **sito:** http://www.collebuono.it/
- **Google Maps:** https://maps.google.com/?cid=4925959191762093909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-colle-buono-alvito.it.html

### 15. B&B Belli come il sole
- **id:** `0c12e870-9d73-4420-8b14-38374ee48200`
- **source:** onboarding
- **slug:** `b-b-belli-come-il-sole-asuni`
- **città:** Serri
- **indirizzo:** Via Roma, 2, 09063 Serri CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-belli-come-il-sole-asuni
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3357917099363297884&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-belli-come-il-sole-asuni.it.html

### 16. Belsito
- **id:** `92d5a573-4681-4292-b63f-c8c15e1b1734`
- **source:** onboarding
- **slug:** `belsito-arcinazzo-romano`
- **città:** Serrone
- **indirizzo:** Via delle Rimembranze, 03010 Serrone FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belsito-arcinazzo-romano
- **sito:** https://www.belsitoserrone.it/
- **Google Maps:** https://maps.google.com/?cid=18124764384437862265&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belsito-arcinazzo-romano.it.html

### 17. Le Fattora
- **id:** `efd98252-6ec2-492d-9823-02f597a35de7`
- **source:** onboarding
- **slug:** `le-fattora-arcinazzo-romano`
- **città:** Serrone
- **indirizzo:** Via Collepetto, 03010 Serrone FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-fattora-arcinazzo-romano
- **sito:** http://www.lefattora.com/
- **Google Maps:** https://maps.google.com/?cid=1061922615170339439&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-fattora-arcinazzo-romano.it.html

### 18. B&B FONTANA GIULIA
- **id:** `ffb30d3c-ca6d-4203-826b-8ae233b82373`
- **source:** onboarding
- **slug:** `b-b-fontana-giulia-sersale`
- **città:** Sersale
- **indirizzo:** Via della Concordia, 88054 Sersale CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-fontana-giulia-sersale
- **sito:** https://www.bbfontanagiulia.it/
- **Google Maps:** https://maps.google.com/?cid=11921819522935287168&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-fontana-giulia-sersale.it.html

### 19. Hotel San Marco da Zena'
- **id:** `f0eb1363-2c51-49cc-a92d-2de64735f7fc`
- **source:** onboarding
- **slug:** `hotel-san-marco-da-zena-servigliano`
- **città:** Servigliano
- **indirizzo:** Via Giuseppe Garibaldi, 6, 63839 Servigliano FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-marco-da-zena-servigliano
- **sito:** http://www.hotelristorantesanmarco.it/
- **Google Maps:** https://maps.google.com/?cid=15919364191068386660&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-marco-da-zena-servigliano.it.html

### 20. Hotel San Leo - Sessa Aurunca Ce
- **id:** `156766e8-c23c-42f4-ad01-6f7279ed543d`
- **source:** onboarding
- **slug:** `hotel-san-leo-sessa-aurunca-ce-sessa-aurunca`
- **città:** Sessa Aurunca
- **indirizzo:** Vico I S. Leo, 1, 81037 Sessa Aurunca CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-leo-sessa-aurunca-ce-sessa-aurunca
- **sito:** http://www.hotelsanleo.it/
- **Google Maps:** https://maps.google.com/?cid=15559536235579959748&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-leo-sessa-aurunca-ce-sessa-aurunca.it.html

### 21. LA CAVELLA | Ristorante & Country House | Sessa Aurunca
- **id:** `bb6fcc83-b2d2-4979-a504-3cb5a694e282`
- **source:** onboarding
- **slug:** `la-cavella-ristorante-country-house-sessa-aurunc-sessa-aurunca`
- **città:** Sessa Aurunca
- **indirizzo:** Via Pasquale, Via P. Tuozzi, 42, 81037 Sessa Aurunca CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cavella-ristorante-country-house-sessa-aurunc-sessa-aurunca
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2753473999842687869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cavella-ristorante-country-house-sessa-aurunc-sessa-aurunca.it.html

### 22. Agriturismo TERRA DEL BOSCO
- **id:** `d61e0f21-1d7b-4739-91e8-092584bf4d22`
- **source:** onboarding
- **slug:** `agriturismo-terra-del-bosco-sesta-godano`
- **città:** Sesta Godano
- **indirizzo:** Foce d' Agneta, Case sparse n. 22, 19020 Sesta Godano SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-terra-del-bosco-sesta-godano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14918787618672597319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-terra-del-bosco-sesta-godano.it.html

### 23. La Peschiera Sul Vara
- **id:** `0a24e3ce-5561-4fb1-8be5-f62f1a58b553`
- **source:** onboarding
- **slug:** `la-peschiera-sul-vara-sesta-godano`
- **città:** Sesta Godano
- **indirizzo:** Localita' Peschiera 14, 19020 Sesta Godano SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-peschiera-sul-vara-sesta-godano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=511642800395824111&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-peschiera-sul-vara-sesta-godano.it.html

### 24. Antiqua Camere
- **id:** `48d77c49-7642-45a0-b22d-ec1aa5582d73`
- **source:** onboarding
- **slug:** `antiqua-camere-sestino`
- **città:** Sestino
- **indirizzo:** Località S. Donato, 12, 52038 Sestino AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antiqua-camere-sestino
- **sito:** https://www.instagram.com/antiqua_camere_sestino/
- **Google Maps:** https://maps.google.com/?cid=10793534956717712022&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antiqua-camere-sestino.it.html

### 25. Albergo Ristorante Sole
- **id:** `8016c39d-da0e-48c0-968d-f4d29e2bf981`
- **source:** onboarding
- **slug:** `albergo-ristorante-sole-sesto-calende`
- **città:** Sesto Calende
- **indirizzo:** Via Ruga del Porto Vecchio, 1, 21018 Sesto Calende VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-sole-sesto-calende
- **sito:** http://www.solesesto.it/
- **Google Maps:** https://maps.google.com/?cid=15028404292876695974&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-sole-sesto-calende.it.html

### 26. Hotel Ristorante 3 Re Srl di Silvera Silvia e Raffaella & C.
- **id:** `9deba773-abf6-40ac-bdfe-ad4c1c15709e`
- **source:** onboarding
- **slug:** `hotel-ristorante-3-re-srl-di-silvera-silvia-e-ra-sesto-calende`
- **città:** Sesto Calende
- **indirizzo:** Piazza Giuseppe Garibaldi, 25, 21018 Sesto Calende VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-3-re-srl-di-silvera-silvia-e-ra-sesto-calende
- **sito:** http://www.hotel3re.it/
- **Google Maps:** https://maps.google.com/?cid=13417413363704717054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-3-re-srl-di-silvera-silvia-e-ra-sesto-calende.it.html

### 27. Fantastic Garden Hotel & Ristorante
- **id:** `3bd9b5bb-a514-4ab0-a4d9-51fb66e54207`
- **source:** onboarding
- **slug:** `fantastic-garden-hotel-ristorante-sesto-fiorentino`
- **città:** Sesto Fiorentino
- **indirizzo:** Viale XX Settembre, 200, 50019 Sesto Fiorentino FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/fantastic-garden-hotel-ristorante-sesto-fiorentino
- **sito:** https://fantastic-garden.com/
- **Google Maps:** https://maps.google.com/?cid=14542511542130816709&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/fantastic-garden-hotel-ristorante-sesto-fiorentino.it.html

### 28. Hotel Etrusco
- **id:** `f544654d-2b2b-4482-89ea-0811236ece7d`
- **source:** onboarding
- **slug:** `hotel-etrusco-sesto-fiorentino`
- **città:** Sesto Fiorentino
- **indirizzo:** Viale Pratese, 76/78, 50019 Sesto Fiorentino FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-etrusco-sesto-fiorentino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13681249161037609104&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-etrusco-sesto-fiorentino.it.html

### 29. ibis Firenze Nord Aeroporto
- **id:** `aaa7abd7-6a20-4e2e-aab0-42a4e440a827`
- **source:** onboarding
- **slug:** `ibis-firenze-nord-aeroporto-sesto-fiorentino`
- **città:** Sesto Fiorentino
- **indirizzo:** Cin: It048043a1j9xt7jsp, Via Volturno, 5, 50019 Sesto Fiorentino FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ibis-firenze-nord-aeroporto-sesto-fiorentino
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=3728&merchantid=seo-maps-IT-3728&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=9155939415292495174&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ibis-firenze-nord-aeroporto-sesto-fiorentino.it.html

### 30. Affittacamere Pone
- **id:** `ef26852b-27a8-42d4-80cd-6f23aad8bec4`
- **source:** onboarding
- **slug:** `affittacamere-pone-sesto-san-giovanni`
- **città:** Sesto San Giovanni
- **indirizzo:** Via Cadore, 54, 20099 Sesto San Giovanni MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-pone-sesto-san-giovanni
- **sito:** https://www.hotelsitaloweb.com/affittacamere-pone/
- **Google Maps:** https://maps.google.com/?cid=18282344714943685342&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-pone-sesto-san-giovanni.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
