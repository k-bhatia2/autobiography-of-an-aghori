/**
 * Google Apps Script — Reader Lead Logger for "Autobiography of an Aghori"
 *
 * Setup:
 * 1. Open Google Sheets (https://sheets.new) and name the first sheet tab "Leads" (or keep default).
 * 2. In the menu, click Extensions -> Apps Script.
 * 3. Paste this entire file into Code.gs and click Save.
 * 4. Click Deploy -> New deployment -> Select type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL and paste it into `GOOGLE_APPS_SCRIPT_URL` in index.html.
 */

const SHEET_NAME = 'Leads';

function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    // Add header row if sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'Email', 'WhatsApp', 'Book', 'Source']);
      sheet.getRange(1, 1, 1, 5).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.email || '',
      "'" + (data.whatsapp || ''), // Leading apostrophe preserves +91 formatting in Sheets
      data.book || 'Autobiography of an Aghori',
      data.source || 'github-pages',
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', service: 'Autobiography of an Aghori Lead Logger' }))
    .setMimeType(ContentService.MimeType.JSON);
}
