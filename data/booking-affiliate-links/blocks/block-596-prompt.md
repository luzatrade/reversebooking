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

## Batch 596 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo Ristorante Moleta
- **id:** `8001a0bd-d987-4820-92e9-2268879c228b`
- **source:** onboarding
- **slug:** `albergo-ristorante-moleta-spiazzo`
- **città:** Spiazzo
- **indirizzo:** Via Nazionale, 28, 38088 Spiazzo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-moleta-spiazzo
- **sito:** https://www.albergomoleta.it/
- **Google Maps:** https://maps.google.com/?cid=603791302140132081&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-moleta-spiazzo.it.html

### 2. Hotel Mezzosoldo
- **id:** `fb714dc5-cb7d-4c11-a6bd-431fcd4ceda4`
- **source:** onboarding
- **slug:** `hotel-mezzosoldo-spiazzo`
- **città:** Spiazzo
- **indirizzo:** Via Nazionale, Frazione Mortaso, 196, 38088 Spiazzo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mezzosoldo-spiazzo
- **sito:** https://hotelmezzosoldo.it/
- **Google Maps:** https://maps.google.com/?cid=6277483197279197000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mezzosoldo-spiazzo.it.html

### 3. Ristorante Pizzeria Hotel Carè Alto
- **id:** `331c96fd-62d9-4321-86ce-a7501acc45a4`
- **source:** onboarding
- **slug:** `ristorante-pizzeria-hotel-care-alto-spiazzo`
- **città:** Spiazzo
- **indirizzo:** Frazione Borzago, 54, 38088 Spiazzo TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-pizzeria-hotel-care-alto-spiazzo
- **sito:** http://www.hotelcarealto.com/
- **Google Maps:** https://maps.google.com/?cid=362852213312603134&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-pizzeria-hotel-care-alto-spiazzo.it.html

### 4. B&B Molino di Lancin
- **id:** `08413116-87b8-41d1-8bdf-ea7fc432d5d2`
- **source:** onboarding
- **slug:** `b-b-molino-di-lancin-spigno-monferrato`
- **città:** Spigno Monferrato
- **indirizzo:** Località Gallareto, 8, 15018 Spigno Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-molino-di-lancin-spigno-monferrato
- **sito:** https://beb.it/molinodilancin/en/
- **Google Maps:** https://maps.google.com/?cid=1773963283536763490&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-molino-di-lancin-spigno-monferrato.it.html

### 5. Bed & Breakfast Cuore di Lavanda
- **id:** `8ee78e36-633c-4523-b58f-86fc97b95d1e`
- **source:** onboarding
- **slug:** `bed-breakfast-cuore-di-lavanda-spilimbergo`
- **città:** Spilimbergo
- **indirizzo:** Via Damiano Chiesa, 6, 33097 Spilimbergo PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-cuore-di-lavanda-spilimbergo
- **sito:** https://www.cuoredilavanda.it/
- **Google Maps:** https://maps.google.com/?cid=2285960778424597421&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-cuore-di-lavanda-spilimbergo.it.html

### 6. Grand Hotel President
- **id:** `55a5ea30-990d-45c4-b035-6f7a02242023`
- **source:** onboarding
- **slug:** `grand-hotel-president-spilimbergo`
- **città:** Spilimbergo
- **indirizzo:** Via Cividale, 10, 33097 Spilimbergo PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-president-spilimbergo
- **sito:** http://www.grandhotelpresident.it/
- **Google Maps:** https://maps.google.com/?cid=16276563850160429313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-president-spilimbergo.it.html

### 7. Al Borgo Saraceno
- **id:** `d9fb8ffb-b4d2-47ba-9bcb-21fa1dcc9044`
- **source:** onboarding
- **slug:** `al-borgo-saraceno-banzi`
- **città:** Spinazzola
- **indirizzo:** Vico Fiore, 13, 76014 Spinazzola BT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-borgo-saraceno-banzi
- **sito:** http://www.alborgosaraceno.it/
- **Google Maps:** https://maps.google.com/?cid=10732133147739309111&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-borgo-saraceno-banzi.it.html

### 8. B&B Villa Carmen
- **id:** `3106389e-6710-43b3-ba0f-5ecd8e79bfc4`
- **source:** onboarding
- **slug:** `b-b-villa-carmen-spineto-scrivia`
- **città:** Spineto Scrivia
- **indirizzo:** SP134, 25, 15050 Spineto Scrivia AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-carmen-spineto-scrivia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15099756295510728645&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-carmen-spineto-scrivia.it.html

### 9. Spineto House
- **id:** `becea4f0-f52e-473e-bec0-b82f147cdae4`
- **source:** onboarding
- **slug:** `spineto-house-spineto-scrivia`
- **città:** Spineto Scrivia
- **indirizzo:** Via Bruno Buozzi, 6, 15050 Spineto Scrivia AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/spineto-house-spineto-scrivia
- **sito:** http://spineto-house.org.es/
- **Google Maps:** https://maps.google.com/?cid=2323926689746243480&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/spineto-house-spineto-scrivia.it.html

### 10. B&B Spineola
- **id:** `12b3d721-c2b5-4f90-9ca2-a0f98b6d0e04`
- **source:** onboarding
- **slug:** `b-b-spineola-ancarano`
- **città:** Spinetoli
- **indirizzo:** Via Pio La Torre, 63078 Spinetoli AP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-spineola-ancarano
- **sito:** http://bnb-spineola.com.es/
- **Google Maps:** https://maps.google.com/?cid=14539480646027848456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-spineola-ancarano.it.html

### 11. Agriturismo Fattoria Primaluce
- **id:** `38ba086e-367e-417c-a10d-f277b2caa15a`
- **source:** onboarding
- **slug:** `agriturismo-fattoria-primaluce-spino-d-adda`
- **città:** Spino d'Adda
- **indirizzo:** Fattoria Primaluce, 26016 Spino d'Adda CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-fattoria-primaluce-spino-d-adda
- **sito:** http://www.fattoriaprimaluce.it/
- **Google Maps:** https://maps.google.com/?cid=5627194850431985931&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-fattoria-primaluce-spino-d-adda.it.html

### 12. La Fraccina
- **id:** `5a218fd3-fe72-4ad3-a1d3-103e8a12a4df`
- **source:** onboarding
- **slug:** `la-fraccina-boffalora-d-adda`
- **città:** Spino d'Adda
- **indirizzo:** Contrada Fraccina, 26016 Spino d'Adda CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fraccina-boffalora-d-adda
- **sito:** https://www.fraccina.it/
- **Google Maps:** https://maps.google.com/?cid=14869464651901302860&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fraccina-boffalora-d-adda.it.html

### 13. Affittacamere "Il Portale"
- **id:** `4937618d-2329-4553-ad06-59883303210c`
- **source:** onboarding
- **slug:** `affittacamere-il-portale-spinoso`
- **città:** Spinoso
- **indirizzo:** Via G. B. Romano, 32, 85039 Spinoso PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-il-portale-spinoso
- **sito:** https://www.affittacamereilportale.com/it
- **Google Maps:** https://maps.google.com/?cid=10623833247925780409&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-il-portale-spinoso.it.html

### 14. Affittacamere Divino
- **id:** `50bbb1fa-aaa6-4e8f-99d4-cb1ccc35300f`
- **source:** onboarding
- **slug:** `affittacamere-divino-spinoso`
- **città:** Spinoso
- **indirizzo:** Via San Rocco, 45, 85039 Spinoso PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-divino-spinoso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12417896216151502134&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-divino-spinoso.it.html

### 15. Il Sospiro B&B
- **id:** `1d7626c5-2acc-4cdd-8169-dea7e855adda`
- **source:** onboarding
- **slug:** `il-sospiro-b-b-spinoso`
- **città:** Spinoso
- **indirizzo:** Via Cavour, 11, 85039 Spinoso PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-sospiro-b-b-spinoso
- **sito:** https://www.ilsospirobb.com/
- **Google Maps:** https://maps.google.com/?cid=6010659988645665201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-sospiro-b-b-spinoso.it.html

### 16. Agriturismo Il Casale Grande
- **id:** `f2cc6c3a-6b1f-4767-a477-7c921399a43d`
- **source:** onboarding
- **slug:** `agriturismo-il-casale-grande-casalgrande`
- **città:** Spoleto
- **indirizzo:** Località San Paolo, 16, 06049 Spoleto PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-casale-grande-casalgrande
- **sito:** https://agriturismoilcasalegrande.wordpress.com/
- **Google Maps:** https://maps.google.com/?cid=15599333040939188599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-casale-grande-casalgrande.it.html

### 17. Borgo delle Mole
- **id:** `b6b156f7-f153-4485-b1ba-f5c441208fb3`
- **source:** onboarding
- **slug:** `borgo-delle-mole-acquasparta`
- **città:** Spoleto
- **indirizzo:** Via Acquasparta, 4, 06049 Spoleto PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-delle-mole-acquasparta
- **sito:** http://www.borgodellemole.com/
- **Google Maps:** https://maps.google.com/?cid=13696401576473157195&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-delle-mole-acquasparta.it.html

### 18. Casale del Monsignore
- **id:** `57e93bac-b661-4c0a-bc22-f9c490b880e6`
- **source:** onboarding
- **slug:** `casale-del-monsignore-acquasparta`
- **città:** Spoleto
- **indirizzo:** Frazione Uncinano, 38, 06049 Spoleto PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-del-monsignore-acquasparta
- **sito:** http://www.casaledelmonsignore.it/
- **Google Maps:** https://maps.google.com/?cid=8064192121213668449&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-del-monsignore-acquasparta.it.html

### 19. l'Ulivo in Fiore
- **id:** `37a52074-6267-4cd1-aa73-30bc4ccab890`
- **source:** onboarding
- **slug:** `l-ulivo-in-fiore-spoleto`
- **città:** Spoleto
- **indirizzo:** Località Colle di Maiano, 72, 06049 Spoleto PG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-ulivo-in-fiore-spoleto
- **sito:** https://www.ulivoinfiore.com/
- **Google Maps:** https://maps.google.com/?cid=18256168935225656265&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-ulivo-in-fiore-spoleto.it.html

### 20. B&B La casa del nonno
- **id:** `817020e9-46f0-4965-adf2-cfcfe8c4dec7`
- **source:** onboarding
- **slug:** `b-b-la-casa-del-nonno-spoltore`
- **città:** Spoltore
- **indirizzo:** Via Silvio Pellico, 12, 65010 Spoltore PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-del-nonno-spoltore
- **sito:** http://la-casa-del-nonno.org.es/
- **Google Maps:** https://maps.google.com/?cid=2978711198302110720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-del-nonno-spoltore.it.html

### 21. La Vecchia Fornace
- **id:** `d8009a50-d72b-4384-ac40-11ab62cbff7d`
- **source:** onboarding
- **slug:** `la-vecchia-fornace-spoltore`
- **città:** Spoltore
- **indirizzo:** S.S. 16 Bis Monte, 60, 65010 Spoltore PE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vecchia-fornace-spoltore
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3840341047760673248&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vecchia-fornace-spoltore.it.html

### 22. Albergo Nardelli
- **id:** `7778adaa-ef67-429b-8aaf-2228d488f1aa`
- **source:** onboarding
- **slug:** `albergo-nardelli-sporminore`
- **città:** Sporminore
- **indirizzo:** Via Lovernatico, 40, 38010 Sporminore TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-nardelli-sporminore
- **sito:** http://www.albergonardelli.it/
- **Google Maps:** https://maps.google.com/?cid=3710630959726668838&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-nardelli-sporminore.it.html

### 23. Best Western Hotel Acqua Novella
- **id:** `02c26f50-3db5-498e-adb2-9852f58e01de`
- **source:** onboarding
- **slug:** `best-western-hotel-acqua-novella-spotorno`
- **città:** Spotorno
- **indirizzo:** Via Acqua Novella, 1, 17028 Spotorno SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-acqua-novella-spotorno
- **sito:** http://www.acquanovella.it/
- **Google Maps:** https://maps.google.com/?cid=12546651239854956063&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-acqua-novella-spotorno.it.html

### 24. Casale Coreallo
- **id:** `ba61f96a-2b7f-45f3-9caf-8e0c51d72954`
- **source:** onboarding
- **slug:** `casale-coreallo-spotorno`
- **città:** Spotorno
- **indirizzo:** Via Coreallo, 26, 17028 Spotorno SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-coreallo-spotorno
- **sito:** https://beb.it/casalecoreallospotorno
- **Google Maps:** https://maps.google.com/?cid=7017904165014882456&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-coreallo-spotorno.it.html

### 25. Hotel Costa Azzurra - Free Parking - Easy Stay
- **id:** `2e9d75b0-c136-4b2b-9f53-4344455718ff`
- **source:** onboarding
- **slug:** `hotel-costa-azzurra-free-parking-easy-stay-spotorno`
- **città:** Spotorno
- **indirizzo:** Via Lombardia, 2, 17028 Spotorno SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-costa-azzurra-free-parking-easy-stay-spotorno
- **sito:** https://beb.it/spotorno/it/
- **Google Maps:** https://maps.google.com/?cid=17592600261556568099&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-costa-azzurra-free-parking-easy-stay-spotorno.it.html

### 26. Hotel Giovanna B&B
- **id:** `4ef84b33-2c5e-45f8-9325-f4748f5833fe`
- **source:** onboarding
- **slug:** `hotel-giovanna-b-b-spotorno`
- **città:** Spotorno
- **indirizzo:** Via Serra, 25, 17028 Spotorno SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giovanna-b-b-spotorno
- **sito:** http://www.hotelgiovanna-spotorno.com/
- **Google Maps:** https://maps.google.com/?cid=17734965392829014116&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giovanna-b-b-spotorno.it.html

### 27. Hotel Melograno
- **id:** `6a030829-2d55-4e49-a1da-c47b571e9307`
- **source:** onboarding
- **slug:** `hotel-melograno-spotorno`
- **città:** Spotorno
- **indirizzo:** Via G. Garibaldi, 21, 17028 Spotorno SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-melograno-spotorno
- **sito:** http://www.hotelmelograno.com/
- **Google Maps:** https://maps.google.com/?cid=3017610572951501926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-melograno-spotorno.it.html

### 28. Hotel Villa Rina
- **id:** `26baec0c-ae62-4f19-8f33-37fb9459af7a`
- **source:** onboarding
- **slug:** `hotel-villa-rina-spotorno`
- **città:** Spotorno
- **indirizzo:** Via T. Berninzoni, 38, 17028 Spotorno SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-rina-spotorno
- **sito:** http://www.villarinahotel.it/
- **Google Maps:** https://maps.google.com/?cid=15705276258768260914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-rina-spotorno.it.html

### 29. La Conchiglia
- **id:** `81f98851-f56d-494b-bf55-edd2397373db`
- **source:** onboarding
- **slug:** `la-conchiglia-spotorno`
- **città:** Spotorno
- **indirizzo:** Vico Santa Caterina, 5, 17028 Spotorno SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-conchiglia-spotorno
- **sito:** http://www.fondazionecarpoforo.it/
- **Google Maps:** https://maps.google.com/?cid=15742558065439692926&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-conchiglia-spotorno.it.html

### 30. Riviera Hotel
- **id:** `ed958d8f-e7f6-474a-90fe-e863367d4e8b`
- **source:** onboarding
- **slug:** `riviera-hotel-spotorno`
- **città:** Spotorno
- **indirizzo:** Via T. Berninzoni, 24, 17028 Spotorno SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/riviera-hotel-spotorno
- **sito:** http://www.rivierahotel.it/
- **Google Maps:** https://maps.google.com/?cid=7053785633668163200&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/riviera-hotel-spotorno.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
