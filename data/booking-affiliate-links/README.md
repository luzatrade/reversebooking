# Booking.com URL → CJ deep link (workflow)

1. **Export blocchi (30 strutture)**  
   `node scripts/export-booking-link-blocks.mjs`  
   Rigenera `blocks/block-NNN.json` + `block-NNN-prompt.md` e `manifest.json`.

2. **Gemini**  
   Per ogni blocco: incolla `blocks/block-NNN-prompt.md` (o allega il JSON).  
   Salva la risposta in `responses/block-NNN.json` (array con `id`, `booking_com_url`).

3. **Import (prossimo step)**  
   Script agente: valida URL → `buildCjBookingDeepLink()` → aggiorna mappa slug (o tabella Supabase).

## File

| File | Contenuto |
|------|-----------|
| `gemini-booking-links-system.md` | Istruzioni di sistema per Gemini |
| `manifest.json` | Indice blocchi generato |
| `blocks/block-NNN.json` | 30 strutture con metadati HotelsDrop |
| `blocks/block-NNN-prompt.md` | Prompt pronto per chat Gemini |

Garibaldi Rooms è già mappato manualmente in `lib/affiliate/cj-booking.ts`.