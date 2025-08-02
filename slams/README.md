# 🌐 SLAMS - Smart Late Arrival Management System

**For Chinmaya Vidyalaya**

A smart, web-based system to log, analyze, and manage late arrivals of students, powered by Google Sheets, Google Apps Script, and modern web technologies.

## 📋 Version 1.0 Features

- ✅ **Late Arrival Entry Form** - Clean, mobile-friendly web form
- ✅ **Google Sheets Integration** - Automatic data storage and organization
- ✅ **Real-time Validation** - Form validation with visual feedback
- ✅ **Responsive Design** - Works on tablets, phones, and desktops
- ✅ **Demo Mode** - Works without Google Apps Script for testing

## 🚀 Quick Start

### 1. Set Up Google Apps Script

1. Go to [Google Apps Script](https://script.google.com/)
2. Create a new project named "SLAMS"
3. Replace the default code with the contents of `apps-script/Code.gs`
4. Save the project

### 2. Deploy as Web App

1. In Apps Script, click **Deploy** → **New Deployment**
2. Choose **Web app** as the type
3. Set **Execute as**: Me
4. Set **Who has access**: Anyone (for school-wide access)
5. Click **Deploy**
6. Copy the **Web app URL**

### 3. Configure Frontend

1. Open `config.js`
2. Replace `YOUR_SCRIPT_ID` in `APPS_SCRIPT_URL` with your actual web app URL
3. Update school information if needed

### 4. Test the System

1. Open `index.html` in a web browser
2. Fill out the form and submit
3. Check your Google Drive for "SLAMS - Late Arrival Logs" spreadsheet

## 📁 Project Structure

```
slams/
├── index.html              # Main entry form
├── config.js              # Configuration file
├── apps-script/
│   └── Code.gs            # Google Apps Script backend
├── README.md              # This file
└── docs/                  # Documentation (coming in v1.1)
```

## 🔧 Configuration

### Google Apps Script Setup

1. **Run Setup Function**:
   ```javascript
   // In Apps Script editor, run this function once
   setup()
   ```

2. **Test the Integration**:
   ```javascript
   // Run this to test data logging
   testLogEntry()
   ```

### Frontend Configuration

Edit `config.js` to customize:

- **APPS_SCRIPT_URL**: Your deployed web app URL
- **SCHOOL_NAME**: Your school name
- **CLASSES**: Available classes
- **SECTIONS**: Available sections
- **LATE_REASONS**: Predefined late arrival reasons

## 📊 Google Sheets Structure

The system creates a spreadsheet with the following columns:

| Column | Description |
|--------|-------------|
| A | Timestamp |
| B | Student Name |
| C | Class |
| D | Section |
| E | Roll Number |
| F | Date |
| G | Arrival Time |
| H | Reason |
| I | Reason Details |
| J | Status |

## 🎯 Upcoming Features (Roadmap)

### Version 1.1 - Enhanced UI
- [ ] Improved mobile interface
- [ ] Toast notifications
- [ ] Dark mode support
- [ ] Voice input capability

### Version 2.0 - Email Automation
- [ ] Automated parent notifications
- [ ] Daily summary emails
- [ ] Weekly reports
- [ ] Threshold-based alerts

### Version 3.0 - Dashboard & Analytics
- [ ] Admin dashboard
- [ ] Charts and graphs
- [ ] Export functionality
- [ ] Pattern analysis

### Version 4.0 - Authentication & AI
- [ ] Google/Firebase login
- [ ] Role-based access
- [ ] AI-powered insights
- [ ] Smart recommendations

## 🛠️ Technical Details

### Technologies Used

- **Frontend**: HTML5, TailwindCSS, Vanilla JavaScript
- **Backend**: Google Apps Script
- **Database**: Google Sheets
- **Icons**: Font Awesome
- **Styling**: TailwindCSS

### Browser Compatibility

- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+
- ✅ Mobile browsers

## 🔒 Security & Privacy

- Data is stored in your school's Google Drive
- No third-party data sharing
- Secure HTTPS connections
- Access controlled via Google Apps Script permissions

## 📱 Mobile Usage

The system is optimized for mobile use by gate security staff:

1. **Tablet-Friendly**: Large touch targets and clear fonts
2. **Auto-Fill**: Current date and time pre-filled
3. **Quick Entry**: Minimal steps to log an entry
4. **Offline Fallback**: Demo mode works without internet

## 🆘 Troubleshooting

### Common Issues

1. **"Apps Script URL not configured"**
   - Update `APPS_SCRIPT_URL` in `config.js`
   - Ensure web app is deployed and accessible

2. **Form submission fails**
   - Check Google Apps Script logs
   - Verify web app permissions
   - Test with demo mode first

3. **Spreadsheet not created**
   - Run `setup()` function in Apps Script
   - Check Google Drive permissions

### Getting Help

1. Check the browser console for error messages
2. Review Google Apps Script execution logs
3. Verify all configuration settings
4. Test with demo data first

## 📞 Support

For technical support or feature requests:

- **Email**: admin@chinmayavidyalaya.edu
- **System**: SLAMS v1.0
- **Documentation**: See `docs/` folder

## 📄 License

This project is developed for Chinmaya Vidyalaya. All rights reserved.

---

**SLAMS v1.0** - Smart Late Arrival Management System  
*Making school administration smarter, one entry at a time.*