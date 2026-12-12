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

## Batch 504 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Il Boschetto
- **id:** `bf45a7dd-fe16-4fa8-b3cd-d942c015a73b`
- **source:** onboarding
- **slug:** `il-boschetto-palaia`
- **città:** Palaia
- **indirizzo:** Via Fonte Vecchia, 10, 56036 Palaia PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-boschetto-palaia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5633196821107656756&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-boschetto-palaia.it.html

### 2. Agriturismo Il Belvedere
- **id:** `792aa0a5-e33f-4e11-b180-8ea3f02dfbc4`
- **source:** onboarding
- **slug:** `agriturismo-il-belvedere-palazzago`
- **città:** Palazzago
- **indirizzo:** Via Belvedere, 6, 24030 Palazzago BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-belvedere-palazzago
- **sito:** http://www.agrilbelvedere.it/
- **Google Maps:** https://maps.google.com/?cid=15366150015948396468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-belvedere-palazzago.it.html

### 3. Bed and Breakfast Cascina Valgrande
- **id:** `e39ccf48-8096-4de5-8043-e1b5f81935d9`
- **source:** onboarding
- **slug:** `bed-and-breakfast-cascina-valgrande-palazzago`
- **città:** Palazzago
- **indirizzo:** Via Secchia 50, Via Secchia, 46, 24030 Palazzago BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-cascina-valgrande-palazzago
- **sito:** https://it-it.facebook.com/BBvalgrand/
- **Google Maps:** https://maps.google.com/?cid=14619611928526455680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-cascina-valgrande-palazzago.it.html

### 4. Bes Hotel Terme a Palazzago
- **id:** `04934b7a-3400-41bc-b7f4-c44bd806b84b`
- **source:** onboarding
- **slug:** `bes-hotel-terme-a-palazzago-palazzago`
- **città:** Palazzago
- **indirizzo:** Via Gromlongo, 20, 24030 Palazzago BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bes-hotel-terme-a-palazzago-palazzago
- **sito:** http://www.termedipalazzago.it/
- **Google Maps:** https://maps.google.com/?cid=2364900824864199020&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bes-hotel-terme-a-palazzago-palazzago.it.html

### 5. Binario Magic Hotel
- **id:** `0c986236-bd4e-46ad-b0fd-f552f20fa76c`
- **source:** onboarding
- **slug:** `binario-magic-hotel-palazzago`
- **città:** Palazzago
- **indirizzo:** Via Briantea, 26, 24030 Palazzago BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/binario-magic-hotel-palazzago
- **sito:** https://www.binariomagicpub.it/
- **Google Maps:** https://maps.google.com/?cid=3582914826054103360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/binario-magic-hotel-palazzago.it.html

### 6. Bio&B Cascina Montebello
- **id:** `94fcc15e-1cf8-4930-9641-8e5deb4d7197`
- **source:** onboarding
- **slug:** `bio-b-cascina-montebello-palazzago`
- **città:** Palazzago
- **indirizzo:** Via Montebello, 4, 24030 Palazzago BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bio-b-cascina-montebello-palazzago
- **sito:** https://mariarecommends.eu/bio-amp-b-cascina-montebello-italy
- **Google Maps:** https://maps.google.com/?cid=5158579794132874059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bio-b-cascina-montebello-palazzago.it.html

### 7. Ca' del Cuco
- **id:** `f2291588-e301-4b00-8e98-ab3924b7656b`
- **source:** onboarding
- **slug:** `ca-del-cuco-palazzago`
- **città:** Palazzago
- **indirizzo:** Via Salvano, 24, 24030 Palazzago BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-del-cuco-palazzago
- **sito:** http://www.cadelcuco.it/
- **Google Maps:** https://maps.google.com/?cid=11016516000627062633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-del-cuco-palazzago.it.html

### 8. Albergo Ristorante Pizzeria Del Viale
- **id:** `bd75b30c-b7ab-4b85-b5ad-c80ebb069cd1`
- **source:** onboarding
- **slug:** `albergo-ristorante-pizzeria-del-viale-alessandria-della-rocca`
- **città:** Palazzo Adriano
- **indirizzo:** Via XX Settembre, 1, 90030 Palazzo Adriano PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-pizzeria-del-viale-alessandria-della-rocca
- **sito:** https://stayedhotel.eu/albergo-ristorante-pizzeria-del-viale-italy
- **Google Maps:** https://maps.google.com/?cid=103816829197331553&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-pizzeria-del-viale-alessandria-della-rocca.it.html

### 9. Bed & Breakfastl Palatium
- **id:** `14b24105-ad6d-4eed-b08d-1ef7f12f1281`
- **source:** onboarding
- **slug:** `bed-breakfastl-palatium-palazzo-san-gervasio`
- **città:** Palazzo San Gervasio
- **indirizzo:** Via Roma, 3, 85026 Palazzo San Gervasio PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfastl-palatium-palazzo-san-gervasio
- **sito:** https://www.palatiumsg.it/
- **Google Maps:** https://maps.google.com/?cid=2090799687153037875&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfastl-palatium-palazzo-san-gervasio.it.html

### 10. Complesso Turistico Latorraca - Ristorante Pizzeria B&B Pasticceria Bar Piscina
- **id:** `b5712fcb-173a-49f5-91b2-4ec86ffad93e`
- **source:** onboarding
- **slug:** `complesso-turistico-latorraca-ristorante-pizzeri-palazzo-san-gervasio`
- **città:** Palazzo San Gervasio
- **indirizzo:** Contrada Crognale, 1, 85026 Palazzo San Gervasio PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/complesso-turistico-latorraca-ristorante-pizzeri-palazzo-san-gervasio
- **sito:** http://www.complessolatorraca.it/
- **Google Maps:** https://maps.google.com/?cid=1384193228026430617&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/complesso-turistico-latorraca-ristorante-pizzeri-palazzo-san-gervasio.it.html

### 11. Hotel Villa Ester
- **id:** `1ce39152-1b64-4ba2-9473-687aa9a35146`
- **source:** onboarding
- **slug:** `hotel-villa-ester-palazzo-san-gervasio`
- **città:** Palazzo San Gervasio
- **indirizzo:** S.S. 168, km. 30, 500, 85026 Palazzo San Gervasio PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-ester-palazzo-san-gervasio
- **sito:** http://www.hotelvillaester.it/
- **Google Maps:** https://maps.google.com/?cid=10644438155478635842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-ester-palazzo-san-gervasio.it.html

### 12. Addimura - Sicilian Retreat Center
- **id:** `a2d18d2c-1a0a-44a7-9050-ebb8715c5c5c`
- **source:** onboarding
- **slug:** `addimura-sicilian-retreat-center-palazzolo-acreide`
- **città:** Palazzolo Acreide
- **indirizzo:** c.da Fontanabotte, 96010 Palazzolo Acreide SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/addimura-sicilian-retreat-center-palazzolo-acreide
- **sito:** https://addimura-retreat.com/
- **Google Maps:** https://maps.google.com/?cid=12971771233909779441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/addimura-sicilian-retreat-center-palazzolo-acreide.it.html

### 13. Agriturismo Giannavi'
- **id:** `aecc1983-54fd-49dc-950f-80de14a1a7d7`
- **source:** onboarding
- **slug:** `agriturismo-giannavi-palazzolo-acreide`
- **città:** Palazzolo Acreide
- **indirizzo:** Contrada Giannavi' sp 23, 96010 Palazzolo Acreide SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-giannavi-palazzolo-acreide
- **sito:** http://www.giannavi.it/
- **Google Maps:** https://maps.google.com/?cid=13089706590827166060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-giannavi-palazzolo-acreide.it.html

### 14. Agriturismo La Goccia D'oro
- **id:** `7eab2a48-5905-4930-9248-9821429383d0`
- **source:** onboarding
- **slug:** `agriturismo-la-goccia-d-oro-palazzolo-acreide`
- **città:** Palazzolo Acreide
- **indirizzo:** Contrada Casa Bianca, 96010 Palazzolo Acreide SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-goccia-d-oro-palazzolo-acreide
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18172818782770622438&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-goccia-d-oro-palazzolo-acreide.it.html

### 15. Antico Casale Pizzo
- **id:** `42f59854-2b2c-4ddf-acbf-d69c72a57eef`
- **source:** onboarding
- **slug:** `antico-casale-pizzo-palazzolo-acreide`
- **città:** Palazzolo Acreide
- **indirizzo:** Via Ebraida, 41, 96010 Palazzolo Acreide SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-casale-pizzo-palazzolo-acreide
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14784363543183914693&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-casale-pizzo-palazzolo-acreide.it.html

### 16. B&B Anapama
- **id:** `de973a09-2566-4403-9d09-abc4d751902f`
- **source:** onboarding
- **slug:** `b-b-anapama-palazzolo-acreide`
- **città:** Palazzolo Acreide
- **indirizzo:** Unnamed Road, 96010, 96010 Palazzolo Acreide SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-anapama-palazzolo-acreide
- **sito:** http://www.anapama.it/
- **Google Maps:** https://maps.google.com/?cid=3736329566433177640&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-anapama-palazzolo-acreide.it.html

### 17. Borgo degli Ulivi
- **id:** `14b7d03b-71d3-4730-8e8e-127d5930236b`
- **source:** onboarding
- **slug:** `borgo-degli-ulivi-palazzolo-acreide`
- **città:** Palazzolo Acreide
- **indirizzo:** C.da Bibbia, 96010 Palazzolo Acreide SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-degli-ulivi-palazzolo-acreide
- **sito:** https://www.borgodegliulivi.com/
- **Google Maps:** https://maps.google.com/?cid=15149914411875925778&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-degli-ulivi-palazzolo-acreide.it.html

### 18. Borgo del Carato Case Sollima
- **id:** `aa8bfc10-289c-4bbc-a569-ccde74fecd86`
- **source:** onboarding
- **slug:** `borgo-del-carato-case-sollima-palazzolo-acreide`
- **città:** Palazzolo Acreide
- **indirizzo:** S.S. 124, Km 97.100, 96010 Palazzolo Acreide SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-del-carato-case-sollima-palazzolo-acreide
- **sito:** http://www.borgodelcarato.com/
- **Google Maps:** https://maps.google.com/?cid=7818824501341384839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-del-carato-case-sollima-palazzolo-acreide.it.html

### 19. Casa Agorà
- **id:** `dca21f5e-69e1-42e9-8a0b-db40cba20c32`
- **source:** onboarding
- **slug:** `casa-agora-palazzolo-acreide`
- **città:** Palazzolo Acreide
- **indirizzo:** Via Nicolò Zocco, 4, 96010 Palazzolo Acreide SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-agora-palazzolo-acreide
- **sito:** http://www.casaagora.it/
- **Google Maps:** https://maps.google.com/?cid=7225123161677015999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-agora-palazzolo-acreide.it.html

### 20. Casa dei Giurati
- **id:** `b0cae1bc-6d06-41f5-a672-1f2e5ec81252`
- **source:** onboarding
- **slug:** `casa-dei-giurati-palazzolo-acreide`
- **città:** Palazzolo Acreide
- **indirizzo:** Via Guglielmo Messina, 2, 96010 Palazzolo Acreide SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-dei-giurati-palazzolo-acreide
- **sito:** https://giurati.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=7065946477825189679&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-dei-giurati-palazzolo-acreide.it.html

### 21. Dimora di Catullo - Ospitalità di Charme
- **id:** `cc33ac5f-eb07-4584-85b5-6b98718d6a7f`
- **source:** onboarding
- **slug:** `dimora-di-catullo-ospitalita-di-charme-palazzolo-acreide`
- **città:** Palazzolo Acreide
- **indirizzo:** Via Carlo Alberto, 42/44, 96010 Palazzolo Acreide SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-di-catullo-ospitalita-di-charme-palazzolo-acreide
- **sito:** http://www.dimoradicatullo.it/chi-siamo/
- **Google Maps:** https://maps.google.com/?cid=4884593580110120996&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-di-catullo-ospitalita-di-charme-palazzolo-acreide.it.html

### 22. Domus Hyblaea Resort
- **id:** `56232100-9598-4843-80d4-8f839af17c63`
- **source:** onboarding
- **slug:** `domus-hyblaea-resort-palazzolo-acreide`
- **città:** Palazzolo Acreide
- **indirizzo:** Via Giuseppe Campailla, snc, 96010 Palazzolo Acreide SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-hyblaea-resort-palazzolo-acreide
- **sito:** http://www.domushyblaea.it/
- **Google Maps:** https://maps.google.com/?cid=18401783631548135958&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-hyblaea-resort-palazzolo-acreide.it.html

### 23. Il Melograno
- **id:** `94f14b8d-105e-41e4-bc0b-a6839a0b1eb3`
- **source:** onboarding
- **slug:** `il-melograno-palazzolo-acreide`
- **città:** Palazzolo Acreide
- **indirizzo:** c.da Poi, 96010 Palazzolo Acreide SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-melograno-palazzolo-acreide
- **sito:** http://www.ilmelogranopalazzoloacreide.com/
- **Google Maps:** https://maps.google.com/?cid=5539617039797136467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-melograno-palazzolo-acreide.it.html

### 24. La Mela di Venere Agriturismo
- **id:** `14594242-01a0-45eb-80eb-8384170bf3f8`
- **source:** onboarding
- **slug:** `la-mela-di-venere-agriturismo-palazzolo-acreide`
- **città:** Palazzolo Acreide
- **indirizzo:** contrada fondi vecchi, Contrada Famelio, 96010 Palazzolo Acreide SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-mela-di-venere-agriturismo-palazzolo-acreide
- **sito:** http://www.agriturismolameladivenere.com/
- **Google Maps:** https://maps.google.com/?cid=4997689532182957330&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-mela-di-venere-agriturismo-palazzolo-acreide.it.html

### 25. RTA Palazzo Judica
- **id:** `7ed3eb41-2d74-4698-8ab0-df3b619bc55f`
- **source:** onboarding
- **slug:** `rta-palazzo-judica-palazzolo-acreide`
- **città:** Palazzolo Acreide
- **indirizzo:** Ronco Grossi, 10, 96010 Palazzolo Acreide SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rta-palazzo-judica-palazzolo-acreide
- **sito:** http://palazzolo-acreide.com.es/
- **Google Maps:** https://maps.google.com/?cid=12013549832212883878&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rta-palazzo-judica-palazzolo-acreide.it.html

### 26. Sud Est B&B
- **id:** `feb531e2-480d-4035-934e-8edbcd9030d8`
- **source:** onboarding
- **slug:** `sud-est-b-b-palazzolo-acreide`
- **città:** Palazzolo Acreide
- **indirizzo:** Via Giuliano, 10, 96010 Palazzolo Acreide SR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sud-est-b-b-palazzolo-acreide
- **sito:** https://www.sudestbb.com/
- **Google Maps:** https://maps.google.com/?cid=9204884520614273572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sud-est-b-b-palazzolo-acreide.it.html

### 27. Motel Europa
- **id:** `1eb15d6f-cff5-464e-902d-db41b560cdf7`
- **source:** onboarding
- **slug:** `motel-europa-palazzolo-sull-oglio`
- **città:** Palazzolo sull'Oglio
- **indirizzo:** V.le Europa, 6, 25036 Palazzolo sull'Oglio BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motel-europa-palazzolo-sull-oglio
- **sito:** http://www.moteleuropa.it/
- **Google Maps:** https://maps.google.com/?cid=7467052084855818650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motel-europa-palazzolo-sull-oglio.it.html

### 28. Villa e Roma
- **id:** `d6a8c093-6c18-4083-a57d-f50371921307`
- **source:** onboarding
- **slug:** `villa-e-roma-antegnate`
- **città:** Palazzolo sull'Oglio
- **indirizzo:** Via Bergamo, 33-35, 25036 Palazzolo sull'Oglio BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-e-roma-antegnate
- **sito:** http://www.hotelpalazzolo.it/
- **Google Maps:** https://maps.google.com/?cid=10078562569045295220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-e-roma-antegnate.it.html

### 29. La Mondina
- **id:** `6b14c48c-ac95-4765-b102-e3e28f852198`
- **source:** onboarding
- **slug:** `la-mondina-palazzolo-vercellese`
- **città:** Palazzolo Vercellese
- **indirizzo:** Via Cerretta, 13040 Palazzolo Vercellese VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-mondina-palazzolo-vercellese
- **sito:** https://www.sportingvillagemondina.it/
- **Google Maps:** https://maps.google.com/?cid=14243644902478746253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-mondina-palazzolo-vercellese.it.html

### 30. Hotel Ristorante Europa Palazzuolo sul Senio
- **id:** `e3f84b45-7000-4eeb-9d01-1df3450da6b5`
- **source:** onboarding
- **slug:** `hotel-ristorante-europa-palazzuolo-sul-senio-casola-valsenio`
- **città:** Palazzuolo sul Senio
- **indirizzo:** Via Maghinardo Pagani, 4, 50035 Palazzuolo sul Senio FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-europa-palazzuolo-sul-senio-casola-valsenio
- **sito:** http://www.heuropamugello.it/
- **Google Maps:** https://maps.google.com/?cid=5161211019579531531&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-europa-palazzuolo-sul-senio-casola-valsenio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
