class RoadmapView {
    constructor() {
        this.data = null;
        this.container = document.getElementById('roadmap-view');
    }

    async init() {
        console.log("🗺️ Initializing Roadmap View...");
        // Ensure container exists (might need to be added to HTML first)
        this.container = document.getElementById('roadmap-view');
        if (!this.container) return;

        // Fetch Data if not already present in global scope
        try {
            const response = await fetch('data/lms_content.json');
            this.data = await response.json();
            this.render();
        } catch (e) {
            console.error("Roadmap Data Error", e);
            this.container.innerHTML = `<div class="error">Failed to load Curriculum Data</div>`;
        }
    }

    render() {
        this.container.innerHTML = `
            <div class="roadmap-header">
                <h2>🚀 Validation Roadmap: 4-Hour Curriculum</h2>
                <div class="roadmap-legend">
                    <span class="legend-item media-video">Video</span>
                    <span class="legend-item media-audio">Audio Only</span>
                    <span class="legend-item media-quiz">Quiz</span>
                    <span class="legend-item media-event">Event</span>
                    <span class="legend-item media-text">Video-Free</span>
                </div>
            </div>
            <div class="roadmap-tracks" id="roadmap-tracks"></div>
        `;

        const tracksContainer = document.getElementById('roadmap-tracks');

        this.data.hours.forEach(hour => {
            this.renderHourTrack(hour, tracksContainer);
        });
    }

    renderHourTrack(hour, parent) {
        const trackRow = document.createElement('div');
        trackRow.className = 'roadmap-row';

        // Hour Label
        const label = document.createElement('div');
        label.className = 'roadmap-label';
        label.innerText = hour.title; // e.g., "Hour 1: Sanitation"
        trackRow.appendChild(label);

        // Track Bar
        const track = document.createElement('div');
        track.className = 'roadmap-track';

        // Sort lessons by id/index to ensure order? 
        // Assuming array order is correct.
        let totalMinutes = 0;

        hour.lessons.forEach(lesson => {
            const minutes = this.parseDuration(lesson.time_estimate);
            totalMinutes += minutes;

            const block = document.createElement('div');
            block.className = `roadmap-block ${this.getMediaTypeClass(lesson)}`;

            // Width Logic: Assuming 60 minute hour
            const widthPct = (minutes / 60) * 100;
            block.style.width = `${widthPct}%`;

            block.innerHTML = `<span class="block-title">${lesson.title}</span><span class="block-time">${minutes}m</span>`;
            block.title = `${lesson.title} (${minutes}m)`; // Tooltip

            track.appendChild(block);
        });

        // Add "Remaining" empty space if < 60m
        if (totalMinutes < 60) {
            const empty = document.createElement('div');
            empty.className = 'roadmap-block empty';
            empty.style.width = `${((60 - totalMinutes) / 60) * 100}%`;
            empty.innerText = 'Unassigned';
            track.appendChild(empty);
        }

        trackRow.appendChild(track);
        parent.appendChild(trackRow);
    }

    getMediaTypeClass(lesson) {
        // Simple logic to map content types to classes
        // In real app, might check lesson.type or gen_options
        const title = lesson.title.toLowerCase();

        if (title.includes('quiz')) return 'media-quiz';
        if (title.includes('introduction')) return 'media-event';
        if (title.includes('summary')) return 'media-text';

        // Default to a mix for visualization if metadata missing
        // or toggle based on index
        return 'media-video'; // Default
    }

    parseDuration(str) {
        const min = parseInt(str) || 15;
        return min;
    }
}

// Init when file loads? Or called by app.js?
window.Roadmap = new RoadmapView();
