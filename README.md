# Autobiography of an Aghori — Free PDF Download Page

Official landing page for **Autobiography of an Aghori** by K. Bhatia.

## Live URL
- `https://k-bhatia2.github.io/autobiography-of-an-aghori/`

## Setup Checklist

1. **Upload the Book PDF**
   - Place `Autobiography-of-an-Aghori-K-Bhatia.pdf` in the root of this repository (same folder as `index.html`).
2. **Connect Google Sheets (Apps Script)**
   - Create a new Google Sheet (`sheets.new`).
   - Open **Extensions → Apps Script**, paste [`apps-script/Code.gs`](./apps-script/Code.gs), and save.
   - Click **Deploy → New deployment → Web app** (*Execute as: Me*, *Who has access: Anyone*).
   - Copy the generated `/exec` URL and paste it into `GOOGLE_APPS_SCRIPT_URL` in `index.html`.
