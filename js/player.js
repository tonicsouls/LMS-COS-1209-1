// Video-Free Player Logic V1
// Implements "Option A" from the Roadmap: JS-driven updates based on Audio Timeline

class LMSPlayer {
    constructor() {
        this.data = null;
        this.integrity = null;
        this.currentLesson = null;
        this.synth = window.speechSynthesis;
        this.utterance = null;
        this.isPlaying = false;

        // DOM Elements
        this.elTitle = document.getElementById('overlay-title');
        this.elText = document.getElementById('overlay-text');
        this.elPrompt = document.getElementById('visual-prompt-display');
        this.elVisualLayer = document.getElementById('visual-layer');
        this.elControls = document.getElementById('controls-layer');
        this.elPlayBtn = document.getElementById('btn-play');
        this.elProgressBar = document.getElementById('progress-bar');
        this.elTranscript = document.getElementById('transcript-box');
        this.elIntegrity = document.getElementById('integrity-badge-display');

        this.init();
    }

    async init() {
        // 1. Fetch Data
        try {
            const [contentParams, integrityParams] = await Promise.all([
                fetch('data/lms_content.json').then(r => r.json()),
                fetch('data/integrity_report.json').then(r => r.json())
            ]);
            this.data = contentParams;
            this.integrity = integrityParams;

            // 2. Build flat lesson list for navigation
            this.allLessons = [];
            this.data.hours.forEach(h => {
                h.lessons.forEach(l => this.allLessons.push(l));
            });
            this.currentLessonIndex = 0;

            // 3. Check URL params for specific lesson
            const urlParams = new URLSearchParams(window.location.search);
            const lessonId = urlParams.get('lesson') || this.allLessons[0]?.id || "103-5bf886";
            
            // Find index in flat list
            const idx = this.allLessons.findIndex(l => l.id === lessonId);
            if (idx >= 0) this.currentLessonIndex = idx;

            this.loadLesson(lessonId);

            // 4. Bind Events
            this.elPlayBtn.addEventListener('click', () => this.play());
            
            // Navigation buttons
            document.getElementById('btn-prev')?.addEventListener('click', () => this.prevLesson());
            document.getElementById('btn-next')?.addEventListener('click', () => this.nextLesson());
            
            // Progress bar seeking
            document.querySelector('.progress-bar-wrapper')?.addEventListener('click', (e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const percent = ((e.clientX - rect.left) / rect.width) * 100;
                this.seekTo(percent);
            });

        } catch (e) {
            console.error("Failed to load player data", e);
            this.elTitle.textContent = "Error Loading Content";
        }
    }

    prevLesson() {
        if (this.currentLessonIndex > 0) {
            this.stop();
            this.currentLessonIndex--;
            this.loadLesson(this.allLessons[this.currentLessonIndex].id);
        }
    }

    nextLesson() {
        if (this.currentLessonIndex < this.allLessons.length - 1) {
            this.stop();
            this.currentLessonIndex++;
            this.loadLesson(this.allLessons[this.currentLessonIndex].id);
        }
    }

    stop() {
        if (this.audio) {
            this.audio.pause();
            this.audio.currentTime = 0;
        }
        if (this.synth.speaking) {
            this.synth.cancel();
        }
        this.isPlaying = false;
    }

    seekTo(percent) {
        if (this.audio) {
            this.audio.currentTime = (percent / 100) * this.audio.duration;
        }
        // TTS doesn't support seeking, just update visual
        this.elProgressBar.style.width = `${percent}%`;
        this.updateOverlays(percent);
    }

    loadLesson(lessonId) {
        // Find Lesson
        let target = null;
        let hourNum = 0;
        outer: for (let h of this.data.hours) {
            hourNum++;
            for (let l of h.lessons) {
                if (l.id === lessonId) { target = l; break outer; }
            }
        }

        if (!target) { console.error("Lesson not found:", lessonId); return; }
        this.currentLesson = target;

        // Load Timeline Data (Director Mode Output)
        this.timeline = [];
        const savedTimeline = localStorage.getItem(`lms-timeline-${lessonId}`);
        if (savedTimeline) {
            this.timeline = JSON.parse(savedTimeline).sort((a, b) => a.timestamp - b.timestamp);
            console.log(`🎬 Player loaded ${this.timeline.length} director assets.`);
        }

        // Update UI Initial State
        this.elTitle.textContent = target.title;
        this.elText.textContent = "Press play to begin your lesson.";
        
        // Update header meta
        document.getElementById('lesson-title').textContent = target.title;
        document.getElementById('lesson-meta').textContent = `Hour ${hourNum} • ${target.category || 'Lesson'}`;
        
        // Update lesson counter
        const counter = document.getElementById('lesson-counter');
        if (counter && this.allLessons) {
            counter.textContent = `Lesson ${this.currentLessonIndex + 1} of ${this.allLessons.length}`;
        }

        // Update nav button states
        const prevBtn = document.getElementById('btn-prev');
        const nextBtn = document.getElementById('btn-next');
        if (prevBtn) prevBtn.disabled = this.currentLessonIndex === 0;
        if (nextBtn) nextBtn.disabled = this.currentLessonIndex === this.allLessons?.length - 1;

        // Show Prompt
        const prompt = target.gen_options?.video_prompt || "No visual prompt available";
        this.elPrompt.textContent = prompt;

        // Reset progress
        this.elProgressBar.style.width = '0%';
        document.getElementById('current-time').textContent = '00:00';

        // Show Integrity
        const report = this.integrity[lessonId];
        if (report) {
            this.elIntegrity.textContent = `Integrity: ${report.status.toUpperCase()} (${report.score}%)`;
            this.elIntegrity.className = `player-integrity-badge ${report.status}`;
        }

        // Prepare Audio Script
        this.prepareAudio();
    }

    prepareAudio() {
        // Priority 1: Check for real audio file
        const audioPath = this.currentLesson.gen_options?.audio_path;
        if (audioPath) {
            this.audio = new Audio(audioPath);
            this.setupAudioEvents();
            console.log("🔊 Player: Using audio file:", audioPath);
            return;
        }

        // Priority 2: Check localStorage for ElevenLabs generated audio
        const savedAudio = localStorage.getItem(`lms-audio-${this.currentLesson.id}`);
        if (savedAudio) {
            this.audio = new Audio(savedAudio);
            this.setupAudioEvents();
            console.log("🔊 Player: Using saved audio from localStorage");
            return;
        }

        // Priority 3: Video-Free Mode - Use Web Speech API (TTS Fallback)
        const script = this.currentLesson.gen_options?.narrator_script || 
                       this.currentLesson.sections?.map(s => s.text || s.content).join(' ') ||
                       "No audio content available for this lesson.";

        this.utterance = new SpeechSynthesisUtterance(script);
        this.utterance.rate = 0.95;
        this.utterance.pitch = 1.0;
        this.utterance.volume = 1.0;

        // Try to use a good voice
        const voices = this.synth.getVoices();
        const preferredVoice = voices.find(v => 
            v.name.includes('Google US English') || 
            v.name.includes('Microsoft David') ||
            v.name.includes('Samantha') ||
            v.lang === 'en-US'
        );
        if (preferredVoice) this.utterance.voice = preferredVoice;

        // TTS Events
        this.utterance.onstart = () => {
            this.isPlaying = true;
            this.elControls?.classList.add('playing');
            this.elPlayBtn.innerHTML = '<span class="material-symbols-outlined">pause</span>';
            document.getElementById('play-icon').textContent = 'pause';
            console.log("🔊 Player: TTS Started");
        };

        this.utterance.onend = () => {
            this.isPlaying = false;
            this.elControls?.classList.remove('playing');
            this.elPlayBtn.innerHTML = '<span class="material-symbols-outlined">play_arrow</span>';
            document.getElementById('play-icon').textContent = 'play_arrow';
            this.elProgressBar.style.width = '100%';
            console.log("🔊 Player: TTS Ended");
        };

        // Word boundary for transcript highlighting
        this.utterance.onboundary = (event) => {
            if (event.name === 'word') {
                const progress = (event.charIndex / script.length) * 100;
                this.elProgressBar.style.width = `${progress}%`;
                this.updateOverlays(progress);
                
                // Update transcript with highlighted word
                const before = script.substring(0, event.charIndex);
                const word = script.substring(event.charIndex, event.charIndex + event.charLength);
                const after = script.substring(event.charIndex + event.charLength);
                this.elTranscript.innerHTML = `${before}<span class="transcript-highlight">${word}</span>${after}`;
            }
        };

        // Load script into transcript
        this.elTranscript.textContent = script;
        
        console.log("🔊 Player: Video-Free Mode - Using TTS with", script.length, "characters");
    }

    setupAudioEvents() {
        if (!this.audio) return;

        this.audio.addEventListener('loadedmetadata', () => {
            const duration = this.audio.duration;
            const minutes = Math.floor(duration / 60);
            const seconds = Math.floor(duration % 60);
            document.getElementById('total-time').textContent = 
                `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        });

        this.audio.addEventListener('timeupdate', () => {
            const current = this.audio.currentTime;
            const duration = this.audio.duration;
            const progress = (current / duration) * 100;
            
            // Update progress bar
            this.elProgressBar.style.width = `${progress}%`;
            
            // Update time display
            const curMin = Math.floor(current / 60);
            const curSec = Math.floor(current % 60);
            document.getElementById('current-time').textContent = 
                `${curMin.toString().padStart(2, '0')}:${curSec.toString().padStart(2, '0')}`;
            
            // Update overlays
            this.updateOverlays(progress);
        });

        this.audio.addEventListener('play', () => {
            this.isPlaying = true;
            document.getElementById('play-icon').textContent = 'pause';
        });

        this.audio.addEventListener('pause', () => {
            this.isPlaying = false;
            document.getElementById('play-icon').textContent = 'play_arrow';
        });

        this.audio.addEventListener('ended', () => {
            this.isPlaying = false;
            document.getElementById('play-icon').textContent = 'play_arrow';
            this.elProgressBar.style.width = '100%';
        });
    }

    updateOverlays(progress) {
        // If using real video/image from file system (Level 5 fixed asset), prioritize that
        if (this.currentLesson.status?.video === 'ready') return;

        // Director Mode: Check for Timeline Assets
        // Calculate current time in seconds based on progress
        const duration = this.audio ? this.audio.duration : (this.utterance ? this.utterance.text.length / 15 : 900); // approx
        const currentTime = (progress / 100) * duration;

        if (this.timeline && this.timeline.length > 0) {
            // Find the last asset that has passed
            let activeAsset = null;
            for (let asset of this.timeline) {
                if (asset.timestamp <= currentTime) {
                    activeAsset = asset;
                } else {
                    break;
                }
            }

            if (activeAsset) {
                // Determine source: If URL is blob (session), use it. otherwise placeholder.
                // In prototype, reused blob URLs might expire, so we fallback to a color/icon.
                // ideally we put the real image path here.
                this.elVisualLayer.style.background = `#333`;
                this.elText.textContent = `[Displaying Asset: ${activeAsset.name}]`;
                this.elText.style.display = 'block';
                // Note: To show real images, we need a way to upload them to assets folder.
                return;
            }
        }

        // Fallback: Default Gradients if no Director Asset found
        if (progress < 20) {
            this.elText.textContent = "Introduction & Hook";
            this.elVisualLayer.style.background = "radial-gradient(circle at center, #2c3e50 0%, #000 100%)";
        } else if (progress >= 20 && progress < 80) {
            this.elText.textContent = this.currentLesson.gen_options.slides_overview || "Key Concepts";
            this.elVisualLayer.style.background = "radial-gradient(circle at center, #34495e 0%, #111 100%)";
        } else {
            this.elText.textContent = "Lesson Summary & Review";
            this.elVisualLayer.style.background = "radial-gradient(circle at center, #1abc9c 0%, #000 100%)";
        }
    }

    play() {
        if (this.audio) {
            if (this.isPlaying) this.audio.pause();
            else this.audio.play();
        } else if (this.utterance) {
            if (this.isPlaying) {
                this.synth.cancel();
                this.isPlaying = false;
                this.elControls.classList.remove('playing');
                this.elPlayBtn.textContent = "▶ Resume";
            } else {
                this.synth.speak(this.utterance);
            }
        }
    }
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    window.player = new LMSPlayer();
});
