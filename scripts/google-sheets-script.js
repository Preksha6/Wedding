// ============================================================================
// SAKSHI & AMOL ROYAL MARWARI WEDDING RSVP - GOOGLE APPS SCRIPT
// Paste this code in Google Sheets -> Extensions -> Apps Script
// ============================================================================

const SHEET_NAME = 'RSVP Responses';

function initialSetup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  
  // Set up header columns if sheet is empty
  if (sheet.getLastRow() === 0) {
    const headers = [
      'Timestamp',
      'Full Name',
      'Mobile Number',
      'Attending Status',
      'Total Guests',
      'Mehendi',
      'Mayera',
      'Tilak',
      'Sangeet',
      'Haldi',
      'Baraat',
      'Wedding (Shaadi)',
      'Dietary Preference',
      'Blessings / Wishes'
    ];
    sheet.appendRow(headers);
    
    // Format header row with Royal Marwari colors
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setBackground('#741C27');
    headerRange.setFontColor('#FFF4E5');
    headerRange.setFontWeight('bold');
    headerRange.setFontSize(11);
    sheet.setFrozenRows(1);
    
    // Auto resize column widths
    for (let i = 1; i <= headers.length; i++) {
      sheet.autoResizeColumn(i);
    }
  }
}

// Helper to normalize phone numbers (e.g. "+91 98351 22345" -> "9835122345")
function normalizePhone(phone) {
  let digits = String(phone || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.substring(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.substring(1);
  }
  return digits;
}

// Helper to normalize guest name (case-insensitive, trimmed)
function normalizeName(name) {
  return String(name || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

// Handle POST request from wedding website RSVP form (with deduplication / overwrite)
function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      initialSetup();
      sheet = ss.getSheetByName(SHEET_NAME);
    }
    
    const data = JSON.parse(e.postData.contents);
    const ceremonies = data.ceremonies || [];
    const isAttending = (id) => ceremonies.includes(id) ? 'Attending' : 'Not Attending';
    
    const rawMobile = String(data.mobile || '');
    const safeMobile = rawMobile.startsWith('+') ? "'" + rawMobile : rawMobile;

    const newRow = [
      new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      data.fullName || '',
      safeMobile,
      data.attending === 'accepted' ? 'Accepted (Attending)' : 'Declined (Cannot Attend)',
      data.guestCount || (data.attending === 'accepted' ? 1 : 0),
      isAttending('mehendi'),
      isAttending('mayera'),
      isAttending('tilak'),
      isAttending('sangeet'),
      isAttending('haldi'),
      isAttending('baraat'),
      isAttending('wedding'),
      data.dietary || 'Pure Vegetarian',
      data.blessings || ''
    ];

    const inputPhone = normalizePhone(data.mobile);
    const inputName = normalizeName(data.fullName);

    const lastRow = sheet.getLastRow();
    let existingRowIndex = -1;
    const redundantRows = [];

    // Search existing rows for duplicates (starting from row 2, past headers)
    if (lastRow > 1) {
      const dataRange = sheet.getRange(2, 1, lastRow - 1, 3); // Columns: Timestamp, Name, Mobile
      const values = dataRange.getValues();

      for (let i = 0; i < values.length; i++) {
        const rowName = normalizeName(values[i][1]);
        const rowPhone = normalizePhone(values[i][2]);

        const phoneMatches = inputPhone.length >= 7 && rowPhone.length >= 7 && (inputPhone === rowPhone);
        const nameMatches = inputName.length >= 2 && rowName.length >= 2 && (inputName === rowName);

        if (phoneMatches || nameMatches) {
          const currentSheetRow = i + 2;
          if (existingRowIndex === -1) {
            existingRowIndex = currentSheetRow;
          } else {
            // Keep track of any older duplicate rows to clean up
            redundantRows.push(currentSheetRow);
          }
        }
      }
    }

    if (existingRowIndex > 0) {
      // OVERWRITE the existing row with the latest response & new timestamp
      sheet.getRange(existingRowIndex, 1, 1, newRow.length).setValues([newRow]);

      // Delete any extra duplicate rows (from bottom to top)
      for (let d = redundantRows.length - 1; d >= 0; d--) {
        sheet.deleteRow(redundantRows[d]);
      }

      return ContentService
        .createTextOutput(JSON.stringify({ result: 'success', action: 'updated', row: existingRowIndex }))
        .setMimeType(ContentService.MimeType.JSON);
    } else {
      // No duplicate found -> append as a new response
      sheet.appendRow(newRow);
      return ContentService
        .createTextOutput(JSON.stringify({ result: 'success', action: 'added', row: sheet.getLastRow() }))
        .setMimeType(ContentService.MimeType.JSON);
    }
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Utility function: Run once in Apps Script editor to clean up any past duplicates already in the sheet
function cleanExistingDuplicates() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet || sheet.getLastRow() <= 2) return;

  const lastRow = sheet.getLastRow();
  const values = sheet.getRange(2, 1, lastRow - 1, 3).getValues();
  const seen = {};
  const duplicateRows = [];

  // Iterate backwards so we keep the newest submission (highest row index)
  for (let i = values.length - 1; i >= 0; i--) {
    const phone = normalizePhone(values[i][2]);
    const name = normalizeName(values[i][1]);
    const key = phone.length >= 7 ? 'p_' + phone : 'n_' + name;

    if (seen[key]) {
      duplicateRows.push(i + 2);
    } else {
      seen[key] = true;
    }
  }

  for (let r = 0; r < duplicateRows.length; r++) {
    sheet.deleteRow(duplicateRows[r]);
  }
  
  Logger.log('Removed ' + duplicateRows.length + ' duplicate rows.');
}

// Handle GET request (used by Admin Dashboard at #admin to view responses live)
function doGet(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    
    // Fallback to active sheet or first sheet if 'RSVP Responses' tab was not found
    if (!sheet || sheet.getLastRow() <= 1) {
      sheet = ss.getActiveSheet() || ss.getSheets()[0];
    }

    if (!sheet || sheet.getLastRow() <= 1) {
      return ContentService
        .createTextOutput(JSON.stringify([]))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    const values = sheet.getDataRange().getValues();
    const rows = values.slice(1);
    
    // Only return rows that have a guest name
    const validRows = rows.filter(r => r[1] && String(r[1]).trim().length > 0);
    
    const results = validRows.map((r, idx) => ({
      id: 'sheet-' + (idx + 1),
      created_at: r[0],
      fullName: r[1],
      mobile: r[2],
      attending: String(r[3]).toLowerCase().includes('accepted') ? 'accepted' : 'declined',
      guestCount: Number(r[4]) || 1,
      ceremonies: [
        r[5] === 'Attending' ? 'mehendi' : null,
        r[6] === 'Attending' ? 'mayera' : null,
        r[7] === 'Attending' ? 'tilak' : null,
        r[8] === 'Attending' ? 'sangeet' : null,
        r[9] === 'Attending' ? 'haldi' : null,
        r[10] === 'Attending' ? 'baraat' : null,
        r[11] === 'Attending' ? 'wedding' : null,
      ].filter(Boolean),
      dietary: r[12] || '',
      blessings: r[13] || ''
    }));
    
    return ContentService
      .createTextOutput(JSON.stringify(results.reverse()))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify([]))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
