// Google Apps Script: paste into Extensions > Apps Script of your Google Sheet.
const TAB = 'Data';
function tab_() {
  const ss = SpreadsheetApp.getActive();
  return ss.getSheetByName(TAB) || ss.insertSheet(TAB);
}
function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents); delete d.synced;
    const sh = tab_();
    if (sh.getLastRow() === 0) sh.appendRow(Object.keys(d));
    const head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
    const row = head.map(h => d[h] === undefined ? '' : d[h]);
    const ids = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().flat() : [];
    const i = ids.indexOf(d.id);                       // same id = update, so re-sync is safe
    if (i >= 0) sh.getRange(i + 2, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
    return ContentService.createTextOutput('ok');
  } finally { lock.releaseLock(); }
}
function doGet() {
  const v = tab_().getDataRange().getValues(); const h = v.shift() || [];
  const out = v.map(r => Object.fromEntries(h.map((k, i) => [k, r[i]])));
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
// Daily backup copy. Add a time-driven trigger for this function.
function dailyBackup() {
  const ss = SpreadsheetApp.getActive();
  const name = 'Backup ' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
  const old = ss.getSheetByName(name); if (old) ss.deleteSheet(old);
  tab_().copyTo(ss).setName(name);
}
