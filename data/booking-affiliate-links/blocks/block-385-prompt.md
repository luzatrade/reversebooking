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

## Batch 385 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Myricae
- **id:** `267cb91f-34d8-45c1-a67c-3a349f5a66f0`
- **source:** onboarding
- **slug:** `myricae-farigliano`
- **città:** Farigliano
- **indirizzo:** Fraz Viaiano, 1, 12060 Farigliano CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/myricae-farigliano
- **sito:** https://myricae.viaggiareconstile.top/
- **Google Maps:** https://maps.google.com/?cid=7608924859043974381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/myricae-farigliano.it.html

### 2. La Locanda Del Brigante
- **id:** `53dd6734-281d-41e4-9bd5-cf3025715135`
- **source:** onboarding
- **slug:** `la-locanda-del-brigante-arsita`
- **città:** Farindola
- **indirizzo:** Via Colli, 59, 65010 Farindola PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-del-brigante-arsita
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6962534147182919256&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-del-brigante-arsita.it.html

### 3. Albergo dei Cacciatori di De Micheli Renzo
- **id:** `2da73476-650d-4c5a-b4b1-3923bd8bef63`
- **source:** onboarding
- **slug:** `albergo-dei-cacciatori-di-de-micheli-renzo-farini`
- **città:** Farini
- **indirizzo:** Località Mareto, 29023 Farini PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-dei-cacciatori-di-de-micheli-renzo-farini
- **sito:** https://www.visitemilia.com/organizza-la-tua-visita/albergo-dei-cacciatori
- **Google Maps:** https://maps.google.com/?cid=17910002212111480423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-dei-cacciatori-di-de-micheli-renzo-farini.it.html

### 4. B&B Vallecupa
- **id:** `cad42b88-0bf5-4f1f-8e97-2b63b81849cc`
- **source:** onboarding
- **slug:** `b-b-vallecupa-farnese`
- **città:** Farnese
- **indirizzo:** Località Vallecupa, snc, 01010 Farnese VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vallecupa-farnese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13684861591936548316&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vallecupa-farnese.it.html

### 5. Hotel Ristorante Ai Due Leoni Farra D'Isonzo
- **id:** `ec428511-0998-4f1c-ab31-419170b987e8`
- **source:** onboarding
- **slug:** `hotel-ristorante-ai-due-leoni-farra-d-isonzo-farra-d-isonzo`
- **città:** Farra d'Isonzo
- **indirizzo:** Via G. Verdi, 55/57, 34072 Farra d'Isonzo GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-ai-due-leoni-farra-d-isonzo-farra-d-isonzo
- **sito:** https://hotel-aidueleoni.it/
- **Google Maps:** https://maps.google.com/?cid=11574896079336977857&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-ai-due-leoni-farra-d-isonzo-farra-d-isonzo.it.html

### 6. B&B Crisalide
- **id:** `22aa662c-4a47-491c-98dc-f55a0cf8387e`
- **source:** onboarding
- **slug:** `b-b-crisalide-card`
- **città:** Fasano
- **indirizzo:** Via Sant'Antonio, 14, 72015 Fasano BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-crisalide-card
- **sito:** https://wellness-home-crisalide-spa.italygetaway.top/
- **Google Maps:** https://maps.google.com/?cid=9645383816681859959&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-crisalide-card.it.html

### 7. Bed & Breakfast Amati
- **id:** `2439ed15-0906-4782-a776-e6e8cd63c4e3`
- **source:** onboarding
- **slug:** `bed-breakfast-amati-basic`
- **città:** Fasano
- **indirizzo:** Via Cenci, 66, 72015 Fasano BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-amati-basic
- **sito:** http://www.bbamati.it/
- **Google Maps:** https://maps.google.com/?cid=12706823545181727271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-amati-basic.it.html

### 8. Albergo Bar Ristorante Casa Del Romano
- **id:** `b8fefcee-98f6-4f1a-a0f4-5fef5c1ff4df`
- **source:** onboarding
- **slug:** `albergo-bar-ristorante-casa-del-romano-carrega-ligure`
- **città:** Fascia
- **indirizzo:** Località Casa del Romano, 62, 16020 Fascia GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-bar-ristorante-casa-del-romano-carrega-ligure
- **sito:** https://www.casadelromano.it/
- **Google Maps:** https://maps.google.com/?cid=7599705436806314776&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-bar-ristorante-casa-del-romano-carrega-ligure.it.html

### 9. Alba Palace Hotel
- **id:** `02aaed5d-9967-43cc-8593-790f0e28f334`
- **source:** onboarding
- **slug:** `alba-palace-hotel-favara`
- **città:** Favara
- **indirizzo:** Via Belmonte, 21, 92026 Favara AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alba-palace-hotel-favara
- **sito:** http://www.albapalace.com/
- **Google Maps:** https://maps.google.com/?cid=10709743291696768526&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alba-palace-hotel-favara.it.html

### 10. B&B Aurora
- **id:** `61013558-0d61-4789-8e84-3bb204580470`
- **source:** onboarding
- **slug:** `b-b-aurora-favara`
- **città:** Favara
- **indirizzo:** Via Roma, 90, 92026 Favara AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-aurora-favara
- **sito:** http://b-b-aurora.org.es/
- **Google Maps:** https://maps.google.com/?cid=5901614257636790438&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-aurora-favara.it.html

### 11. Belmonte Hotel
- **id:** `084ce33c-ce57-4a06-a852-176187d91a9b`
- **source:** onboarding
- **slug:** `belmonte-hotel-favara`
- **città:** Favara
- **indirizzo:** Via Sottotenente Saieva, 10, 92026 Favara AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belmonte-hotel-favara
- **sito:** http://www.belmontehotel.com/
- **Google Maps:** https://maps.google.com/?cid=17963053754320839914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belmonte-hotel-favara.it.html

### 12. Casa Natia
- **id:** `3e3865dc-a6ba-489b-8a4c-ec1f2bc72019`
- **source:** onboarding
- **slug:** `casa-natia-bompensiere`
- **città:** Favara
- **indirizzo:** Piazza Giuseppe Garibaldi, 12, 92026 Favara AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-natia-bompensiere
- **sito:** http://casa-natia.com.es/
- **Google Maps:** https://maps.google.com/?cid=7597674046735887904&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-natia-bompensiere.it.html

### 13. Diodorus Luxury Experience
- **id:** `ff87108e-09d7-4291-a651-5574aa569e82`
- **source:** onboarding
- **slug:** `diodorus-luxury-experience-favara`
- **città:** Favara
- **indirizzo:** Contrada Esa Chimento S/N, Via Chimento, 92100 Favara AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/diodorus-luxury-experience-favara
- **sito:** http://www.diodorusresort.com/
- **Google Maps:** https://maps.google.com/?cid=18057696315270942319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/diodorus-luxury-experience-favara.it.html

### 14. Guest House Regina Margherita
- **id:** `d7971091-b679-4066-a9d2-b34e590611c1`
- **source:** onboarding
- **slug:** `guest-house-regina-margherita-bompensiere`
- **città:** Favara
- **indirizzo:** Via Regina Margherita, 39, 92026 Favara AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-regina-margherita-bompensiere
- **sito:** https://www.facebook.com/Guest-House-Regina-Margherita-101929671730389/?epa=SEARCH_BOX
- **Google Maps:** https://maps.google.com/?cid=18092932412064989089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-regina-margherita-bompensiere.it.html

### 15. Il Moro - Agrigento Rooms
- **id:** `d201594f-ee60-43de-a324-c2eee34a525f`
- **source:** onboarding
- **slug:** `il-moro-agrigento-rooms-favara`
- **città:** Favara
- **indirizzo:** Viale Aldo Moro, 234, 92026 Favara AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-moro-agrigento-rooms-favara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13473804250153633049&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-moro-agrigento-rooms-favara.it.html

### 16. La Zagara
- **id:** `feff9322-e2b7-4af5-a5c9-2ca4183bc74e`
- **source:** onboarding
- **slug:** `la-zagara-bompensiere`
- **città:** Favara
- **indirizzo:** Via Zanella, 2, 92026 Favara AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-zagara-bompensiere
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1057048863319090802&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-zagara-bompensiere.it.html

### 17. Le Suite Di Via Veneto
- **id:** `a01e537a-9b4e-4741-bd8d-8fc5365fe9fe`
- **source:** onboarding
- **slug:** `le-suite-di-via-veneto-favara`
- **città:** Favara
- **indirizzo:** Corso Vittorio Veneto, 365, 92026 Favara AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-suite-di-via-veneto-favara
- **sito:** http://www.lesuitediviaveneto.it/dove-siamo/
- **Google Maps:** https://maps.google.com/?cid=9205625600847405959&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-suite-di-via-veneto-favara.it.html

### 18. Marianè
- **id:** `cc74b5c1-bd3a-4eb5-9c5e-2abc04a37b1f`
- **source:** onboarding
- **slug:** `mariane-favara`
- **città:** Favara
- **indirizzo:** Via S. Benedetto, 3, 92026 Favara AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mariane-favara
- **sito:** http://mariane.com.es/
- **Google Maps:** https://maps.google.com/?cid=5745886021605276143&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mariane-favara.it.html

### 19. Relais Garden Cactus B&B
- **id:** `81927cfb-bf62-44d9-96fc-b8f5ccce71b7`
- **source:** onboarding
- **slug:** `relais-garden-cactus-b-b-favara`
- **città:** Favara
- **indirizzo:** SP3 Crocca, 126, 92026 Favara AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-garden-cactus-b-b-favara
- **sito:** https://www.bebgardencactus.it/
- **Google Maps:** https://maps.google.com/?cid=2149793354281661558&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-garden-cactus-b-b-favara.it.html

### 20. SCIABICA SUITE - Sicilian Experience
- **id:** `4c0d0a78-04fb-4b81-aa3c-bc84401faac2`
- **source:** onboarding
- **slug:** `sciabica-suite-sicilian-experience-favara`
- **città:** Favara
- **indirizzo:** Cortile Bentivegna, 24, 92026 Favara AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sciabica-suite-sicilian-experience-favara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4618683264375165492&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sciabica-suite-sicilian-experience-favara.it.html

### 21. URBAN RELAX B&B
- **id:** `191b5bdf-e351-49c6-9eb7-36095d23e221`
- **source:** onboarding
- **slug:** `urban-relax-b-b-favara`
- **città:** Favara
- **indirizzo:** Viale Aldo Moro, 234/AF, 92026 Favara AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/urban-relax-b-b-favara
- **sito:** http://www.beburbanrelax.it/
- **Google Maps:** https://maps.google.com/?cid=10426937249094089581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/urban-relax-b-b-favara.it.html

### 22. Affittacamere Al Gattopardo
- **id:** `932ae28e-da29-4e5e-9c14-8aa782602824`
- **source:** onboarding
- **slug:** `affittacamere-al-gattopardo-favignana`
- **città:** Favignana
- **indirizzo:** Via Arturo di Vita, 4, 91023 Favignana TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-al-gattopardo-favignana
- **sito:** http://www.algattopardo.eu/
- **Google Maps:** https://maps.google.com/?cid=11030370546268044558&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-al-gattopardo-favignana.it.html

### 23. Affittacamere Al Giardino dei limoni
- **id:** `7243a282-2522-44f5-b1dc-0774b089174a`
- **source:** onboarding
- **slug:** `affittacamere-al-giardino-dei-limoni-favignana`
- **città:** Favignana
- **indirizzo:** Vicolo Domenico Cimarosa, 12, 91023 Favignana TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-al-giardino-dei-limoni-favignana
- **sito:** http://www.algiardinodeilimoni.it/
- **Google Maps:** https://maps.google.com/?cid=15425669597883937241&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-al-giardino-dei-limoni-favignana.it.html

### 24. Ajamola '800
- **id:** `ece619ca-a184-4b50-a333-cc6da364efa9`
- **source:** onboarding
- **slug:** `ajamola-800-favignana`
- **città:** Favignana
- **indirizzo:** Via C. Colombo, 50, 91023 Favignana TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ajamola-800-favignana
- **sito:** https://www.ajamola800.it/
- **Google Maps:** https://maps.google.com/?cid=5315050124517711644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ajamola-800-favignana.it.html

### 25. Albergo Egadi
- **id:** `e514f216-f8fe-48b7-b22e-892d1402b20c`
- **source:** onboarding
- **slug:** `albergo-egadi-favignana`
- **città:** Favignana
- **indirizzo:** Via C. Colombo, 17, 91023 Favignana TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-egadi-favignana
- **sito:** http://www.albergoegadi.it/
- **Google Maps:** https://maps.google.com/?cid=1992608398241778955&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-egadi-favignana.it.html

### 26. B&B Scalo Vecchio
- **id:** `c93d7726-5e4c-49b1-b39c-980b3b14aa1f`
- **source:** onboarding
- **slug:** `b-b-scalo-vecchio-favignana`
- **città:** Favignana
- **indirizzo:** Via San Giuseppe, 9, 91023 Marettimo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-scalo-vecchio-favignana
- **sito:** http://www.bebmarettimo.it/
- **Google Maps:** https://maps.google.com/?cid=3098339236430940823&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-scalo-vecchio-favignana.it.html

### 27. Bed & Breakfast Sulmare Marettimo
- **id:** `d22dcadf-ef2d-4a96-bfa3-8a8425f613a6`
- **source:** onboarding
- **slug:** `bed-breakfast-sulmare-marettimo-favignana`
- **città:** Favignana
- **indirizzo:** Via Campi, 22, 91023 Marettimo TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-sulmare-marettimo-favignana
- **sito:** http://www.bebsulmare.com/
- **Google Maps:** https://maps.google.com/?cid=9159097820302470182&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-sulmare-marettimo-favignana.it.html

### 28. Cave Bianche Hotel
- **id:** `a9b18e90-1e51-4001-8212-8fb94fc503df`
- **source:** onboarding
- **slug:** `cave-bianche-hotel-favignana`
- **città:** Favignana
- **indirizzo:** SC Fanfalo, 91023 Favignana TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cave-bianche-hotel-favignana
- **sito:** http://www.cavebianchehotel.it/
- **Google Maps:** https://maps.google.com/?cid=7915908204014463625&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cave-bianche-hotel-favignana.it.html

### 29. Cuor Di Leone Guest House
- **id:** `5d28efd3-6156-42e2-b025-a14074e4e67d`
- **source:** onboarding
- **slug:** `cuor-di-leone-guest-house-favignana`
- **città:** Favignana
- **indirizzo:** Via Francesco Crispi, 4, 91023 Favignana TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cuor-di-leone-guest-house-favignana
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5158556380467986114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cuor-di-leone-guest-house-favignana.it.html

### 30. Dimora La Torre Room
- **id:** `19d61a13-dd10-41c5-8d0b-c348a556bc0a`
- **source:** onboarding
- **slug:** `dimora-la-torre-room-favignana`
- **città:** Favignana
- **indirizzo:** Via Vittorio Emanuele, 31, 91023 Favignana TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-la-torre-room-favignana
- **sito:** https://dimoralatorre.it/
- **Google Maps:** https://maps.google.com/?cid=7377230045370716832&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-la-torre-room-favignana.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
