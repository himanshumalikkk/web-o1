var SHEET_ID = 'REPLACE_WITH_SHEET_ID'
var SHEET_NAME = 'Sheet1'
var OWNER_EMAIL = 'owner@example.com'

function doPost(e){
  var result = { success: false }
  try{
    var payload = {}
    if (e.postData && e.postData.contents) payload = JSON.parse(e.postData.contents)
    else payload = e.parameter
    var ss = SpreadsheetApp.openById(SHEET_ID)
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME)
    // Columns: Timestamp | Name | Phone | Email | Project Type | Budget | Message
    sheet.appendRow([new Date(), payload.name||'', payload.phone||'', payload.email||'', payload.projectType||'', payload.budget||'', payload.message||''])
    var body = 'New lead:\n\nName: ' + (payload.name||'') + '\nPhone: ' + (payload.phone||'') + '\nEmail: ' + (payload.email||'') + '\nProject Type: ' + (payload.projectType||'') + '\nBudget: ' + (payload.budget||'') + '\nMessage: ' + (payload.message||'')
    MailApp.sendEmail(OWNER_EMAIL, 'New lead from website', body)
    result.success = true
  }catch(err){ result.error = err.toString() }
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON)
}
