/**
 * SLAMS - Smart Late Arrival Management System
 * Google Apps Script for Chinmaya Vidyalaya
 * Version 1.0 - Basic Form Submission Handler
 */

// Configuration - Update these values
const SHEET_NAME = 'LateLogs';
const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID_HERE'; // Replace with your Google Sheet ID

/**
 * Setup function - Run this once to create the sheet structure
 */
function setupSheet() {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);
    
    // Create sheet if it doesn't exist
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }
    
    // Clear existing content and set headers
    sheet.clear();
    const headers = [
      'Timestamp',
      'Entry ID',
      'Student Name',
      'Class',
      'Section', 
      'Roll Number',
      'Date',
      'Arrival Time',
      'Reason',
      'Status',
      'Created At'
    ];
    
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    
    // Format header row
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setBackground('#4285f4');
    headerRange.setFontColor('white');
    headerRange.setFontWeight('bold');
    headerRange.setHorizontalAlignment('center');
    
    // Set column widths
    sheet.setColumnWidth(1, 150); // Timestamp
    sheet.setColumnWidth(2, 100); // Entry ID
    sheet.setColumnWidth(3, 200); // Student Name
    sheet.setColumnWidth(4, 80);  // Class
    sheet.setColumnWidth(5, 80);  // Section
    sheet.setColumnWidth(6, 100); // Roll Number
    sheet.setColumnWidth(7, 120); // Date
    sheet.setColumnWidth(8, 120); // Arrival Time
    sheet.setColumnWidth(9, 250); // Reason
    sheet.setColumnWidth(10, 100); // Status
    sheet.setColumnWidth(11, 150); // Created At
    
    // Freeze header row
    sheet.setFrozenRows(1);
    
    console.log('Sheet setup completed successfully!');
    return 'Sheet setup completed successfully!';
    
  } catch (error) {
    console.error('Error setting up sheet:', error);
    return 'Error setting up sheet: ' + error.toString();
  }
}

/**
 * Main function to handle POST requests from the web form
 */
function doPost(e) {
  try {
    // Parse the JSON data from the request
    const data = JSON.parse(e.postData.contents);
    
    // Validate required fields
    const requiredFields = ['studentName', 'class', 'section', 'rollNo', 'date', 'arrivalTime', 'reason'];
    for (let field of requiredFields) {
      if (!data[field]) {
        return ContentService
          .createTextOutput(JSON.stringify({
            success: false,
            error: `Missing required field: ${field}`
          }))
          .setMimeType(ContentService.MimeType.JSON);
      }
    }
    
    // Generate unique entry ID
    const entryId = generateEntryId();
    
    // Get current timestamp
    const now = new Date();
    const timestamp = now.toISOString();
    
    // Open the spreadsheet and get the sheet
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);
    
    // Create sheet if it doesn't exist
    if (!sheet) {
      setupSheet();
      sheet = ss.getSheetByName(SHEET_NAME);
    }
    
    // Prepare data for insertion
    const rowData = [
      timestamp,                    // Timestamp
      entryId,                     // Entry ID
      data.studentName,            // Student Name
      data.class,                  // Class
      data.section,                // Section
      parseInt(data.rollNo),       // Roll Number
      data.date,                   // Date
      data.arrivalTime,            // Arrival Time
      data.reason,                 // Reason
      'Active',                    // Status
      now.toLocaleString('en-IN')  // Created At (Indian format)
    ];
    
    // Add the new row
    sheet.appendRow(rowData);
    
    // Log the entry
    console.log(`New late arrival entry: ${data.studentName} (Class ${data.class}-${data.section})`);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        id: entryId,
        message: 'Late arrival logged successfully',
        timestamp: timestamp
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    console.error('Error processing request:', error);
    
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        error: error.toString(),
        message: 'Failed to log late arrival'
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Handle GET requests (for testing)
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      message: 'SLAMS API v1.0 - Smart Late Arrival Management System',
      school: 'Chinmaya Vidyalaya',
      status: 'Active',
      endpoints: {
        POST: 'Submit late arrival data',
        GET: 'API status (this response)'
      }
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Generate a unique entry ID
 */
function generateEntryId() {
  const now = new Date();
  const year = now.getFullYear().toString().substr(-2);
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  
  return `LATE${year}${month}${day}${random}`;
}

/**
 * Get all late arrival entries (for future dashboard use)
 */
function getAllEntries() {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ss.getSheetByName(SHEET_NAME);
    
    if (!sheet) {
      return [];
    }
    
    const data = sheet.getDataRange().getValues();
    const headers = data[0];
    const rows = data.slice(1);
    
    return rows.map(row => {
      const entry = {};
      headers.forEach((header, index) => {
        entry[header] = row[index];
      });
      return entry;
    });
    
  } catch (error) {
    console.error('Error getting entries:', error);
    return [];
  }
}

/**
 * Get entries for a specific student
 */
function getStudentEntries(studentName, className = null, section = null) {
  try {
    const allEntries = getAllEntries();
    
    return allEntries.filter(entry => {
      let match = entry['Student Name'].toLowerCase().includes(studentName.toLowerCase());
      
      if (className) {
        match = match && entry['Class'].toString() === className.toString();
      }
      
      if (section) {
        match = match && entry['Section'].toUpperCase() === section.toUpperCase();
      }
      
      return match;
    });
    
  } catch (error) {
    console.error('Error getting student entries:', error);
    return [];
  }
}

/**
 * Get statistics for dashboard
 */
function getStats() {
  try {
    const allEntries = getAllEntries();
    const today = new Date().toISOString().split('T')[0];
    const thisWeek = new Date();
    thisWeek.setDate(thisWeek.getDate() - 7);
    
    const todayEntries = allEntries.filter(entry => entry['Date'] === today);
    const weekEntries = allEntries.filter(entry => new Date(entry['Date']) >= thisWeek);
    
    // Count by class
    const classCounts = {};
    allEntries.forEach(entry => {
      const className = `Class ${entry['Class']}-${entry['Section']}`;
      classCounts[className] = (classCounts[className] || 0) + 1;
    });
    
    // Count by reason
    const reasonCounts = {};
    allEntries.forEach(entry => {
      const reason = entry['Reason'];
      reasonCounts[reason] = (reasonCounts[reason] || 0) + 1;
    });
    
    return {
      total: allEntries.length,
      today: todayEntries.length,
      thisWeek: weekEntries.length,
      byClass: classCounts,
      byReason: reasonCounts,
      lastUpdated: new Date().toISOString()
    };
    
  } catch (error) {
    console.error('Error getting stats:', error);
    return {
      total: 0,
      today: 0,
      thisWeek: 0,
      byClass: {},
      byReason: {},
      error: error.toString()
    };
  }
}

/**
 * Test function - Run this to test the setup
 */
function testSetup() {
  console.log('Testing SLAMS setup...');
  
  try {
    // Test sheet setup
    const setupResult = setupSheet();
    console.log('Setup result:', setupResult);
    
    // Test data insertion
    const testData = {
      studentName: 'Test Student',
      class: '10',
      section: 'A',
      rollNo: '15',
      date: '2024-01-15',
      arrivalTime: '08:30',
      reason: 'Traffic Congestion'
    };
    
    const mockEvent = {
      postData: {
        contents: JSON.stringify(testData)
      }
    };
    
    const result = doPost(mockEvent);
    console.log('Test submission result:', result.getContent());
    
    // Test stats
    const stats = getStats();
    console.log('Stats:', stats);
    
    return 'Test completed successfully!';
    
  } catch (error) {
    console.error('Test failed:', error);
    return 'Test failed: ' + error.toString();
  }
}

/**
 * Delete test entries (cleanup function)
 */
function cleanupTestEntries() {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ss.getSheetByName(SHEET_NAME);
    
    if (!sheet) {
      return 'No sheet found';
    }
    
    const data = sheet.getDataRange().getValues();
    const headers = data[0];
    const studentNameIndex = headers.indexOf('Student Name');
    
    // Remove test entries
    for (let i = data.length - 1; i >= 1; i--) {
      if (data[i][studentNameIndex] === 'Test Student') {
        sheet.deleteRow(i + 1);
      }
    }
    
    return 'Test entries cleaned up successfully!';
    
  } catch (error) {
    console.error('Error cleaning up:', error);
    return 'Error cleaning up: ' + error.toString();
  }
}