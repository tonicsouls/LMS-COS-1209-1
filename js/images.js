/**
 * LMS Image Generation Module
 * Uses Gemini gemini-2.0-flash-exp for AI image generation
 * 
 * Created: 2025-12-07
 */

const LMSImages = {

    apiKey: null,
    model: 'gemini-2.0-flash-exp', // Image generation capable model

    /**
     * Initialize with API key
     */
    async init() {
        try {
            const response = await fetch('data/secrets.json');
            const secrets = await response.json();
            this.apiKey = secrets.nano_pro_api_key || secrets.gemini_api_key;
            console.log('LMSImages initialized');
            return true;
        } catch (err) {
            console.error('Failed to load API key:', err);
            return false;
        }
    },

    /**
     * Generate image from prompt using Gemini
     * @param {string} prompt - The image description
     * @returns {Promise<string>} - Base64 image data or URL
     */
    async generateImage(prompt) {
        if (!this.apiKey) {
            await this.init();
        }

        const url = `https://generativelanguage.googleapis.com/v1beta/models/${this.model}:generateContent?key=${this.apiKey}`;

        const payload = {
            contents: [{
                parts: [{
                    text: `Generate an image: ${prompt}`
                }]
            }],
            generationConfig: {
                responseModalities: ["TEXT", "IMAGE"]
            }
        };

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`API Error: ${response.status} - ${errorText}`);
            }

            const data = await response.json();

            // Extract image from response
            const parts = data.candidates?.[0]?.content?.parts || [];

            for (const part of parts) {
                if (part.inlineData) {
                    // Return base64 data URL
                    return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
                }
            }

            throw new Error('No image in response');

        } catch (err) {
            console.error('Image generation error:', err);
            throw err;
        }
    },

    /**
     * Generate image for a specific lesson
     * @param {string} lessonId - The lesson ID
     */
    async generateLessonImage(lessonId) {
        // Find the lesson
        let targetLesson = null;
        let hourId = null;

        for (const hour of window.LMS_CONTENT.hours) {
            const lesson = hour.lessons.find(l => l.id === lessonId);
            if (lesson) {
                targetLesson = lesson;
                hourId = hour.id;
                break;
            }
        }

        if (!targetLesson) {
            throw new Error('Lesson not found: ' + lessonId);
        }

        // Get the video prompt
        const prompt = targetLesson.gen_options?.video_prompt ||
            `Educational illustration for: ${targetLesson.title}`;

        console.log(`Generating image for lesson: ${targetLesson.title}`);
        console.log(`Prompt: ${prompt}`);

        const imageData = await this.generateImage(prompt);

        // Save to localStorage
        const key = `lms-image-${lessonId}`;
        localStorage.setItem(key, imageData);

        console.log('Image generated and saved');

        return {
            lessonId,
            hourId,
            title: targetLesson.title,
            prompt,
            imageData
        };
    },

    /**
     * Generate images for all lessons in an hour
     * @param {string} hourId - The hour ID
     * @param {function} progressCallback - Called with progress updates
     */
    async generateHourImages(hourId, progressCallback) {
        const hour = window.LMS_CONTENT.hours.find(h => h.id === hourId);
        if (!hour) throw new Error('Hour not found: ' + hourId);

        const results = [];
        const total = hour.lessons.length;

        for (let i = 0; i < hour.lessons.length; i++) {
            const lesson = hour.lessons[i];

            if (progressCallback) {
                progressCallback({
                    current: i + 1,
                    total,
                    lesson: lesson.title,
                    status: 'generating'
                });
            }

            try {
                const result = await this.generateLessonImage(lesson.id);
                results.push({ success: true, ...result });
            } catch (err) {
                results.push({
                    success: false,
                    lessonId: lesson.id,
                    error: err.message
                });
            }

            // Rate limiting - wait 2 seconds between requests
            if (i < hour.lessons.length - 1) {
                await new Promise(r => setTimeout(r, 2000));
            }
        }

        if (progressCallback) {
            progressCallback({
                current: total,
                total,
                status: 'complete',
                results
            });
        }

        return results;
    },

    /**
     * Get saved image for a lesson
     * @param {string} lessonId 
     */
    getSavedImage(lessonId) {
        return localStorage.getItem(`lms-image-${lessonId}`);
    },

    /**
     * Display image in a preview modal
     * @param {string} imageData - Base64 image data
     * @param {string} title - Image title
     */
    showPreview(imageData, title) {
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'image-preview-modal';
        modal.innerHTML = `
            <div class="image-preview-content">
                <div class="image-preview-header">
                    <h3>${title || 'Generated Image'}</h3>
                    <button class="close-btn" onclick="this.closest('.image-preview-modal').remove()">×</button>
                </div>
                <img src="${imageData}" alt="${title}" class="preview-image">
                <div class="image-preview-actions">
                    <button onclick="LMSImages.downloadImage('${imageData}', '${title}')">📥 Download</button>
                    <button onclick="this.closest('.image-preview-modal').remove()">Close</button>
                </div>
            </div>
        `;

        // Add styles if not present
        if (!document.getElementById('image-preview-styles')) {
            const styles = document.createElement('style');
            styles.id = 'image-preview-styles';
            styles.textContent = `
                .image-preview-modal {
                    position: fixed;
                    inset: 0;
                    background: rgba(0,0,0,0.8);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 10000;
                }
                .image-preview-content {
                    background: #1a1a2e;
                    border-radius: 16px;
                    max-width: 90vw;
                    max-height: 90vh;
                    overflow: hidden;
                    display: flex;
                    flex-direction: column;
                }
                .image-preview-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 16px 20px;
                    border-bottom: 1px solid #333;
                }
                .image-preview-header h3 {
                    margin: 0;
                    color: white;
                }
                .close-btn {
                    background: transparent;
                    border: none;
                    color: #999;
                    font-size: 24px;
                    cursor: pointer;
                }
                .preview-image {
                    max-width: 100%;
                    max-height: 70vh;
                    object-fit: contain;
                }
                .image-preview-actions {
                    display: flex;
                    gap: 12px;
                    padding: 16px 20px;
                    justify-content: flex-end;
                }
                .image-preview-actions button {
                    padding: 10px 20px;
                    border-radius: 8px;
                    border: none;
                    cursor: pointer;
                    font-weight: 600;
                }
                .image-preview-actions button:first-child {
                    background: #22c55e;
                    color: white;
                }
                .image-preview-actions button:last-child {
                    background: #333;
                    color: white;
                }
            `;
            document.head.appendChild(styles);
        }

        document.body.appendChild(modal);
    },

    /**
     * Download image
     */
    downloadImage(imageData, title) {
        const a = document.createElement('a');
        a.href = imageData;
        a.download = `${title || 'generated-image'}.png`;
        a.click();
    },

    /**
     * Quick test - generate one image
     */
    async test(prompt = 'A professional educational illustration showing a cosmetologist properly sanitizing tools in a modern salon setting, clean line art style') {
        console.log('Testing image generation...');
        console.log('Prompt:', prompt);

        try {
            const imageData = await this.generateImage(prompt);
            this.showPreview(imageData, 'Test Image');
            console.log('Success! Image generated.');
            return imageData;
        } catch (err) {
            console.error('Test failed:', err);
            alert('Image generation test failed: ' + err.message);
            throw err;
        }
    }
};

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    LMSImages.init();
});

// Expose globally
window.LMSImages = LMSImages;

console.log('LMS Images module loaded. Use LMSImages.test() to test, or LMSImages.generateLessonImage(lessonId)');
