/**
 * LMS Debug Logger
 * Centralized logging with production-safe toggle
 * 
 * Usage:
 *   LMSDebug.log("message");     // Standard log
 *   LMSDebug.warn("warning");    // Warning
 *   LMSDebug.error("error");     // Error (always shown)
 *   LMSDebug.setDebug(false);    // Disable debug mode for production
 */

const LMSDebug = {
    // Debug mode - set to false for production
    enabled: true,
    
    // Log levels
    levels: {
        LOG: 'log',
        WARN: 'warn',
        ERROR: 'error',
        INFO: 'info'
    },

    // Toggle debug mode
    setDebug(enabled) {
        this.enabled = enabled;
        console.log(`🔧 LMS Debug Mode: ${enabled ? 'ENABLED' : 'DISABLED'}`);
        localStorage.setItem('lms-debug-mode', enabled ? 'true' : 'false');
    },

    // Initialize from localStorage
    init() {
        const stored = localStorage.getItem('lms-debug-mode');
        if (stored !== null) {
            this.enabled = stored === 'true';
        }
        // Check URL param: ?debug=true
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.has('debug')) {
            this.enabled = urlParams.get('debug') !== 'false';
        }
    },

    // Standard log
    log(...args) {
        if (this.enabled) {
            console.log(...args);
        }
    },

    // Warning
    warn(...args) {
        if (this.enabled) {
            console.warn(...args);
        }
    },

    // Error (always shown)
    error(...args) {
        console.error(...args);
    },

    // Info
    info(...args) {
        if (this.enabled) {
            console.info(...args);
        }
    },

    // Group logging
    group(label, fn) {
        if (this.enabled) {
            console.group(label);
            fn();
            console.groupEnd();
        }
    },

    // Table logging
    table(data) {
        if (this.enabled) {
            console.table(data);
        }
    },

    // Time tracking
    time(label) {
        if (this.enabled) {
            console.time(label);
        }
    },

    timeEnd(label) {
        if (this.enabled) {
            console.timeEnd(label);
        }
    },

    // Show user notification instead of alert
    notify(message, type = 'info') {
        // Check if toast system exists
        if (window.app?.showToast) {
            window.app.showToast(message, type);
            return;
        }
        
        // Fallback: Create simple toast
        const toast = document.createElement('div');
        toast.className = `lms-toast lms-toast-${type}`;
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            padding: 12px 24px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            animation: slideIn 0.3s ease;
            background: ${type === 'error' ? '#e74c3c' : type === 'warning' ? '#f39c12' : type === 'success' ? '#27ae60' : '#3498db'};
        `;
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.3s';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    // Status check
    status() {
        console.log(`
╔════════════════════════════════════╗
║       LMS Debug Status             ║
╠════════════════════════════════════╣
║ Debug Mode: ${this.enabled ? '✅ ENABLED ' : '❌ DISABLED'}          ║
║ Toggle: LMSDebug.setDebug(false)   ║
║ URL Param: ?debug=false            ║
╚════════════════════════════════════╝
        `);
    }
};

// Auto-initialize
LMSDebug.init();

// Make globally available
window.LMSDebug = LMSDebug;
