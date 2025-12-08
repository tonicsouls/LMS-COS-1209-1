/**
 * LMS Theme Manager
 * Handles global theme switching with localStorage persistence
 */
const LMSTheme = {
    THEMES: {
        'stitch-dark': { name: 'Stitch Dark', icon: '🌙' },
        'papyrus': { name: 'Papyrus', icon: '📜' },
        'fuschia': { name: 'Fuschia', icon: '💜' }
    },

    currentTheme: 'stitch-dark',

    init: function () {
        // Load saved theme
        const savedTheme = localStorage.getItem('lms_theme');
        if (savedTheme && this.THEMES[savedTheme]) {
            this.setTheme(savedTheme, false);
        } else {
            this.setTheme('stitch-dark', false);
        }

        // Create theme toggle if not exists
        this.createToggleUI();
        console.log('[LMSTheme] Initialized with theme:', this.currentTheme);
    },

    setTheme: function (themeName, save = true) {
        if (!this.THEMES[themeName]) {
            console.warn('[LMSTheme] Unknown theme:', themeName);
            return;
        }

        // Remove all theme attributes
        document.documentElement.removeAttribute('data-theme');

        // Set new theme
        document.documentElement.setAttribute('data-theme', themeName);
        this.currentTheme = themeName;

        // Persist to localStorage
        if (save) {
            localStorage.setItem('lms_theme', themeName);
        }

        // Update toggle UI if exists
        this.updateToggleUI();
        console.log('[LMSTheme] Theme set to:', themeName);
    },

    cycleTheme: function () {
        const themes = Object.keys(this.THEMES);
        const currentIndex = themes.indexOf(this.currentTheme);
        const nextIndex = (currentIndex + 1) % themes.length;
        this.setTheme(themes[nextIndex]);
    },

    createToggleUI: function () {
        // Check if already exists
        if (document.getElementById('theme-toggle-btn')) return;

        // Find nav-buttons or create container
        const navButtons = document.querySelector('.nav-buttons');
        if (navButtons) {
            const btn = document.createElement('button');
            btn.id = 'theme-toggle-btn';
            btn.className = 'nav-btn theme-toggle';
            btn.title = 'Change Theme';
            btn.innerHTML = this.THEMES[this.currentTheme]?.icon || '🎨';
            btn.onclick = () => this.cycleTheme();
            navButtons.prepend(btn);
        }
    },

    updateToggleUI: function () {
        const btn = document.getElementById('theme-toggle-btn');
        if (btn) {
            btn.innerHTML = this.THEMES[this.currentTheme]?.icon || '🎨';
            btn.title = `Theme: ${this.THEMES[this.currentTheme]?.name}`;
        }
    },

    getTheme: function () {
        return this.currentTheme;
    },

    getThemeInfo: function () {
        return this.THEMES[this.currentTheme];
    }
};

// Auto-init when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => LMSTheme.init());
} else {
    LMSTheme.init();
}

// Export for module usage
if (typeof module !== 'undefined') {
    module.exports = LMSTheme;
}
