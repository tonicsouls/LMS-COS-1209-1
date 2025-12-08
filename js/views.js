class ArchitectViews {
    constructor() {
        this.app = window.app;
    }

    renderAllModules() {
        console.log("Rendering View A: All Modules");
        const container = document.getElementById('all-modules-view');
        if (!container) return;

        // Placeholder content for now
        container.innerHTML = `
            <div class="view-header">
                <h2>📊 All Modules Overview (View A)</h2>
                <button class="stitch-btn secondary" onclick="app.goHome()">Back to Dashboard</button>
            </div>
            <div class="modules-grid-placeholder" style="padding: 2rem; text-align: center; color: var(--text-secondary);">
                <p>Module Grid Implementation Pending</p>
                <p>Will show 4 Hours: Sanitation, Trafficking, Ethics, Business</p>
            </div>
        `;
    }

    renderHourPlanner() {
        console.log("Rendering View B: Hour Planner");
        const container = document.getElementById('hour-planner-view');
        if (!container) return;

        container.innerHTML = `
             <div class="view-header">
                <h2>⏱️ Hour Planner (View B)</h2>
                <button class="stitch-btn secondary" onclick="app.goHome()">Back to Dashboard</button>
            </div>
            <div class="planner-placeholder" style="padding: 2rem; text-align: center; color: var(--text-secondary);">
                <p>Hour Planner Logic Pending</p>
                <p>Will show lesson table with time budget and media plan</p>
            </div>
        `;
    }

    renderCourseOverview() {
        console.log("Rendering View C: Course Overview");
        const container = document.getElementById('course-overview-view');
        if (!container) return;

        container.innerHTML = `
             <div class="view-header">
                <h2>🎓 Course Overview (View C)</h2>
                <button class="stitch-btn secondary" onclick="app.goHome()">Back to Dashboard</button>
            </div>
            <div class="overview-placeholder" style="padding: 2rem; text-align: center; color: var(--text-secondary);">
                <p>Perfection Score Logic Pending</p>
                <p>Will show graduation status and completion metrics</p>
            </div>
        `;
    }
}

// Expose to window for app.js to use
window.ArchitectViews = ArchitectViews;
