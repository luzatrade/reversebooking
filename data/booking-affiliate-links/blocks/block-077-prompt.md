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

## Batch 077 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Casa Di Federico
- **id:** `91388b80-b402-4771-b6f6-afce09cb875c`
- **source:** onboarding
- **slug:** `la-casa-di-federico-aquara`
- **città:** Aquara
- **indirizzo:** Via Annunziata, 84020 Aquara SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-federico-aquara
- **sito:** https://ourstayexperience.eu/la-casa-di-federico-italy
- **Google Maps:** https://maps.google.com/?cid=15181695733437566257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-federico-aquara.it.html

### 2. Masusà
- **id:** `63a43574-6aef-4e95-a97b-cf9ecb267b48`
- **source:** onboarding
- **slug:** `masusa-aquara`
- **città:** Aquara
- **indirizzo:** Via S. Leonardo, snc, 84020 Aquara SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masusa-aquara
- **sito:** http://www.masusaagriturismo.com/
- **Google Maps:** https://maps.google.com/?cid=905752707025204762&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masusa-aquara.it.html

### 3. Tenuta Canale
- **id:** `57b4aeb8-3870-4572-a31a-2b5872bfaba2`
- **source:** onboarding
- **slug:** `tenuta-canale-aquara`
- **città:** Aquara
- **indirizzo:** SP44, snc, 84020 Aquara SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-canale-aquara
- **sito:** http://www.tenutacanale.it/
- **Google Maps:** https://maps.google.com/?cid=11117896806001474933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-canale-aquara.it.html

### 4. Agriturismo Borgo del Canto
- **id:** `efac0558-2882-4a7c-aeb0-c8cfc04440bc`
- **source:** onboarding
- **slug:** `agriturismo-borgo-del-canto-borghetto-d-arroscia`
- **città:** Aquila d'Arroscia
- **indirizzo:** Borgata Canto, 14, 18028 Aquila d'Arroscia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-borgo-del-canto-borghetto-d-arroscia
- **sito:** https://www.booking.com/hotel/it/borgo-del-canto-aquila-di-arroscia.it.html?label=gen173nr-10CAsocUIiYm9yZ28tZGVsLWNhbnRvLWFxdWlsYS1kaS1hcnJvc2NpYUgzWARocYgBAZgBM7gBF8gBDNgBA-gBAfgBAYgCAagCAbgCr-acxQbAAgHSAiRjMDY0MjhjOC04MDI0LTQ5MDAtOGMwYS0xNDg5Yzk0MDY5NDDYAgHgAgE&sid=6eb7cd61b5e3989fabd1170e4c0c4b4a&dist=0&group_adults=2&group_children=0&keep_landing=1&no_rooms=1&sb_price_type=total&type=total&
- **Google Maps:** https://maps.google.com/?cid=5205118328700978764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-borgo-del-canto-borghetto-d-arroscia.it.html

### 5. Agriturismo Le Merline
- **id:** `66b72393-4b57-4213-906d-c9915e7d2abc`
- **source:** onboarding
- **slug:** `agriturismo-le-merline-aquila-d-arroscia`
- **città:** Aquila d'Arroscia
- **indirizzo:** Via Costa de Ferrari, 3, 17032 Chiesa SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-merline-aquila-d-arroscia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15401358474093276000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-merline-aquila-d-arroscia.it.html

### 6. Al Vecchio Civico 1 | r o o m s
- **id:** `9d4e91df-e4b2-4675-a409-10e23cf3a613`
- **source:** onboarding
- **slug:** `al-vecchio-civico-1-r-o-o-m-s-aquila-d-arroscia`
- **città:** Aquila d'Arroscia
- **indirizzo:** SP13, 1, 17020 Bossaneto SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-vecchio-civico-1-r-o-o-m-s-aquila-d-arroscia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14728575516876461465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-vecchio-civico-1-r-o-o-m-s-aquila-d-arroscia.it.html

### 7. Albergo Al Sole
- **id:** `c17e77c8-2dc7-4b66-8d0a-1a539a66bc65`
- **source:** onboarding
- **slug:** `albergo-al-sole-alto`
- **città:** Aquila d'Arroscia
- **indirizzo:** Borgo Salino, 4, 18028 Aquila d'Arroscia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-al-sole-alto
- **sito:** http://www.albergoalsole.it/
- **Google Maps:** https://maps.google.com/?cid=2536559583651499499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-al-sole-alto.it.html

### 8. Albergo Ristorante Aquila
- **id:** `b32cc05f-42be-4632-88ea-fae4f9267e55`
- **source:** onboarding
- **slug:** `albergo-ristorante-aquila-aquila-d-arroscia`
- **città:** Aquila d'Arroscia
- **indirizzo:** Borgata Canto, 8, 18028 Aquila di Arroscia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-aquila-aquila-d-arroscia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17375585470760455674&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-aquila-aquila-d-arroscia.it.html

### 9. Ca' di Vissai
- **id:** `5442b2f9-a5c3-43b4-9285-ec114fe6b1e2`
- **source:** onboarding
- **slug:** `ca-di-vissai-aquila-d-arroscia`
- **città:** Aquila d'Arroscia
- **indirizzo:** 17032 Menosio SV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-di-vissai-aquila-d-arroscia
- **sito:** https://bed--brekfast-ca-di-vissai.italiabella.top/
- **Google Maps:** https://maps.google.com/?cid=4028368019675980442&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-di-vissai-aquila-d-arroscia.it.html

### 10. Il Calderone
- **id:** `38bcebc3-9d43-41d0-93eb-8292d730f23e`
- **source:** onboarding
- **slug:** `il-calderone-aquila-d-arroscia`
- **città:** Aquila d'Arroscia
- **indirizzo:** Via Villa 30, 18020 Ubaga IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-calderone-aquila-d-arroscia
- **sito:** http://ilcalderone.it/
- **Google Maps:** https://maps.google.com/?cid=15408371314581086821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-calderone-aquila-d-arroscia.it.html

### 11. La Guardia B&B
- **id:** `0766b964-7f67-4fd7-8cf6-c36d4d6e399c`
- **source:** onboarding
- **slug:** `la-guardia-b-b-aquila-d-arroscia`
- **città:** Aquila d'Arroscia
- **indirizzo:** case Soprani, 1, 12078 Prale CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-guardia-b-b-aquila-d-arroscia
- **sito:** http://www.laguardia-ormea.eu/
- **Google Maps:** https://maps.google.com/?cid=4240597178522528280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-guardia-b-b-aquila-d-arroscia.it.html

### 12. Albergo ristorante Ragno D'oro
- **id:** `a15a7555-1031-4912-8a78-4efdc4e50a50`
- **source:** onboarding
- **slug:** `albergo-ristorante-ragno-d-oro-aquileia`
- **città:** Aquileia
- **indirizzo:** SS 14 Trieste /venezia, 33059 Villa Vicentina UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-ragno-d-oro-aquileia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7884814089753632247&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-ragno-d-oro-aquileia.it.html

### 13. Alla Basilica
- **id:** `15c9a841-7290-4ce0-8d18-60519f8d96fb`
- **source:** onboarding
- **slug:** `alla-basilica-aquileia`
- **città:** Aquileia
- **indirizzo:** Viale Stazione, 2, 33051 Aquileia UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-basilica-aquileia
- **sito:** https://www.hotelitaliaweb.com/alla-basilica/
- **Google Maps:** https://maps.google.com/?cid=16589340686647692349&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-basilica-aquileia.it.html

### 14. Casa Delneri Boutique Hotel Adults Only
- **id:** `cd49dbd6-2eeb-4d37-8b21-a67cb806a430`
- **source:** onboarding
- **slug:** `casa-delneri-boutique-hotel-adults-only-aquileia`
- **città:** Aquileia
- **indirizzo:** Via XXIV Maggio, 18, Via XXIV Maggio, 16, 33051 Aquileia UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-delneri-boutique-hotel-adults-only-aquileia
- **sito:** http://www.casadelneri.it/
- **Google Maps:** https://maps.google.com/?cid=18100997410833723017&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-delneri-boutique-hotel-adults-only-aquileia.it.html

### 15. Hotel Patriarchi
- **id:** `06612005-59a2-4545-8e7a-ab76d4858869`
- **source:** onboarding
- **slug:** `hotel-patriarchi-aquileia`
- **città:** Aquileia
- **indirizzo:** Via Giulia Augusta, 12, 33051 Aquileia UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-patriarchi-aquileia
- **sito:** https://visitaquileia.com/it/hotel-patriarchi
- **Google Maps:** https://maps.google.com/?cid=6922913590202551423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-patriarchi-aquileia.it.html

### 16. Agriturismo Il Riccio
- **id:** `02cba6f9-3f5e-465a-8a92-4595d7cebc72`
- **source:** onboarding
- **slug:** `agriturismo-il-riccio-aquilonia`
- **città:** Aquilonia
- **indirizzo:** SP167, 85028 Rionero In Vulture PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-riccio-aquilonia
- **sito:** http://www.agriturismoilriccio.it/
- **Google Maps:** https://maps.google.com/?cid=2232163967776282677&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-riccio-aquilonia.it.html

### 17. B&B Monte Vulture
- **id:** `b18d705a-2739-4e2e-bf92-d799bd5d0788`
- **source:** onboarding
- **slug:** `b-b-monte-vulture-aquilonia`
- **città:** Aquilonia
- **indirizzo:** Via Marconi, 1, 85028 Rionero In Vulture PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-monte-vulture-aquilonia
- **sito:** http://www.bbmontevulture.it/
- **Google Maps:** https://maps.google.com/?cid=1168832576886296405&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-monte-vulture-aquilonia.it.html

### 18. B&B Via Roma 205
- **id:** `ec140f20-85d1-477c-a5b6-756f12c6bd3c`
- **source:** onboarding
- **slug:** `b-b-via-roma-205-aquilonia`
- **città:** Aquilonia
- **indirizzo:** Via Roma, 205, 85028 Rionero In Vulture PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-via-roma-205-aquilonia
- **sito:** https://bb-via-roma-205.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=11098239066354921850&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-via-roma-205-aquilonia.it.html

### 19. BeB L'altra casa 1933
- **id:** `e8118a62-b491-4e92-84b1-7f1d7721f5ae`
- **source:** onboarding
- **slug:** `beb-l-altra-casa-1933-aquilonia`
- **città:** Aquilonia
- **indirizzo:** Vico III Pisacani, 85028 Rionero in Vulture PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-l-altra-casa-1933-aquilonia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10866075578348243002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-l-altra-casa-1933-aquilonia.it.html

### 20. Hotel La Pergola di Spadola Maddalena
- **id:** `9e426071-026f-4e0e-a30a-895d98b04c0d`
- **source:** onboarding
- **slug:** `hotel-la-pergola-di-spadola-maddalena-aquilonia`
- **città:** Aquilonia
- **indirizzo:** Via Luigi la Vista, 37, 85028 Rionero in Vulture PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-pergola-di-spadola-maddalena-aquilonia
- **sito:** https://hotelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=11816791488927804171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-pergola-di-spadola-maddalena-aquilonia.it.html

### 21. Hotel Ristorante San Marco
- **id:** `584aba2e-fdf4-4790-adff-b1bab20a005d`
- **source:** onboarding
- **slug:** `hotel-ristorante-san-marco-aquilonia`
- **città:** Aquilonia
- **indirizzo:** Largo Fiera, 16, 85028 Rionero In Vulture PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-san-marco-aquilonia
- **sito:** http://www.hotelsanmarcorionero.it/
- **Google Maps:** https://maps.google.com/?cid=8169235473325559487&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-san-marco-aquilonia.it.html

### 22. Vulcano Monticchio
- **id:** `11f464c4-ff9d-41de-9ac0-f5a58a1c72b7`
- **source:** onboarding
- **slug:** `vulcano-monticchio-aquilonia`
- **città:** Aquilonia
- **indirizzo:** contrada piano delle nocelle, 85028 Monticchio Bagni PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vulcano-monticchio-aquilonia
- **sito:** https://www.vulcanomonticchio.it/
- **Google Maps:** https://maps.google.com/?cid=9006553638180846726&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vulcano-monticchio-aquilonia.it.html

### 23. Agriturismo Le Ravicelle
- **id:** `20565335-cf09-4718-bbe1-bec62365ef3b`
- **source:** onboarding
- **slug:** `agriturismo-le-ravicelle-aquino`
- **città:** Aquino
- **indirizzo:** Via Ravicelle, 1, 03031 Aquino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-ravicelle-aquino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17759867484576323219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-ravicelle-aquino.it.html

### 24. Antico Casale Spezia·Pelagalli
- **id:** `5ac6bf6c-034e-45aa-a022-ec38b585fc19`
- **source:** onboarding
- **slug:** `antico-casale-spezia-pelagalli-aquino`
- **città:** Aquino
- **indirizzo:** via Canapine Inf. 55 bis, 03031 Aquino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-casale-spezia-pelagalli-aquino
- **sito:** http://www.anticocasalepelagalli.com/
- **Google Maps:** https://maps.google.com/?cid=6027812034030917626&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-casale-spezia-pelagalli-aquino.it.html

### 25. Armonia B&B
- **id:** `31fa43f8-52a7-4f4c-b865-dc292a6eec7a`
- **source:** onboarding
- **slug:** `armonia-b-b-aquino`
- **città:** Aquino
- **indirizzo:** Via Rinaldo D'Aquino, 13, 03031 Aquino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/armonia-b-b-aquino
- **sito:** https://lglasheva.wixsite.com/armonia
- **Google Maps:** https://maps.google.com/?cid=7642041763479001562&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/armonia-b-b-aquino.it.html

### 26. Azienda Agrituristica La Vecchia Quercia
- **id:** `a8875e6c-9182-4161-bf07-7acb5585805b`
- **source:** onboarding
- **slug:** `azienda-agrituristica-la-vecchia-quercia-aquino`
- **città:** Aquino
- **indirizzo:** Via Filetti Superiore, 70, 03031 Aquino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-la-vecchia-quercia-aquino
- **sito:** https://www.tuttocassino.com/agriturismo-la-vecchia-quercia/
- **Google Maps:** https://maps.google.com/?cid=17521347567873610861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-la-vecchia-quercia-aquino.it.html

### 27. B&b A Casa di Lucia
- **id:** `4beeff7e-9215-4821-a1ed-6bd88b22b647`
- **source:** onboarding
- **slug:** `b-b-a-casa-di-lucia-aquino`
- **città:** Aquino
- **indirizzo:** Via Vallicella, 63, 03030 Piedimonte San Germano Alta FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-di-lucia-aquino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13987745058333345003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-di-lucia-aquino.it.html

### 28. B&B Aquino in Terrazza
- **id:** `9baa6bbe-be50-47dc-808f-7f32bad9eee3`
- **source:** onboarding
- **slug:** `b-b-aquino-in-terrazza-aquino`
- **città:** Aquino
- **indirizzo:** Piazza Municipio, 9, 03031 Aquino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-aquino-in-terrazza-aquino
- **sito:** http://www.aquinointerrazza.com/
- **Google Maps:** https://maps.google.com/?cid=11069858774611177044&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-aquino-in-terrazza-aquino.it.html

### 29. B&B La Staffa
- **id:** `702e3990-04ae-4fd4-a2ef-2b09a0b9449d`
- **source:** onboarding
- **slug:** `b-b-la-staffa-aquino`
- **città:** Aquino
- **indirizzo:** Via San Pietro Vetere, 15, 03031 Aquino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-staffa-aquino
- **sito:** https://bandblastaffa.top/
- **Google Maps:** https://maps.google.com/?cid=11251696609403688973&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-staffa-aquino.it.html

### 30. San Tommaso
- **id:** `5e72a309-7ab0-48eb-b440-43bacac2474a`
- **source:** onboarding
- **slug:** `san-tommaso-aquino`
- **città:** Aquino
- **indirizzo:** Via Giovenale, 90, 03031 Aquino FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-tommaso-aquino
- **sito:** http://albergosantommaso.com.es/
- **Google Maps:** https://maps.google.com/?cid=16326526992817175863&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-tommaso-aquino.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
