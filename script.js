/**
 * ShortLink - Modern URL Shortener
 * Main application logic with Alpine.js
 */

// Utility functions
const utils = {
    // Generate a short code (6 characters)
    generateShortCode() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let result = '';
        for (let i = 0; i < 6; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    },

    // Validate URL
    isValidUrl(string) {
        try {
            const url = new URL(string);
            return url.protocol === 'http:' || url.protocol === 'https:';
        } catch (_) {
            return false;
        }
    },

    // Format URL for display (add https if missing)
    formatUrl(url) {
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            return 'https://' + url;
        }
        return url;
    },

    // Copy to clipboard with fallback
    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (err) {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.position = 'fixed';
            textArea.style.left = '-9999px';
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            try {
                document.execCommand('copy');
                document.body.removeChild(textArea);
                return true;
            } catch (_) {
                document.body.removeChild(textArea);
                return false;
            }
        }
    },

    // Share API with fallback
    async share(data) {
        if (navigator.share) {
            try {
                await navigator.share(data);
                return true;
            } catch (err) {
                if (err.name !== 'AbortError') {
                    return false;
                }
            }
        }
        return false;
    },

    // Show toast notification
    showToast(message, type = 'success') {
        if (window.toast) {
            window.toast(message, type);
        }
    },

    // Debounce function
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Store in localStorage
    storage: {
        get(key, defaultValue = null) {
            try {
                const item = localStorage.getItem(key);
                return item ? JSON.parse(item) : defaultValue;
            } catch (_) {
                return defaultValue;
            }
        },
        set(key, value) {
            try {
                localStorage.setItem(key, JSON.stringify(value));
                return true;
            } catch (_) {
                return false;
            }
        },
        remove(key) {
            try {
                localStorage.removeItem(key);
                return true;
            } catch (_) {
                return false;
            }
        }
    }
};

// Main Alpine.js application
document.addEventListener('alpine:init', () => {
    Alpine.data('app', () => ({
        // State
        theme: 'light',
        inputUrl: '',
        shortenedUrl: '',
        copied: false,
        isLoading: false,
        
        // Demo state
        demoUrl: '',
        demoResult: '',
        demoLoading: false,
        demoCopied: false,
        
        // URL storage (in-memory + localStorage)
        urlStore: new Map(),
        
        // Initialize
        init() {
            this.loadTheme();
            this.loadUrlStore();
            this.setupKeyboardShortcuts();
            
            // Focus input on load
            this.$nextTick(() => {
                const input = document.getElementById('url-input');
                if (input) input.focus();
            });
        },
        
        // Theme management
        loadTheme() {
            const savedTheme = utils.storage.get('theme');
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            this.theme = savedTheme || (prefersDark ? 'dark' : 'light');
            this.applyTheme();
            
            // Listen for system theme changes
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                if (!utils.storage.get('theme')) {
                    this.theme = e.matches ? 'dark' : 'light';
                    this.applyTheme();
                }
            });
        },
        
        applyTheme() {
            document.documentElement.classList.toggle('dark', this.theme === 'dark');
            utils.storage.set('theme', this.theme);
        },
        
        toggleTheme() {
            this.theme = this.theme === 'light' ? 'dark' : 'light';
            this.applyTheme();
            utils.showToast(`Switched to ${this.theme} mode`, 'info');
        },
        
        // URL Store persistence
        loadUrlStore() {
            const stored = utils.storage.get('urlStore', []);
            this.urlStore = new Map(stored);
        },
        
        saveUrlStore() {
            utils.storage.set('urlStore', Array.from(this.urlStore.entries()));
        },
        
        // Main shorten function
        async shortenUrl() {
            const url = this.inputUrl.trim();
            
            if (!url) {
                utils.showToast('Please enter a URL', 'error');
                return;
            }
            
            const formattedUrl = utils.formatUrl(url);
            
            if (!utils.isValidUrl(formattedUrl)) {
                utils.showToast('Please enter a valid URL', 'error');
                return;
            }
            
            this.isLoading = true;
            
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 800));
            
            // Check if URL already exists
            let shortCode = null;
            for (const [code, data] of this.urlStore.entries()) {
                if (data.originalUrl === formattedUrl) {
                    shortCode = code;
                    break;
                }
            }
            
            // Generate new code if not found
            if (!shortCode) {
                shortCode = utils.generateShortCode();
                // Ensure uniqueness
                while (this.urlStore.has(shortCode)) {
                    shortCode = utils.generateShortCode();
                }
                
                this.urlStore.set(shortCode, {
                    originalUrl: formattedUrl,
                    createdAt: Date.now(),
                    clicks: 0
                });
                this.saveUrlStore();
            }
            
            // Build short URL (using current origin for demo)
            const baseUrl = window.location.origin;
            this.shortenedUrl = `${baseUrl}/${shortCode}`;
            this.copied = false;
            this.isLoading = false;
            this.inputUrl = '';
            
            utils.showToast('Link shortened successfully!', 'success');
            
            // Focus the result for accessibility
            this.$nextTick(() => {
                const resultInput = document.getElementById('short-url');
                if (resultInput) resultInput.focus();
            });
        },
        
        // Demo shorten function
        async shortenDemoUrl() {
            const url = this.demoUrl.trim();
            
            if (!url) {
                utils.showToast('Please enter a URL', 'error');
                return;
            }
            
            const formattedUrl = utils.formatUrl(url);
            
            if (!utils.isValidUrl(formattedUrl)) {
                utils.showToast('Please enter a valid URL', 'error');
                return;
            }
            
            this.demoLoading = true;
            
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 600));
            
            const shortCode = utils.generateShortCode();
            const baseUrl = window.location.origin;
            this.demoResult = `${baseUrl}/${shortCode}`;
            this.demoCopied = false;
            this.demoLoading = false;
            
            utils.showToast('Demo link created!', 'success');
        },
        
        // Clear input
        clearInput() {
            this.inputUrl = '';
            this.$nextTick(() => {
                const input = document.getElementById('url-input');
                if (input) input.focus();
            });
        },
        
        // Copy to clipboard
        async copyToClipboard(text) {
            const success = await utils.copyToClipboard(text);
            if (success) {
                utils.showToast('Copied to clipboard!', 'success');
            } else {
                utils.showToast('Failed to copy', 'error');
            }
            return success;
        },
        
        // Share URL
        async shareUrl(url) {
            const shared = await utils.share({
                title: 'Check out this link',
                text: 'Shortened with ShortLink',
                url: url
            });
            
            if (!shared) {
                // Fallback: copy to clipboard
                await this.copyToClipboard(url);
                utils.showToast('Link copied (share not available)', 'info');
            }
        },
        
        // Keyboard shortcuts
        setupKeyboardShortcuts() {
            document.addEventListener('keydown', (e) => {
                // Cmd/Ctrl + K to focus input
                if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                    e.preventDefault();
                    const input = document.getElementById('url-input') || document.getElementById('demo-url');
                    if (input) input.focus();
                }
                
                // Escape to clear
                if (e.key === 'Escape') {
                    this.inputUrl = '';
                    this.demoUrl = '';
                    this.shortenedUrl = '';
                    this.demoResult = '';
                }
            });
        }
    }));
});

// Service Worker registration for offline support
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {
            // SW registration failed, silently ignore
        });
    });
}

// Handle direct short URL access (for demo purposes)
// In production, this would be handled by the backend
document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname.slice(1);
    if (path && path.length === 6 && /^[A-Za-z0-9]+$/.test(path)) {
        // This is a short code - in a real app, redirect to the original URL
        // For demo, show a message
        console.log(`Short code accessed: ${path}`);
    }
});

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            if (perfData) {
                console.log(`Page load time: ${Math.round(perfData.loadEventEnd - perfData.fetchStart)}ms`);
            }
        }, 0);
    });
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { utils };
}