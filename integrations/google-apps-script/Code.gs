const BRAND = {
  name: "SUPER Chris Pies and Pastries",
  email: "superchrispiesandpastries@gmail.com",
  folderName: "SUPER Chris CRM",
  spreadsheetName: "SUPER Chris Enquiries and Orders",
};

const HEADERS = [
  "Submitted at",
  "Reference",
  "Type",
  "Customer name",
  "Customer email",
  "Phone",
  "Items / subject",
  "Date needed",
  "Notes / message",
  "Status",
  "Language",
  "Source",
];

/** Run once while signed into the SUPER Chris Google account. */
function setup() {
  const properties = PropertiesService.getScriptProperties();
  let folderId = properties.getProperty("CRM_FOLDER_ID");
  let folder = folderId ? DriveApp.getFolderById(folderId) : null;
  if (!folder) {
    folder = DriveApp.createFolder(BRAND.folderName);
    properties.setProperty("CRM_FOLDER_ID", folder.getId());
  }

  let spreadsheetId = properties.getProperty("CRM_SPREADSHEET_ID");
  let spreadsheet;
  if (spreadsheetId) {
    try {
      spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    } catch (error) {
      spreadsheet = null;
    }
  }
  if (!spreadsheet) {
    spreadsheet = SpreadsheetApp.create(BRAND.spreadsheetName);
    DriveApp.getFileById(spreadsheet.getId()).moveTo(folder);
    properties.setProperty("CRM_SPREADSHEET_ID", spreadsheet.getId());
  }

  ensureSheet_(spreadsheet, "Enquiries");
  ensureSheet_(spreadsheet, "Orders");
  const unusedDefaultSheet = spreadsheet.getSheetByName("Sheet1");
  if (unusedDefaultSheet && unusedDefaultSheet.getLastRow() === 0 && spreadsheet.getSheets().length > 2) {
    spreadsheet.deleteSheet(unusedDefaultSheet);
  }
  if (!properties.getProperty("WEBHOOK_SECRET")) {
    properties.setProperty("WEBHOOK_SECRET", Utilities.getUuid() + Utilities.getUuid());
  }
  properties.setProperty("NOTIFICATION_EMAIL", BRAND.email);

  Logger.log("CRM spreadsheet: " + spreadsheet.getUrl());
  Logger.log("Webhook secret (copy to Vercel as GOOGLE_APPS_SCRIPT_SECRET): " + properties.getProperty("WEBHOOK_SECRET"));
  return spreadsheet.getUrl();
}

function ensureSheet_(spreadsheet, name) {
  let sheet = spreadsheet.getSheetByName(name);
  if (!sheet) sheet = spreadsheet.insertSheet(name);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length)
      .setBackground("#6d2818")
      .setFontColor("#ffffff")
      .setFontWeight("bold");
    sheet.autoResizeColumns(1, HEADERS.length);
    sheet.getRange(1, 1, sheet.getMaxRows(), HEADERS.length).createFilter();
  }
  return sheet;
}

function doPost(event) {
  try {
    const payload = JSON.parse(event && event.postData && event.postData.contents || "{}");
    const properties = PropertiesService.getScriptProperties();
    const expectedSecret = properties.getProperty("WEBHOOK_SECRET");
    if (!expectedSecret || !payload.secret || payload.secret !== expectedSecret) {
      return json_({ ok: false, error: "unauthorized" });
    }

    const data = payload.submission || {};
    const type = data.type === "order" ? "order" : data.type === "enquiry" ? "enquiry" : "";
    const name = clean_(data.name, 120);
    const email = clean_(data.email, 254);
    const phone = clean_(data.phone, 40);
    const items = clean_(data.item, 1500);
    const message = clean_(data.message, 4000);
    const dateNeeded = clean_(data.dateNeeded, 40);
    const notes = clean_(data.notes, 2000);
    const language = data.locale === "sw" ? "sw" : "en";

    if (!type || name.length < 2 || (type === "enquiry" && (!message || !email)) || (type === "order" && !items)) {
      return json_({ ok: false, error: "invalid_submission" });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json_({ ok: false, error: "invalid_email" });
    }

    const spreadsheetId = properties.getProperty("CRM_SPREADSHEET_ID");
    if (!spreadsheetId) return json_({ ok: false, error: "crm_not_initialized" });
    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    const sheet = spreadsheet.getSheetByName(type === "order" ? "Orders" : "Enquiries");
    if (!sheet) return json_({ ok: false, error: "crm_sheet_missing" });

    const reference = "SC-" + Utilities.getUuid().slice(0, 8).toUpperCase();
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      sheet.appendRow([
        new Date(),
        reference,
        type,
        safeCell_(name),
        safeCell_(email),
        safeCell_(phone),
        safeCell_(type === "order" ? items : "General enquiry"),
        safeCell_(dateNeeded),
        safeCell_(type === "order" ? notes : message),
        "New",
        language,
        "Website",
      ]);
    } finally {
      lock.releaseLock();
    }

    sendNotifications_(properties, { reference, type, name, email, phone, items, message, dateNeeded, notes });
    return json_({ ok: true, reference: reference });
  } catch (error) {
    console.error(error);
    return json_({ ok: false, error: "server_error" });
  }
}

function sendNotifications_(properties, data) {
  const recipient = properties.getProperty("NOTIFICATION_EMAIL") || BRAND.email;
  const subject = (data.type === "order" ? "New website order request " : "New website enquiry ") + data.reference;
  const body = [
    "A new request was submitted on the SUPER Chris website.",
    "Reference: " + data.reference,
    "Type: " + data.type,
    "Name: " + data.name,
    "Email: " + (data.email || "Not provided"),
    "Phone: " + (data.phone || "Not provided"),
    "Items / subject: " + (data.items || "General enquiry"),
    "Date needed: " + (data.dateNeeded || "Not specified"),
    "Details: " + (data.message || data.notes || "None"),
    "\nOpen the SUPER Chris Enquiries and Orders spreadsheet in Drive to manage its status.",
  ].join("\n");

  try {
    MailApp.sendEmail(recipient, subject, body);
  } catch (error) {
    console.error("Admin notification failed: " + error);
  }

  if (data.email) {
    const greeting = data.type === "order"
      ? "Thanks for sending your order request."
      : "Thanks for contacting us.";
    const acknowledgement = [
      "Hello " + data.name + ",",
      "",
      greeting + " We have received it (reference " + data.reference + ").",
      "Our team will follow up to confirm availability, pricing and any collection or delivery details.",
      "",
      "SUPER Chris Pies and Pastries",
      BRAND.email,
    ].join("\n");
    try {
      MailApp.sendEmail(data.email, "We received your request — " + data.reference, acknowledgement);
    } catch (error) {
      console.error("Customer acknowledgement failed: " + error);
    }
  }
}

function clean_(value, maxLength) {
  return String(value == null ? "" : value).trim().slice(0, maxLength);
}

// Prevent customer text from being interpreted as a spreadsheet formula.
function safeCell_(value) {
  const text = String(value == null ? "" : value);
  return /^[=+@\-]/.test(text) ? "'" + text : text;
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
