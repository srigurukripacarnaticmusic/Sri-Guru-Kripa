# 🎓 SLAMS v1.0 - Smart Late Arrival Management System

**For Chinmaya Vidyalaya**

A simple, web-based system to log and manage student late arrivals using Google Sheets as the database and Google Apps Script for backend processing.

## 🚀 Version 1.0 Features

- ✅ **Simple Web Form**: Clean, mobile-friendly interface for logging late arrivals
- ✅ **Google Sheets Integration**: Automatic data storage in Google Sheets
- ✅ **Real-time Validation**: Form validation with user-friendly error messages
- ✅ **Unique Entry IDs**: Auto-generated unique identifiers for each entry
- ✅ **Responsive Design**: Works perfectly on mobile devices for gate staff
- ✅ **Reason Categories**: Predefined reasons with custom option

## 📋 Project Structure

```
SLAMS/
├── index.html          # Main web form for late arrival entry
├── apps-script.js      # Google Apps Script backend code
└── README.md          # Setup instructions (this file)
```

## 🔧 Setup Instructions

### Step 1: Create Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "SLAMS - Late Arrivals Database"
4. Copy the spreadsheet ID from the URL:
   ```
   https://docs.google.com/spreadsheets/d/[SPREADSHEET_ID]/edit
   ```

### Step 2: Setup Google Apps Script

1. Go to [Google Apps Script](https://script.google.com)
2. Click "New Project"
3. Replace the default code with the contents of `apps-script.js`
4. Update the configuration:
   ```javascript
   const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID_HERE'; // Paste your Sheet ID here
   ```
5. Save the project (Ctrl+S) and name it "SLAMS Backend"

### Step 3: Run Initial Setup

1. In Apps Script, select the `setupSheet` function from the dropdown
2. Click the "Run" button (▶️)
3. Grant permissions when prompted
4. Check your Google Sheet - it should now have formatted headers

### Step 4: Deploy Web App

1. In Apps Script, click "Deploy" → "New deployment"
2. Choose type: "Web app"
3. Configure:
   - **Execute as**: Me
   - **Who has access**: Anyone
4. Click "Deploy"
5. Copy the Web App URL

### Step 5: Update HTML Form

1. Open `index.html`
2. Find this line:
   ```javascript
   const APPS_SCRIPT_URL = 'YOUR_APPS_SCRIPT_WEB_APP_URL_HERE';
   ```
3. Replace with your actual Web App URL
4. Save the file

### Step 6: Test the System

1. Open `index.html` in a web browser
2. Fill out the form with test data
3. Submit the form
4. Check your Google Sheet for the new entry
5. Verify the success message appears

## 📊 Google Sheet Structure

The system creates a sheet named "LateLogs" with these columns:

| Column | Description | Example |
|--------|-------------|---------|
| Timestamp | ISO timestamp | 2024-01-15T08:30:00.000Z |
| Entry ID | Unique identifier | LATE24011501 |
| Student Name | Full student name | John Doe |
| Class | Student's class | 10 |
| Section | Class section | A |
| Roll Number | Student's roll number | 15 |
| Date | Date of late arrival | 2024-01-15 |
| Arrival Time | Time student arrived | 08:30 |
| Reason | Reason for being late | Traffic Congestion |
| Status | Entry status | Active |
| Created At | Indian formatted timestamp | 15/1/2024, 2:00:00 pm |

## 🎯 Usage Instructions

### For Gate Staff/Teachers:

1. Open the web form on any device
2. Fill in all required fields:
   - Student Name
   - Class and Section
   - Roll Number
   - Date (auto-filled with today)
   - Arrival Time (auto-filled with current time)
   - Reason for late arrival
3. Click "Log Late Arrival"
4. Wait for success confirmation
5. Form automatically resets for next entry

### For Admin:

- Access Google Sheet directly to view all entries
- Use built-in Google Sheets filters and sorting
- Export data as needed (CSV, Excel, PDF)

## 🔍 Testing Functions

The Apps Script includes several testing functions:

```javascript
// Test the complete setup
testSetup()

// Clean up test entries
cleanupTestEntries()

// Get statistics
getStats()

// Get all entries
getAllEntries()
```

## 🚧 Troubleshooting

### Form Not Submitting
- Check if the Apps Script Web App URL is correct
- Verify the Web App is deployed with "Anyone" access
- Check browser console for error messages

### Data Not Appearing in Sheet
- Ensure the SPREADSHEET_ID is correct in Apps Script
- Run the `setupSheet()` function manually
- Check Apps Script execution logs for errors

### Permission Issues
- Re-run the setup function and grant all permissions
- Ensure the Google Account has edit access to the Sheet

## 🔮 Coming in Future Versions

### Version 2.0 - Enhanced UI
- Tailwind CSS styling
- Better mobile experience
- Toast notifications
- Form improvements

### Version 3.0 - Email Alerts
- Automated parent notifications
- Daily summary emails
- Gmail integration

### Version 4.0 - Dashboard
- Visual analytics with Chart.js
- Filtering and search
- Export capabilities

### Version 5.0 - Authentication
- Firebase Auth integration
- Role-based access
- User management

### Version 6.0 - AI Integration
- Smart report generation
- Pattern analysis
- Improvement suggestions

## 📞 Support

For technical issues or questions:
1. Check the troubleshooting section above
2. Review Google Apps Script execution logs
3. Verify all setup steps were completed correctly

## 📄 License

This project is created for educational purposes for Chinmaya Vidyalaya.

---

**SLAMS v1.0** - Smart Late Arrival Management System  
*Making school administration smarter, one entry at a time* 🎓