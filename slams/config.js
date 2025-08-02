/**
 * SLAMS Configuration
 * Update these values according to your Google Apps Script deployment
 */

const SLAMS_CONFIG = {
    // Google Apps Script Web App URL
    // Replace this with your actual deployed web app URL
    APPS_SCRIPT_URL: 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec',
    
    // School Information
    SCHOOL_NAME: 'Chinmaya Vidyalaya',
    SYSTEM_NAME: 'SLAMS',
    VERSION: '1.0',
    
    // Form Configuration
    CLASSES: [
        { value: '1', label: 'Class 1' },
        { value: '2', label: 'Class 2' },
        { value: '3', label: 'Class 3' },
        { value: '4', label: 'Class 4' },
        { value: '5', label: 'Class 5' },
        { value: '6', label: 'Class 6' },
        { value: '7', label: 'Class 7' },
        { value: '8', label: 'Class 8' },
        { value: '9', label: 'Class 9' },
        { value: '10', label: 'Class 10' },
        { value: '11', label: 'Class 11' },
        { value: '12', label: 'Class 12' }
    ],
    
    SECTIONS: [
        { value: 'A', label: 'Section A' },
        { value: 'B', label: 'Section B' },
        { value: 'C', label: 'Section C' },
        { value: 'D', label: 'Section D' }
    ],
    
    LATE_REASONS: [
        { value: 'Traffic', label: 'Traffic' },
        { value: 'Transport Issue', label: 'Transport Issue' },
        { value: 'Medical', label: 'Medical Appointment' },
        { value: 'Family Emergency', label: 'Family Emergency' },
        { value: 'Weather', label: 'Weather Conditions' },
        { value: 'Overslept', label: 'Overslept' },
        { value: 'Other', label: 'Other' }
    ],
    
    // UI Settings
    THEME: {
        primaryColor: '#667eea',
        secondaryColor: '#764ba2',
        successColor: '#10b981',
        errorColor: '#ef4444',
        warningColor: '#f59e0b'
    },
    
    // Feature Flags
    FEATURES: {
        enableRealTimeSubmission: true,
        enableOfflineMode: false,
        enableNotifications: true,
        enableValidation: true
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SLAMS_CONFIG;
}