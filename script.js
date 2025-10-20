// Global variables
let currentBatch = '2026';

// Security: Prevent right-click and F12
document.addEventListener('keydown', function(e) {
    if (e.key === 'F12') e.preventDefault();
    if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'C')) e.preventDefault();
    if (e.ctrlKey && e.key === 'u') e.preventDefault();
});

document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
});

// =====================
// POPUP & MESSAGE SYSTEM
// =====================

/**
 * Show exam completion popup when exams are finished
 */
function checkExamCompletion() {
    if (!CONFIG.popups.enabled || !CONFIG.popups.showExamEndPopup) return;
    
    const now = new Date();
    Object.keys(CONFIG.examYears).forEach(year => {
        if (!CONFIG.examYears[year].enabled) return;
        
        const targetDate = new Date(CONFIG.examYears[year].targetDate);
        const timeDiff = now - targetDate;
        
        // Show popup if exam date has passed (within 7 days)
        if (timeDiff > 0 && timeDiff < 7 * 24 * 60 * 60 * 1000) {
            const examEndMessage = CONFIG.examYears[year].examEndMessage;
            showAlert('🎓', CONFIG.messages.examCompletedTitle, examEndMessage);
        }
    });
}

/**
 * Show daily motivation popup
 */
function showDailyMotivation() {
    if (!CONFIG.popups.enabled || !CONFIG.popups.showDailyMotivation) return;
    
    const today = new Date();
    const hours = today.getHours();
    
    // Show motivation popup once per day in the morning (8 AM - 10 AM)
    if (hours >= 8 && hours <= 10) {
        const lastMotivation = localStorage.getItem('lastMotivationDate');
        const todayStr = today.toDateString();
        
        if (lastMotivation !== todayStr) {
            const motivations = [
                "🌅 Good morning! Another day to get closer to your exam goals!",
                "💪 You've got this! Every study session brings you closer to success.",
                "📚 Small progress is still progress. Keep going!",
                "🌟 Believe in yourself and your ability to succeed.",
                "🎯 Stay focused on your goals. You're doing great!"
            ];
            
            const randomMotivation = motivations[Math.floor(Math.random() * motivations.length)];
            showAlert('☀️', 'Daily Motivation', randomMotivation);
            
            localStorage.setItem('lastMotivationDate', todayStr);
        }
    }
}

// =====================
// CONTACT FORM FUNCTIONS
// =====================

function openContactPopup() {
    if (!CONFIG.ui.showContactForm) return;
    
    document.getElementById('contactPopup').classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeContactPopup() {
    document.getElementById('contactPopup').classList.remove('show');
    document.body.style.overflow = '';
}

// =====================
// ALERT SYSTEM
// =====================

function showAlert(icon, title, message) {
    if (!CONFIG.popups.enabled) return;
    
    document.getElementById('alertIcon').textContent = icon;
    document.getElementById('alertTitle').textContent = title;
    document.getElementById('alertMessage').textContent = message;
    document.getElementById('alertPopup').classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeAlert() {
    document.getElementById('alertPopup').classList.remove('show');
    document.body.style.overflow = '';
}

// =====================
// BATCH SWITCHING
// =====================

function switchBatch(batch) {
    if (!CONFIG.ui.enableBatchSwitching) return;
    
    if (!CONFIG.examYears[batch].enabled) {
        showAlert('⚠️', 'Year Disabled', 'This exam year is currently disabled in configuration.');
        return;
    }
    
    currentBatch = batch;
    document.querySelectorAll('.batch-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-batch="${batch}"]`).classList.add('active');
    
    // Show/hide sections based on configuration
    Object.keys(CONFIG.examYears).forEach(year => {
        const section = document.getElementById(`section${year.toUpperCase()}`);
        if (section) {
            section.classList.toggle('hidden', year !== batch || !CONFIG.examYears[year].enabled);
        }
    });
    
    document.getElementById('subjectSelectionCard').classList.toggle('hidden', batch !== '2026');
    
    const mainLogo = document.getElementById('mainLogo');
    mainLogo.className = 'logo';
    if(batch === '2027') {
        mainLogo.classList.add('logo-2027');
    } else if(batch === 'ol') {
        mainLogo.classList.add('logo-ol');
    }
    
    updateCountdown();
    getDailyQuote();
}

// =====================
// QUOTES SYSTEM
// =====================

function getDailyQuote() {
    if (!CONFIG.features.enableQuoteSystem || !CONFIG.messages.showQuoteOfTheDay) return;
    
    const today = new Date();
    const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
    let quoteSet, batchSuffix;
    
    if(currentBatch === '2026') { quoteSet = CONFIG.quotes['2026']; batchSuffix = '2026'; }
    else if(currentBatch === '2027') { quoteSet = CONFIG.quotes['2027']; batchSuffix = '2027'; }
    else { quoteSet = CONFIG.quotes['ol']; batchSuffix = 'OL'; }
    
    const quoteKeys = Object.keys(quoteSet);
    const quoteIndex = (dayOfYear - 1) % quoteKeys.length;
    const quoteKey = quoteKeys[quoteIndex];
    
    const quoteElement = document.getElementById(`dailyQuote${batchSuffix}`);
    const quoteNumberElement = document.getElementById(`quoteNumber${batchSuffix}`);
    
    if (quoteElement && quoteNumberElement) {
        quoteElement.textContent = quoteSet[quoteKey];
        const examType = currentBatch === 'ol' ? 'O/L' : 'A/L';
        const year = currentBatch === 'ol' ? '2026' : currentBatch;
        quoteNumberElement.textContent = `Quote #${quoteKey} • ${examType} ${year} • ${today.toLocaleDateString()}`;
    }
}

// =====================
// COUNTDOWN SYSTEM
// =====================

function addTileAnimation(tileId) {
    const tile = document.getElementById(tileId);
    if (tile) {
        tile.classList.add('tile-animate');
        setTimeout(() => tile.classList.remove('tile-animate'), 2000);
    }
}

function updateCountdown() {
    if (!CONFIG.features.enableCountdown) return;
    
    const now = new Date();
    
    Object.keys(CONFIG.examYears).forEach(year => {
        if (!CONFIG.examYears[year].enabled) return;
        
        const targetDate = new Date(CONFIG.examYears[year].targetDate);
        const studyStartDate = new Date(CONFIG.examYears[year].studyStartDate);
        
        let diff = targetDate - now;
        if(diff < 0) diff = 0;
        
        const secs = Math.floor(diff/1000) % 60;
        const mins = Math.floor(diff/1000/60) % 60;
        const hrs = Math.floor(diff/1000/60/60) % 24;
        const days = Math.floor(diff/1000/60/60/24);
        
        const yearKey = year === 'ol' ? 'OL' : year;
        const newValues = {
            [`days${yearKey}`]: String(days).padStart(2,'0'),
            [`hours${yearKey}`]: String(hrs).padStart(2,'0'),
            [`minutes${yearKey}`]: String(mins).padStart(2,'0'),
            [`seconds${yearKey}`]: String(secs).padStart(2,'0')
        };
        
        Object.keys(newValues).forEach(key => {
            const element = document.getElementById(key);
            if (element && element.textContent !== newValues[key]) {
                element.textContent = newValues[key];
                addTileAnimation(key.replace(/(days|hours|minutes|seconds)/, 'Tile') + yearKey);
            }
        });
        
        // Update days passed
        if (CONFIG.features.enableProgressTracking) {
            const daysPassed = Math.floor((now - studyStartDate) / 86400000);
            const daysPassedElement = document.getElementById(`daysPassed${yearKey}`);
            if (daysPassedElement) {
                daysPassedElement.textContent = Math.max(0, daysPassed);
            }
        }
    });
}

// =====================
// SUBJECT SELECTION SYSTEM
// =====================

function updateSelectedCount() {
    const count = document.querySelectorAll('.subject-checkbox input[type="checkbox"]:checked').length;
    document.getElementById('selectedCount').textContent = `${count} subject${count !== 1 ? 's' : ''} selected`;
}

function clearSelection() {
    document.querySelectorAll('.subject-checkbox input[type="checkbox"]').forEach(cb => cb.checked = false);
    updateSelectedCount();
}

function showMyExamDates() {
    if (!CONFIG.features.enableSubjectSelection) return;
    
    const selectedSubjects = [];
    document.querySelectorAll('.subject-checkbox input[type="checkbox"]:checked').forEach(cb => {
        selectedSubjects.push(cb.dataset.name);
    });

    if (selectedSubjects.length === 0) {
        showAlert('⚠️', 'විශයන් තෝරන්න', 'කරුණාකර විෂයන් තෝරාගෙන නැවත උත්සාහ කරන්න.');
        return;
    }

    // Find exam dates for selected subjects
    const timetable = CONFIG.timetables['2026'];
    const subjectDates = selectedSubjects.map(subjectName => {
        const subject = timetable.subjects.find(s => s.name === subjectName);
        return subject ? `${subjectName}: ${formatDate(subject.date)} ${subject.time}` : `${subjectName}: Date not available`;
    });

    showAlert(
        '📅', 
        'Your Selected Exam Dates',
        `ඔබ විෂයන් ${selectedSubjects.length}ක් තෝරාගෙන ඇත:\n\n${subjectDates.join('\n')}\n\n🔔 WhatsApp Bot එක හරහා යාවත්කාලීන කිරීම් ලබා ගන්න!`
    );
}

// =====================
// WHATSAPP INTEGRATION
// =====================

document.getElementById('waChat').addEventListener('click', () => {
    if (!CONFIG.features.enableWhatsAppIntegration) return;
    
    const message = `Hi 👋\n🤖 A/L Exam Countdown Bot වලට ඔබව සාදරයෙන් පිළිගනිමු!\n🎯 A/L Exam countdown updates!\n⏰ Daily countdown updates\n💡 Motivational quotes\n📊 Study progress tracking\n🏆 Achievement system\n📚 Support for 2026, 2027 batches\nකරුණාකර මගේ daily reminders ලබා ගැනීම සඳහා "activate" බටන් එක කිලික් කරන්න.\n> sadeepa and shamika`;
    openWhatsApp(CONFIG.contact.botPhone, message);
});

function openComplaintWhatsApp() {
    if (!CONFIG.features.enableComplaintSystem) return;
    
    const message = `📝 Subject/Time Complaint Report 📝\n🎯 A/L 2026 Exam Timetable Complaint\n\nකරුණාකර ඔබේ complaint එක එවන්න. අපි ඒක විමර්ශනය කරලා ඉක්මනින්ම පිළිතුරු දෙන්නම්.:\n\n❗ Missing Subject: ඔබේ විෂයක් නැතිනම් කියන්න\n⏰ Wrong Time: වේලාව වෙනස්නම් correct time එක දෙන්න\n📅 Wrong Date: දිනය වෙනස්නම් correct date එක දෙන්න\n🔄 Other Issues: වෙනත් problems\n\nThanks for helping us improve!\n- Team Sadeepa & Shamika`;
    openWhatsApp(CONFIG.contact.complaintPhone, message);
}

function openWhatsApp(number, message) {
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, '_blank');
}

// =====================
// CONTACT FORM HANDLING
// =====================

const form = document.getElementById('contactForm');
if (form) {
    form.addEventListener('submit', async (e) => {
        if (!CONFIG.features.enableContactForm) return;
        
        e.preventDefault();
        const submitBtn = document.getElementById('submitBtn');
        const statusMessage = document.getElementById('statusMessage');
        
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        statusMessage.classList.remove('show', 'success', 'error');

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
                body: JSON.stringify(Object.fromEntries(new FormData(form)))
            });

            const result = await response.json();

            if (result.success) {
                statusMessage.textContent = '✓ Message sent successfully!';
                statusMessage.classList.add('success', 'show');
                form.reset();
            } else {
                statusMessage.textContent = '✗ Something went wrong. Please try again.';
                statusMessage.classList.add('error', 'show');
            }
        } catch (error) {
            statusMessage.textContent = '✗ Network error. Please check your connection.';
            statusMessage.classList.add('error', 'show');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
            setTimeout(() => statusMessage.classList.remove('show'), 5000);
        }
    });
}

// =====================
// CONFIGURATION PANEL
// =====================

function toggleConfigPanel() {
    const panel = document.getElementById('configPanel');
    const toggleBtn = document.getElementById('configToggle');
    
    if (panel.classList.contains('show')) {
        panel.classList.remove('show');
        toggleBtn.innerHTML = '⚙️ Show Configuration';
    } else {
        panel.classList.add('show');
        toggleBtn.innerHTML = '⚙️ Hide Configuration';
        renderConfigPanel();
    }
}

function renderConfigPanel() {
    const panel = document.getElementById('configPanel');
    let html = `
        <div style="margin-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px;">
            <h4 style="color: var(--accent2026); margin: 0 0 8px 0; font-size: 12px;">Popup Settings</h4>
            <div class="config-item">
                <label class="config-label" onclick="toggleFeature('popups.enabled')">
                    <div class="config-checkbox ${CONFIG.popups.enabled ? 'checked' : ''}" id="popupCheck"></div>
                    Enable All Popups
                </label>
            </div>
            <div class="config-item">
                <label class="config-label" onclick="toggleFeature('popups.showExamEndPopup')">
                    <div class="config-checkbox ${CONFIG.popups.showExamEndPopup ? 'checked' : ''}" id="examEndCheck"></div>
                    Show Exam End Messages
                </label>
            </div>
            <div class="config-item">
                <label class="config-label" onclick="toggleFeature('popups.showDailyMotivation')">
                    <div class="config-checkbox ${CONFIG.popups.showDailyMotivation ? 'checked' : ''}" id="motivationCheck"></div>
                    Show Daily Motivation
                </label>
            </div>
        </div>
    `;
    
    // Year toggles
    html += `<h4 style="color: var(--accent2026); margin: 0 0 8px 0; font-size: 12px;">Exam Years</h4>`;
    Object.keys(CONFIG.examYears).forEach(year => {
        const yearConfig = CONFIG.examYears[year];
        html += `
            <div class="config-item">
                <label class="config-label" onclick="toggleYear('${year}')">
                    <div class="config-checkbox ${yearConfig.enabled ? 'checked' : ''}" id="yearCheck${year}"></div>
                    ${yearConfig.displayName}
                </label>
            </div>
        `;
    });
    
    // Timetable toggles
    html += `
        <div style="margin: 12px 0; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 12px;">
            <h4 style="color: var(--accent2026); margin: 0 0 8px 0; font-size: 12px;">Timetables</h4>
    `;
    Object.keys(CONFIG.timetables).forEach(year => {
        const timetableConfig = CONFIG.timetables[year];
        html += `
            <div class="config-item">
                <label class="config-label" onclick="toggleTimetableConfig('${year}')">
                    <div class="config-checkbox ${timetableConfig.enabled ? 'checked' : ''}" id="timetableCheck${year}"></div>
                    ${year === 'ol' ? 'O/L' : 'A/L'} ${year} Timetable
                </label>
            </div>
        `;
    });
    html += `</div>`;
    
    // Feature toggles
    html += `
        <div style="margin: 12px 0; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 12px;">
            <h4 style="color: var(--accent2026); margin: 0 0 8px 0; font-size: 12px;">Features</h4>
    `;
    
    Object.keys(CONFIG.features).forEach(feature => {
        const featureName = feature.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
        html += `
            <div class="config-item">
                <label class="config-label" onclick="toggleFeature('features.${feature}')">
                    <div class="config-checkbox ${CONFIG.features[feature] ? 'checked' : ''}" id="featureCheck${feature}"></div>
                    ${featureName}
                </label>
            </div>
        `;
    });
    html += `</div>`;
    
    // Config management buttons
    html += `
        <div style="margin-top: 16px; display: flex; gap: 8px; flex-direction: column;">
            <button class="timetable-btn primary" onclick="exportConfig()" style="font-size: 10px;">
                📤 Export Config
            </button>
            <label class="timetable-btn secondary" style="font-size: 10px; text-align: center; cursor: pointer;">
                📥 Import Config
                <input type="file" accept=".json" onchange="importConfig(event)" style="display: none;">
            </label>
            <button class="timetable-btn" onclick="resetConfigToDefaults()" style="font-size: 10px; background: rgba(239,68,68,0.1); color: #ef4444; border: 1px solid rgba(239,68,68,0.3);">
                🔄 Reset to Defaults
            </button>
        </div>
    `;
    
    panel.innerHTML = html;
}

function toggleFeature(featurePath) {
    const parts = featurePath.split('.');
    let current = CONFIG;
    
    for (let i = 0; i < parts.length - 1; i++) {
        current = current[parts[i]];
    }
    
    const lastPart = parts[parts.length - 1];
    current[lastPart] = !current[lastPart];
    
    updateConfig(CONFIG);
}

function toggleYear(year) {
    CONFIG.examYears[year].enabled = !CONFIG.examYears[year].enabled;
    updateConfig(CONFIG);
}

function toggleTimetableConfig(year) {
    CONFIG.timetables[year].enabled = !CONFIG.timetables[year].enabled;
    updateConfig(CONFIG);
}

// =====================
// INITIALIZATION
// =====================

// Set up intervals
setInterval(updateCountdown, 1000);
setInterval(updateCurrentTime, 1000);
setInterval(getDailyQuote, 3600000);
setInterval(checkExamCompletion, 60000); // Check every minute
setInterval(showDailyMotivation, 60000); // Check every minute

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    updateBatchSelector();
    initializeTimetables();
    updateSelectedCount();
    getDailyQuote();
    updateCountdown();
    updateCurrentTime();
    
    // Apply configuration
    applyConfiguration();
    
    console.log('🚀 A/L & O/L Exam Countdown - සම්පූර්ණයි! ✅');
});
