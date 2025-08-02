// SLAMS - Google Apps Script Backend
// Version 1.0 - Basic Form Processing and Email Alerts

// Configuration
const CONFIG = {
  SHEET_NAME: 'LateLogs',
  SPREADSHEET_ID: 'YOUR_SPREADSHEET_ID', // Replace with your Google Sheet ID
  EMAIL_CONFIG: {
    PRINCIPAL_EMAIL: 'principal@chinmayavidyalaya.edu.in',
    ADMIN_EMAIL: 'admin@chinmayavidyalaya.edu.in',
    DAILY_SUMMARY_TIME: '16:00', // 4 PM
    WEEKLY_THRESHOLD: 3 // Send alert if student is late 3+ times in a week
  }
};

/**
 * Web App Entry Point - Handles POST requests from the frontend
 */
function doPost(e) {
  try {
    // Parse the incoming data
    const data = JSON.parse(e.postData.contents);
    
    // Validate the data
    if (!validateEntryData(data)) {
      return ContentService
        .createTextOutput(JSON.stringify({ success: false, error: 'Invalid data' }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Store the entry in Google Sheets
    const entryId = storeEntryInSheet(data);
    
    // Check if student has exceeded weekly threshold
    checkWeeklyThreshold(data);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({ 
        success: true, 
        entryId: entryId,
        message: 'Entry logged successfully' 
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    console.error('Error processing entry:', error);
    return ContentService
      .createTextOutput(JSON.stringify({ 
        success: false, 
        error: 'Internal server error' 
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Web App Entry Point - Handles GET requests (for testing)
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ 
      status: 'SLAMS API is running',
      version: '1.0',
      timestamp: new Date().toISOString()
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Validates the entry data
 */
function validateEntryData(data) {
  const requiredFields = ['studentName', 'rollNumber', 'className', 'section', 'date', 'time', 'reason'];
  
  for (const field of requiredFields) {
    if (!data[field] || data[field].trim() === '') {
      return false;
    }
  }
  
  return true;
}

/**
 * Stores the entry in Google Sheets
 */
function storeEntryInSheet(data) {
  const sheet = getSheet();
  const entryId = generateEntryId();
  
  const rowData = [
    entryId,
    data.studentName,
    data.rollNumber,
    data.className,
    data.section,
    data.date,
    data.time,
    data.reason,
    data.notes || '',
    new Date().toISOString(),
    Session.getActiveUser().getEmail() || 'System'
  ];
  
  sheet.appendRow(rowData);
  
  return entryId;
}

/**
 * Gets or creates the main sheet
 */
function getSheet() {
  const spreadsheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(CONFIG.SHEET_NAME);
  
  if (!sheet) {
    sheet = spreadsheet.insertSheet(CONFIG.SHEET_NAME);
    setupSheetHeaders(sheet);
  }
  
  return sheet;
}

/**
 * Sets up the sheet headers
 */
function setupSheetHeaders(sheet) {
  const headers = [
    'Entry ID',
    'Student Name',
    'Roll Number',
    'Class',
    'Section',
    'Date',
    'Time',
    'Reason',
    'Notes',
    'Timestamp',
    'Logged By'
  ];
  
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  sheet.getRange(1, 1, 1, headers.length).setBackground('#4285f4');
  sheet.getRange(1, 1, 1, headers.length).setFontColor('white');
  
  // Freeze the header row
  sheet.setFrozenRows(1);
}

/**
 * Generates a unique entry ID
 */
function generateEntryId() {
  return 'SLAMS_' + new Date().getTime() + '_' + Math.random().toString(36).substr(2, 9);
}

/**
 * Checks if a student has exceeded the weekly threshold and sends email alert
 */
function checkWeeklyThreshold(data) {
  const sheet = getSheet();
  const dataRange = sheet.getDataRange();
  const values = dataRange.getValues();
  
  // Skip header row
  const entries = values.slice(1);
  
  // Filter entries for this student in the current week
  const weekStart = getWeekStart();
  const weekEnd = getWeekEnd();
  
  const studentWeekEntries = entries.filter(entry => {
    const entryDate = new Date(entry[5]); // Date column
    const isSameStudent = entry[1] === data.studentName && entry[2] === data.rollNumber;
    const isInWeek = entryDate >= weekStart && entryDate <= weekEnd;
    
    return isSameStudent && isInWeek;
  });
  
  // If student has exceeded threshold, send email alert
  if (studentWeekEntries.length >= CONFIG.EMAIL_CONFIG.WEEKLY_THRESHOLD) {
    sendWeeklyThresholdAlert(data, studentWeekEntries.length);
  }
}

/**
 * Sends email alert when student exceeds weekly threshold
 */
function sendWeeklyThresholdAlert(studentData, lateCount) {
  const subject = `⚠️ Late Arrival Alert - ${studentData.studentName} (Class ${studentData.className}-${studentData.section})`;
  
  const body = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #d32f2f;">Late Arrival Alert</h2>
      
      <p><strong>Student Details:</strong></p>
      <ul>
        <li><strong>Name:</strong> ${studentData.studentName}</li>
        <li><strong>Roll Number:</strong> ${studentData.rollNumber}</li>
        <li><strong>Class:</strong> ${studentData.className}-${studentData.section}</li>
      </ul>
      
      <p><strong>Alert:</strong> This student has been late <strong>${lateCount} times</strong> this week.</p>
      
      <p><strong>Today's Entry:</strong></p>
      <ul>
        <li><strong>Date:</strong> ${studentData.date}</li>
        <li><strong>Time:</strong> ${studentData.time}</li>
        <li><strong>Reason:</strong> ${studentData.reason}</li>
        ${studentData.notes ? `<li><strong>Notes:</strong> ${studentData.notes}</li>` : ''}
      </ul>
      
      <p style="color: #666; font-size: 12px;">
        This is an automated alert from SLAMS (Smart Late Arrival Management System).
      </p>
    </div>
  `;
  
  // Send to principal and admin
  const recipients = [CONFIG.EMAIL_CONFIG.PRINCIPAL_EMAIL, CONFIG.EMAIL_CONFIG.ADMIN_EMAIL];
  
  GmailApp.sendEmail(recipients.join(','), subject, '', {
    htmlBody: body
  });
}

/**
 * Daily summary trigger function
 */
function sendDailySummary() {
  const sheet = getSheet();
  const dataRange = sheet.getDataRange();
  const values = dataRange.getValues();
  
  // Skip header row
  const entries = values.slice(1);
  
  // Filter today's entries
  const today = new Date().toISOString().split('T')[0];
  const todayEntries = entries.filter(entry => entry[5] === today);
  
  if (todayEntries.length === 0) {
    return; // No entries today
  }
  
  // Generate summary
  const summary = generateDailySummary(todayEntries);
  
  // Send email
  const subject = `📊 Daily Late Arrival Summary - ${today}`;
  const body = createDailySummaryEmail(summary, today);
  
  GmailApp.sendEmail(CONFIG.EMAIL_CONFIG.PRINCIPAL_EMAIL, subject, '', {
    htmlBody: body
  });
}

/**
 * Generates daily summary statistics
 */
function generateDailySummary(entries) {
  const summary = {
    totalEntries: entries.length,
    byClass: {},
    byReason: {},
    byTime: {
      'Before 8:30': 0,
      '8:30-9:00': 0,
      'After 9:00': 0
    }
  };
  
  entries.forEach(entry => {
    const className = entry[3]; // Class column
    const reason = entry[7]; // Reason column
    const time = entry[6]; // Time column
    
    // Count by class
    summary.byClass[className] = (summary.byClass[className] || 0) + 1;
    
    // Count by reason
    summary.byReason[reason] = (summary.byReason[reason] || 0) + 1;
    
    // Count by time
    const timeStr = time.toString();
    if (timeStr < '08:30') {
      summary.byTime['Before 8:30']++;
    } else if (timeStr <= '09:00') {
      summary.byTime['8:30-9:00']++;
    } else {
      summary.byTime['After 9:00']++;
    }
  });
  
  return summary;
}

/**
 * Creates HTML email for daily summary
 */
function createDailySummaryEmail(summary, date) {
  const classTable = Object.entries(summary.byClass)
    .map(([className, count]) => `<tr><td>Class ${className}</td><td>${count}</td></tr>`)
    .join('');
    
  const reasonTable = Object.entries(summary.byReason)
    .map(([reason, count]) => `<tr><td>${reason}</td><td>${count}</td></tr>`)
    .join('');
    
  const timeTable = Object.entries(summary.byTime)
    .map(([timeRange, count]) => `<tr><td>${timeRange}</td><td>${count}</td></tr>`)
    .join('');
  
  return `
    <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto;">
      <h2 style="color: #1976d2;">Daily Late Arrival Summary</h2>
      <p><strong>Date:</strong> ${date}</p>
      <p><strong>Total Late Entries:</strong> ${summary.totalEntries}</p>
      
      <h3 style="color: #388e3c;">Breakdown by Class</h3>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <tr style="background-color: #f5f5f5;">
          <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Class</th>
          <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Count</th>
        </tr>
        ${classTable}
      </table>
      
      <h3 style="color: #388e3c;">Breakdown by Reason</h3>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <tr style="background-color: #f5f5f5;">
          <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Reason</th>
          <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Count</th>
        </tr>
        ${reasonTable}
      </table>
      
      <h3 style="color: #388e3c;">Breakdown by Time</h3>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <tr style="background-color: #f5f5f5;">
          <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Time Range</th>
          <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Count</th>
        </tr>
        ${timeTable}
      </table>
      
      <p style="color: #666; font-size: 12px;">
        This is an automated daily summary from SLAMS (Smart Late Arrival Management System).
      </p>
    </div>
  `;
}

/**
 * Utility function to get week start date
 */
function getWeekStart() {
  const now = new Date();
  const dayOfWeek = now.getDay();
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - dayOfWeek);
  weekStart.setHours(0, 0, 0, 0);
  return weekStart;
}

/**
 * Utility function to get week end date
 */
function getWeekEnd() {
  const weekStart = getWeekStart();
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);
  weekEnd.setHours(23, 59, 59, 999);
  return weekEnd;
}

/**
 * Sets up the daily trigger for summary emails
 */
function setupDailyTrigger() {
  // Delete existing triggers
  const triggers = ScriptApp.getProjectTriggers();
  triggers.forEach(trigger => {
    if (trigger.getHandlerFunction() === 'sendDailySummary') {
      ScriptApp.deleteTrigger(trigger);
    }
  });
  
  // Create new daily trigger at 4 PM
  const [hour, minute] = CONFIG.EMAIL_CONFIG.DAILY_SUMMARY_TIME.split(':');
  ScriptApp.newTrigger('sendDailySummary')
    .timeBased()
    .everyDays(1)
    .atHour(parseInt(hour))
    .nearMinute(parseInt(minute))
    .create();
}

/**
 * Test function to manually trigger daily summary
 */
function testDailySummary() {
  sendDailySummary();
}

/**
 * Test function to manually trigger weekly threshold check
 */
function testWeeklyThreshold() {
  const testData = {
    studentName: 'Test Student',
    rollNumber: 'TEST001',
    className: '10',
    section: 'A',
    date: new Date().toISOString().split('T')[0],
    time: '08:45',
    reason: 'Traffic'
  };
  
  checkWeeklyThreshold(testData);
}