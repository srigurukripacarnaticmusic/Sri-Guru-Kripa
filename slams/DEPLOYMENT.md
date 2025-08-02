# 🚀 SLAMS Deployment Guide

**Complete step-by-step guide to deploy SLAMS for Chinmaya Vidyalaya**

## 📋 Prerequisites

- Google account with access to Google Drive and Apps Script
- Basic understanding of web hosting (for frontend deployment)
- Administrative access to school systems

## 🔧 Step 1: Set Up Google Apps Script

### 1.1 Create the Apps Script Project

1. Go to [Google Apps Script](https://script.google.com/)
2. Click **"New Project"**
3. Rename the project to **"SLAMS - Late Arrival System"**

### 1.2 Add the Code

1. Delete the default `myFunction()` code
2. Copy the entire contents of `apps-script/Code.gs`
3. Paste it into the Apps Script editor
4. Save the project (Ctrl+S or Cmd+S)

### 1.3 Run Initial Setup

1. In the Apps Script editor, select the `setup` function from the dropdown
2. Click **Run** (▶️)
3. **Grant permissions** when prompted:
   - Allow access to Google Drive
   - Allow access to Google Sheets
   - Allow access to Gmail (for future email features)
4. Check the execution log - you should see:
   ```
   Setting up SLAMS...
   Spreadsheet URL: https://docs.google.com/spreadsheets/d/...
   Setup complete!
   ```

### 1.4 Test the System

1. Select the `testLogEntry` function
2. Click **Run**
3. Check your Google Drive - you should see a new spreadsheet: **"SLAMS - Late Arrival Logs"**
4. Open the spreadsheet to verify the test entry was added

## 🌐 Step 2: Deploy as Web App

### 2.1 Create Deployment

1. In Apps Script, click **Deploy** → **New Deployment**
2. Click the gear icon ⚙️ next to "Select type"
3. Choose **Web app**
4. Fill in the deployment configuration:
   - **Description**: "SLAMS v1.0 - Late Arrival Management"
   - **Execute as**: Me (your email)
   - **Who has access**: Anyone (for school-wide access)
5. Click **Deploy**

### 2.2 Copy the Web App URL

1. Copy the **Web app URL** (it looks like: `https://script.google.com/macros/s/ABC123.../exec`)
2. Save this URL - you'll need it for the frontend configuration

### 2.3 Test the Web App

1. Open the Web app URL in a browser
2. You should see: "SLAMS API is running. Use POST to submit late arrivals."

## 💻 Step 3: Configure Frontend

### 3.1 Update Configuration

1. Open `config.js`
2. Replace the `APPS_SCRIPT_URL` value:
   ```javascript
   APPS_SCRIPT_URL: 'https://script.google.com/macros/s/YOUR_ACTUAL_SCRIPT_ID/exec',
   ```
3. Update school information if needed:
   ```javascript
   SCHOOL_NAME: 'Your School Name',
   ```

### 3.2 Test Local Setup

1. Open `index.html` in a web browser
2. Fill out the form with test data
3. Submit the form
4. Check that the success message appears
5. Verify the entry appears in your Google Sheets

## 🌍 Step 4: Deploy Frontend

### Option A: Simple Web Hosting

1. **Upload files** to your web hosting service:
   - `index.html`
   - `config.js`
   - `demo.html`
   - `README.md`

2. **Access via domain**: `https://yourschool.com/slams/`

### Option B: GitHub Pages (Free)

1. Create a GitHub repository named `slams`
2. Upload all files to the repository
3. Go to **Settings** → **Pages**
4. Enable GitHub Pages from the main branch
5. Access via: `https://yourusername.github.io/slams/`

### Option C: Google Sites Integration

1. Create a new Google Site for your school
2. Add an **Embed** component
3. Embed the HTML content or link to your hosted version

## 📱 Step 5: School-Wide Deployment

### 5.1 Create User Accounts

For schools using Google Workspace:
1. Share the Google Sheets with relevant staff
2. Provide the web app URL to gate security and teachers
3. Create bookmarks on school tablets/computers

### 5.2 Training

1. **Gate Security Staff**:
   - How to access the form on tablets
   - How to fill out entries quickly
   - What to do if the system is down

2. **Administrative Staff**:
   - How to access the demo page
   - How to export data
   - How to check the Google Sheets

### 5.3 Mobile Setup

For tablets used by gate security:
1. Open the web app URL in the browser
2. Add to home screen for quick access
3. Test in both portrait and landscape modes

## 🔒 Step 6: Security & Permissions

### 6.1 Google Sheets Permissions

1. Open the "SLAMS - Late Arrival Logs" spreadsheet
2. Click **Share**
3. Add relevant staff members:
   - **Principal**: Editor access
   - **Administrative staff**: Viewer access
   - **Gate security**: No direct access (they use the web form)

### 6.2 Apps Script Security

1. In Apps Script, go to **Project Settings**
2. Note the **Script ID** for future reference
3. Keep the deployment settings secure

## 📊 Step 7: Monitoring & Maintenance

### 7.1 Regular Checks

- **Weekly**: Check Google Sheets for data integrity
- **Monthly**: Review Apps Script execution logs
- **Quarterly**: Update configuration if needed

### 7.2 Backup Strategy

1. **Automatic**: Google automatically backs up Sheets and Apps Script
2. **Manual**: Regularly export CSV from demo page
3. **Archive**: Create monthly copies of the spreadsheet

## 🆘 Troubleshooting

### Common Issues

1. **"Permission denied" error**
   - Re-run the setup function in Apps Script
   - Check sharing permissions on the spreadsheet

2. **Form submission fails**
   - Verify the Web app URL in config.js
   - Check Apps Script execution logs
   - Test with demo mode first

3. **Data not appearing in Sheets**
   - Check if the spreadsheet was created correctly
   - Verify the sheet name is "LateLogs"
   - Run testLogEntry() function

### Getting Logs

1. **Apps Script Logs**:
   - Go to Apps Script editor
   - View → Logs or View → Stackdriver Logging

2. **Browser Logs**:
   - Press F12 → Console tab
   - Look for error messages

## 📞 Support Contacts

- **Technical Issues**: IT Department
- **System Access**: Principal's Office  
- **Training Requests**: Administrative Staff

## 🎯 Next Steps (Future Versions)

After successful deployment of v1.0:

1. **v2.0**: Add email automation for parent notifications
2. **v3.0**: Build comprehensive admin dashboard
3. **v4.0**: Implement authentication and AI features

---

**Deployment completed!** 🎉  
Your SLAMS system is now ready for use at Chinmaya Vidyalaya.