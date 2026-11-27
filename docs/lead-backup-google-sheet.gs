/**
 * ErnestPath lead backup → Google Sheet (free, 5 minutes)
 *
 * 1. Create a Google Sheet named "ErnestPath Leads".
 * 2. Extensions → Apps Script → delete the sample code → paste this whole file → Save.
 * 3. Deploy → New deployment → type "Web app"
 *      Execute as: Me    Who has access: Anyone
 *    → Deploy → authorise → copy the Web app URL.
 * 4. In Vercel → Settings → Environment Variables add:
 *      LEAD_WEBHOOK_URL = <the Web app URL>
 *    then redeploy. Every form submission now also lands as a row in the sheet.
 *
 * New columns are added automatically when a form sends a field the sheet hasn't seen.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

    var headers = sheet.getLastRow() > 0
      ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]
      : [];
    Object.keys(data).forEach(function (key) {
      if (headers.indexOf(key) === -1) {
        headers.push(key);
        sheet.getRange(1, headers.length).setValue(key).setFontWeight('bold');
      }
    });

    var row = headers.map(function (h) { return data[h] !== undefined ? data[h] : ''; });
    sheet.appendRow(row);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
