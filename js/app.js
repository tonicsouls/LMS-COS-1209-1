// ========================================
// LMS Architect Validator - Application Logic V5
// Supports V3 Parser Data Structure & New UI Requirements
// ========================================

class LMSApp {
    constructor() {
        this.currentView = 'dashboard';
        this.currentHour = null;
        this.currentLesson = null;
        this.flatLessons = [];
        this.currentLessonIndex = 0;
        
        // Initialize the app
        this.init();
    }

    async init() {
        try {
            // Load content data
            const response = await fetch('data/lms_content.json');
            window.LMS_CONTENT = await response.json();
            console.log("Content loaded:", window.LMS_CONTENT.hours?.length, "hours");

            // Build navigation and UI
            this.buildNavigation();
            this.buildHoursGrid();
            this.flattenContent();
            
            // Update dashboard stats
            this.updateDashboard();

            // Show dashboard
            document.getElementById('dashboard').style.display = 'block';
            
            // Wire up navigation buttons
            const homeBtn = document.getElementById('btn-home');
            const backBtn = document.getElementById('btn-back');
            const nextBtn = document.getElementById('btn-next');
            
            if (homeBtn) homeBtn.onclick = () => this.setView('dashboard');
            if (backBtn) backBtn.onclick = () => this.navigateLesson(-1);
            if (nextBtn) nextBtn.onclick = () => this.navigateLesson(1);
            
            console.log("App initialized successfully");
        } catch (error) {
            console.error("Failed to initialize app:", error);
            document.getElementById('dashboard').style.display = 'block';
        }
    }

    hideAllViews() {
        const views = [
            'dashboard', 'dev-dashboard', 'laws-library', 'regs-library', 
            'content-editor', 'curriculum-builder', 'lesson-content', 
            'global-settings', 'director-view', 'roadmap-view',
            'all-modules-view', 'hour-planner-view', 'course-overview-view',
            'script-editor-view', 'sequencer-view', 'quiz-view',
            'image-generator-view', 'oauth-view', 'welcome-view'
        ];

        views.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.style.display = 'none';
        });

        // Also fallback to class selector for any missed views
        document.querySelectorAll('.view-section').forEach(el => {
            if (el) el.style.display = 'none';
        });
    }

    setView(viewName) {
        this.hideAllViews();
        this.currentView = viewName;

        switch (viewName) {
            case 'welcome':
                document.getElementById('welcome-view').style.display = 'flex';
                break;
            case 'image-generator':
                document.getElementById('image-generator-view').style.display = 'block';
                break;
            case 'oauth':
                document.getElementById('oauth-view').style.display = 'block';
                this.renderOauthStatus();
                break;
            case 'architect':
            case 'dashboard':
                document.getElementById('dashboard').style.display = 'block';
                break;
            case 'dev':
                document.getElementById('dev-dashboard').style.display = 'block';
                break;
            case 'laws':
                document.getElementById('laws-library').style.display = 'block';
                if (typeof renderLaws === 'function') renderLaws();
                break;
            case 'regs':
                document.getElementById('regs-library').style.display = 'block';
                if (typeof renderRegs === 'function') renderRegs();
                break;
            case 'editor':
                document.getElementById('content-editor').style.display = 'block';
                break;
            case 'curriculum':
                document.getElementById('curriculum-builder').style.display = 'block';
                this.renderKanbanBoard();
                break;
            case 'settings':
                document.getElementById('global-settings').style.display = 'block';
                this.renderSettings();
                break;
            case 'director':
                document.getElementById('director-view').style.display = 'block';
                if (window.Director) {
                    window.Director.init();
                    if (this.currentLesson) {
                        window.Director.loadLesson(this.currentLesson);
                    }
                }
                break;
            case 'script-editor':
                document.getElementById('script-editor-view').style.display = 'block';
                this.initScriptEditor();
                break;
            case 'roadmap':
                document.getElementById('roadmap-view').style.display = 'block';
                break;
            // ========================================
            // W1 ARCHITECT VIEWS
            // ========================================
            case 'all-modules':
                document.getElementById('all-modules-view').style.display = 'block';
                this.renderAllModules();
                break;
            case 'hour-planner':
                document.getElementById('hour-planner-view').style.display = 'block';
                this.renderHourPlanner();
                break;
            case 'course-overview':
                document.getElementById('course-overview-view').style.display = 'block';
                this.renderCourseOverview();
                break;
            // ========================================
            // W3 PUBLISHING VIEWS
            // ========================================
            case 'sequencer':
                document.getElementById('sequencer-view').style.display = 'block';
                this.initSequencer();
                break;
            case 'quiz':
                document.getElementById('quiz-view').style.display = 'block';
                this.initQuiz();
                break;
            default:
                document.getElementById('dashboard').style.display = 'block';
        }
    }

    // ========================================
    // W1 ARCHITECT VIEW RENDERERS
    // ========================================
    renderAllModules() {
        const container = document.getElementById('all-modules-view');
        if (!container || !window.LMS_CONTENT?.hours) return;

        let html = `
            <div class="view-header">
                <h2>📋 All Modules Overview</h2>
                <button class="back-btn" onclick="app.setView('dashboard')">← Back to Dashboard</button>
            </div>
            <div class="modules-grid">
        `;

        window.LMS_CONTENT.hours.forEach(hour => {
            html += `
                <div class="module-card">
                    <h3>${hour.title}</h3>
                    <p>${hour.lessons.length} lessons</p>
                    <ul class="lesson-list-mini">
                        ${hour.lessons.map(l => `
                            <li class="${l.status?.content === 'ready' ? 'ready' : 'pending'}">
                                ${l.title}
                            </li>
                        `).join('')}
                    </ul>
                </div>
            `;
        });

        html += '</div>';
        container.innerHTML = html;
    }

    renderHourPlanner() {
        const container = document.getElementById('hour-planner-view');
        if (!container || !window.LMS_CONTENT?.hours) return;

        let html = `
            <div class="view-header">
                <h2>📅 Hour Planner</h2>
                <button class="back-btn" onclick="app.setView('dashboard')">← Back to Dashboard</button>
            </div>
            <div class="hour-planner-grid">
        `;

        window.LMS_CONTENT.hours.forEach(hour => {
            const readyCount = hour.lessons.filter(l => l.status?.content === 'ready').length;
            const percent = Math.round((readyCount / hour.lessons.length) * 100);
            
            html += `
                <div class="hour-plan-card">
                    <div class="hour-plan-header">
                        <h3>${hour.title}</h3>
                        <span class="hour-percent">${percent}%</span>
                    </div>
                    <div class="hour-progress-bar">
                        <div class="hour-progress-fill" style="width: ${percent}%"></div>
                    </div>
                    <div class="hour-lessons">
                        ${hour.lessons.map(l => `
                            <div class="hour-lesson-row">
                                <span class="status-dot ${l.status?.content === 'ready' ? 'ready' : 'pending'}">●</span>
                                <span class="lesson-name">${l.title}</span>
                                <span class="lesson-time">${l.time_estimate || '15 min'}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        });

        html += '</div>';
        container.innerHTML = html;
    }

    renderCourseOverview() {
        const container = document.getElementById('course-overview-view');
        if (!container || !window.LMS_CONTENT?.hours) return;

        const totalLessons = window.LMS_CONTENT.hours.reduce((sum, h) => sum + h.lessons.length, 0);
        const readyLessons = window.LMS_CONTENT.hours.reduce((sum, h) => 
            sum + h.lessons.filter(l => l.status?.content === 'ready').length, 0);

        let html = `
            <div class="view-header">
                <h2>📊 Course Overview</h2>
                <button class="back-btn" onclick="app.setView('dashboard')">← Back to Dashboard</button>
            </div>
            <div class="course-stats">
                <div class="stat-card">
                    <h4>Total Hours</h4>
                    <span class="stat-value">${window.LMS_CONTENT.hours.length}</span>
                </div>
                <div class="stat-card">
                    <h4>Total Lessons</h4>
                    <span class="stat-value">${totalLessons}</span>
                </div>
                <div class="stat-card">
                    <h4>Content Ready</h4>
                    <span class="stat-value">${readyLessons}/${totalLessons}</span>
                </div>
            </div>
            <div class="course-timeline">
                <h3>Course Structure</h3>
                ${window.LMS_CONTENT.hours.map(hour => `
                    <div class="timeline-hour">
                        <h4>${hour.title}</h4>
                        <div class="timeline-lessons">
                            ${hour.lessons.map(l => `
                                <span class="timeline-lesson ${l.status?.content === 'ready' ? 'ready' : 'pending'}"
                                      title="${l.title}">
                                </span>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
        `;

        container.innerHTML = html;
    }

    // ========================================
    // NAVIGATION BUILDING
    // ========================================
    buildNavigation() {
        const navMenu = document.getElementById('nav-menu');
        if (!navMenu || !window.LMS_CONTENT?.hours) return;

        navMenu.innerHTML = '';

        window.LMS_CONTENT.hours.forEach(hour => {
            const hourItem = document.createElement('div');
            hourItem.className = 'nav-hour';
            hourItem.innerHTML = `
                <div class="nav-hour-header" onclick="app.toggleHour('${hour.id}')">
                    <span class="hour-icon">📚</span>
                    <span class="hour-title">${hour.title}</span>
                    <span class="hour-toggle">▶</span>
                </div>
                <div class="nav-lessons" id="nav-${hour.id}" style="display: none;">
                    ${hour.lessons.map(lesson => `
                        <div class="nav-lesson" onclick="app.selectLesson('${hour.id}', '${lesson.id}')">
                            <span class="lesson-status ${lesson.status?.content === 'ready' ? 'ready' : 'pending'}">●</span>
                            <span class="lesson-title">${lesson.title}</span>
                        </div>
                    `).join('')}
                </div>
            `;
            navMenu.appendChild(hourItem);
        });
    }

    toggleHour(hourId) {
        const lessonsDiv = document.getElementById(`nav-${hourId}`);
        if (lessonsDiv) {
            const isVisible = lessonsDiv.style.display !== 'none';
            lessonsDiv.style.display = isVisible ? 'none' : 'block';
            
            // Update toggle icon
            const header = lessonsDiv.previousElementSibling;
            const toggle = header?.querySelector('.hour-toggle');
            if (toggle) {
                toggle.textContent = isVisible ? '▶' : '▼';
            }
        }
    }

    expandHour(hourId) {
        const lessonsDiv = document.getElementById(`nav-${hourId}`);
        if (lessonsDiv) {
            lessonsDiv.style.display = 'block';
            const header = lessonsDiv.previousElementSibling;
            const toggle = header?.querySelector('.hour-toggle');
            if (toggle) toggle.textContent = '▼';
        }
    }

    selectLesson(hourId, lessonId) {
        this.currentHour = hourId;
        this.currentLesson = lessonId;

        // Find the lesson
        const hour = window.LMS_CONTENT.hours.find(h => h.id === hourId);
        const lesson = hour?.lessons.find(l => l.id === lessonId);

        if (lesson) {
            // Update breadcrumb
            const breadcrumb = document.getElementById('breadcrumb');
            if (breadcrumb) {
                breadcrumb.innerHTML = `
                    <span onclick="app.goHome()" style="cursor:pointer">Home</span> › 
                    <span>${hour.title}</span> › 
                    <span>${lesson.title}</span>
                `;
            }

            // Show lesson content view
            this.showLessonContent(hour, lesson);
        }
    }

    showLessonContent(hour, lesson) {
        this.hideAllViews();
        
        const contentDiv = document.getElementById('lesson-content');
        if (!contentDiv) {
            // Create lesson content view if it doesn't exist
            const display = document.getElementById('content-display');
            const lessonView = document.createElement('div');
            lessonView.id = 'lesson-content';
            lessonView.className = 'lesson-content-view';
            display.appendChild(lessonView);
        }

        document.getElementById('lesson-content').style.display = 'block';
        document.getElementById('lesson-content').innerHTML = `
            <div class="lesson-header">
                <h1>${lesson.title}</h1>
                <p class="lesson-meta">
                    <span>⏱️ ${lesson.time_estimate || '15 minutes'}</span>
                    <span>📄 ${lesson.source_file || 'N/A'}</span>
                </p>
            </div>
            <div class="lesson-status-bar">
                <span class="status-chip ${lesson.status?.content === 'ready' ? 'ready' : 'pending'}">
                    Content: ${lesson.status?.content || 'pending'}
                </span>
                <span class="status-chip ${lesson.status?.audio === 'ready' ? 'ready' : 'pending'}">
                    Audio: ${lesson.status?.audio || 'pending'}
                </span>
                <span class="status-chip ${lesson.status?.video === 'ready' ? 'ready' : 'pending'}">
                    Video: ${lesson.status?.video || 'pending'}
                </span>
                <span class="status-chip ${lesson.status?.quiz === 'ready' ? 'ready' : 'pending'}">
                    Quiz: ${lesson.status?.quiz || 'pending'}
                </span>
            </div>
            <div class="lesson-tiers">
                ${this.renderLessonTiers(lesson)}
            </div>
            <div class="lesson-actions">
                <button class="action-btn" onclick="app.goHome()">← Back to Dashboard</button>
                <button class="action-btn primary" onclick="app.openInPlayer('${hour.id}', '${lesson.id}')">
                    ▶ Open in Player
                </button>
            </div>
        `;
    }

    renderLessonTiers(lesson) {
        if (!lesson.tiers) return '<p>No content tiers available for this lesson.</p>';

        return Object.entries(lesson.tiers).map(([key, tier]) => `
            <div class="tier-card">
                <h3>${tier.title || key}</h3>
                <div class="tier-content">${tier.content || ''}</div>
            </div>
        `).join('');
    }

    openInPlayer(hourId, lessonId) {
        window.open(`player.html?hour=${hourId}&lesson=${lessonId}`, '_blank');
    }

    // ========================================
    // New Feature Helpers
    // ========================================

    dismissWelcome() {
            localStorage.setItem('lms-welcome-seen', 'true');
            this.goHome();
        }

    async generateImageFromUI() {
            const promptInput = document.getElementById('img-gen-prompt');
            const styleSelect = document.getElementById('img-gen-style');
            const resultDiv = document.getElementById('img-gen-result');
            const actionsDiv = document.getElementById('gen-actions');

            const prompt = promptInput.value.trim();
            if (!prompt) {
                alert('Please enter a prompt');
                return;
            }

            const style = styleSelect.options[styleSelect.selectedIndex].text;
            const fullPrompt = `${prompt}, ${style} style, educational, clean`;

            // Show loading state
            resultDiv.innerHTML = `
            <div class="loading-spinner"></div>
            <p>Generating image with Gemini AI...</p>
        `;

            try {
                if (!window.LMSImages) throw new Error('Image module not loaded');

                const imageData = await window.LMSImages.generateImage(fullPrompt);

                // Show result
                resultDiv.innerHTML = `<img src="${imageData}" alt="Generated Image" id="current-gen-image" class="gen-image-preview">`;
                actionsDiv.style.display = 'flex';

                // Store temporarily
                this.currentGeneratedImage = imageData;

            } catch (err) {
                console.error(err);
                resultDiv.innerHTML = `
                <span class="material-symbols-outlined error-icon">error</span>
                <p>Generation failed: ${err.message}</p>
            `;
            }
        }

        saveGeneratedImage() {
            if (!this.currentGeneratedImage) return;
            alert('Image saved to session library (feature WIP)');
        }

        downloadGeneratedImage() {
            if (!this.currentGeneratedImage) return;
            const a = document.createElement('a');
            a.href = this.currentGeneratedImage;
            a.download = `lms-gen-${Date.now()}.png`;
            a.click();
        }

        renderOauthStatus() {
            const indicator = document.getElementById('oauth-indicator');
            const text = document.getElementById('oauth-status-text');
            const btnLogin = document.getElementById('btn-oauth-login');
            const btnLogout = document.getElementById('btn-oauth-logout');

            const isConnected = window.LMSAuth?.isAuthenticated || false;

            if (isConnected) {
                indicator.className = 'status-indicator connected';
                indicator.innerHTML = '<span class="material-symbols-outlined">link</span>';
                text.textContent = 'Connected';
                btnLogin.style.display = 'none';
                btnLogout.style.display = 'inline-flex';
            } else {
                indicator.className = 'status-indicator disconnected';
                indicator.innerHTML = '<span class="material-symbols-outlined">link_off</span>';
                text.textContent = 'Not Connected';
                btnLogin.style.display = 'inline-flex';
                btnLogout.style.display = 'none';
            }
        }

        handleOAuthLogin() {
            if (window.LMSAuth) window.LMSAuth.signIn();
            else alert('Auth module not loaded');
        }

        handleOAuthLogout() {
            if (window.LMSAuth) window.LMSAuth.signOut();
        }

        // ========================================
        // W1 ARCHITECT FUNCTIONS
        // ========================================

        loadHourPlanner(hourId) {
            if (window.architectViews && hourId) {
                architectViews.setData(window.LMS_CONTENT);
                architectViews.renderHourPlanner(hourId);
            }
        }

        saveCurriculum() {
            if (window.architectViews) {
                architectViews.saveCurriculum();
            }
        }

        exportCurriculumReport() {
            if (window.architectViews) {
                architectViews.exportCurriculumReport();
            }
        }

        clickDown() {
            // THE CLICK DOWN - Transition from W1 (Organize) to W2 (Factory)
            const confirmed = confirm('🚀 CLICK DOWN: Lock current plan and proceed to W2 Factory?\n\nThis will:\n• Lock the current lesson structure\n• Enable asset generation mode\n• Save curriculum to storage');

            if (confirmed) {
                // Save current state
                localStorage.setItem('lms-w1-locked', 'true');
                localStorage.setItem('lms-curriculum', JSON.stringify(window.LMS_CONTENT));
                localStorage.setItem('lms-w1-lock-date', new Date().toISOString());

                // Visual feedback
                this.showToast('✅ Plan locked! W2 Factory mode now available.', 'success', 4000);

                // Switch to Director view
                this.setView('director');
            }
        }

        // ========================================
        // W2: SCRIPT EDITOR FUNCTIONS
        // ========================================

        initScriptEditor() {
            // Populate lesson list
            const listContainer = document.getElementById('script-lesson-list');
            const hourSelect = document.getElementById('script-hour-select');

            if (!window.LMS_CONTENT || !listContainer) return;

            // Populate hour filter
            hourSelect.innerHTML = '<option value="">All Hours</option>';
            const hours = window.LMS_CONTENT.hours || [];
            hours.forEach(hour => {
                hourSelect.innerHTML += `<option value="${hour.id}">${hour.title}</option>`;
            });

            // Populate lesson list
            this.renderScriptLessonList();
        }

        filterScriptLessons(hourId) {
            this.renderScriptLessonList(hourId);
        }

        renderScriptLessonList(filterHourId = '') {
            const listContainer = document.getElementById('script-lesson-list');
            if (!window.LMS_CONTENT || !listContainer) return;

            listContainer.innerHTML = '';
            const hours = window.LMS_CONTENT.hours || [];

            hours.forEach(hour => {
                if (filterHourId && hour.id !== filterHourId) return;

                const lessons = hour.lessons || [];
                lessons.forEach(lesson => {
                    // Check if script exists
                    const hasScript = !!(lesson.gen_options?.tts_script);
                    const statusClass = hasScript ? 'has-script' : 'no-script';
                    const statusIcon = hasScript ? '✅' : '📝';

                    const item = document.createElement('div');
                    item.className = `script-lesson-item ${statusClass}`;
                    item.innerHTML = `
                    <span class="lesson-status">${statusIcon}</span>
                    <span class="lesson-title">${lesson.title}</span>
                    <span class="lesson-hour">${hour.title.split(':')[0]}</span>
                `;
                    item.onclick = () => this.loadLessonScript(hour.id, lesson.id);
                    listContainer.appendChild(item);
                });
            });
        }

        loadLessonScript(hourId, lessonId) {
            this.currentScriptHour = hourId;
            this.currentScriptLesson = lessonId;

            // Find lesson
            const hour = window.LMS_CONTENT.hours.find(h => h.id === hourId);
            const lesson = hour?.lessons.find(l => l.id === lessonId);

            if (!lesson) return;

            // Update header
            const header = document.getElementById('script-editor-header');
            const textarea = document.getElementById('script-editor-textarea');

            header.innerHTML = `
            <h3>${lesson.title}</h3>
            <div class="script-meta">
                <span class="script-duration">Duration: ${lesson.time_estimate || '--'}</span>
                <span class="script-words" id="script-word-count">Words: --</span>
            </div>
        `;

            // Load existing script
            const existingScript = lesson.gen_options?.tts_script || '';
            textarea.value = existingScript;

            // Update word count
            this.updateScriptWordCount();
            textarea.oninput = () => this.updateScriptWordCount();

            // Highlight selected lesson
            document.querySelectorAll('.script-lesson-item').forEach(el => el.classList.remove('selected'));
            event.currentTarget?.classList?.add('selected');
        }

        updateScriptWordCount() {
            const textarea = document.getElementById('script-editor-textarea');
            const countEl = document.getElementById('script-word-count');
            if (!textarea || !countEl) return;

            const words = textarea.value.trim().split(/\s+/).filter(w => w).length;
            const duration = Math.ceil((words / 150) * 60); // 150 WPM
            const mins = Math.floor(duration / 60);
            const secs = duration % 60;

            countEl.textContent = `Words: ${words} (~${mins}:${secs.toString().padStart(2, '0')})`;
        }

    async generateScript() {
            if (!this.currentScriptLesson) {
                alert('Please select a lesson first.');
                return;
            }

            if (!window.Factory?.isInitialized) {
                alert('Factory not initialized. Check that your Gemini API key is configured in secrets.json.');
                return;
            }

            const hour = window.LMS_CONTENT.hours.find(h => h.id === this.currentScriptHour);
            const lesson = hour?.lessons.find(l => l.id === this.currentScriptLesson);
            if (!lesson) return;

            const textarea = document.getElementById('script-editor-textarea');
            textarea.value = '🤖 Generating script...\n\nThis may take 10-30 seconds...';
            textarea.disabled = true;

            try {
                const script = await window.Factory.generateScript(lesson, {
                    duration: parseInt(lesson.time_estimate) || 10,
                    style: 'professional'
                });

                textarea.value = script;
                this.updateScriptWordCount();
            } catch (e) {
                textarea.value = `❌ Error: ${e.message}\n\nCheck your API key and try again.`;
                console.error('Script generation failed:', e);
            } finally {
                textarea.disabled = false;
            }
        }

    async refineScript(instruction) {
            const textarea = document.getElementById('script-editor-textarea');
            const currentScript = textarea.value;

            if (!currentScript || currentScript.trim() === '') {
                alert('No script to refine. Generate or write a script first.');
                return;
            }

            if (!window.Factory?.isInitialized) {
                alert('Factory not initialized.');
                return;
            }

            textarea.disabled = true;
            const originalValue = textarea.value;
            textarea.value = `🤖 Refining script...\n\nInstruction: ${instruction}`;

            try {
                const refined = await window.Factory.refineScript(currentScript, instruction);
                textarea.value = refined;
                this.updateScriptWordCount();
            } catch (e) {
                textarea.value = originalValue;
                alert(`Refinement failed: ${e.message}`);
            } finally {
                textarea.disabled = false;
            }
        }

        saveScript() {
            if (!this.currentScriptLesson || !this.currentScriptHour) {
                alert('No lesson selected.');
                return;
            }

            const textarea = document.getElementById('script-editor-textarea');
            const script = textarea.value;

            // Update in-memory content
            const hour = window.LMS_CONTENT.hours.find(h => h.id === this.currentScriptHour);
            const lesson = hour?.lessons.find(l => l.id === this.currentScriptLesson);

            if (lesson) {
                if (!lesson.gen_options) lesson.gen_options = {};
                lesson.gen_options.tts_script = script;

                // Save to localStorage
                localStorage.setItem('lms-curriculum', JSON.stringify(window.LMS_CONTENT));

                // Update list to show script status
                this.renderScriptLessonList(document.getElementById('script-hour-select').value);

                this.showToast('✅ Script saved!', 'success');
            }
        }

        previewScript() {
            const textarea = document.getElementById('script-editor-textarea');
            const script = textarea.value;

            if (!script || script.trim() === '') {
                alert('No script to preview.');
                return;
            }

            // Use browser TTS
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
                const utterance = new SpeechSynthesisUtterance(script.substring(0, 1000)); // Limit for demo
                utterance.rate = 1.0;
                utterance.pitch = 1.0;
                window.speechSynthesis.speak(utterance);

                alert('🔊 Playing TTS preview (first ~1000 characters)...\n\nNote: This is browser TTS for demo. Final audio will be generated via ElevenLabs.');
            } else {
                alert('Browser does not support speech synthesis.');
            }
        }

    // ========================================
    // Settings Logic
    // ========================================

    // ========================================
    // Settings Logic
    // ========================================

    async renderSettings() {
            if (!window.SettingsData) return;

            // Ensure initialized
            if (!SettingsData.current.apiKey) await SettingsData.init();

            // General Tab
            document.getElementById('setting-gemini-key').value = SettingsData.get('apiKey') || '';
            document.getElementById('setting-eleven-key').value = SettingsData.get('elevenLabsKey') || '';
            document.getElementById('setting-nano-key').value = SettingsData.get('nanoBananaKey') || '';
            document.getElementById('setting-draft-mode').checked = SettingsData.get('draftMode');

            // Styles Tab - Populate Dropdowns
            const audioSelect = document.getElementById('setting-audio-style');
            const visualSelect = document.getElementById('setting-visual-style');

            if (audioSelect.options.length === 0) {
                SettingsData.getStyleConfig().audio_styles.forEach(style => {
                    const opt = document.createElement('option');
                    opt.value = style.id;
                    opt.textContent = style.name;
                    audioSelect.appendChild(opt);
                });
            }

            if (visualSelect.options.length === 0) {
                SettingsData.getStyleConfig().visual_styles.forEach(style => {
                    const opt = document.createElement('option');
                    opt.value = style.id;
                    opt.textContent = style.name;
                    visualSelect.appendChild(opt);
                });
            }

            // Set Current Selection
            audioSelect.value = SettingsData.get('selectedAudioStyle');
            visualSelect.value = SettingsData.get('selectedVisualStyle');

            this.updateStylePreview();
        }

        switchSettingsTab(tabName) {
            document.querySelectorAll('.settings-content').forEach(el => el.classList.add('hidden'));
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));

            document.getElementById(`settings-tab-${tabName}`).classList.remove('hidden');
            // Find button (heuristic)
            const buttons = document.querySelectorAll('.settings-tabs .tab-btn');
            if (tabName === 'general') buttons[0].classList.add('active');
            if (tabName === 'style') buttons[1].classList.add('active');
        }

        updateStylePreview() {
            const audioId = document.getElementById('setting-audio-style')?.value;
            const visualId = document.getElementById('setting-visual-style')?.value;

            // Save temporary selection to data (auto-save on change)
            if (audioId) SettingsData.set('selectedAudioStyle', audioId);
            if (visualId) SettingsData.set('selectedVisualStyle', visualId);
            
            console.log("Style preview updated:", { audioId, visualId });
        }

    hydrateStatus() {
        window.LMS_CONTENT.hours.forEach(hour => {
            hour.lessons.forEach(lesson => {
                const savedStatus = localStorage.getItem(`lms-curriculum-${lesson.id}`);
                if (savedStatus) {
                    lesson.curriculum_status = savedStatus;
                }
            });
        });
    }

    // ========================================
    // Dashboard Functions
    // ========================================

    updateDashboard() {
        const stats = this.calculateStats();

        // Overall progress (Visual only for now)
        const elOverall = document.getElementById('overall-percent');
        if (elOverall) elOverall.textContent = `${Math.round(stats.overall)}%`;
        const elProg = document.getElementById('overall-progress');
        if (elProg) elProg.style.width = `${stats.overall}%`;

        // Update standard counts
        const updateStat = (type, data) => {
            const elStat = document.getElementById(`${type}-status`);
            if (elStat) elStat.textContent = `${data.ready}/${data.total} ready`;
            const elBar = document.getElementById(`${type}-progress`);
            if (elBar) {
                elBar.style.width = `${data.percent}%`;
                this.setProgressColor(`${type}-progress`, data.percent);
            }
        };

        updateStat('content', stats.content);
        updateStat('audio', stats.audio);
        updateStat('video', stats.video);
        updateStat('quiz', stats.quiz);

        this.buildMissingList(stats.missing);
    }

    setProgressColor(elementId, percent) {
        const el = document.getElementById(elementId);
        if (!el) return;
        if (percent >= 80) el.style.background = 'linear-gradient(90deg, #4caf50, #81c784)';
        else if (percent >= 50) el.style.background = 'linear-gradient(90deg, #ff9800, #ffb74d)';
        else el.style.background = 'linear-gradient(90deg, #f44336, #e57373)';
    }

    calculateStats() {
        let content = { ready: 0, total: 0, percent: 0 };
        let audio = { ready: 0, total: 0, percent: 0 };
        let video = { ready: 0, total: 0, percent: 0 };
        let quiz = { ready: 0, total: 0, percent: 0 };
        let missing = [];

        window.LMS_CONTENT.hours.forEach(hour => {
            hour.lessons.forEach(lesson => {
                content.total++; audio.total++; video.total++; quiz.total++;

                if (lesson.status?.content === 'ready') content.ready++;
                else missing.push(`${lesson.title} (Hour ${hour.id}): Content missing`);

                if (lesson.status?.audio === 'ready') audio.ready++;
                if (lesson.status?.video === 'ready') video.ready++;
                if (lesson.status?.quiz === 'ready') quiz.ready++;
            });
        });

        const calc = (cat) => cat.total ? (cat.ready / cat.total) * 100 : 0;
        content.percent = calc(content);
        audio.percent = calc(audio);
        video.percent = calc(video);
        quiz.percent = calc(quiz);
        const overall = (content.percent + audio.percent + video.percent + quiz.percent) / 4;

        return { content, audio, video, quiz, overall, missing };
    }

    buildMissingList(missing) {
        const list = document.getElementById('missing-list');
        if (!list) return;
        list.innerHTML = '';

        if (missing.length === 0) {
            list.innerHTML = '<li class="all-good">🎉 All content text ready!</li>';
            return;
        }

        const displayItems = missing.slice(0, 10);
        displayItems.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            list.appendChild(li);
        });

        if (missing.length > 10) {
            const li = document.createElement('li');
            li.textContent = `... and ${missing.length - 10} more items`;
            li.style.fontStyle = 'italic';
            list.appendChild(li);
        }
    }

    // ========================================
    // Rendering Logic
    // ========================================

    buildNavMenu() {
        const navMenu = document.getElementById('nav-menu');
        if (!navMenu) return;
        navMenu.innerHTML = '';

        window.LMS_CONTENT.hours.forEach(hour => {
            const hourItem = document.createElement('div');
            hourItem.className = 'hour-item';
            hourItem.dataset.hourId = hour.id;

            const hourHeader = document.createElement('div');
            hourHeader.className = 'hour-header';
            hourHeader.innerHTML = `<span class="hour-title">${hour.title}</span><span class="hour-arrow">▶</span>`;
            hourHeader.addEventListener('click', () => this.toggleHour(hour.id));

            const lessonList = document.createElement('div');
            lessonList.className = 'lesson-list';
            lessonList.id = `lessons-${hour.id}`;

            hour.lessons.forEach(lesson => {
                const lessonItem = document.createElement('div');
                lessonItem.className = 'lesson-item';
                lessonItem.dataset.lessonId = lesson.id;

                // Color coding based on status
                this.applyStatusColor(lessonItem, lesson.curriculum_status);

                const titleSpan = document.createElement('span');
                titleSpan.textContent = lesson.title;
                lessonItem.appendChild(titleSpan);

                lessonItem.addEventListener('click', () => this.selectLesson(hour.id, lesson.id));
                lessonList.appendChild(lessonItem);
            });

            hourItem.appendChild(hourHeader);
            hourItem.appendChild(lessonList);
            navMenu.appendChild(hourItem);
        });
    }

    applyStatusColor(element, status) {
        element.classList.remove('status-include', 'status-exclude', 'status-maybe');
        if (status === 'include') element.classList.add('status-include'); // Green
        else if (status === 'exclude') element.classList.add('status-exclude'); // Red
        else element.classList.add('status-maybe'); // Yellow/Default
    }

    toggleHour(hourId) {
        const hourItem = document.querySelector(`.hour-item[data-hour-id="${hourId}"]`);
        if (hourItem) {
            hourItem.querySelector('.lesson-list').classList.toggle('expanded');
            hourItem.querySelector('.hour-arrow').classList.toggle('expanded');
        }
    }

    expandHour(hourId) {
        const hourItem = document.querySelector(`.hour-item[data-hour-id="${hourId}"]`);
        if (hourItem) {
            hourItem.querySelector('.lesson-list').classList.add('expanded');
            hourItem.querySelector('.hour-arrow').classList.add('expanded');
        }
    }

    selectLesson(hourId, lessonId) {
        const hour = window.LMS_CONTENT.hours.find(h => h.id === hourId);
        const lesson = hour.lessons.find(l => l.id === lessonId);
        if (!hour || !lesson) return;

        this.currentHour = hour;
        this.currentLesson = lesson;

        // Find index in flat list
        this.lessonIndex = this.flatLessons.findIndex(fl => fl.lesson.id === lessonId);

        this.updateSidebarActive(lessonId);
        this.updateBreadcrumb(hour.title, lesson.title);
        this.renderLesson(lesson);
        this.updateNavButtons();

        this.hideAllViews();
        document.getElementById('lesson-content').style.display = 'block';
    }

    renderLesson(lesson) {
        const lessonContent = document.getElementById('lesson-content');
        if (!lessonContent) return;

        // Header with Time & Controls
        let html = `
            <div class="lesson-header-row">
                <div class="lesson-titles">
                    <h1>${lesson.title}</h1>
                    <p class="lesson-meta">${this.currentHour.title} • ⏱️ ${lesson.time_estimate || '15 mins'}</p>
                </div>
                <div class="architect-controls">
                    <h3>Architect Feedback</h3>
                    <div class="status-toggles">
                        <button class="status-btn include ${lesson.curriculum_status === 'include' ? 'active' : ''}" 
                            onclick="app.setCurriculumStatus('${lesson.id}', 'include')">✅ Include</button>
                        <button class="status-btn maybe ${lesson.curriculum_status === 'unassigned' || lesson.curriculum_status === 'maybe' ? 'active' : ''}" 
                            onclick="app.setCurriculumStatus('${lesson.id}', 'maybe')">🤔 Maybe</button>
                        <button class="status-btn exclude ${lesson.curriculum_status === 'exclude' ? 'active' : ''}" 
                            onclick="app.setCurriculumStatus('${lesson.id}', 'exclude')">❌ Exclude</button>
                    </div>
                </div>
            </div>
            
            <!-- Prototype Player Launcher -->
            <div style="margin-bottom: 20px; text-align: right;">
                 <a href="player.html" target="_blank" style="background: #2c3e50; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">
                    🎥 Launch Video-Free Player (Prototype)
                 </a>
            </div>

            <div class="dashboard-grid">
               <!-- Left Column: Content -->
               <div class="content-column">
                    <div class="rubric-container">
        `;

        // Render Tiers
        const tierConfig = [
            { key: 'intro', icon: '📝', class: 'tier-intro' },
            { key: 'hook', icon: '🪝', class: 'tier-hook' },
            { key: 'code', icon: '📜', class: 'tier-code' },
            { key: 'translation', icon: '🗣️', class: 'tier-translation' },
            { key: 'breakdown', icon: '⚙️', class: 'tier-breakdown' },
            { key: 'concept', icon: '💡', class: 'tier-concept' },
            { key: 'application', icon: '✅', class: 'tier-application' },
            { key: 'summary', icon: '📝', class: 'tier-summary' },
            { key: 'notecard', icon: '🃏', class: 'tier-notecard' }
        ];

        let hasContent = false;
        tierConfig.forEach(tier => {
            if (lesson.tiers && lesson.tiers[tier.key]) {
                hasContent = true;
                const tierData = lesson.tiers[tier.key];
                html += `
                    <div class="rubric-tier ${tier.class}">
                        <div class="tier-header"><span class="tier-icon">${tier.icon}</span> <strong>${tierData.title}</strong></div>
                        <div class="tier-content">${tierData.content}</div>
                    </div>
                `;
            }
        });

        if (!hasContent) {
            html += `<div class="rubric-tier tier-intro"><div class="tier-content"><p>No parsed content available for this section.</p></div></div>`;
        }

        html += `   </div> <!-- End rubric-container -->
               </div> <!-- End content-column -->

               <!-- Right Column: Generation Ops -->
               <div class="ops-column">
                   <div class="ops-card">
                       <h4>🤖 Generation Options</h4>
                       
                       <div class="ops-group">
                       <label>Audio Style</label>
                           <select onchange="app.updateGenOption('${lesson.id}', 'audio_style', this.value)">
                               <option value="Conversation" ${lesson.gen_options?.audio_style === 'Conversation' ? 'selected' : ''}>Conversation (Host/Guest)</option>
                               <option value="Formal" ${lesson.gen_options?.audio_style === 'Formal' ? 'selected' : ''}>Formal Lecture</option>
                               <option value="Summary" ${lesson.gen_options?.audio_style === 'Summary' ? 'selected' : ''}>Quick Summary</option>
                           </select>
                       </div>

                       <div class="ops-group">
                           <label>NotebookLM</label>
                           <div class="toggle-switch">
                               <input type="checkbox" id="nb-${lesson.id}" 
                                   ${lesson.gen_options?.notebook_lm ? 'checked' : ''}
                                   onchange="app.updateGenOption('${lesson.id}', 'notebook_lm', this.checked)">
                               <label for="nb-${lesson.id}">Enable Generation</label>
                           </div>
                       </div>

                       <div class="ops-group">
                           <label>Video Prompt</label>
                           <textarea rows="3" onchange="app.updateGenOption('${lesson.id}', 'video_prompt', this.value)">${lesson.gen_options?.video_prompt || ''}</textarea>
                       </div>

                        <div class="ops-group">
                           <label>Slides Overview</label>
                           <textarea rows="3" onchange="app.updateGenOption('${lesson.id}', 'slides_overview', this.value)">${lesson.gen_options?.slides_overview || ''}</textarea>
                       </div>
                   </div>
                   
                   <!-- Integrity Badge -->
                   <div class="integrity-card" id="integrity-${lesson.id}">
                        ${this.renderIntegrityBadge(lesson.id)}
                   </div>
                   
               </div>
            </div> <!-- End dashboard-grid -->
        `;

        lessonContent.innerHTML = html;
    }

    setCurriculumStatus(lessonId, status) {
        // Update Local State
        if (this.currentLesson && this.currentLesson.id === lessonId) {
            this.currentLesson.curriculum_status = status;
        }

        // Find in tree
        outer: for (let h of window.LMS_CONTENT.hours) {
            for (let l of h.lessons) {
                if (l.id === lessonId) {
                    l.curriculum_status = status;
                    break outer;
                }
            }
        }

        // Persist
        localStorage.setItem(`lms-curriculum-${lessonId}`, status);

        // Re-render
        this.renderLesson(this.currentLesson);
        this.buildNavMenu(); // To update sidebar colors
        // Ensure sidebar stays open
        if (this.currentHour) this.expandHour(this.currentHour.id);
        this.updateSidebarActive(lessonId);
    }

    updateGenOption(lessonId, key, value) {
        // Find object
        let targetLesson = null;
        outer: for (let h of window.LMS_CONTENT.hours) {
            for (let l of h.lessons) {
                if (l.id === lessonId) {
                    targetLesson = l;
                    break outer;
                }
            }
        }

        if (targetLesson) {
            if (!targetLesson.gen_options) targetLesson.gen_options = {};
            targetLesson.gen_options[key] = value;
            // In a real app, we'd save this to backend. For now, in-memory is fine for session, 
            // or we could dump to JSON if we had a backend.
            console.log(`Updated ${key} for ${lessonId} to`, value);
        }
    }

    // ========================================
    // Navigation & View Managment
    // ========================================

    // Navigation Helpers


    updateSidebarActive(lessonId) {
        document.querySelectorAll('.lesson-item').forEach(item => {
            item.classList.remove('active');
        });
        const activeItem = document.querySelector(`.lesson-item[data-lesson-id="${lessonId}"]`);
        if (activeItem) activeItem.classList.add('active');
    }

    updateBreadcrumb(hourTitle, lessonTitle) {
        const bc = document.getElementById('breadcrumb');
        if (bc) bc.innerHTML = `<span onclick="app.goHome()" style="cursor:pointer">Home</span> › ${hourTitle} › ${lessonTitle}`;
    }

    updateNavButtons() {
        const btnBack = document.getElementById('btn-back');
        const btnNext = document.getElementById('btn-next');
        if (btnBack) btnBack.disabled = this.lessonIndex <= 0;
        if (btnNext) btnNext.disabled = this.lessonIndex >= this.flatLessons.length - 1;
    }

    navigateLesson(dir) {
        const newIndex = this.lessonIndex + dir;
        if (newIndex >= 0 && newIndex < this.flatLessons.length) {
            const target = this.flatLessons[newIndex];
            this.selectLesson(target.hourId, target.lesson.id);
            this.expandHour(target.hourId);
        }
    }

    hideAllViews() {
        ['dashboard', 'dev-dashboard', 'laws-library', 'regs-library', 'content-editor', 'curriculum-builder', 'lesson-content', 'global-settings', 'director-view', 'roadmap-view', 'all-modules-view', 'hour-planner-view', 'course-overview-view', 'script-editor-view', 'sequencer-view', 'quiz-view'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.style.display = 'none';
        });
    }

    goHome() {
        this.hideAllViews();
        document.getElementById('dashboard').style.display = 'block';
        this.currentView = 'dashboard';
    }

    // ========================================
    // GOOGLE DRIVE SYNC
    // ========================================
    async saveToDrive() {
        if (!window.LMSAuth?.isAuthenticated) {
            this.showToast('Please connect to Google first', 'warning');
            this.setView('oauth');
            return;
        }

        try {
            this.showToast('Saving to Google Drive...', 'info');
            
            // Prepare course data
            const courseData = {
                version: '1.0',
                savedAt: new Date().toISOString(),
                content: window.LMS_CONTENT,
                quizData: window.QUIZ_DATA,
                userProgress: this.getUserProgress()
            };

            // Save to Drive
            const result = await LMSAuth.saveFile('lms_course_backup.json', courseData);
            
            // Store file ID for future updates
            localStorage.setItem('lms-drive-file-id', result.id);
            
            this.showToast('Course saved to Google Drive!', 'success');
        } catch (error) {
            console.error('Drive save error:', error);
            this.showToast('Failed to save to Drive: ' + error.message, 'error');
        }
    }

    async loadFromDrive() {
        if (!window.LMSAuth?.isAuthenticated) {
            this.showToast('Please connect to Google first', 'warning');
            this.setView('oauth');
            return;
        }

        try {
            this.showToast('Loading from Google Drive...', 'info');
            
            // Find course files
            const files = await LMSAuth.findFiles('lms_course');
            
            if (!files || files.length === 0) {
                this.showToast('No saved courses found in Drive', 'warning');
                return;
            }

            // Load the most recent file (first in list)
            const data = await LMSAuth.loadFile(files[0].id);
            
            // Restore course data
            if (data.content) {
                window.LMS_CONTENT = data.content;
            }
            if (data.quizData) {
                window.QUIZ_DATA = data.quizData;
            }
            if (data.userProgress) {
                this.restoreUserProgress(data.userProgress);
            }

            // Refresh UI
            this.buildNavigation();
            this.buildHoursGrid();
            this.updateDashboard();
            
            this.showToast('Course loaded from Google Drive!', 'success');
        } catch (error) {
            console.error('Drive load error:', error);
            this.showToast('Failed to load from Drive: ' + error.message, 'error');
        }
    }

    getUserProgress() {
        const progress = {};
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key.startsWith('lms-')) {
                progress[key] = localStorage.getItem(key);
            }
        }
        return progress;
    }

    restoreUserProgress(progress) {
        Object.entries(progress).forEach(([key, value]) => {
            localStorage.setItem(key, value);
        });
    }

    // ========================================
    // TOAST NOTIFICATIONS (replaces alert())
    // ========================================
    showToast(message, type = 'info', duration = 3000) {
        // Create toast container if doesn't exist
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            container.style.cssText = 'position:fixed;top:20px;right:20px;z-index:9999;display:flex;flex-direction:column;gap:10px;';
            document.body.appendChild(container);
        }

        // Create toast element
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        const colors = {
            success: { bg: '#0bda92', icon: 'check_circle' },
            error: { bg: '#ff4444', icon: 'error' },
            warning: { bg: '#fa7c38', icon: 'warning' },
            info: { bg: '#2b8cee', icon: 'info' }
        };
        const { bg, icon } = colors[type] || colors.info;

        toast.style.cssText = `
            background: ${bg};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            display: flex;
            align-items: center;
            gap: 10px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            animation: slideIn 0.3s ease;
            max-width: 400px;
            font-family: Inter, sans-serif;
        `;

        toast.innerHTML = `<span class="material-symbols-outlined">${icon}</span><span>${message}</span>`;
        container.appendChild(toast);

        // Auto remove
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, duration);
    }

    buildHoursGrid() {
        const grid = document.getElementById('hours-grid');
        if (!grid) return;
        grid.innerHTML = '';

        window.LMS_CONTENT.hours.forEach(hour => {
            const card = document.createElement('div');
            card.className = 'hour-card';

            // Calculate progress for this hour
            let total = 0, ready = 0;
            hour.lessons.forEach(l => {
                total++;
                if (l.status?.content === 'ready') ready++;
            });
            const percent = total ? Math.round((ready / total) * 100) : 0;

            card.innerHTML = `
                <div class="card-header">
                    <h3>${hour.title}</h3>
                    <span class="badge">${percent}% Ready</span>
                </div>
                <div class="card-body">
                    <p>${ready}/${total} Lessons Synthesized</p>
                    <div class="mini-progress"><div style="width:${percent}%"></div></div>
                </div>
            `;
            card.addEventListener('click', () => {
                this.navigateLesson(0);
                this.toggleHour(hour.id);
            });
            grid.appendChild(card);
        });
    }

    // ========================================
    // Kanban Logic (Curriculum Builder)
    // ========================================

    flattenContent() {
        this.flatLessons = [];
        if (!window.LMS_CONTENT) return;

        console.log("Flattening Content..."); // Debug
        window.LMS_CONTENT.hours.forEach(hour => {
            hour.lessons.forEach(lesson => {
                // Robustly Map Fields
                const status = lesson.curriculum_status || 'unassigned';
                lesson.curriculum_status = status; // Sync back to source

                // Unified Structure: Supports both Kanban (direct props) and Navigation (nested .lesson)
                this.flatLessons.push({
                    id: lesson.id,
                    title: lesson.title,
                    curriculum_status: status,
                    time_estimate: lesson.time_estimate || lesson.duration || '15 mins',
                    gen_options: lesson.gen_options || {},
                    hourTitle: hour.title,
                    hourId: hour.id,
                    lesson: lesson // Retention for backward compatibility with navigateLesson
                });
            });
        });
        console.log("Flattened lessons:", this.flatLessons.length);
    }

    renderKanbanBoard(filterHourId = null) {
        if (this.flatLessons.length === 0) this.flattenContent();

        // Populate Filter Dropdown (Idempodent)
        const filterSelect = document.getElementById('kanban-hour-filter');
        if (filterSelect && filterSelect.options.length <= 1) {
            window.LMS_CONTENT.hours.forEach(hour => {
                const opt = document.createElement('option');
                opt.value = hour.id;
                opt.textContent = hour.title;
                filterSelect.appendChild(opt);
            });
        }

        // Determine Filter Value
        let targetFilter = 'all';
        if (filterHourId && typeof filterHourId === 'string') {
            targetFilter = filterHourId;
        } else if (filterSelect) {
            targetFilter = filterSelect.value;
        }

        const cols = {
            include: document.getElementById('kanban-include'),
            maybe: document.getElementById('kanban-maybe'),
            exclude: document.getElementById('kanban-exclude'),
            unassigned: document.getElementById('kanban-unassigned')
        };

        // Clear columns
        Object.values(cols).forEach(col => { if (col) col.innerHTML = ''; });

        this.flatLessons.forEach(lesson => {
            // Apply Filter
            if (targetFilter !== 'all' && String(lesson.hourId) !== String(targetFilter)) return;

            const status = lesson.curriculum_status || 'unassigned';
            const col = cols[status];
            if (!col) return;

            const card = document.createElement('div');
            card.className = 'kanban-card';
            card.setAttribute('draggable', 'true');
            card.dataset.id = lesson.id;

            // Visual content
            const duration = lesson.time_estimate || '15m';

            card.innerHTML = `
                <h4>${lesson.title}</h4>
                <div class="meta">
                    <span>${lesson.hourTitle}</span>
                    <span>${duration}</span>
                </div>
            `;

            // Drag Events
            card.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', lesson.id);
                card.classList.add('dragging');
                window.draggedCard = card;
            });

            card.addEventListener('dragend', () => {
                card.classList.remove('dragging');
                window.draggedCard = null;
                document.querySelectorAll('.kanban-items').forEach(el => el.classList.remove('drag-over'));
            });

            col.appendChild(card);
        });

        this.initKanbanDropZones();
    }

    initKanbanDropZones() {
        const zones = document.querySelectorAll('.kanban-items');
        zones.forEach(zone => {
            zone.addEventListener('dragover', (e) => {
                e.preventDefault();
                zone.classList.add('drag-over');
            });

            zone.addEventListener('dragleave', (e) => {
                zone.classList.remove('drag-over');
            });

            zone.addEventListener('drop', (e) => {
                e.preventDefault();
                zone.classList.remove('drag-over');
                const lessonId = e.dataTransfer.getData('text/plain');
                const targetStatus = zone.parentElement.dataset.status;

                if (lessonId && targetStatus) {
                    this.updateLessonStatus(lessonId, targetStatus);
                }
            });
        });
    }

    updateLessonStatus(lessonId, newStatus) {
        // Find in updated flat list
        const lesson = this.flatLessons.find(l => l.id === lessonId);
        if (lesson) {
            lesson.curriculum_status = newStatus;

            // Find in Deep Object (Window.LMS_CONTENT) to sync
            window.LMS_CONTENT.hours.forEach(hour => {
                const deepLesson = hour.lessons.find(dl => dl.id === lessonId);
                if (deepLesson) {
                    deepLesson.curriculum_status = newStatus;
                }
            });

            // Re-render (maintaining filter)
            this.renderKanbanBoard();
            // In real app, we would save to file here
        }
    }

    renderIntegrityBadge(lessonId) {
        if (!window.LMS_INTEGRITY) return '<div class="badge-error">Integrity Service Offline</div>';

        const report = window.LMS_INTEGRITY[lessonId];
        if (!report) return '<div class="badge-neutral">Integrity: Pending Check</div>';

        let icon = '🟢';
        let label = 'Verified';
        let cssClass = 'success';

        if (report.status === 'yellow') { icon = '⚠️'; label = 'Warning'; cssClass = 'warning'; }
        if (report.status === 'red') { icon = '🛑'; label = 'Critical'; cssClass = 'critical'; }

        let html = `
            <div class="integrity-badge ${cssClass}">
                <div class="badge-header">${icon} Integrity: ${label} (${report.score}%)</div>
        `;

        if (report.issues && report.issues.length > 0) {
            html += '<ul class="integrity-issues">';
            report.issues.forEach(issue => html += `<li>${issue}</li>`);
            html += '</ul>';
        }

        html += '</div>';
        return html;
    }

    // ========================================
    // W3: SEQUENCER (VIDEO-FREE PLAYER EDITOR)
    // ========================================

    initSequencer() {
        // Initialize sequencer state
        this.sequencerState = {
            lessonId: null,
            slides: [],
            selectedSlideIndex: -1,
            isPlaying: false,
            currentTime: 0,
            totalDuration: 0,
            audioFile: null
        };

        // Populate lesson selector
        this.populateSequencerLessons();
    }

    populateSequencerLessons() {
        const select = document.getElementById('sequencer-lesson-select');
        if (!select || !window.LMS_CONTENT) return;

        select.innerHTML = '<option value="">-- Select a Lesson --</option>';

        window.LMS_CONTENT.hours.forEach(hour => {
            const optgroup = document.createElement('optgroup');
            optgroup.label = hour.title;

            hour.lessons.forEach(lesson => {
                const option = document.createElement('option');
                option.value = `${hour.id}|${lesson.id}`;
                option.textContent = lesson.title;
                optgroup.appendChild(option);
            });

            select.appendChild(optgroup);
        });
    }

    loadSequencerLesson(value) {
        if (!value) return;

        const [hourId, lessonId] = value.split('|');
        const hour = window.LMS_CONTENT.hours.find(h => h.id === hourId);
        const lesson = hour?.lessons.find(l => l.id === lessonId);

        if (!lesson) return;

        // Load existing sequence from localStorage or initialize empty
        const savedSequence = localStorage.getItem(`lms-sequence-${lessonId}`);

        if (savedSequence) {
            this.sequencerState = JSON.parse(savedSequence);
        } else {
            this.sequencerState = {
                lessonId: lessonId,
                slides: [],
                selectedSlideIndex: -1,
                isPlaying: false,
                currentTime: 0,
                totalDuration: parseInt(lesson.time_estimate) * 60 || 180,
                audioFile: null
            };
        }

        this.renderSequencerTimeline();
        this.updateSequencerPreview();
    }

    renderSequencerTimeline() {
        const timeline = document.getElementById('sequencer-timeline');
        if (!timeline) return;

        // Keep playhead
        const playhead = timeline.querySelector('.stitch-timeline-playhead');
        timeline.innerHTML = '';
        if (playhead) timeline.appendChild(playhead);

        if (this.sequencerState.slides.length === 0) {
            timeline.innerHTML += '<div class="timeline-empty-state">Drag assets here to build your sequence</div>';
            return;
        }

        const totalDuration = this.sequencerState.totalDuration;

        this.sequencerState.slides.forEach((slide, index) => {
            const widthPercent = ((slide.endTime - slide.startTime) / totalDuration) * 100;
            const leftPercent = (slide.startTime / totalDuration) * 100;

            const slideEl = document.createElement('div');
            slideEl.className = `stitch-timeline-slide ${index === this.sequencerState.selectedSlideIndex ? 'selected' : ''}`;
            slideEl.style.width = `${widthPercent}%`;
            slideEl.style.left = `${leftPercent}%`;
            slideEl.style.position = 'absolute';
            slideEl.onclick = () => this.selectSequencerSlide(index);

            const thumb = document.createElement('div');
            thumb.className = 'stitch-timeline-slide-thumb';
            thumb.style.backgroundImage = `url(${slide.source || 'data:image/svg+xml,...'})`;
            slideEl.appendChild(thumb);

            timeline.appendChild(slideEl);
        });
    }

    selectSequencerSlide(index) {
        this.sequencerState.selectedSlideIndex = index;
        this.renderSequencerTimeline();
        this.showInspector(index);
        this.updateSequencerPreview();
    }

    showInspector(index) {
        const emptyState = document.getElementById('inspector-empty');
        const content = document.getElementById('inspector-content');

        if (index < 0 || index >= this.sequencerState.slides.length) {
            emptyState.style.display = 'flex';
            content.style.display = 'none';
            return;
        }

        emptyState.style.display = 'none';
        content.style.display = 'block';

        const slide = this.sequencerState.slides[index];

        document.getElementById('inspector-start-time').value = slide.startTime || 0;
        document.getElementById('inspector-end-time').value = slide.endTime || 30;
        document.getElementById('inspector-overlay-text').value = slide.overlayText || '';
        document.getElementById('inspector-transition-in').value = slide.transitionIn || 'fade';
        document.getElementById('inspector-transition-out').value = slide.transitionOut || 'fade';

        // Update position buttons
        document.querySelectorAll('.stitch-position-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.pos === (slide.overlayPosition || 'bottom')) {
                btn.classList.add('active');
            }
        });
    }

    updateSlideTimingFromInspector() {
        const index = this.sequencerState.selectedSlideIndex;
        if (index < 0) return;

        const startTime = parseFloat(document.getElementById('inspector-start-time').value) || 0;
        const endTime = parseFloat(document.getElementById('inspector-end-time').value) || 30;

        this.sequencerState.slides[index].startTime = startTime;
        this.sequencerState.slides[index].endTime = endTime;

        this.renderSequencerTimeline();
    }

    updateSlideOverlayFromInspector() {
        const index = this.sequencerState.selectedSlideIndex;
        if (index < 0) return;

        this.sequencerState.slides[index].overlayText = document.getElementById('inspector-overlay-text').value;
        this.updateSequencerPreview();
    }

    updateSlideTransitionFromInspector() {
        const index = this.sequencerState.selectedSlideIndex;
        if (index < 0) return;

        this.sequencerState.slides[index].transitionIn = document.getElementById('inspector-transition-in').value;
        this.sequencerState.slides[index].transitionOut = document.getElementById('inspector-transition-out').value;
    }

    setSlidePosition(position) {
        const index = this.sequencerState.selectedSlideIndex;
        if (index < 0) return;

        this.sequencerState.slides[index].overlayPosition = position;

        document.querySelectorAll('.stitch-position-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.pos === position) {
                btn.classList.add('active');
            }
        });

        this.updateSequencerPreview();
    }

    deleteSelectedSlide() {
        const index = this.sequencerState.selectedSlideIndex;
        if (index < 0) return;

        this.sequencerState.slides.splice(index, 1);
        this.sequencerState.selectedSlideIndex = -1;

        this.renderSequencerTimeline();
        this.showInspector(-1);
        this.updateSequencerPreview();
    }

    updateSequencerPreview() {
        const previewSlide = document.getElementById('sequencer-preview-slide');
        const overlayText = document.getElementById('sequencer-overlay-text');

        const index = this.sequencerState.selectedSlideIndex;

        if (index >= 0 && this.sequencerState.slides[index]) {
            const slide = this.sequencerState.slides[index];
            previewSlide.innerHTML = '';
            previewSlide.style.backgroundImage = `url(${slide.source})`;
            previewSlide.style.backgroundSize = 'cover';
            previewSlide.style.backgroundPosition = 'center';
            overlayText.textContent = slide.overlayText || '';
        } else {
            previewSlide.style.backgroundImage = '';
            previewSlide.innerHTML = `
                <div class="preview-placeholder">
                    <span class="material-symbols-outlined">image</span>
                    <p>Select a slide to preview</p>
                </div>
            `;
            overlayText.textContent = '';
        }
    }

    toggleSequencerPreview() {
        this.sequencerState.isPlaying = !this.sequencerState.isPlaying;
        const icon = document.getElementById('sequencer-play-icon');
        icon.textContent = this.sequencerState.isPlaying ? 'pause' : 'play_arrow';

        if (this.sequencerState.isPlaying) {
            this.playSequencerPreview();
        }
    }

    playSequencerPreview() {
        // Simple playback simulation
        if (!this.sequencerState.isPlaying) return;

        this.sequencerState.currentTime += 0.1;
        if (this.sequencerState.currentTime >= this.sequencerState.totalDuration) {
            this.sequencerState.currentTime = 0;
            this.sequencerState.isPlaying = false;
            document.getElementById('sequencer-play-icon').textContent = 'play_arrow';
            return;
        }

        // Update playhead
        const percent = (this.sequencerState.currentTime / this.sequencerState.totalDuration) * 100;
        document.getElementById('sequencer-playhead').style.left = `${percent}%`;
        document.getElementById('sequencer-scrubber-fill').style.width = `${percent}%`;

        // Update time display
        const formatTime = (s) => {
            const mins = Math.floor(s / 60);
            const secs = Math.floor(s % 60);
            return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        };
        document.getElementById('sequencer-time').textContent =
            `${formatTime(this.sequencerState.currentTime)} / ${formatTime(this.sequencerState.totalDuration)}`;

        requestAnimationFrame(() => this.playSequencerPreview());
    }

    saveSequence() {
        if (!this.sequencerState.lessonId) {
            alert('Please select a lesson first');
            return;
        }

        localStorage.setItem(`lms-sequence-${this.sequencerState.lessonId}`, JSON.stringify(this.sequencerState));
        alert('Sequence saved!');
    }

    exportLesson() {
        if (!this.sequencerState.lessonId) {
            alert('Please select a lesson first');
            return;
        }

        // Generate l5MediaSequence JSON
        const l5Sequence = {
            lessonId: this.sequencerState.lessonId,
            audioTrack: {
                file: this.sequencerState.audioFile || '',
                duration: this.sequencerState.totalDuration
            },
            slides: this.sequencerState.slides.map((slide, idx) => ({
                id: `slide-${idx + 1}`,
                type: slide.type || 'image',
                source: slide.source,
                startTime: slide.startTime,
                endTime: slide.endTime,
                overlayText: slide.overlayText || '',
                overlayPosition: slide.overlayPosition || 'bottom',
                transition: slide.transitionIn || 'fade'
            }))
        };

        console.log('Exported L5 Sequence:', l5Sequence);

        // Download as JSON
        const blob = new Blob([JSON.stringify(l5Sequence, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${this.sequencerState.lessonId}_sequence.json`;
        a.click();

        alert('Lesson sequence exported!');
    }

    browseAssetFiles() {
        // Create hidden file input
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*,.pdf';
        input.multiple = true;

        input.onchange = (e) => {
            const files = Array.from(e.target.files);
            files.forEach(file => {
                const reader = new FileReader();
                reader.onload = (evt) => {
                    this.addAssetToLibrary({
                        name: file.name,
                        type: file.type.startsWith('image/') ? 'image' : 'pdf',
                        source: evt.target.result
                    });
                };
                reader.readAsDataURL(file);
            });
        };

        input.click();
    }

    addAssetToLibrary(asset) {
        const grid = document.getElementById('sequencer-asset-grid');

        // Remove placeholder
        const placeholder = grid.querySelector('.asset-placeholder');
        if (placeholder) placeholder.remove();

        const assetEl = document.createElement('div');
        assetEl.className = 'stitch-asset-thumb';
        assetEl.style.backgroundImage = `url(${asset.source})`;
        assetEl.draggable = true;
        assetEl.title = asset.name;

        assetEl.ondragstart = (e) => {
            e.dataTransfer.setData('asset', JSON.stringify(asset));
        };

        assetEl.ondblclick = () => {
            this.addSlideToTimeline(asset);
        };

        grid.appendChild(assetEl);
    }

    addSlideToTimeline(asset) {
        const lastSlide = this.sequencerState.slides[this.sequencerState.slides.length - 1];
        const startTime = lastSlide ? lastSlide.endTime : 0;
        const duration = 15; // Default 15 seconds per slide

        this.sequencerState.slides.push({
            id: `slide-${Date.now()}`,
            type: asset.type,
            source: asset.source,
            startTime: startTime,
            endTime: startTime + duration,
            overlayText: '',
            overlayPosition: 'bottom',
            transitionIn: 'fade',
            transitionOut: 'fade'
        });

        this.renderSequencerTimeline();
    }

    fullscreenSequencerPreview() {
        const preview = document.querySelector('.sequencer-preview');
        if (preview.requestFullscreen) {
            preview.requestFullscreen();
        }
    }

    // ========================================
    // W3: QUIZ VIEW
    // ========================================

    initQuiz() {
        // Initialize quiz state
        this.quizState = {
            hourId: null,
            questions: [],
            currentQuestion: 0,
            selectedAnswer: null,
            score: 0,
            showingFeedback: false,
            completed: false
        };

        // Default to Hour 1 (has the most questions)
        this.loadQuizForHour('hour1');
    }

    loadQuizForHour(hourId) {
        // Try to load from quiz_data.json first (preferred)
        if (window.QUIZ_DATA?.quizzes?.[hourId]) {
            const quizData = window.QUIZ_DATA.quizzes[hourId];
            this.quizState.hourId = hourId;
            this.quizState.currentQuestion = 0;
            this.quizState.selectedAnswer = null;
            this.quizState.score = 0;
            this.quizState.showingFeedback = false;
            this.quizState.completed = false;
            this.quizState.passingScore = quizData.passing_score || 70;

            // Map questions from quiz_data.json format
            this.quizState.questions = quizData.questions.map(q => ({
                question: q.question,
                options: q.options,
                correctIndex: q.correct_index,
                explanation: q.answer
            }));

            this.renderQuizQuestion();
            return;
        }

        // Fallback: load from lms_content.json (legacy)
        if (!window.LMS_CONTENT) return;

        this.quizState.hourId = hourId;
        this.quizState.currentQuestion = 0;
        this.quizState.selectedAnswer = null;
        this.quizState.score = 0;
        this.quizState.showingFeedback = false;
        this.quizState.completed = false;

        const hour = window.LMS_CONTENT.hours.find(h => h.id === hourId);
        if (!hour) return;

        // Collect all quiz questions from lessons in this hour
        const rawQuestions = [];
        hour.lessons.forEach(lesson => {
            const quizQs = lesson.gen_options?.quiz_questions || [];
            quizQs.forEach(q => {
                if (q.question && q.answer) {
                    rawQuestions.push({
                        question: q.question,
                        correctAnswer: q.answer,
                        lessonId: lesson.id,
                        lessonTitle: lesson.title
                    });
                }
            });
        });

        // Convert Q&A format to multiple choice by generating wrong options
        this.quizState.questions = rawQuestions.slice(0, 10).map(q => {
            const correct = q.correctAnswer;
            // Use the correct answer and generate plausible wrong options
            const options = this.generateQuizOptions(correct);
            const correctIndex = options.indexOf(correct);

            return {
                question: q.question,
                options: options,
                correctIndex: correctIndex,
                explanation: `The correct answer is: ${correct}`
            };
        });

        if (this.quizState.questions.length === 0) {
            document.getElementById('quiz-question-text').textContent = 'No quiz questions available for this hour yet.';
            return;
        }

        // Reset UI
        document.querySelector('.quiz-progress').style.display = 'block';
        document.querySelector('.quiz-question').style.display = 'block';
        document.getElementById('quiz-options').style.display = 'flex';
        document.querySelector('.quiz-actions').style.display = 'flex';
        document.getElementById('quiz-completion').style.display = 'none';

        this.renderQuizQuestion();
    }

    generateQuizOptions(correctAnswer) {
        // For fill-in-blank style answers, create variations
        const options = [correctAnswer];

        // Add wrong options based on common patterns
        const wrongAnswers = [
            "Not applicable",
            "Follow manufacturer guidelines",
            "Use personal judgment",
            "Check with supervisor"
        ];

        // Shuffle and pick 3 wrong answers
        const shuffled = wrongAnswers.sort(() => Math.random() - 0.5);
        for (let i = 0; i < 3 && options.length < 4; i++) {
            if (shuffled[i] !== correctAnswer) {
                options.push(shuffled[i]);
            }
        }

        // Shuffle all options
        return options.sort(() => Math.random() - 0.5);
    }

    renderQuizQuestion() {
        const index = this.quizState.currentQuestion;
        const question = this.quizState.questions[index];
        const total = this.quizState.questions.length;

        // Update progress
        const progressPercent = ((index + 1) / total) * 100;
        document.getElementById('quiz-progress-text').textContent = `Question ${index + 1} of ${total}`;
        document.getElementById('quiz-progress-fill').style.width = `${progressPercent}%`;

        // Update question text
        document.getElementById('quiz-question-text').textContent = question.question;

        // Render options
        const optionsContainer = document.getElementById('quiz-options');
        optionsContainer.innerHTML = '';

        question.options.forEach((option, optIndex) => {
            const label = document.createElement('label');
            label.className = 'quiz-option';
            if (this.quizState.selectedAnswer === optIndex) {
                label.classList.add('selected');
            }

            label.innerHTML = `
                <input type="radio" name="quiz_answer" value="${optIndex}" 
                    ${this.quizState.selectedAnswer === optIndex ? 'checked' : ''}
                    ${this.quizState.showingFeedback ? 'disabled' : ''}>
                <span class="option-letter">${String.fromCharCode(65 + optIndex)}.</span>
                <span class="option-text">${option}</span>
            `;

            label.onclick = () => {
                if (!this.quizState.showingFeedback) {
                    this.quizState.selectedAnswer = optIndex;
                    this.renderQuizQuestion();
                }
            };

            if (this.quizState.showingFeedback) {
                if (optIndex === question.correctIndex) {
                    label.classList.add('correct');
                } else if (optIndex === this.quizState.selectedAnswer && optIndex !== question.correctIndex) {
                    label.classList.add('incorrect');
                }
            }

            optionsContainer.appendChild(label);
        });

        // Show/hide buttons
        document.getElementById('quiz-submit-btn').style.display = this.quizState.showingFeedback ? 'none' : 'block';
        document.getElementById('quiz-next-btn').style.display = this.quizState.showingFeedback ? 'block' : 'none';

        // Show/hide feedback
        const feedback = document.getElementById('quiz-feedback');
        if (this.quizState.showingFeedback) {
            feedback.style.display = 'block';
            const isCorrect = this.quizState.selectedAnswer === question.correctIndex;
            document.getElementById('quiz-feedback-title').textContent = isCorrect ? '✓ Correct!' : '✗ Incorrect';
            document.getElementById('quiz-feedback-title').style.color = isCorrect ? 'var(--stitch-success)' : 'var(--stitch-error)';
            document.getElementById('quiz-feedback-explanation').textContent = question.explanation;
        } else {
            feedback.style.display = 'none';
        }

        // Show/hide completion
        document.getElementById('quiz-completion').style.display = this.quizState.completed ? 'flex' : 'none';
    }

    submitQuizAnswer() {
        if (this.quizState.selectedAnswer === null) {
            this.showToast('Please select an answer', 'warning');
            return;
        }

        const question = this.quizState.questions[this.quizState.currentQuestion];
        if (this.quizState.selectedAnswer === question.correctIndex) {
            this.quizState.score++;
        }

        this.quizState.showingFeedback = true;
        this.renderQuizQuestion();
    }

    nextQuizQuestion() {
        this.quizState.currentQuestion++;
        this.quizState.selectedAnswer = null;
        this.quizState.showingFeedback = false;

        if (this.quizState.currentQuestion >= this.quizState.questions.length) {
            this.completeQuiz();
        } else {
            this.renderQuizQuestion();
        }
    }

    completeQuiz() {
        this.quizState.completed = true;

        const total = this.quizState.questions.length;
        const score = this.quizState.score;
        const percent = Math.round((score / total) * 100);

        document.getElementById('quiz-final-score').textContent = `${score}/${total}`;
        document.getElementById('quiz-final-percent').textContent = `${percent}% Correct`;

        // Hide question area, show completion
        document.querySelector('.quiz-progress').style.display = 'none';
        document.querySelector('.quiz-question').style.display = 'none';
        document.getElementById('quiz-options').style.display = 'none';
        document.getElementById('quiz-feedback').style.display = 'none';
        document.querySelector('.quiz-actions').style.display = 'none';
        document.getElementById('quiz-completion').style.display = 'flex';
    }

    retryQuiz() {
        this.quizState = {
            questions: this.quizState.questions,
            currentQuestion: 0,
            selectedAnswer: null,
            score: 0,
            showingFeedback: false,
            completed: false
        };

        // Show question area again
        document.querySelector('.quiz-progress').style.display = 'block';
        document.querySelector('.quiz-question').style.display = 'block';
        document.getElementById('quiz-options').style.display = 'flex';
        document.querySelector('.quiz-actions').style.display = 'flex';
        document.getElementById('quiz-completion').style.display = 'none';

        this.renderQuizQuestion();
    }
}


// Initialize
let app;
document.addEventListener('DOMContentLoaded', async () => {
    // Load quiz data before app init
    try {
        const quizResponse = await fetch('data/quiz_data.json');
        window.QUIZ_DATA = await quizResponse.json();
        console.log("Quiz data loaded:", Object.keys(window.QUIZ_DATA.quizzes));
    } catch (e) {
        console.warn("Quiz data not found, will use legacy format:", e);
        window.QUIZ_DATA = null;
    }

    // Load content assets manifest
    try {
        const assetsResponse = await fetch('data/content_assets.json');
        window.CONTENT_ASSETS = await assetsResponse.json();
        console.log("Content assets manifest loaded");
    } catch (e) {
        console.warn("Content assets manifest not found:", e);
        window.CONTENT_ASSETS = null;
    }

    app = new LMSApp();
    window.app = app;
});
