// Script Properties needed: KEY (long secret), FOLDER_ID (your Drive folder)
function doPost(e) {
  const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  const props = PropertiesService.getScriptProperties();
  const req = JSON.parse(e.postData.contents);
  if (!props.getProperty('KEY') || req.key !== props.getProperty('KEY')) return out({error: 'Wrong key'});
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const folder = DriveApp.getFolderById(props.getProperty('FOLDER_ID'));
    const files = folder.getFilesByName('stocks.json');
    const file = files.hasNext() ? files.next() : folder.createFile('stocks.json', '{"trades":{},"prices":{}}');
    const data = JSON.parse(file.getBlob().getDataAsString());
    let changed = false;
    ['trades', 'prices'].forEach(k => Object.entries(req.data[k] || {}).forEach(([id, v]) => {
      if (!data[k][id] || v.u > data[k][id].u) { data[k][id] = v; changed = true; }
    }));
    if (changed) file.setContent(JSON.stringify(data));
    return out({data});
  } finally { lock.releaseLock(); }
}
