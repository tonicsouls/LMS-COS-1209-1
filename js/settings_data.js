// Settings Data Module
// Handles loading/saving of global settings and style configurations.

const SettingsData = {
    // Default settings if nothing is saved
    defaults: {
        apiKey: "",
        elevenLabsKey: "",
        nanoBananaKey: "",
        draftMode: true,
        selectedAudioStyle: "pro_narrator",
        selectedVisualStyle: "tech_line_art"
    },

    // Current state
    current: {},
    styleConfig: null,

    // Initialize: Load from localStorage or use defaults
    init: async function () {
        console.log("Initializing Settings Data...");

        // 1. Load Style Config from JSON
        try {
            const response = await fetch('data/style_config.json');
            this.styleConfig = await response.json();
            console.log("Style Config Loaded:", this.styleConfig);
        } catch (error) {
            console.error("Error loading style_config.json:", error);
            // Fallback config if file missing
            this.styleConfig = {
                audio_styles: [],
                visual_styles: [],
                global_defaults: {}
            };
        }

        // 2. Load User Preferences from LocalStorage
        const savedSettings = localStorage.getItem('lms_settings');
        if (savedSettings) {
            this.current = { ...this.defaults, ...JSON.parse(savedSettings) };
        } else {
            this.current = { ...this.defaults };
            // Apply defaults from JSON if available
            if (this.styleConfig.global_defaults) {
                this.current.draftMode = this.styleConfig.global_defaults.draft_mode;
                this.current.selectedAudioStyle = this.styleConfig.global_defaults.audio_style_id;
                this.current.selectedVisualStyle = this.styleConfig.global_defaults.visual_style_id;
            }
        }

        console.log("Current Settings:", this.current);
    },

    // Save current settings to LocalStorage
    save: function () {
        localStorage.setItem('lms_settings', JSON.stringify(this.current));
        console.log("Settings Saved to LocalStorage");
        // In a real backend app, we would also POST to a server here using /api/save-settings
    },

    // Get a specific setting
    get: function (key) {
        return this.current[key];
    },

    // Set a specific setting
    set: function (key, value) {
        this.current[key] = value;
        this.save();
    },

    // Get the full Style Config object
    getStyleConfig: function () {
        return this.styleConfig;
    },

    // Get currently selected Audio Style object
    getCurrentAudioStyle: function () {
        return this.styleConfig.audio_styles.find(s => s.id === this.current.selectedAudioStyle);
    },

    // Get currently selected Visual Style object
    getCurrentVisualStyle: function () {
        return this.styleConfig.visual_styles.find(s => s.id === this.current.selectedVisualStyle);
    },

    // Formatting helper: Get prompt with interpolated topic
    formatPrompt: function (topic) {
        const style = this.getCurrentVisualStyle();
        if (!style) return topic;
        return style.prompt_template.replace('{topic}', topic);
    }
};

// Expose to window
window.SettingsData = SettingsData;
