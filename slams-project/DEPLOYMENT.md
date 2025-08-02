# 🚀 SLAMS Deployment Guide

**Step-by-step instructions to deploy SLAMS Version 1.0**

## 📋 Prerequisites

- Google Account
- Access to Google Sheets and Google Apps Script
- Basic understanding of web technologies

## 🔧 Step 1: Create Google Sheet

1. **Go to Google Sheets**
   - Visit [sheets.google.com](https://sheets.google.com)
   - Click "Blank" to create a new spreadsheet

2. **Name the Spreadsheet**
   - Rename it to "SLAMS - Late Arrival Logs"
   - This will be your database

3. **Get the Spreadsheet ID**
   - Look at the URL: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`
   - Copy the `SPREADSHEET_ID` (the long string between `/d/` and `/edit`)
   - Save this ID for later use

## 🔧 Step 2: Set up Google Apps Script

1. **Create New Project**
   - Go to [script.google.com](https://script.google.com)
   - Click "New project"
   - Name it "SLAMS Backend"

2. **Replace Default Code**
   - Delete the default `Code.gs` content
   - Copy the entire content from `apps_script.gs`
   - Paste it into the Apps Script editor

3. **Update Configuration**
   - Find the `CONFIG` section at the top
   - Replace `YOUR_SPREADSHEET_ID` with your actual Spreadsheet ID
   - Update email addresses:
     ```javascript
     EMAIL_CONFIG: {
       PRINCIPAL_EMAIL: 'your-principal@school.edu.in',
       ADMIN_EMAIL: 'your-admin@school.edu.in',
       DAILY_SUMMARY_TIME: '16:00',
       WEEKLY_THRESHOLD: 3
     }
     ```

4. **Save the Project**
   - Click "Save" (Ctrl+S or Cmd+S)
   - Give it a name like "SLAMS Backend"

## 🔧 Step 3: Deploy as Web App

1. **Deploy the Script**
   - Click "Deploy" → "New deployment"
   - Choose "Web app" as the type

2. **Configure Deployment**
   - **Execute as**: "Me" (your Google account)
   - **Who has access**: "Anyone" (for easy access)
   - Click "Deploy"

3. **Authorize the App**
   - Click "Authorize access"
   - Choose your Google account
   - Click "Advanced" → "Go to SLAMS Backend (unsafe)"
   - Click "Allow"

4. **Get the Web App URL**
   - Copy the Web App URL
   - It will look like: `https://script.google.com/macros/s/AKfycbz.../exec`
   - Save this URL for the next step

## 🔧 Step 4: Update Frontend

1. **Open the JavaScript File**
   - Open `js/app.js` in a text editor

2. **Update the Apps Script URL**
   - Find this line:
     ```javascript
     this.appsScriptUrl = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL';
     ```
   - Replace `YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL` with your actual Web App URL

3. **Save the File**
   - Save `js/app.js`

## 🔧 Step 5: Set up Automated Triggers

1. **Go to Triggers**
   - In Google Apps Script, click the clock icon (Triggers)
   - Click "Add Trigger"

2. **Configure Daily Summary Trigger**
   - **Function**: `setupDailyTrigger`
   - **Event source**: "From Apps Script"
   - **Event type**: "Time-driven"
   - **Time**: "Day timer"
   - **Time**: "4pm to 5pm"
   - Click "Save"

3. **Verify Trigger**
   - You should see the trigger listed
   - It will run daily at 4 PM to send summary emails

## 🔧 Step 6: Test the System

1. **Open the Main Page**
   - Open `index.html` in a web browser
   - You should see the SLAMS form

2. **Test Form Submission**
   - Fill out the form with test data
   - Click "Log Late Entry"
   - Check your Google Sheet - you should see a new row

3. **Test Email Functionality**
   - In Google Apps Script, run the function `testDailySummary()`
   - Check your email for the test summary

4. **Test Weekly Threshold**
   - Run `testWeeklyThreshold()` in Apps Script
   - This will test the alert system

## 🔧 Step 7: Deploy to Web Server (Optional)

1. **Upload Files**
   - Upload all files to your web server:
     - `index.html`
     - `js/app.js`
     - `test.html`
     - `README.md`

2. **Configure Web Server**
   - Ensure the server supports static files
   - Set proper MIME types for JavaScript files

3. **Test Online**
   - Access your website
   - Test the form functionality
   - Verify data is being sent to Google Sheets

## 🧪 Testing Checklist

- [ ] Form loads correctly
- [ ] Form validation works
- [ ] Data is stored in Google Sheets
- [ ] Success/error messages display
- [ ] Statistics update correctly
- [ ] Email alerts work
- [ ] Daily summary emails are sent
- [ ] CSV export works
- [ ] Mobile responsiveness works

## 🔒 Security Notes

1. **Access Control**
   - The web app is set to "Anyone" for easy access
   - For production, consider implementing authentication

2. **Data Privacy**
   - Student data is stored in Google Sheets
   - Ensure proper access controls on the sheet
   - Consider data retention policies

3. **Email Limits**
   - Google Apps Script has daily email limits
   - Free accounts: 100 emails/day
   - Monitor usage to avoid hitting limits

## 🆘 Troubleshooting

### Common Issues

**"Script not found" error:**
- Verify the Web App URL is correct
- Check that the Apps Script is deployed as a web app
- Ensure "Who has access" is set to "Anyone"

**"Spreadsheet not found" error:**
- Verify the Spreadsheet ID is correct
- Ensure you have edit access to the spreadsheet
- Check that the sheet exists

**Emails not sending:**
- Verify email addresses are correct
- Check Apps Script execution logs
- Ensure triggers are set up correctly

**Form not submitting:**
- Check browser console for errors
- Verify Apps Script URL is correct
- Test the Apps Script directly

### Getting Help

1. **Check Logs**
   - In Google Apps Script, go to "Executions"
   - Look for error messages

2. **Test Functions**
   - Run test functions in Apps Script
   - Check if they complete successfully

3. **Verify Permissions**
   - Ensure all necessary permissions are granted
   - Check that email sending is enabled

## 🎉 Success!

Once all steps are completed and tested, your SLAMS system is ready for use!

- Gate security can use the form to log late arrivals
- Administrators will receive automated emails
- Data is stored securely in Google Sheets
- Reports can be generated and exported

---

**SLAMS Version 1.0** - Ready for deployment! 🚀