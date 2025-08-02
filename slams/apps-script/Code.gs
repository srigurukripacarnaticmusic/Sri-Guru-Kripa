/**
 * SLAMS - Smart Late Arrival Management System
 * Google Apps Script Web App for Chinmaya Vidyalaya
 * Version 1.0 - Basic Form Submission Handler
 */

// Configuration
const SHEET_NAME = 'LateLogs';
const NOTIFICATION_EMAIL = 'principal@chinmayavidyalaya.edu'; // Replace with actual email

/**
 * Web App Entry Point - Handles GET and POST requests
 */
function doPost(e) {
  try {
    // Parse the incoming data
    const data = JSON.parse(e.postData.contents);
    
    // Log the late arrival
    const result = logLateArrival(data);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: 'Late arrival logged successfully',
        data: result
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    console.error('Error in doPost:', error);
    
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        message: 'Failed to log late arrival: ' + error.message
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Handle GET requests (for testing)
 */
function doGet(e) {
  return ContentService
    .createTextOutput('SLAMS API is running. Use POST to submit late arrivals.')
    .setMimeType(ContentService.MimeType.TEXT);
}

/**
 * Log late arrival to Google Sheets
 */
function logLateArrival(data) {
  // Get or create the spreadsheet
  const spreadsheet = getOrCreateSpreadsheet();
  const sheet = getOrCreateSheet(spreadsheet, SHEET_NAME);
  
  // Prepare the row data
  const timestamp = new Date();
  const rowData = [
    timestamp,                    // A: Timestamp
    data.studentName || '',       // B: Student Name
    data.class || '',            // C: Class
    data.section || '',          // D: Section
    data.rollNo || '',           // E: Roll Number
    data.date || '',             // F: Date
    data.time || '',             // G: Time
    data.reason || '',           // H: Reason
    data.reasonDetails || '',    // I: Reason Details
    'Active'                     // J: Status
  ];
  
  // Add the row to the sheet
  sheet.appendRow(rowData);
  
  // Log for debugging
  console.log('Late arrival logged:', {
    student: data.studentName,
    class: data.class,
    section: data.section,
    date: data.date,
    time: data.time
  });
  
  return {
    timestamp: timestamp,
    student: data.studentName,
    class: data.class + data.section
  };
}

/**
 * Get or create the main spreadsheet
 */
function getOrCreateSpreadsheet() {
  const fileName = 'SLAMS - Late Arrival Logs';
  
  // Try to find existing spreadsheet
  const files = DriveApp.getFilesByName(fileName);
  
  if (files.hasNext()) {
    const file = files.next();
    return SpreadsheetApp.openById(file.getId());
  } else {
    // Create new spreadsheet
    const spreadsheet = SpreadsheetApp.create(fileName);
    
    // Share with school email (optional)
    // spreadsheet.addEditor(NOTIFICATION_EMAIL);
    
    return spreadsheet;
  }
}

/**
 * Get or create a sheet with headers
 */
function getOrCreateSheet(spreadsheet, sheetName) {
  let sheet = spreadsheet.getSheetByName(sheetName);
  
  if (!sheet) {
    // Create new sheet
    sheet = spreadsheet.insertSheet(sheetName);
    
    // Add headers
    const headers = [
      'Timestamp',
      'Student Name',
      'Class',
      'Section',
      'Roll Number',
      'Date',
      'Arrival Time',
      'Reason',
      'Reason Details',
      'Status'
    ];
    
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    
    // Format headers
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#4285f4');
    headerRange.setFontColor('white');
    
    // Auto-resize columns
    sheet.autoResizeColumns(1, headers.length);
  }
  
  return sheet;
}

/**
 * Test function to verify setup
 */
function testLogEntry() {
  const testData = {
    studentName: 'Test Student',
    class: '10',
    section: 'A',
    rollNo: 'TEST001',
    date: '2024-01-15',
    time: '08:30',
    reason: 'Traffic',
    reasonDetails: 'Heavy traffic due to road construction'
  };
  
  const result = logLateArrival(testData);
  console.log('Test result:', result);
}

/**
 * Get late arrival statistics (for future dashboard use)
 */
function getLateArrivalStats(startDate, endDate) {
  const spreadsheet = getOrCreateSpreadsheet();
  const sheet = spreadsheet.getSheetByName(SHEET_NAME);
  
  if (!sheet) {
    return { error: 'No data found' };
  }
  
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const rows = data.slice(1);
  
  // Filter by date range if provided
  let filteredRows = rows;
  if (startDate && endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    filteredRows = rows.filter(row => {
      const rowDate = new Date(row[5]); // Date column
      return rowDate >= start && rowDate <= end;
    });
  }
  
  // Calculate statistics
  const stats = {
    totalEntries: filteredRows.length,
    byClass: {},
    byReason: {},
    byDate: {}
  };
  
  filteredRows.forEach(row => {
    const className = row[2] + row[3]; // Class + Section
    const reason = row[7];
    const date = row[5];
    
    // Count by class
    stats.byClass[className] = (stats.byClass[className] || 0) + 1;
    
    // Count by reason
    stats.byReason[reason] = (stats.byReason[reason] || 0) + 1;
    
    // Count by date
    stats.byDate[date] = (stats.byDate[date] || 0) + 1;
  });
  
  return stats;
}

/**
 * Setup function - run this once to initialize
 */
function setup() {
  console.log('Setting up SLAMS...');
  
  // Create the spreadsheet and sheet
  const spreadsheet = getOrCreateSpreadsheet();
  const sheet = getOrCreateSheet(spreadsheet, SHEET_NAME);
  
  console.log('Spreadsheet URL:', spreadsheet.getUrl());
  console.log('Setup complete!');
  
  return {
    spreadsheetUrl: spreadsheet.getUrl(),
    sheetName: SHEET_NAME
  };
}