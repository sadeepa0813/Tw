// A/L & O/L Exam Countdown Configuration - Complete Control
const CONFIG = {
    // =====================
    // POPUP & MESSAGE CONFIG
    // =====================
    popups: {
        enabled: true,
        showExamEndPopup: true,
        showDailyMotivation: true,
        showUpdateNotifications: true
    },

    // =====================
    // EXAM YEARS CONFIG
    // =====================
    examYears: {
        '2026': {
            enabled: true,
            targetDate: '2026-08-10T00:00:00',
            studyStartDate: '2025-01-01',
            displayName: '🎯 2026 A/L',
            showTimetable: true,
            examEndMessage: "🎉 Congratulations! A/L 2026 Exams are completed! 🎓\n\nYour hard work has paid off. Now it's time to relax and await your results. Best of luck! 🌟"
        },
        '2027': {
            enabled: true,
            targetDate: '2027-08-10T00:00:00',
            studyStartDate: '2026-01-01',
            displayName: '🎓 2027 A/L',
            showTimetable: true,
            examEndMessage: "🎉 Congratulations! A/L 2027 Exams are completed! 🎓\n\nYour journey through Advanced Level is complete. Well done on your perseverance! 🌟"
        },
        'ol': {
            enabled: true,
            targetDate: '2026-12-07T00:00:00',
            studyStartDate: '2024-01-01',
            displayName: '📖 2026 O/L',
            showTimetable: true,
            examEndMessage: "🎉 Congratulations! O/L 2026 Exams are completed! 📚\n\nYou've successfully completed your Ordinary Level exams. Great job! 🌟"
        }
    },
    
    // =====================
    // TIMETABLE CONFIG
    // =====================
    timetables: {
        '2026': {
            enabled: true,
            subjects: [
                // Combined Mathematics Stream
                { name: 'Combined Mathematics', date: '2026-08-10', time: '8:30 AM' },
                { name: 'Physics', date: '2026-08-12', time: '8:30 AM' },
                { name: 'Chemistry', date: '2026-08-14', time: '8:30 AM' },
                
                // Biology Stream
                { name: 'Biology', date: '2026-08-16', time: '8:30 AM' },
                { name: 'Agricultural Science', date: '2026-08-18', time: '8:30 AM' },
                
                // Commerce Stream
                { name: 'Business Studies', date: '2026-08-20', time: '8:30 AM' },
                { name: 'Accounting', date: '2026-08-22', time: '8:30 AM' },
                { name: 'Economics', date: '2026-08-24', time: '8:30 AM' },
                
                // Arts Stream
                { name: 'Sinhala', date: '2026-08-26', time: '8:30 AM' },
                { name: 'History', date: '2026-08-28', time: '8:30 AM' },
                { name: 'Geography', date: '2026-08-30', time: '8:30 AM' },
                { name: 'Buddhism', date: '2026-09-01', time: '8:30 AM' },
                
                // Technology Stream
                { name: 'ICT', date: '2026-09-03', time: '8:30 AM' },
                { name: 'Engineering Technology', date: '2026-09-05', time: '8:30 AM' },
                { name: 'Science for Technology', date: '2026-09-07', time: '8:30 AM' },
                { name: 'Bio Systems Technology', date: '2026-09-09', time: '8:30 AM' },
                
                // Common Subjects
                { name: 'General English', date: '2026-09-11', time: '8:30 AM' },
                { name: 'Common General Test', date: '2026-09-13', time: '8:30 AM' }
            ]
        },
        '2027': {
            enabled: true,
            subjects: [
                // Combined Mathematics Stream
                { name: 'Combined Mathematics', date: '2027-08-10', time: '8:30 AM' },
                { name: 'Physics', date: '2027-08-12', time: '8:30 AM' },
                { name: 'Chemistry', date: '2027-08-14', time: '8:30 AM' },
                
                // Biology Stream
                { name: 'Biology', date: '2027-08-16', time: '8:30 AM' },
                { name: 'Agricultural Science', date: '2027-08-18', time: '8:30 AM' },
                
                // Commerce Stream
                { name: 'Business Studies', date: '2027-08-20', time: '8:30 AM' },
                { name: 'Accounting', date: '2027-08-22', time: '8:30 AM' },
                { name: 'Economics', date: '2027-08-24', time: '8:30 AM' },
                
                // Common Subjects
                { name: 'General English', date: '2027-08-26', time: '8:30 AM' },
                { name: 'Common General Test', date: '2027-08-28', time: '8:30 AM' }
            ]
        },
        'ol': {
            enabled: true,
            subjects: [
                // Main Subjects
                { name: 'Mathematics', date: '2026-12-07', time: '8:30 AM' },
                { name: 'Sinhala', date: '2026-12-08', time: '8:30 AM' },
                { name: 'English', date: '2026-12-09', time: '8:30 AM' },
                { name: 'Science', date: '2026-12-10', time: '8:30 AM' },
                { name: 'History', date: '2026-12-11', time: '8:30 AM' },
                { name: 'Geography', date: '2026-12-12', time: '8:30 AM' },
                { name: 'Buddhism', date: '2026-12-13', time: '8:30 AM' },
                { name: 'Tamil', date: '2026-12-14', time: '8:30 AM' },
                { name: 'ICT', date: '2026-12-15', time: '8:30 AM' },
                { name: 'Health & Physical Education', date: '2026-12-16', time: '8:30 AM' },
                { name: 'Citizenship Education', date: '2026-12-17', time: '8:30 AM' },
                { name: 'Entrepreneurship Studies', date: '2026-12-18', time: '8:30 AM' },
                { name: 'Second Language - Sinhala/Tamil', date: '2026-12-19', time: '8:30 AM' },
                { name: 'English Literature', date: '2026-12-20', time: '8:30 AM' },
                { name: 'Music', date: '2026-12-21', time: '8:30 AM' },
                { name: 'Art', date: '2026-12-22', time: '8:30 AM' },
                { name: 'Dancing', date: '2026-12-23', time: '8:30 AM' },
                { name: 'Oriental Music', date: '2026-12-24', time: '8:30 AM' },
                { name: 'Western Music', date: '2026-12-25', time: '8:30 AM' },
                { name: 'Drama & Theatre', date: '2026-12-26', time: '8:30 AM' }
            ]
        }
    },
    
    // =====================
    // UI CONFIG
    // =====================
    ui: {
        showWhatsAppButtons: true,
        showContactForm: true,
        showSubjectSelection: true,
        enableBatchSwitching: true,
        showTimetables: true,
        showConfigPanel: true,
        showProgressTracking: true
    },
    
    // =====================
    // CONTACT CONFIG
    // =====================
    contact: {
        botPhone: '94705179349',
        complaintPhone: '94768164223',
        adminEmail: 'sadeepa@example.com',
        showFloatingButton: true
    },
    
    // =====================
    // MESSAGES & QUOTES CONFIG
    // =====================
    messages: {
        examCompletedTitle: "🎓 Exams Completed!",
        examCompletedMessage: "Congratulations on completing your exams! Your hard work has paid off. 🎉",
        dailyMotivationEnabled: true,
        showQuoteOfTheDay: true
    },

    // =====================
    // QUOTES CONFIG
    // =====================
    quotes: {
        '2026': {
            "01": "අනාගතය ඔබට අයත්! මේ මොහොතේ සිට පටන් ගන්න ✨",
            "02": "2026 A/L ජයග්‍රහණය සඳහා ඔබේ ගමන ආරම්භ කරන්න! 🎯",
            "03": "සාර්ථකත්වයට කාලය තිබේ, නමුත් කුසලතාව අවශ්‍යයි 🌟",
            "04": "ඔබේ ඉලක්කය 2026, නමුත් ඔබේ සූදානම අදම ආරම්භ කරන්න 🚀",
            "05": "මීට වර්ෂයකට වඩා කාලයක් තිබේ, නමුත් සෑම දිනකම වැදගත් 💫",
            "06": "2026 batch එකේ champion කෙනෙක් වන්න! 🏆",
            "07": "වැඩි කාලයක් = වැඩි හැකියාවන්. එය නිසියාකාරව භාවිතා කරන්න 📚",
            "08": "ඔබේ අනාගතය ඔබේ අතේ. 2026 ජයග්‍රහණය කරන්න! 🔥",
            "09": "සෑම දිනකම අද වඳා හොඳ කෙනෙක් වන්න. 2026 සඳහා සූදානම් වන්න ⭐",
            "10": "කාලය ඔබේ මිත්‍රයා. එය නිසියාකාරව පරිහරණය කරන්න 💪",
            "11": "2026 අගෝස්තු මාසය ඔබේ ජයග්‍රහණයේ මාසයයි! 🎯",
            "12": "අද ආරම්භ කරන අධ්‍යයනය හෙට විශ්වවිද්‍යාලයේ අවස්ථාව බවට පත්වේ 🎓",
            "13": "කාලය ඔබේ පාර්ශ්වයේ ඇත. හොඳින් සැලසුම් කරන්න 📋",
            "14": "ප්‍රබල මූලික පදනමක් තනා ගන්න. A/L සඳහා ඒක වැදගත් 🏗️",
            "15": "සෑම විභාගයකටම සූදානම් වන්න, නමුත් 2026 A/L ප්‍රමුඛත්වය දෙන්න 🥇"
        },
        '2027': {
            "01": "ප්‍රථම පියවර තමයි වඩාම වැදගත්! ආරම්භ කරන්න 🎯",
            "02": "2027 A/L සඳහා දිගු ගමනක් ආරම්භ කරන්න. සෑම පියවරකම වැදගත් ✨",
            "03": "අවුරුදු දෙකක් කාලයක් ඇත - මෙය ඔබේ හොඳම වාසියයි! 🌟",
            "04": "මුල සිටම සැලසුම් කරන්න. 2027 ජයග්‍රහණය අද ආරම්භ වේ! 📋",
            "05": "කාලය ඔබේ පාර්ශ්වයේ ඇත. එය සාර්ථකව භාවිතා කරන්න ⏰",
            "06": "2027 A/L සඳහා ඔබේ පදනම හදාගන්න. සෑම දිනකම වැදගත් 🏗️",
            "07": "දිගු ගමනක්, නමුත් සෑම පියවරක්ම වැදගත්. ආරම්භ කරන්න! 🚶‍♂️",
            "08": "2027 batch එකේ excellence එකට target කරන්න 🎯",
            "09": "සැලසුම් කිරීම සහ නිසි කාලයේ ආරම්භ කිරීම ජයග්‍රහණයේ රහසයි 🔑",
            "10": "ඔබේ A/L සාර්ථකත්වයේ ගමන අද ආරම්භ වේ! 🌟"
        },
        'ol': {
            "01": "O/L තමයි ඔබේ අනාගතේ පදනම! දැන්ම ආරම්භ කරන්න 📚",
            "02": "හොඳ මූලික පදනමක් A/L සඳහා වැදගත්. O/L වලින් ජයගන්න! 🎯",
            "03": "සාමාන්‍ය පෙර විභාගය - ඔබේ සාර්ථකත්වයේ ප්‍රථම පියවර ✨",
            "04": "O/L ප්‍රතිඵල හොඳ නම්, A/L වලට සූදානම් වීම පහසු වේ 🌟",
            "05": "සෑම විෂයකටම සමාන අවධානයක් දෙන්න. O/L වල සියල්ල වැදගත් 📖",
            "06": "O/L ජයග්‍රහණය A/L සඳහා හොඳම පදනමයි! 🏆",
            "07": "සෑම විෂයක්ම වැදගත්. O/L වලදී හොඳ පදනමක් තනා ගන්න 🏗️",
            "08": "O/L විභාගය ඔබේ අධ්‍යාපනික ගමනේ වැදගත් මංසලකයක් 🗺️",
            "09": "හොඳ O/L ප්‍රතිඵල අනාගත අවස්ථා ගණනාවක් විවර කරයි 🔓",
            "10": "O/L සාර්ථකත්වය සඳහා සමබර අධ්‍යයන ක්‍රමයක් අනුගමනය කරන්න ⚖️"
        }
    },

    // =====================
    // FEATURE TOGGLES
    // =====================
    features: {
        enableCountdown: true,
        enableQuoteSystem: true,
        enableProgressTracking: true,
        enableTimetableGeneration: true,
        enableWhatsAppIntegration: true,
        enableContactForm: true,
        enableComplaintSystem: true,
        enableSubjectSelection: true
    }
};

// =====================
// CONFIG MANAGEMENT FUNCTIONS
// =====================

/**
 * Update configuration with new settings
 */
function updateConfig(newConfig) {
    // Deep merge configuration
    Object.keys(newConfig).forEach(key => {
        if (typeof newConfig[key] === 'object' && !Array.isArray(newConfig[key])) {
            CONFIG[key] = { ...CONFIG[key], ...newConfig[key] };
        } else {
            CONFIG[key] = newConfig[key];
        }
    });
    
    // Save to localStorage
    localStorage.setItem('examCountdownConfig', JSON.stringify(CONFIG));
    
    // Apply configuration changes
    applyConfiguration();
    
    // Show success message
    if (typeof showAlert === 'function') {
        showAlert('✅', 'Configuration Updated', 'Settings have been saved successfully!');
    }
}

/**
 * Apply configuration to the application
 */
function applyConfiguration() {
    // Update batch selector
    if (typeof updateBatchSelector === 'function') {
        updateBatchSelector();
    }
    
    // Update UI elements based on config
    updateUIFromConfig();
    
    // Initialize timetables if enabled
    if (CONFIG.features.enableTimetableGeneration && typeof initializeTimetables === 'function') {
        initializeTimetables();
    }
    
    // Show/hide floating contact button
    const contactBtn = document.getElementById('contactBtn');
    if (contactBtn) {
        contactBtn.style.display = CONFIG.contact.showFloatingButton ? 'flex' : 'none';
    }
    
    // Show/hide config panel
    const configSection = document.querySelector('.config-section');
    if (configSection) {
        configSection.style.display = CONFIG.ui.showConfigPanel ? 'block' : 'none';
    }
}

/**
 * Update UI elements based on configuration
 */
function updateUIFromConfig() {
    // Update WhatsApp section visibility
    const whatsappSection = document.querySelector('.whatsapp-section');
    if (whatsappSection) {
        whatsappSection.style.display = CONFIG.ui.showWhatsAppButtons ? 'block' : 'none';
    }
    
    // Update subject selection visibility
    const subjectSelectionCard = document.getElementById('subjectSelectionCard');
    if (subjectSelectionCard) {
        subjectSelectionCard.style.display = CONFIG.ui.showSubjectSelection ? 'block' : 'none';
    }
    
    // Update progress sections visibility
    const progressSections = document.querySelectorAll('.progress-section');
    if (progressSections) {
        progressSections.forEach(section => {
            section.style.display = CONFIG.ui.showProgressTracking ? 'block' : 'none';
        });
    }
}

/**
 * Get current year's configuration
 */
function getCurrentYearConfig() {
    return CONFIG.examYears[currentBatch];
}

/**
 * Reset configuration to defaults
 */
function resetConfigToDefaults() {
    localStorage.removeItem('examCountdownConfig');
    location.reload();
}

/**
 * Export configuration
 */
function exportConfig() {
    const dataStr = JSON.stringify(CONFIG, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'exam-countdown-config.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

/**
 * Import configuration from file
 */
function importConfig(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const importedConfig = JSON.parse(e.target.result);
            updateConfig(importedConfig);
        } catch (error) {
            if (typeof showAlert === 'function') {
                showAlert('❌', 'Import Failed', 'Invalid configuration file format.');
            }
        }
    };
    reader.readAsText(file);
    
    // Reset file input
    event.target.value = '';
}

// Load config from localStorage if available
const savedConfig = localStorage.getItem('examCountdownConfig');
if (savedConfig) {
    try {
        const parsedConfig = JSON.parse(savedConfig);
        Object.assign(CONFIG, parsedConfig);
    } catch (e) {
        console.log('Error loading saved config, using default');
    }
}

// Apply configuration when loaded
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(applyConfiguration, 100);
});
