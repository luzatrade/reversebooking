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

## Batch 616 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Elipa
- **id:** `c27ac41f-0ce0-432c-865a-c679a685f365`
- **source:** onboarding
- **slug:** `elipa-trabia`
- **città:** Trabia
- **indirizzo:** Via Alloro, 1, 90019 Trabia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/elipa-trabia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16155976610570911032&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/elipa-trabia.it.html

### 2. Hotel Tonnara Trabia
- **id:** `876df021-819e-4997-8ac8-a2aae04a533c`
- **source:** onboarding
- **slug:** `hotel-tonnara-trabia-trabia`
- **città:** Trabia
- **indirizzo:** Largo Tonnara, SS 113 Settentrionale Sicula, 90019 Trabia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tonnara-trabia-trabia
- **sito:** http://www.hoteltonnara.it/
- **Google Maps:** https://maps.google.com/?cid=469805618715674192&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tonnara-trabia-trabia.it.html

### 3. La Cycas
- **id:** `ef4faf17-f821-4bd3-9e83-7a2f8d93246a`
- **source:** onboarding
- **slug:** `la-cycas-trabia`
- **città:** Trabia
- **indirizzo:** Via Sardegna, 10, 90019 Trabia PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cycas-trabia
- **sito:** http://trabia.com.es/
- **Google Maps:** https://maps.google.com/?cid=2509308121940853222&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cycas-trabia.it.html

### 4. La locanda
- **id:** `e83614a4-cad9-4c4c-b8a2-18ee141e8ec1`
- **source:** onboarding
- **slug:** `la-locanda-tradate`
- **città:** Tradate
- **indirizzo:** Via Alessandro Volta, 21049 Tradate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-tradate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11955431744360142870&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-tradate.it.html

### 5. Ristorante Tradate con Alloggio
- **id:** `4edd4bfa-2313-4e06-b041-8180c1e7d482`
- **source:** onboarding
- **slug:** `ristorante-tradate-con-alloggio-tradate`
- **città:** Tradate
- **indirizzo:** Via Alessandro Volta, 20, 21049 Tradate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-tradate-con-alloggio-tradate
- **sito:** https://ristorantetradate1921.it/
- **Google Maps:** https://maps.google.com/?cid=7868155403557610770&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-tradate-con-alloggio-tradate.it.html

### 6. Albergo Riviera
- **id:** `479572fe-534a-4131-bfb1-47b63f5abae8`
- **source:** onboarding
- **slug:** `albergo-riviera-trani`
- **città:** Trani
- **indirizzo:** Via Galileo Galilei, 6, 76125 Trani BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-riviera-trani
- **sito:** http://www.hotelrivieratrani.it/
- **Google Maps:** https://maps.google.com/?cid=13940377743356931039&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-riviera-trani.it.html

### 7. B&B Levante
- **id:** `6368e5b4-06e8-4041-985d-be7e5e77d801`
- **source:** onboarding
- **slug:** `b-b-levante-trani`
- **città:** Trani
- **indirizzo:** Via Genova, 3, 76125 Trani BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-levante-trani
- **sito:** http://www.beblevante.com/
- **Google Maps:** https://maps.google.com/?cid=7620775133050868907&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-levante-trani.it.html

### 8. Bellatmosfera
- **id:** `af060225-dc86-4133-813c-d836a3586fb8`
- **source:** onboarding
- **slug:** `bellatmosfera-trani`
- **città:** Trani
- **indirizzo:** Via martiri di Palermo, 3, 76125 Trani BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bellatmosfera-trani
- **sito:** http://www.bellatmosferatrani.it/
- **Google Maps:** https://maps.google.com/?cid=14238132529791579584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bellatmosfera-trani.it.html

### 9. Torrelama Room & Breakfast
- **id:** `e4e51e17-eafd-46c7-9ec2-0ddac4b0fa6f`
- **source:** onboarding
- **slug:** `torrelama-room-breakfast-trani`
- **città:** Trani
- **indirizzo:** Str. Adriatica, 115, 76125 Trani BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/torrelama-room-breakfast-trani
- **sito:** http://www.torrelama.it/
- **Google Maps:** https://maps.google.com/?cid=7282718213425267024&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/torrelama-room-breakfast-trani.it.html

### 10. TERRA BUONA Rooms & Lounge Bar
- **id:** `61c44d00-7c1e-4589-a2ec-ad91934d041c`
- **source:** onboarding
- **slug:** `terra-buona-rooms-lounge-bar-traona`
- **città:** Traona
- **indirizzo:** Piazza Caduti, 4, 23019 Traona SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terra-buona-rooms-lounge-bar-traona
- **sito:** https://terrabuonatraona.beddy.io/?lang=it
- **Google Maps:** https://maps.google.com/?cid=3404547153471080215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terra-buona-rooms-lounge-bar-traona.it.html

### 11. Albergo Maccotta
- **id:** `3aa618ee-1ec0-4eff-8ad7-fbfe002cfeac`
- **source:** onboarding
- **slug:** `albergo-maccotta-trapani`
- **città:** Trapani
- **indirizzo:** Via Argentieri, 4, 91100 Trapani TP, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-maccotta-trapani
- **sito:** https://www.albergomaccotta.it/
- **Google Maps:** https://maps.google.com/?cid=11634290143703942641&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-maccotta-trapani.it.html

### 12. Albergo Room of Andrea - Palazzo Platamone
- **id:** `cda98dab-9404-484a-88f4-1e978a5a1e22`
- **source:** onboarding
- **slug:** `albergo-room-of-andrea-palazzo-platamone-trapani`
- **città:** Trapani
- **indirizzo:** Viale Regina Margherita, 31, 91100 Trapani TP, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-room-of-andrea-palazzo-platamone-trapani
- **sito:** https://www.roomofandrea.it/
- **Google Maps:** https://maps.google.com/?cid=1954717073357636317&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-room-of-andrea-palazzo-platamone-trapani.it.html

### 13. Albergo Russo
- **id:** `0a7396ee-314a-42e8-ba77-9b088d2c5644`
- **source:** onboarding
- **slug:** `albergo-russo-trapani`
- **città:** Trapani
- **indirizzo:** Via Tintori, 4, 91100 Trapani TP, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-russo-trapani
- **sito:** http://www.albergorusso.it/
- **Google Maps:** https://maps.google.com/?cid=751081743203573985&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-russo-trapani.it.html

### 14. Albergo Tiziano
- **id:** `7ecc731c-6084-4552-944c-1e2a8ebf4972`
- **source:** onboarding
- **slug:** `albergo-tiziano-trapani`
- **città:** Trapani
- **indirizzo:** Via Giuseppe Rubino, 4, 91100 Trapani TP, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-tiziano-trapani
- **sito:** http://hoteltizianotrapani.it/
- **Google Maps:** https://maps.google.com/?cid=14072101923413868964&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-tiziano-trapani.it.html

### 15. Albergo Vittoria
- **id:** `8d3c062f-58f9-406b-bd2a-71c7b802203b`
- **source:** onboarding
- **slug:** `albergo-vittoria-trapani`
- **città:** Trapani
- **indirizzo:** Via Francesco Crispi, 4, 91100 Trapani TP, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-vittoria-trapani
- **sito:** http://www.hotelvittoriatrapani.it
- **Google Maps:** https://maps.google.com/?cid=10522142934885156937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-vittoria-trapani.it.html

### 16. ALLA MARINA - BED AND BREAKFAST
- **id:** `d383574d-5127-42ae-954e-3368f6caceb8`
- **source:** onboarding
- **slug:** `alla-marina-bed-and-breakfast-trapani`
- **città:** Trapani
- **indirizzo:** Viale Regina Elena, 4, 91100 Trapani TP, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-marina-bed-and-breakfast-trapani
- **sito:** https://www.beballamarina.it/
- **Google Maps:** https://maps.google.com/?cid=3750167753932178984&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-marina-bed-and-breakfast-trapani.it.html

### 17. B&B Il profumo del porto
- **id:** `d412bb20-8d6e-4472-ac10-66f485793be3`
- **source:** onboarding
- **slug:** `b-b-il-profumo-del-porto-trapani`
- **città:** Trapani
- **indirizzo:** Via Ammiraglio Staiti, 15, 91100 Trapani TP, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-profumo-del-porto-trapani
- **sito:** https://www.ilprofumodelporto.it/
- **Google Maps:** https://maps.google.com/?cid=5231510494080778169&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-profumo-del-porto-trapani.it.html

### 18. Bed & Breakfast Terrazze Villanova
- **id:** `250924f5-2a7c-4cfa-a624-1dcd8218e3e5`
- **source:** onboarding
- **slug:** `bed-breakfast-terrazze-villanova-trapani`
- **città:** Trapani
- **indirizzo:** Vicolo Villanova, 33, 91100 Trapani TP, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-terrazze-villanova-trapani
- **sito:** http://www.terrazzevillanova.it/
- **Google Maps:** https://maps.google.com/?cid=13801133030137011610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-terrazze-villanova-trapani.it.html

### 19. Bed and Breakfast "Le 5 Torri"
- **id:** `5be28566-8b0b-474a-ac16-20ed0403655e`
- **source:** onboarding
- **slug:** `bed-and-breakfast-le-5-torri-trapani`
- **città:** Trapani
- **indirizzo:** Via Fiscale, 4, 91100 Trapani TP, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-le-5-torri-trapani
- **sito:** https://www.bb5torri.it/
- **Google Maps:** https://maps.google.com/?cid=12912413192991082656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-le-5-torri-trapani.it.html

### 20. Bed And Breakfast Il Cavaliere
- **id:** `981f4c13-cbaa-4084-abe8-42bcde6ea5b2`
- **source:** onboarding
- **slug:** `bed-and-breakfast-il-cavaliere-trapani`
- **città:** Trapani
- **indirizzo:** Via Pompeo Zuccalà, 19, 91100 Trapani TP, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-il-cavaliere-trapani
- **sito:** http://www.bebilcavaliere.com/
- **Google Maps:** https://maps.google.com/?cid=9139146100847351522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-il-cavaliere-trapani.it.html

### 21. Bed and Breakfast Il Quadrifoglio a Trapani - Casa Vacanze Trapani
- **id:** `9d22d315-7e4c-4f69-8837-2c8cb80ba4a9`
- **source:** onboarding
- **slug:** `bed-and-breakfast-il-quadrifoglio-a-trapani-casa-trapani`
- **città:** Trapani
- **indirizzo:** Via Nettuno, 26, 91100 Trapani TP, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-il-quadrifoglio-a-trapani-casa-trapani
- **sito:** http://www.ilquadrifogliobb.it/
- **Google Maps:** https://maps.google.com/?cid=13078773354264118978&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-il-quadrifoglio-a-trapani-casa-trapani.it.html

### 22. Bed And Breakfast Ligny
- **id:** `ac29102d-9807-477b-880d-46ffd69679ce`
- **source:** onboarding
- **slug:** `bed-and-breakfast-ligny-trapani`
- **città:** Trapani
- **indirizzo:** Via Torre di Ligny, 14, 91100 Trapani TP, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-ligny-trapani
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3286934239509982692&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-ligny-trapani.it.html

### 23. Bed and Breakfast Via Spalti 52
- **id:** `51f79afb-11bd-418b-9160-9127300f4f84`
- **source:** onboarding
- **slug:** `bed-and-breakfast-via-spalti-52-trapani`
- **città:** Trapani
- **indirizzo:** Via Spalti, 52, 91100 Trapani TP, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-via-spalti-52-trapani
- **sito:** https://beb.it/viaspalti52trapani
- **Google Maps:** https://maps.google.com/?cid=11847520425018866395&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-via-spalti-52-trapani.it.html

### 24. Central Gallery Rooms | Palazzo D'Alì Staiti XIX
- **id:** `e76b7f42-1b4e-4efe-b52d-0acd33c7d549`
- **source:** onboarding
- **slug:** `central-gallery-rooms-palazzo-d-ali-staiti-xix-trapani`
- **città:** Trapani
- **indirizzo:** Lungomare Dante Alighieri, 28, 91100 Trapani TP, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/central-gallery-rooms-palazzo-d-ali-staiti-xix-trapani
- **sito:** https://www.centralgalleryrooms.com/
- **Google Maps:** https://maps.google.com/?cid=14626040353502817314&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/central-gallery-rooms-palazzo-d-ali-staiti-xix-trapani.it.html

### 25. Drepanon, prospettive sul mediterraneo B&B
- **id:** `8b3e2f39-b8b0-45ff-8161-dbf8bad5e4f1`
- **source:** onboarding
- **slug:** `drepanon-prospettive-sul-mediterraneo-b-b-trapani`
- **città:** Trapani
- **indirizzo:** Viale Regina Elena, 24, 91100 Trapani TP, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/drepanon-prospettive-sul-mediterraneo-b-b-trapani
- **sito:** https://drepanon.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=10743900620516405065&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/drepanon-prospettive-sul-mediterraneo-b-b-trapani.it.html

### 26. Giardini Mon Plaisir
- **id:** `b6ca348e-c05c-4ce0-ad31-7f7d13c8ba33`
- **source:** onboarding
- **slug:** `giardini-mon-plaisir-trapani`
- **città:** Trapani
- **indirizzo:** Via Giacomo Mistretta, 13, 91100 Trapani TP, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giardini-mon-plaisir-trapani
- **sito:** https://www.giardinimonplaisir.it/
- **Google Maps:** https://maps.google.com/?cid=9275255846488728037&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giardini-mon-plaisir-trapani.it.html

### 27. La Casa sul Mare - Bed & Breakfast
- **id:** `1ebaa426-3772-45fe-a323-9013e653325a`
- **source:** onboarding
- **slug:** `la-casa-sul-mare-bed-breakfast-trapani`
- **città:** Trapani
- **indirizzo:** Via Torre di Ligny, 30, 91100 Trapani TP, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-sul-mare-bed-breakfast-trapani
- **sito:** http://www.lacasasulmaretrapani.it/
- **Google Maps:** https://maps.google.com/?cid=8088306485697346951&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-sul-mare-bed-breakfast-trapani.it.html

### 28. La Trinacria Rooms
- **id:** `a6d6f2c6-c1b6-4a83-a8c2-49248a2b5d70`
- **source:** onboarding
- **slug:** `la-trinacria-rooms-trapani`
- **città:** Trapani
- **indirizzo:** Via Corallai, 49, 91100 Trapani TP, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-trinacria-rooms-trapani
- **sito:** http://www.latrinacriarooms.com/
- **Google Maps:** https://maps.google.com/?cid=14647796502301969202&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-trinacria-rooms-trapani.it.html

### 29. Teti Sea View Rooms & Apts. Trapani City Center
- **id:** `a7e00da6-ba87-423a-afbc-9986f37f14c3`
- **source:** onboarding
- **slug:** `teti-sea-view-rooms-apts-trapani-city-center-trapani`
- **città:** Trapani
- **indirizzo:** Via Scudaniglio, 30, 91100 Trapani TP, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/teti-sea-view-rooms-apts-trapani-city-center-trapani
- **sito:** http://tetivacanze.com/
- **Google Maps:** https://maps.google.com/?cid=17048254496701405358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/teti-sea-view-rooms-apts-trapani-city-center-trapani.it.html

### 30. Vida Rooms
- **id:** `4a69acf1-48c6-46d9-a15d-ccc6d8adedf7`
- **source:** onboarding
- **slug:** `vida-rooms-trapani`
- **città:** Trapani
- **indirizzo:** Via Francesco Manzo, 17, 91100 Trapani TP, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vida-rooms-trapani
- **sito:** https://www.vidarooms.com/
- **Google Maps:** https://maps.google.com/?cid=1695830527775864819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vida-rooms-trapani.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
