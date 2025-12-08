// ========================================
// Director Mode Engine (director.js)
// Handles Timeline Visualization & Asset Synchronization
// ========================================

class DirectorMode {
    constructor() {
        this.currentLesson = null;
        this.timelineAssets = []; // Stores { type: 'image', url: '...', time: 0, duration: 5 }
        this.zoom = 10; // Pixels per second
        this.container = null;
        this.initialized = false;
    }

    init() {
        if (this.initialized) return;

        console.log("🎬 Director Mode Initializing...");
        this.container = document.querySelector('.timeline-container');

        // Bind UI Events
        this.bindEvents();
        this.initialized = true;
    }

    loadLesson(lesson) {
        console.log(`🎬 Loading Lesson into Director: ${lesson.title}`);
        this.currentLesson = lesson;
        this.timelineAssets = []; // Reset first, then load

        this.renderInterface();
    }

    renderInterface() {
        if (!this.container) return;

        // 1. Clear Container
        this.container.innerHTML = '';

        // 2. Create Timeline Track
        const track = document.createElement('div');
        track.className = 'timeline-track';
        track.style.width = '100%';

        // 3. Create Time Markers
        const lessonDurationSec = this.parseDuration(this.currentLesson.time_estimate || '15m');
        this.renderRuler(track, lessonDurationSec);

        // 3b. Create Transcript Track
        this.renderTranscriptTrack(track, lessonDurationSec);

        // 4. Drop Zone Logic
        this.setupDropZone(track);

        this.container.appendChild(track);

        // 5. Header & Controls
        const info = document.createElement('div');
        info.className = 'director-info';
        info.innerHTML = `
            <h3>Editing: ${this.currentLesson.title} (${lessonDurationSec / 60}m)</h3>
            <div class="director-controls">
                <button class="action-btn save" onclick="Director.saveTimeline()">💾 Save Timeline</button>
                <span id="save-status" style="margin-left:10px; font-size:12px; color:#666;"></span>
            </div>
        `;
        this.container.insertBefore(info, track);

        // Load existing assets if any
        this.loadTimelineData();
    }

    renderRuler(track, durationSec) {
        // Tick marks every 60 seconds
        for (let i = 0; i <= durationSec; i += 60) {
            const tick = document.createElement('div');
            tick.className = 'timeline-tick';
            const pct = (i / durationSec) * 100;
            tick.style.left = `${pct}%`;
            tick.innerHTML = `<span>${i / 60}m</span>`;
            track.appendChild(tick);
        }
    }

    renderTranscriptTrack(track, durationSec) {
        const script = this.currentLesson.gen_options?.tts_script;
        if (!script) return;

        const container = document.createElement('div');
        container.className = 'timeline-transcript-track';

        const words = script.split(' ');
        const step = 100 / words.length;

        // Optimization: Render chunks
        const chunkSize = 5;
        for (let i = 0; i < words.length; i += chunkSize) {
            const chunk = words.slice(i, i + chunkSize).join(' ');
            const wordEl = document.createElement('span');
            wordEl.className = 'transcript-chunk';
            wordEl.style.left = `${i * step}%`;
            wordEl.textContent = chunk;
            wordEl.title = chunk;
            container.appendChild(wordEl);
        }
        track.appendChild(container);
    }

    setupDropZone(element) {
        element.addEventListener('dragover', (e) => {
            e.preventDefault();
            element.classList.add('drag-hover');
        });

        element.addEventListener('dragleave', () => {
            element.classList.remove('drag-hover');
        });

        element.addEventListener('drop', (e) => {
            e.preventDefault();
            element.classList.remove('drag-hover');

            if (e.dataTransfer.files.length > 0) {
                const file = e.dataTransfer.files[0];
                this.handleAssetDrop(file, e.offsetX, element.clientWidth);
            }
        });
    }

    handleAssetDrop(file, dropX, trackWidth) {
        console.log(`🎬 File Dropped: ${file.name}`);

        const pct = dropX / trackWidth;
        const lessonDuration = this.parseDuration(this.currentLesson.time_estimate || '15m');
        const timestamp = Math.round(lessonDuration * pct);

        console.log(`TimeStamp: ${timestamp}s`);

        const asset = {
            id: Date.now(),
            name: file.name,
            type: 'image',
            url: URL.createObjectURL(file),
            timestamp: timestamp,
            leftPct: pct
        };
        this.timelineAssets.push(asset);

        this.renderAsset(asset);
    }

    renderAsset(asset) {
        const el = document.createElement('div');
        el.className = 'timeline-asset';
        el.style.left = `${asset.leftPct * 100}%`;

        const m = Math.floor(asset.timestamp / 60);
        const s = asset.timestamp % 60;
        const timeLabel = `${m}:${s.toString().padStart(2, '0')}`;

        el.innerHTML = `
            <div class="asset-icon">📷</div>
            <div class="asset-time">${timeLabel}</div>
        `;
        el.title = `${asset.name}`;
        el.dataset.id = asset.id;

        document.querySelector('.timeline-track').appendChild(el);
    }

    saveTimeline() {
        if (!this.currentLesson) return;
        const key = `lms-timeline-${this.currentLesson.id}`;
        // Store metadata
        const data = JSON.stringify(this.timelineAssets);
        localStorage.setItem(key, data);

        const status = document.getElementById('save-status');
        if (status) {
            status.textContent = "Saved!";
            setTimeout(() => status.textContent = "", 2000);
        }
        console.log(`🎬 Saved timeline for ${this.currentLesson.id}`);
    }

    loadTimelineData() {
        if (!this.currentLesson) return;
        const key = `lms-timeline-${this.currentLesson.id}`;
        const data = localStorage.getItem(key);
        if (data) {
            this.timelineAssets = JSON.parse(data);
            console.log(`🎬 Loaded ${this.timelineAssets.length} assets`);
            this.timelineAssets.forEach(asset => this.renderAsset(asset));
        }
    }

    parseDuration(str) {
        const min = parseInt(str) || 15;
        return min * 60;
    }

    bindEvents() { }
}

// Global Instance
window.Director = new DirectorMode();
