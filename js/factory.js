// ========================================
// W2 FACTORY MODULE (factory.js)
// Gemini API Integration for Content Generation
// ========================================

class LMSFactory {
    constructor() {
        this.apiKey = null;
        this.baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models';
        this.model = 'gemini-1.5-flash';
        this.isInitialized = false;
        this.dryRunMode = false; // When true, logs API calls without executing
        this.dryRunLog = []; // Stores dry-run API call records
    }

    /**
     * Enable/disable dry-run mode (logs API calls without making them)
     * @param {boolean} enabled 
     */
    setDryRunMode(enabled) {
        this.dryRunMode = enabled;
        console.log(`🏭 Factory dry-run mode: ${enabled ? 'ENABLED' : 'DISABLED'}`);
        if (enabled) {
            this.dryRunLog = []; // Clear previous log
        }
    }

    /**
     * Get the dry-run log of simulated API calls
     * @returns {Array} Log of API calls that would have been made
     */
    getDryRunLog() {
        return this.dryRunLog;
    }

    // ========================================
    // INITIALIZATION
    // ========================================
    async init() {
        try {
            const response = await fetch('data/secrets.json');
            const secrets = await response.json();
            this.apiKey = secrets.gemini_api_key;
            this.isInitialized = !!this.apiKey;

            if (this.isInitialized) {
                console.log('🏭 Factory initialized with Gemini API');
            } else {
                console.warn('⚠️ Factory: No Gemini API key found');
            }

            return this.isInitialized;
        } catch (e) {
            console.error('❌ Factory initialization failed:', e);
            return false;
        }
    }

    // ========================================
    // SCRIPT GENERATION
    // ========================================

    /**
     * Generate a TTS script for a lesson based on its tiers content
     * @param {Object} lesson - The lesson object from lms_content.json
     * @param {Object} options - Generation options
     * @returns {Promise<string>} - Generated script text
     */
    async generateScript(lesson, options = {}) {
        if (!this.isInitialized) {
            throw new Error('Factory not initialized. Call init() first.');
        }

        const {
            style = 'professional', // professional, conversational, summary
            duration = 10, // target duration in minutes
            includeHook = true,
            includeSummary = true
        } = options;

        // Build context from lesson tiers
        const tierContent = this.extractTierContent(lesson);

        const prompt = `You are creating a narration script for an educational audio lesson about Texas Cosmetology regulations.

LESSON: ${lesson.title}
TARGET DURATION: ${duration} minutes (approximately ${duration * 150} words)
STYLE: ${style}

CONTENT TO COVER:
${tierContent}

REQUIREMENTS:
1. Write a natural, spoken narration script (not bullet points)
2. ${includeHook ? 'Start with an engaging hook to capture attention' : 'Start directly with the main content'}
3. Use clear, professional language appropriate for adult learners
4. Include practical examples when discussing regulations
5. ${includeSummary ? 'End with a brief summary of key takeaways' : 'End naturally without a formal summary'}
6. Do NOT include stage directions or speaker notes
7. Write in a conversational but authoritative tone

OUTPUT: Return ONLY the narration script text, ready for text-to-speech.`;

        return await this.callGemini(prompt);
    }

    /**
     * Generate a visual prompt for image generation
     * @param {Object} lesson - The lesson object
     * @param {string} visualStyle - Style from style_config.json
     * @returns {Promise<string>} - Image generation prompt
     */
    async generateVisualPrompt(lesson, visualStyle = 'tech_line_art') {
        if (!this.isInitialized) {
            throw new Error('Factory not initialized.');
        }

        const prompt = `Create an image generation prompt for an educational visual about:

TOPIC: ${lesson.title}
CONTEXT: Texas Cosmetology continuing education course
STYLE: ${visualStyle}

The image should:
1. Be appropriate for professional education
2. Clearly illustrate the main concept
3. Work well as a slide/visual aid
4. Be clean and not cluttered

OUTPUT: Return ONLY a single image generation prompt (1-2 sentences), ready for use with an image AI.`;

        return await this.callGemini(prompt);
    }

    /**
     * Generate quiz questions for a lesson
     * @param {Object} lesson - The lesson object
     * @param {number} count - Number of questions to generate
     * @returns {Promise<Array>} - Array of quiz question objects
     */
    async generateQuizQuestions(lesson, count = 3) {
        if (!this.isInitialized) {
            throw new Error('Factory not initialized.');
        }

        const tierContent = this.extractTierContent(lesson);

        const prompt = `Generate ${count} multiple-choice quiz questions for this lesson:

LESSON: ${lesson.title}
CONTENT:
${tierContent}

REQUIREMENTS:
1. Questions should test understanding of key concepts
2. Each question should have 4 options (A, B, C, D)
3. Include the correct answer
4. Questions should be appropriate for professional cosmetology students

OUTPUT FORMAT (JSON array):
[
  {
    "question": "Question text here?",
    "options": ["A) Option 1", "B) Option 2", "C) Option 3", "D) Option 4"],
    "correct": "A",
    "explanation": "Brief explanation of why this is correct"
  }
]

Return ONLY the JSON array, no other text.`;

        const response = await this.callGemini(prompt);

        try {
            // Parse JSON from response
            const jsonMatch = response.match(/\[[\s\S]*\]/);
            if (jsonMatch) {
                return JSON.parse(jsonMatch[0]);
            }
            return [];
        } catch (e) {
            console.error('Failed to parse quiz JSON:', e);
            return [];
        }
    }

    /**
     * Refine/improve existing script
     * @param {string} script - Existing script text
     * @param {string} instruction - What to improve
     * @returns {Promise<string>} - Refined script
     */
    async refineScript(script, instruction) {
        if (!this.isInitialized) {
            throw new Error('Factory not initialized.');
        }

        const prompt = `Refine this educational narration script according to the instruction:

CURRENT SCRIPT:
${script}

INSTRUCTION: ${instruction}

OUTPUT: Return ONLY the refined script text.`;

        return await this.callGemini(prompt);
    }

    // ========================================
    // GEMINI API CALL
    // ========================================
    async callGemini(prompt) {
        // DRY-RUN MODE: Log the call but don't execute
        if (this.dryRunMode) {
            const logEntry = {
                timestamp: new Date().toISOString(),
                model: this.model,
                promptLength: prompt.length,
                promptPreview: prompt.substring(0, 200) + '...',
                wouldCallUrl: `${this.baseUrl}/${this.model}:generateContent`
            };
            this.dryRunLog.push(logEntry);
            console.log('🧪 DRY-RUN:', logEntry);
            
            // Return simulated response
            return `[DRY-RUN] This is a simulated response for prompt: "${prompt.substring(0, 50)}..."`;
        }

        const url = `${this.baseUrl}/${this.model}:generateContent?key=${this.apiKey}`;

        const requestBody = {
            contents: [{
                parts: [{
                    text: prompt
                }]
            }],
            generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 4096
            }
        };

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(`Gemini API error: ${error.error?.message || response.statusText}`);
            }

            const data = await response.json();

            // Extract text from response
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
            if (!text) {
                throw new Error('No text in Gemini response');
            }

            return text.trim();
        } catch (e) {
            console.error('Gemini API call failed:', e);
            throw e;
        }
    }

    // ========================================
    // UTILITY FUNCTIONS
    // ========================================
    extractTierContent(lesson) {
        const tiers = lesson.tiers || {};
        let content = '';

        const tierOrder = ['intro', 'hook', 'code', 'translation', 'breakdown', 'concept', 'application', 'summary', 'notecard'];

        tierOrder.forEach(tierKey => {
            const tier = tiers[tierKey];
            if (tier && tier.content) {
                content += `\n[${tierKey.toUpperCase()}]\n${tier.content}\n`;
            }
        });

        return content || '[No tier content available]';
    }

    /**
     * Estimate audio duration from text
     * @param {string} text - Script text
     * @param {number} wpm - Words per minute (default 150 for narration)
     * @returns {number} - Estimated duration in seconds
     */
    estimateDuration(text, wpm = 150) {
        const words = text.split(/\s+/).length;
        return Math.ceil((words / wpm) * 60);
    }

    /**
     * Format duration as MM:SS
     * @param {number} seconds 
     * @returns {string}
     */
    formatDuration(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    // ========================================
    // BATCH OPERATIONS
    // ========================================

    /**
     * Generate scripts for multiple lessons
     * @param {Array} lessons - Array of lesson objects
     * @param {Function} onProgress - Progress callback (lessonId, status)
     * @returns {Promise<Object>} - Map of lessonId -> script
     */
    async batchGenerateScripts(lessons, onProgress = null) {
        const results = {};

        for (let i = 0; i < lessons.length; i++) {
            const lesson = lessons[i];

            if (onProgress) {
                onProgress(lesson.id, 'generating', i + 1, lessons.length);
            }

            try {
                const script = await this.generateScript(lesson, {
                    duration: parseInt(lesson.time_estimate) || 10
                });
                results[lesson.id] = { success: true, script };
            } catch (e) {
                results[lesson.id] = { success: false, error: e.message };
            }

            // Rate limiting: wait between requests
            if (i < lessons.length - 1) {
                await this.sleep(1000);
            }
        }

        return results;
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // ========================================
    // ASSET MANIFEST
    // ========================================

    /**
     * Create an asset manifest for a lesson
     * @param {Object} lesson 
     * @returns {Object} - Asset manifest
     */
    createAssetManifest(lesson) {
        const mediaType = lesson.gen_options?.media_type || 'AUD+TXT';

        const manifest = {
            lessonId: lesson.id,
            lessonTitle: lesson.title,
            mediaType: mediaType,
            createdAt: new Date().toISOString(),
            assets: {
                script: {
                    required: true,
                    status: lesson.gen_options?.tts_script ? 'ready' : 'missing',
                    content: lesson.gen_options?.tts_script || null
                },
                audio: {
                    required: true,
                    status: 'missing',
                    file: null
                }
            }
        };

        // Add image requirements based on media type
        if (mediaType === 'AUD+IMG') {
            manifest.assets.images = {
                required: true,
                status: 'missing',
                files: [],
                count: 0
            };
        }

        // Add quiz if applicable
        if (mediaType === 'QUIZ') {
            manifest.assets.quiz = {
                required: true,
                status: 'missing',
                questions: []
            };
        }

        return manifest;
    }
}

// Global instance
window.Factory = new LMSFactory();

// Auto-initialize when DOM ready
document.addEventListener('DOMContentLoaded', () => {
    window.Factory.init().then(success => {
        if (success) {
            console.log('✅ Factory ready for content generation');
        }
    });
});
