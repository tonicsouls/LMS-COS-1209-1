/**
 * LMS Google OAuth Module
 * Handles authentication for Google Drive integration
 */

const LMSAuth = {
    isAuthenticated: false,
    tokenClient: null,
    accessToken: null,

    // Config will be loaded from data/oauth_config.json
    config: null,

    async init() {
        try {
            const response = await fetch('data/oauth_config.json');
            if (!response.ok) throw new Error('OAuth config not found');
            this.config = await response.json();

            // Load Google Identity Services script if not present
            await this.loadGoogleScript();

            this.initializeGoogleAuth();

            console.log('LMS Auth initialized');
            return true;
        } catch (err) {
            console.warn('OAuth initialization failed:', err);
            return false;
        }
    },

    loadGoogleScript() {
        return new Promise((resolve, reject) => {
            if (window.google) {
                resolve();
                return;
            }
            const script = document.createElement('script');
            script.src = 'https://accounts.google.com/gsi/client';
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    },

    initializeGoogleAuth() {
        if (!window.google) return;

        this.tokenClient = google.accounts.oauth2.initTokenClient({
            client_id: this.config.web.client_id,
            scope: 'https://www.googleapis.com/auth/drive.file',
            callback: (tokenResponse) => {
                if (tokenResponse.access_token) {
                    this.accessToken = tokenResponse.access_token;
                    this.isAuthenticated = true;
                    console.log('Auth success');
                    if (window.app) window.app.renderOauthStatus();
                }
            },
        });
    },

    signIn() {
        if (this.tokenClient) {
            this.tokenClient.requestAccessToken();
        } else {
            alert('Auth not initialized. Check oauth_config.json');
        }
    },

    signOut() {
        if (this.accessToken) {
            google.accounts.oauth2.revoke(this.accessToken, () => {
                this.accessToken = null;
                this.isAuthenticated = false;
                console.log('Signed out');
                if (window.app) window.app.renderOauthStatus();
            });
        }
    },

    // Drive API Helpers
    async listFiles() {
        if (!this.accessToken) throw new Error('Not authenticated');

        const response = await fetch('https://www.googleapis.com/drive/v3/files?q=mimeType=\'application/json\'', {
            headers: {
                'Authorization': `Bearer ${this.accessToken}`
            }
        });
        return await response.json();
    },

    /**
     * Save a JSON file to Google Drive
     * @param {string} filename - Name of the file (e.g., "lms_course_backup.json")
     * @param {object} data - JSON data to save
     * @param {string} fileId - Optional: existing file ID to update
     * @returns {object} - Created/updated file metadata
     */
    async saveFile(filename, data, fileId = null) {
        if (!this.accessToken) throw new Error('Not authenticated');

        const metadata = {
            name: filename,
            mimeType: 'application/json'
        };

        const boundary = '-------314159265358979323846';
        const delimiter = `\r\n--${boundary}\r\n`;
        const closeDelimiter = `\r\n--${boundary}--`;

        const multipartBody =
            delimiter +
            'Content-Type: application/json\r\n\r\n' +
            JSON.stringify(metadata) +
            delimiter +
            'Content-Type: application/json\r\n\r\n' +
            JSON.stringify(data, null, 2) +
            closeDelimiter;

        const url = fileId 
            ? `https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=multipart`
            : 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart';

        const response = await fetch(url, {
            method: fileId ? 'PATCH' : 'POST',
            headers: {
                'Authorization': `Bearer ${this.accessToken}`,
                'Content-Type': `multipart/related; boundary=${boundary}`
            },
            body: multipartBody
        });

        if (!response.ok) {
            throw new Error(`Drive save failed: ${response.status}`);
        }

        const result = await response.json();
        console.log('File saved to Drive:', result.name, result.id);
        return result;
    },

    /**
     * Load a JSON file from Google Drive by file ID
     * @param {string} fileId - Google Drive file ID
     * @returns {object} - Parsed JSON data
     */
    async loadFile(fileId) {
        if (!this.accessToken) throw new Error('Not authenticated');

        const response = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`, {
            headers: {
                'Authorization': `Bearer ${this.accessToken}`
            }
        });

        if (!response.ok) {
            throw new Error(`Drive load failed: ${response.status}`);
        }

        const data = await response.json();
        console.log('File loaded from Drive:', fileId);
        return data;
    },

    /**
     * Delete a file from Google Drive
     * @param {string} fileId - Google Drive file ID
     * @returns {boolean} - Success status
     */
    async deleteFile(fileId) {
        if (!this.accessToken) throw new Error('Not authenticated');

        const response = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${this.accessToken}`
            }
        });

        if (!response.ok && response.status !== 204) {
            throw new Error(`Drive delete failed: ${response.status}`);
        }

        console.log('File deleted from Drive:', fileId);
        return true;
    },

    /**
     * Find files by name pattern
     * @param {string} namePattern - Partial filename to search
     * @returns {array} - Array of matching files
     */
    async findFiles(namePattern) {
        if (!this.accessToken) throw new Error('Not authenticated');

        const query = encodeURIComponent(`name contains '${namePattern}' and mimeType='application/json'`);
        const response = await fetch(`https://www.googleapis.com/drive/v3/files?q=${query}`, {
            headers: {
                'Authorization': `Bearer ${this.accessToken}`
            }
        });

        const result = await response.json();
        return result.files || [];
    }
};

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    LMSAuth.init();
});

window.LMSAuth = LMSAuth;
