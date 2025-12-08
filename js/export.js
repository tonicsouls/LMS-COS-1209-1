/**
 * LMS Export/Import Module
 * Provides course packaging, export, and import functionality
 * 
 * Created: 2025-12-07
 */

const LMSExport = {

    /**
     * Export entire course as JSON file
     */
    exportCourseJSON() {
        if (!window.LMS_CONTENT) {
            alert('No course data loaded');
            return;
        }

        const exportData = {
            exportedAt: new Date().toISOString(),
            version: '1.0.0',
            course: window.LMS_CONTENT,
            // Include localStorage data
            savedData: this.collectLocalStorageData()
        };

        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `LMS_Course_Export_${this.getDateStamp()}.json`;
        a.click();
        URL.revokeObjectURL(url);

        console.log('Course exported as JSON');
        return exportData;
    },

    /**
     * Export course as ZIP package (requires JSZip library)
     */
    async exportCourseZIP() {
        if (typeof JSZip === 'undefined') {
            // Load JSZip dynamically
            await this.loadJSZip();
        }

        const zip = new JSZip();

        // Add main content
        zip.file('lms_content.json', JSON.stringify(window.LMS_CONTENT, null, 2));

        // Add localStorage data
        const savedData = this.collectLocalStorageData();
        zip.file('user_data.json', JSON.stringify(savedData, null, 2));

        // Add export manifest
        const manifest = {
            exportedAt: new Date().toISOString(),
            version: '1.0.0',
            files: ['lms_content.json', 'user_data.json'],
            hours: window.LMS_CONTENT.hours?.length || 0,
            totalLessons: this.countTotalLessons()
        };
        zip.file('manifest.json', JSON.stringify(manifest, null, 2));

        // Add README
        zip.file('README.txt', this.generateReadme());

        // Generate and download
        const content = await zip.generateAsync({ type: 'blob' });
        const url = URL.createObjectURL(content);
        const a = document.createElement('a');
        a.href = url;
        a.download = `LMS_Course_Package_${this.getDateStamp()}.zip`;
        a.click();
        URL.revokeObjectURL(url);

        console.log('Course exported as ZIP');
        alert('Course package exported successfully!');
    },

    /**
     * Load JSZip library dynamically
     */
    loadJSZip() {
        return new Promise((resolve, reject) => {
            if (typeof JSZip !== 'undefined') {
                resolve();
                return;
            }
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    },

    /**
     * Import course from JSON file
     */
    importCourseJSON(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);

                    // Validate structure
                    if (!data.course && !data.hours) {
                        throw new Error('Invalid course file format');
                    }

                    // Determine format (wrapped or raw)
                    const courseData = data.course || data;

                    // Store imported data
                    window.LMS_CONTENT = courseData;

                    // Restore localStorage data if present
                    if (data.savedData) {
                        this.restoreLocalStorageData(data.savedData);
                    }

                    console.log('Course imported successfully');
                    alert('Course imported! Refreshing views...');

                    // Trigger UI refresh
                    if (window.app) {
                        window.app.init();
                    }

                    resolve(courseData);
                } catch (err) {
                    reject(err);
                    alert('Failed to import course: ' + err.message);
                }
            };
            reader.onerror = reject;
            reader.readAsText(file);
        });
    },

    /**
     * Collect all course-related localStorage data
     */
    collectLocalStorageData() {
        const saved = {};

        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key.startsWith('lms-')) {
                try {
                    saved[key] = JSON.parse(localStorage.getItem(key));
                } catch {
                    saved[key] = localStorage.getItem(key);
                }
            }
        }

        return saved;
    },

    /**
     * Restore localStorage data from import
     */
    restoreLocalStorageData(data) {
        Object.entries(data).forEach(([key, value]) => {
            localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
        });
    },

    /**
     * Count total lessons across all hours
     */
    countTotalLessons() {
        if (!window.LMS_CONTENT?.hours) return 0;
        return window.LMS_CONTENT.hours.reduce((sum, hour) => sum + (hour.lessons?.length || 0), 0);
    },

    /**
     * Generate export README
     */
    generateReadme() {
        return `LMS Course Export Package
========================

Exported: ${new Date().toISOString()}

CONTENTS:
- lms_content.json: Complete course curriculum data
- user_data.json: User progress and saved work
- manifest.json: Package metadata

TO IMPORT:
1. Open the LMS application
2. Click "Import Course" in Settings
3. Select the lms_content.json file or this ZIP

EDITING:
- Edit lms_content.json in any text editor
- Keep JSON syntax valid
- Re-import after changes

For questions, contact your administrator.
`;
    },

    /**
     * Get formatted date stamp
     */
    getDateStamp() {
        const d = new Date();
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    },

    /**
     * Create file input and trigger import
     */
    triggerImport() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json,.zip';

        input.onchange = async (e) => {
            const file = e.target.files[0];
            if (!file) return;

            if (file.name.endsWith('.zip')) {
                await this.importCourseZIP(file);
            } else {
                await this.importCourseJSON(file);
            }
        };

        input.click();
    },

    /**
     * Import from ZIP file
     */
    async importCourseZIP(file) {
        if (typeof JSZip === 'undefined') {
            await this.loadJSZip();
        }

        try {
            const zip = await JSZip.loadAsync(file);

            // Read main content
            const contentFile = zip.file('lms_content.json');
            if (contentFile) {
                const contentText = await contentFile.async('string');
                window.LMS_CONTENT = JSON.parse(contentText);
            }

            // Read user data
            const userDataFile = zip.file('user_data.json');
            if (userDataFile) {
                const userDataText = await userDataFile.async('string');
                const userData = JSON.parse(userDataText);
                this.restoreLocalStorageData(userData);
            }

            console.log('Course ZIP imported successfully');
            alert('Course package imported! Refreshing views...');

            if (window.app) {
                window.app.init();
            }
        } catch (err) {
            alert('Failed to import ZIP: ' + err.message);
            console.error(err);
        }
    },

    /**
     * Quick save current state to localStorage backup
     */
    quickSave() {
        const backup = {
            timestamp: new Date().toISOString(),
            content: window.LMS_CONTENT,
            userData: this.collectLocalStorageData()
        };

        localStorage.setItem('lms-quicksave', JSON.stringify(backup));
        console.log('Quick save complete');
        return backup;
    },

    /**
     * Restore from quick save
     */
    quickRestore() {
        const backup = localStorage.getItem('lms-quicksave');
        if (!backup) {
            alert('No quick save found');
            return null;
        }

        try {
            const data = JSON.parse(backup);
            window.LMS_CONTENT = data.content;
            this.restoreLocalStorageData(data.userData);

            alert(`Restored from backup (${data.timestamp})`);

            if (window.app) {
                window.app.init();
            }

            return data;
        } catch (err) {
            alert('Failed to restore: ' + err.message);
            return null;
        }
    }
};

// Expose globally
window.LMSExport = LMSExport;

console.log('LMS Export module loaded. Use LMSExport.exportCourseJSON() or LMSExport.exportCourseZIP()');
