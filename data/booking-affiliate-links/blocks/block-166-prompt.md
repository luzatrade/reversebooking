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

## Batch 166 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. L'angolo nascosto
- **id:** `cb97bdbc-059d-4b50-8b67-2cdc7e139148`
- **source:** onboarding
- **slug:** `l-angolo-nascosto-bettola`
- **città:** Bettola
- **indirizzo:** V. Rallio, 189, 29029 Rallio PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-angolo-nascosto-bettola
- **sito:** https://langolo-nascosto.hotelsinitaly.top/
- **Google Maps:** https://maps.google.com/?cid=14267491163501077945&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-angolo-nascosto-bettola.it.html

### 2. Nuova Pensione San Giuseppe
- **id:** `b2cc3e03-5f28-4947-8ca2-ec3f55c0b986`
- **source:** onboarding
- **slug:** `nuova-pensione-san-giuseppe-bettola`
- **città:** Bettola
- **indirizzo:** Via del Pozzone, 3, 29019 San Damiano PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nuova-pensione-san-giuseppe-bettola
- **sito:** http://www.npsg.it/
- **Google Maps:** https://maps.google.com/?cid=7844892564715312351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nuova-pensione-san-giuseppe-bettola.it.html

### 3. Nuovo Agriturismo Villa Enrichetta
- **id:** `bdee2612-7c0d-463c-acff-13a4845685d3`
- **source:** onboarding
- **slug:** `nuovo-agriturismo-villa-enrichetta-bettola`
- **città:** Bettola
- **indirizzo:** Località Villa Enrichetta, 1, 29021 Bettola PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nuovo-agriturismo-villa-enrichetta-bettola
- **sito:** https://www.instagram.com/agrivillaenrichetta?igsh=OTV5dzRsajdpOTl0&utm_source=qr
- **Google Maps:** https://maps.google.com/?cid=11821864962203159406&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nuovo-agriturismo-villa-enrichetta-bettola.it.html

### 4. Veleia Locanda
- **id:** `cad7f7dd-761b-4be9-bd87-bb2a461b0c8c`
- **source:** onboarding
- **slug:** `veleia-locanda-bettola`
- **città:** Bettola
- **indirizzo:** SP14, 29018 Magnani PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/veleia-locanda-bettola
- **sito:** http://veleiaromana.it/
- **Google Maps:** https://maps.google.com/?cid=2341671699222386861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/veleia-locanda-bettola.it.html

### 5. agriturismo la macina di bettona
- **id:** `99fc42fe-75db-4189-a98f-f7b8ee5dbb38`
- **source:** onboarding
- **slug:** `agriturismo-la-macina-di-bettona-bettona`
- **città:** Bettona
- **indirizzo:** Via Corta, 06084 Passaggio PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-macina-di-bettona-bettona
- **sito:** http://www.lamacinadibettona.it/
- **Google Maps:** https://maps.google.com/?cid=11750138400519931262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-macina-di-bettona-bettona.it.html

### 6. Agriturismo Residenza Il Girasole
- **id:** `c39b92fc-ba3a-40ae-96b0-24b563d8ac50`
- **source:** onboarding
- **slug:** `agriturismo-residenza-il-girasole-bettona`
- **città:** Bettona
- **indirizzo:** Via Perugia, 100, 06084 Bettona PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-residenza-il-girasole-bettona
- **sito:** http://www.residenzailgirasole.com/
- **Google Maps:** https://maps.google.com/?cid=1535505354869488823&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-residenza-il-girasole-bettona.it.html

### 7. Agriturismo Umbrian Sunrise
- **id:** `97a66725-3efc-4d81-a6b9-820a2d3523fe`
- **source:** onboarding
- **slug:** `agriturismo-umbrian-sunrise-bettona`
- **città:** Bettona
- **indirizzo:** Strada Provinciale 412 Loc, 06033 Collemancio PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-umbrian-sunrise-bettona
- **sito:** http://www.umbriansunrise.com/
- **Google Maps:** https://maps.google.com/?cid=16340205154519189592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-umbrian-sunrise-bettona.it.html

### 8. B&B River Melody Umbria
- **id:** `fd854f6e-2e4d-450e-854e-6a990d89e020`
- **source:** onboarding
- **slug:** `b-b-river-melody-umbria-bettona`
- **città:** Bettona
- **indirizzo:** Via Col di Mezzo, 47, 06084 Bettona PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-river-melody-umbria-bettona
- **sito:** http://www.rivermelody.com/
- **Google Maps:** https://maps.google.com/?cid=12076477394816773713&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-river-melody-umbria-bettona.it.html

### 9. Borgo Sant'Anna
- **id:** `59637eb6-ed1b-43bf-82e2-79987d6616c9`
- **source:** onboarding
- **slug:** `borgo-sant-anna-bettona`
- **città:** Bettona
- **indirizzo:** Via Sant'Anna, 17, 06084 Passaggio PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-sant-anna-bettona
- **sito:** https://www.borgo-santanna.it/
- **Google Maps:** https://maps.google.com/?cid=15449300338281668057&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-sant-anna-bettona.it.html

### 10. Country House Il Sambro
- **id:** `0095ee35-fe36-4510-9c03-66ec2663dafe`
- **source:** onboarding
- **slug:** `country-house-il-sambro-bettona`
- **città:** Bettona
- **indirizzo:** Via Molinella, 19, 06084 Passaggio PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-il-sambro-bettona
- **sito:** http://www.ilsambro.it/
- **Google Maps:** https://maps.google.com/?cid=9047218859093896487&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-il-sambro-bettona.it.html

### 11. Il Poggio degli Olivi
- **id:** `e2f69edb-e184-4c77-9b00-61f1bb37c0f6`
- **source:** onboarding
- **slug:** `il-poggio-degli-olivi-bettona`
- **città:** Bettona
- **indirizzo:** Via Montebalacca, 06080 Passaggio PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-poggio-degli-olivi-bettona
- **sito:** https://www.poggiodegliolivi.com/
- **Google Maps:** https://maps.google.com/?cid=8375073265135623230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-poggio-degli-olivi-bettona.it.html

### 12. La Pila - Il Santuario dell'essere
- **id:** `c81f4881-be8f-4a08-bfe7-790f4654e166`
- **source:** onboarding
- **slug:** `la-pila-il-santuario-dell-essere-bettona`
- **città:** Bettona
- **indirizzo:** Via Cinque Cerri, 06084 Bettona PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pila-il-santuario-dell-essere-bettona
- **sito:** https://la-pila-il-santuario-dellessere.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=18046396321838932647&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pila-il-santuario-dell-essere-bettona.it.html

### 13. MAME'
- **id:** `e0859a14-def4-47fa-826b-6e49515c2a41`
- **source:** onboarding
- **slug:** `mame-bettona`
- **città:** Bettona
- **indirizzo:** Via S. Bernardino, 46, 06084 Bettona PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mame-bettona
- **sito:** http://bettona.com.es/
- **Google Maps:** https://maps.google.com/?cid=18428281834964177179&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mame-bettona.it.html

### 14. Palazzo Fiumi-LaPlaca
- **id:** `8ac87b1f-4a89-49b7-9191-a677f884c449`
- **source:** onboarding
- **slug:** `palazzo-fiumi-laplaca-bettona`
- **città:** Bettona
- **indirizzo:** Piazza Preziotti, 4, 06084 Bettona PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-fiumi-laplaca-bettona
- **sito:** http://www.aweekinumbria.com/
- **Google Maps:** https://maps.google.com/?cid=18445008171092446374&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-fiumi-laplaca-bettona.it.html

### 15. Relais La Corte di Bettona
- **id:** `48f843ce-13c5-4edc-a64e-328909983714`
- **source:** onboarding
- **slug:** `relais-la-corte-di-bettona-bettona`
- **città:** Bettona
- **indirizzo:** Via Santa Caterina, 2, 06084 Bettona PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-la-corte-di-bettona-bettona
- **sito:** http://www.relaisbettona.com/
- **Google Maps:** https://maps.google.com/?cid=15019021851436209741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-la-corte-di-bettona-bettona.it.html

### 16. Società Agricola F.lli Angelucci S.r.l.
- **id:** `6923676a-0fd0-4e79-bffb-df5f8c199b29`
- **source:** onboarding
- **slug:** `societa-agricola-f-lli-angelucci-s-r-l-bettona`
- **città:** Bettona
- **indirizzo:** Vocabolo S. Nicola, 69, 06033 Collemancio PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/societa-agricola-f-lli-angelucci-s-r-l-bettona
- **sito:** http://www.agricolaangelucci.it/
- **Google Maps:** https://maps.google.com/?cid=4790492680927611954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/societa-agricola-f-lli-angelucci-s-r-l-bettona.it.html

### 17. Villa Paolotti
- **id:** `dab2f63f-3dd9-4556-859e-64ec4532c7b6`
- **source:** onboarding
- **slug:** `villa-paolotti-bettona`
- **città:** Bettona
- **indirizzo:** Piazza Umberto Balducci, 1, 06084 Bettona PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-paolotti-bettona
- **sito:** https://thetravelinspect.com/villa-paolotti-bettona-perugia-italy
- **Google Maps:** https://maps.google.com/?cid=2034358563668749986&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-paolotti-bettona.it.html

### 18. A casa di Lara
- **id:** `ccc531b9-514c-4280-8519-cc8b9593015d`
- **source:** onboarding
- **slug:** `a-casa-di-lara-beura-cardezza`
- **città:** Beura-Cardezza
- **indirizzo:** Via Domodossola, 10, 28851 Beura-cardezza VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-casa-di-lara-beura-cardezza
- **sito:** https://stayedhotels.com/a-casa-di-lara-italy
- **Google Maps:** https://maps.google.com/?cid=18102299616118851564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-casa-di-lara-beura-cardezza.it.html

### 19. AGRITURISMO ETICO LE GRAZIE
- **id:** `dbc056b8-957f-4a63-8f66-f81de9524309`
- **source:** onboarding
- **slug:** `agriturismo-etico-le-grazie-bevagna`
- **città:** Bevagna
- **indirizzo:** Via Madonna delle Grazie, 20, 06031 Bevagna PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-etico-le-grazie-bevagna
- **sito:** https://agriturismoeticolegrazie.net/
- **Google Maps:** https://maps.google.com/?cid=3517856940440415688&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-etico-le-grazie-bevagna.it.html

### 20. Agriturismo Il Poggio Dei Pettirossi
- **id:** `17e5908a-cae3-4c89-b515-039e4a3b4b38`
- **source:** onboarding
- **slug:** `agriturismo-il-poggio-dei-pettirossi-bevagna`
- **città:** Bevagna
- **indirizzo:** Via del Poggio, 1, 06031 Bevagna PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-poggio-dei-pettirossi-bevagna
- **sito:** https://www.ilpoggiodeipettirossi.it/
- **Google Maps:** https://maps.google.com/?cid=18080091382017655779&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-poggio-dei-pettirossi-bevagna.it.html

### 21. B&B Antignano
- **id:** `1ef7e241-12e8-41cf-b199-4babf3cfd627`
- **source:** onboarding
- **slug:** `b-b-antignano-bevagna`
- **città:** Bevagna
- **indirizzo:** 06031 Bevagna PG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antignano-bevagna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9179905479551052345&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antignano-bevagna.it.html

### 22. B&B Casa Anna Bevagna Umbria
- **id:** `bc6357e3-cd1b-427a-a242-0dbfc119baa1`
- **source:** onboarding
- **slug:** `b-b-casa-anna-bevagna-umbria-bevagna`
- **città:** Bevagna
- **indirizzo:** Piazza dell'Asilo, 8, 06031 Bevagna PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-anna-bevagna-umbria-bevagna
- **sito:** https://www.bbcasaannabevagna.it/
- **Google Maps:** https://maps.google.com/?cid=9670152836033975367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-anna-bevagna-umbria-bevagna.it.html

### 23. B&B Dell'Annunziata
- **id:** `b3c305e3-b9bc-42cd-af2c-a4b2077fac64`
- **source:** onboarding
- **slug:** `b-b-dell-annunziata-bevagna`
- **città:** Bevagna
- **indirizzo:** Via Santissima Annunziata, 8, 06031 Bevagna PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dell-annunziata-bevagna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14047980733788545744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dell-annunziata-bevagna.it.html

### 24. B&B Guesthouse al Dragone
- **id:** `0aed1ca2-ce06-42cb-8382-47a448386e69`
- **source:** onboarding
- **slug:** `b-b-guesthouse-al-dragone-bevagna`
- **città:** Bevagna
- **indirizzo:** Via delle Terme Romane, 12, 06031 Bevagna PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-guesthouse-al-dragone-bevagna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17443622580611237842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-guesthouse-al-dragone-bevagna.it.html

### 25. B&B Marinucci's House - Le stanze del Canonico
- **id:** `e1e541fc-00db-441f-81df-c3bb6f50d6b2`
- **source:** onboarding
- **slug:** `b-b-marinucci-s-house-le-stanze-del-canonico-bevagna`
- **città:** Bevagna
- **indirizzo:** Via S. Francesco, 9, 06031 Bevagna PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-marinucci-s-house-le-stanze-del-canonico-bevagna
- **sito:** https://vilait.cyou/marinucci-stanze-del-n2tmek
- **Google Maps:** https://maps.google.com/?cid=2135685202952861935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-marinucci-s-house-le-stanze-del-canonico-bevagna.it.html

### 26. B&B Porta Perugina
- **id:** `23b18cb3-c847-48cf-9441-2a552cb89217`
- **source:** onboarding
- **slug:** `b-b-porta-perugina-bevagna`
- **città:** Bevagna
- **indirizzo:** Piazza Giuseppe Garibaldi, 4, 06031 Bevagna PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-porta-perugina-bevagna
- **sito:** http://www.bbportaperugina.it/
- **Google Maps:** https://maps.google.com/?cid=6604388397587356821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-porta-perugina-bevagna.it.html

### 27. Casa di nonna
- **id:** `0eeb9fec-9bbf-473e-8604-807cf00bb853`
- **source:** onboarding
- **slug:** `casa-di-nonna-bevagna`
- **città:** Bevagna
- **indirizzo:** Via dei Forni, 3, 06031 Bevagna PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-nonna-bevagna
- **sito:** http://bevagna.com.es/
- **Google Maps:** https://maps.google.com/?cid=17607574713849243372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-nonna-bevagna.it.html

### 28. Casa Vacanze "Il Clitunno"
- **id:** `875bee12-85e5-4c02-84de-79bc6981c0c0`
- **source:** onboarding
- **slug:** `casa-vacanze-il-clitunno-bevagna`
- **città:** Bevagna
- **indirizzo:** Via Clitunno, 10, 06031 Bevagna PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-il-clitunno-bevagna
- **sito:** http://www.ilclitunno.eu/
- **Google Maps:** https://maps.google.com/?cid=15418371287126038648&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-il-clitunno-bevagna.it.html

### 29. Hotel Ristorante El Rancho
- **id:** `2625b260-7549-4528-9cce-264ea107070e`
- **source:** onboarding
- **slug:** `hotel-ristorante-el-rancho-bevagna`
- **città:** Bevagna
- **indirizzo:** Via Flaminia, 55, 06031 Bevagna PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-el-rancho-bevagna
- **sito:** http://www.elrancho.it/
- **Google Maps:** https://maps.google.com/?cid=7591819773204514505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-el-rancho-bevagna.it.html

### 30. La Casetta affittacamere
- **id:** `2e45d523-b113-43fe-af17-11a572c7d2e2`
- **source:** onboarding
- **slug:** `la-casetta-affittacamere-bevagna`
- **città:** Bevagna
- **indirizzo:** Via Onofri, 5, 06031 Bevagna PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casetta-affittacamere-bevagna
- **sito:** https://www.booking.com/hotel/it/la-casetta-affittacamere.it.html
- **Google Maps:** https://maps.google.com/?cid=12584961003439050925&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casetta-affittacamere-bevagna.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
