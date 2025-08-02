# 🎓 SLAMS - Smart Late Arrival Management System

**Version 1.0** - Basic Form and Google Sheets Integration

A comprehensive web-based system for managing student late arrivals at Chinmaya Vidyalaya, featuring automated email alerts and Google Sheets integration.

## 🚀 Features (Version 1.0)

### ✅ Core Features
- **Late Entry Form**: Clean, mobile-friendly web form for logging student late arrivals
- **Google Sheets Integration**: Automatic data storage in Google Sheets
- **Real-time Statistics**: Live counters for today, week, and month
- **Email Alerts**: Automated alerts when students exceed weekly threshold (3+ late arrivals)
- **Daily Summaries**: Automated daily summary emails to principal at 4 PM
- **Data Export**: CSV export functionality for reports

### 📱 Mobile-Friendly Design
- Responsive design using Tailwind CSS
- Optimized for tablets used by gate security
- Touch-friendly interface elements

## 🛠️ Setup Instructions

### Prerequisites
- Google Account with access to Google Sheets and Google Apps Script
- Basic knowledge of Google Apps Script (or follow the setup guide)

### Step 1: Create Google Sheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "SLAMS - Late Arrival Logs"
4. Copy the Spreadsheet ID from the URL (the long string between `/d/` and `/edit`)

### Step 2: Set up Google Apps Script
1. Go to [Google Apps Script](https://script.google.com)
2. Create a new project
3. Name it "SLAMS Backend"
4. Replace the default code with the contents of `apps_script.gs`
5. Update the `SPREADSHEET_ID` in the CONFIG section with your sheet ID
6. Update the email addresses in `EMAIL_CONFIG`:
   ```javascript
   EMAIL_CONFIG: {
     PRINCIPAL_EMAIL: 'your-principal@school.edu.in',
     ADMIN_EMAIL: 'your-admin@school.edu.in',
     DAILY_SUMMARY_TIME: '16:00', // 4 PM
     WEEKLY_THRESHOLD: 3
   }
   ```

### Step 3: Deploy as Web App
1. Click "Deploy" → "New deployment"
2. Choose "Web app" as the type
3. Set "Execute as" to "Me"
4. Set "Who has access" to "Anyone"
5. Click "Deploy"
6. Copy the Web App URL

### Step 4: Update Frontend
1. Open `js/app.js`
2. Replace `YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL` with your actual Web App URL
3. Save the file

### Step 5: Set up Triggers
1. In Google Apps Script, go to "Triggers" (clock icon)
2. Click "Add Trigger"
3. Set up the daily summary trigger:
   - Function: `setupDailyTrigger`
   - Event source: "From Apps Script"
   - Event type: "Time-driven"
   - Time: "Day timer"
   - Time: "4pm to 5pm"
4. Click "Save"

### Step 6: Test the System
1. Open `index.html` in a web browser
2. Fill out the form with test data
3. Submit and verify the entry appears in your Google Sheet
4. Test the email functionality by running `testDailySummary()` in Apps Script

## 📁 File Structure

```
slams-project/
├── index.html          # Main late entry form
├── js/
│   └── app.js         # Frontend JavaScript logic
├── apps_script.gs     # Google Apps Script backend
└── README.md          # This file
```

## 🎯 Usage

### For Gate Security
1. Open the web form on a tablet or computer
2. Fill in student details:
   - Student Name
   - Roll Number
   - Class & Section
   - Date (auto-filled with today)
   - Time (click to auto-fill current time)
   - Reason (select from dropdown or choose "Other")
   - Additional notes (optional)
3. Click "Log Late Entry"
4. Form will show success message and reset

### For Administrators
- **Daily Summary**: Automatically sent to principal at 4 PM
- **Weekly Alerts**: Sent when students exceed 3 late arrivals in a week
- **Data Export**: Use browser console to run `SLAMS.exportToCSV()`

## 🔧 Configuration

### Email Settings
Edit the `EMAIL_CONFIG` in `apps_script.gs`:
- `PRINCIPAL_EMAIL`: Principal's email address
- `ADMIN_EMAIL`: Admin's email address
- `DAILY_SUMMARY_TIME`: Time for daily summary (24-hour format)
- `WEEKLY_THRESHOLD`: Number of late arrivals before sending alert

### Google Sheet Structure
The system automatically creates a sheet named "LateLogs" with columns:
- Entry ID
- Student Name
- Roll Number
- Class
- Section
- Date
- Time
- Reason
- Notes
- Timestamp
- Logged By

## 🧪 Testing

### Test Functions in Apps Script
1. `testDailySummary()`: Manually trigger daily summary email
2. `testWeeklyThreshold()`: Test weekly threshold alert
3. `setupDailyTrigger()`: Set up automated daily triggers

### Test Data Export
Open browser console and run:
```javascript
SLAMS.exportToCSV()  // Export all data as CSV
SLAMS.clearData()    // Clear all test data
```

## 🔒 Security Considerations

- **Access Control**: Web app is set to "Anyone" for easy access. Consider implementing authentication for production use.
- **Data Validation**: All form data is validated both client-side and server-side
- **Email Limits**: Google Apps Script has daily email sending limits (100 emails/day for free accounts)

## 🚀 Next Versions

### Version 2.0 (Planned)
- Admin dashboard with charts and analytics
- Advanced filtering and reporting
- User authentication system
- Mobile app interface

### Version 3.0 (Planned)
- AI-powered insights and recommendations
- Advanced analytics and trend analysis
- Integration with school management system

### Version 4.0 (Planned)
- Complete school management integration
- Advanced reporting and analytics
- Mobile app with push notifications

## 🆘 Troubleshooting

### Common Issues

**Form not submitting:**
- Check if Apps Script URL is correct in `app.js`
- Verify Apps Script is deployed as web app
- Check browser console for errors

**Emails not sending:**
- Verify email addresses in CONFIG
- Check Apps Script execution logs
- Ensure triggers are set up correctly

**Data not appearing in sheet:**
- Verify Spreadsheet ID is correct
- Check Apps Script execution logs
- Ensure sheet has proper permissions

### Getting Help
1. Check Apps Script execution logs in the Apps Script editor
2. Use browser developer tools to check for JavaScript errors
3. Verify all configuration settings are correct

## 📞 Support

For technical support or questions about SLAMS:
- Check the troubleshooting section above
- Review Apps Script execution logs
- Ensure all setup steps have been completed correctly

---

**SLAMS Version 1.0** - Smart Late Arrival Management System for Chinmaya Vidyalaya