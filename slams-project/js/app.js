// SLAMS - Smart Late Arrival Management System
// Version 1.0 - Basic Form and Google Sheets Integration

class SLAMS {
    constructor() {
        this.appsScriptUrl = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL'; // Replace with your Apps Script URL
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateDateTime();
        this.setDefaultDate();
        this.loadStats();
        
        // Update time every minute
        setInterval(() => this.updateDateTime(), 60000);
    }

    setupEventListeners() {
        // Form submission
        const form = document.getElementById('lateEntryForm');
        form.addEventListener('submit', (e) => this.handleFormSubmit(e));

        // Reason dropdown change
        const reasonSelect = document.getElementById('reason');
        reasonSelect.addEventListener('change', (e) => this.handleReasonChange(e));

        // Auto-fill current time when time input is focused
        const timeInput = document.getElementById('time');
        timeInput.addEventListener('focus', () => this.autoFillCurrentTime());
    }

    updateDateTime() {
        const now = new Date();
        const dateTimeString = now.toLocaleString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        document.getElementById('currentDateTime').textContent = dateTimeString;
    }

    setDefaultDate() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('date').value = today;
    }

    autoFillCurrentTime() {
        const now = new Date();
        const timeString = now.toTimeString().slice(0, 5);
        document.getElementById('time').value = timeString;
    }

    handleReasonChange(event) {
        const otherReasonDiv = document.getElementById('otherReasonDiv');
        const otherReasonInput = document.getElementById('otherReason');
        
        if (event.target.value === 'Other') {
            otherReasonDiv.classList.remove('hidden');
            otherReasonInput.required = true;
        } else {
            otherReasonDiv.classList.add('hidden');
            otherReasonInput.required = false;
            otherReasonInput.value = '';
        }
    }

    async handleFormSubmit(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const data = Object.fromEntries(formData.entries());
        
        // Handle "Other" reason
        if (data.reason === 'Other') {
            data.reason = data.otherReason || 'Other';
        }
        delete data.otherReason;
        
        // Add timestamp
        data.timestamp = new Date().toISOString();
        data.entryId = this.generateEntryId();
        
        // Validate data
        if (!this.validateFormData(data)) {
            this.showError('Please fill in all required fields correctly.');
            return;
        }

        // Show loading state
        this.setLoadingState(true);
        
        try {
            await this.submitToGoogleSheets(data);
            this.showSuccess();
            this.resetForm();
            this.loadStats(); // Refresh stats
        } catch (error) {
            console.error('Submission error:', error);
            this.showError('Failed to submit entry. Please try again.');
        } finally {
            this.setLoadingState(false);
        }
    }

    validateFormData(data) {
        const required = ['studentName', 'rollNumber', 'className', 'section', 'date', 'time', 'reason'];
        return required.every(field => data[field] && data[field].trim() !== '');
    }

    generateEntryId() {
        return 'SLAMS_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    async submitToGoogleSheets(data) {
        // For now, we'll simulate the submission
        // In the real implementation, this would POST to Google Apps Script
        
        console.log('Submitting data:', data);
        
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // For demo purposes, store in localStorage
        this.storeEntryLocally(data);
        
        // TODO: Replace with actual Google Apps Script URL
        /*
        const response = await fetch(this.appsScriptUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        if (!response.ok) {
            throw new Error('Failed to submit to Google Sheets');
        }
        
        return await response.json();
        */
    }

    storeEntryLocally(data) {
        const entries = JSON.parse(localStorage.getItem('slamsEntries') || '[]');
        entries.push(data);
        localStorage.setItem('slamsEntries', JSON.stringify(entries));
    }

    loadStats() {
        const entries = JSON.parse(localStorage.getItem('slamsEntries') || '[]');
        const today = new Date().toISOString().split('T')[0];
        
        // Calculate stats
        const todayEntries = entries.filter(entry => entry.date === today);
        const weekEntries = this.getWeekEntries(entries);
        const monthEntries = this.getMonthEntries(entries);
        
        // Update UI
        document.getElementById('todayCount').textContent = todayEntries.length;
        document.getElementById('weekCount').textContent = weekEntries.length;
        document.getElementById('monthCount').textContent = monthEntries.length;
    }

    getWeekEntries(entries) {
        const now = new Date();
        const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
        const weekEnd = new Date(weekStart.getTime() + 6 * 24 * 60 * 60 * 1000);
        
        return entries.filter(entry => {
            const entryDate = new Date(entry.date);
            return entryDate >= weekStart && entryDate <= weekEnd;
        });
    }

    getMonthEntries(entries) {
        const now = new Date();
        const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);
        
        return entries.filter(entry => {
            const entryDate = new Date(entry.date);
            return entryDate >= monthStart && entryDate <= monthEnd;
        });
    }

    setLoadingState(loading) {
        const submitBtn = document.getElementById('submitBtn');
        const submitText = document.getElementById('submitText');
        const submitSpinner = document.getElementById('submitSpinner');
        
        if (loading) {
            submitBtn.disabled = true;
            submitText.textContent = 'Submitting...';
            submitSpinner.classList.remove('hidden');
        } else {
            submitBtn.disabled = false;
            submitText.textContent = 'Log Late Entry';
            submitSpinner.classList.add('hidden');
        }
    }

    showSuccess() {
        const successMessage = document.getElementById('successMessage');
        const errorMessage = document.getElementById('errorMessage');
        
        errorMessage.classList.add('hidden');
        successMessage.classList.remove('hidden');
        successMessage.classList.add('success-animation');
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            successMessage.classList.add('hidden');
        }, 5000);
    }

    showError(message) {
        const successMessage = document.getElementById('successMessage');
        const errorMessage = document.getElementById('errorMessage');
        const errorText = document.getElementById('errorText');
        
        successMessage.classList.add('hidden');
        errorText.textContent = message;
        errorMessage.classList.remove('hidden');
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            errorMessage.classList.add('hidden');
        }, 5000);
    }

    resetForm() {
        document.getElementById('lateEntryForm').reset();
        this.setDefaultDate();
        document.getElementById('otherReasonDiv').classList.add('hidden');
    }
}

// Initialize SLAMS when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SLAMS();
});

// Add some utility functions for future use
window.SLAMS = {
    // Export data as CSV
    exportToCSV: function() {
        const entries = JSON.parse(localStorage.getItem('slamsEntries') || '[]');
        if (entries.length === 0) {
            alert('No data to export');
            return;
        }
        
        const headers = ['Entry ID', 'Student Name', 'Roll Number', 'Class', 'Section', 'Date', 'Time', 'Reason', 'Notes', 'Timestamp'];
        const csvContent = [
            headers.join(','),
            ...entries.map(entry => [
                entry.entryId,
                entry.studentName,
                entry.rollNumber,
                entry.className,
                entry.section,
                entry.date,
                entry.time,
                entry.reason,
                entry.notes || '',
                entry.timestamp
            ].join(','))
        ].join('\n');
        
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `slams_entries_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
    },
    
    // Clear all data (for testing)
    clearData: function() {
        if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
            localStorage.removeItem('slamsEntries');
            location.reload();
        }
    }
};