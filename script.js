/**
 * Tool Factory Template - Main Script
 * Divine Tools Hub
 */

// ============================================
// Configuration & Constants
// ============================================

const CONFIG = {
    toolTitle: '{{TOOL_TITLE}}',
    toolDescription: '{{TOOL_DESCRIPTION}}',
    category: '{{CATEGORY}}',
    example: `{{EXAMPLE}}`
};

// ============================================
// Theme Management
// ============================================

class ThemeManager {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 
                           (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        this.init();
    }

    init() {
        this.applyTheme(this.currentTheme);
        this.setupToggle();
    }

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        this.updateToggleIcon(theme);
    }

    updateToggleIcon(theme) {
        const icon = document.querySelector('.theme-icon');
        if (icon) {
            icon.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
    }

    toggle() {
        this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.applyTheme(this.currentTheme);
    }

    setupToggle() {
        const toggleBtn = document.getElementById('themeToggle');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => this.toggle());
        }
    }
}

// ============================================
// Error Handling & Toast Notifications
// ============================================

class ToastManager {
    constructor() {
        this.toast = document.getElementById('errorToast');
        this.message = document.getElementById('toastMessage');
        this.closeBtn = document.getElementById('toastClose');
        this.timeout = null;
        this.setupClose();
    }

    show(message, type = 'error', duration = 5000) {
        if (!this.toast || !this.message) return;

        // Clear existing timeout
        if (this.timeout) {
            clearTimeout(this.timeout);
        }

        // Set message and type
        this.message.textContent = message;
        this.toast.className = `toast ${type} show`;

        // Auto-hide after duration
        this.timeout = setTimeout(() => {
            this.hide();
        }, duration);
    }

    hide() {
        if (this.toast) {
            this.toast.classList.remove('show');
        }
        if (this.timeout) {
            clearTimeout(this.timeout);
            this.timeout = null;
        }
    }

    setupClose() {
        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => this.hide());
        }
    }

    success(message) {
        this.show(message, 'success');
    }

    error(message) {
        this.show(message, 'error');
    }

    info(message) {
        this.show(message, 'info');
    }

    warning(message) {
        this.show(message, 'warning');
    }
}

// ============================================
// Error Handler Wrapper
// ============================================

function handleError(error, context = 'Operation') {
    console.error(`${context} Error:`, error);
    
    const errorMessage = error instanceof Error 
        ? error.message 
        : 'An unexpected error occurred. Please try again.';
    
    toastManager.error(`${context}: ${errorMessage}`);
    
    return null;
}

// ============================================
// Input/Output Management
// ============================================

class IOManager {
    constructor() {
        this.outputElement = document.getElementById('outputContent');
        this.setupButtons();
    }

    setupButtons() {
        const processBtn = document.getElementById('processBtn');
        const clearBtn = document.getElementById('clearBtn');
        const exampleBtn = document.getElementById('exampleBtn');
        const exportBtn = document.getElementById('exportBtn');
        const copyBtn = document.getElementById('copyBtn');

        if (processBtn) {
            processBtn.addEventListener('click', () => this.process());
        }

        if (clearBtn) {
            clearBtn.addEventListener('click', () => this.clear());
        }

        if (exampleBtn) {
            exampleBtn.addEventListener('click', () => this.loadExample());
        }

        if (exportBtn) {
            exportBtn.addEventListener('click', () => this.exportResults());
        }

        if (copyBtn) {
            copyBtn.addEventListener('click', () => this.copyToClipboard());
        }
    }

    getInputs() {
        try {
            // This function should be customized based on {{INPUT_FIELDS}}
            // Example implementation:
            const inputs = {};
            const inputElements = document.querySelectorAll('.input-field input, .input-field textarea, .input-field select');
            
            inputElements.forEach(input => {
                const name = input.id || input.name || input.getAttribute('data-name');
                if (name) {
                    inputs[name] = input.value;
                }
            });

            return inputs;
        } catch (error) {
            handleError(error, 'Getting inputs');
            return {};
        }
    }

    validateInputs(inputs) {
        // Customize validation based on your tool's requirements
        // Example:
        // if (!inputs.text || inputs.text.trim() === '') {
        //     throw new Error('Please provide input text');
        // }
        return true;
    }

    process() {
        try {
            const inputs = this.getInputs();
            
            if (!this.validateInputs(inputs)) {
                return;
            }

            // Show loading state
            this.showLoading();

            // Process with custom logic
            // Replace this with your {{LOGIC_CODE}}
            const result = this.executeLogic(inputs);

            // Display result
            this.displayResult(result);

            toastManager.success('Processing completed successfully!');

        } catch (error) {
            handleError(error, 'Processing');
            this.displayError('Failed to process. Please check your inputs and try again.');
        }
    }

    executeLogic(inputs) {
        // ============================================
        // PLACEHOLDER: {{LOGIC_CODE}}
        // Replace this function with your tool's logic
        // ============================================
        
        // Example implementation:
        return {
            result: 'This is a placeholder result. Replace executeLogic() with your tool\'s logic.',
            inputs: inputs,
            timestamp: new Date().toISOString()
        };
    }

    displayResult(result) {
        if (!this.outputElement) return;

        try {
            // Format result for display
            const formatted = this.formatResult(result);
            
            // Clear placeholder
            this.outputElement.innerHTML = '';
            
            // Create result element
            const resultElement = document.createElement('div');
            resultElement.className = 'result-content';
            
            if (typeof formatted === 'string') {
                resultElement.innerHTML = formatted;
            } else {
                resultElement.textContent = JSON.stringify(formatted, null, 2);
            }
            
            this.outputElement.appendChild(resultElement);
            
            // Store result for export
            this.lastResult = result;

        } catch (error) {
            handleError(error, 'Displaying result');
        }
    }

    formatResult(result) {
        // Customize formatting based on your tool's output
        if (typeof result === 'string') {
            return result;
        } else if (typeof result === 'object') {
            return JSON.stringify(result, null, 2);
        }
        return String(result);
    }

    displayError(message) {
        if (!this.outputElement) return;
        
        this.outputElement.innerHTML = `
            <div class="error-message" style="color: var(--error-color); padding: 1rem;">
                <strong>Error:</strong> ${message}
            </div>
        `;
    }

    showLoading() {
        if (!this.outputElement) return;
        
        this.outputElement.innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <div class="loading"></div>
                <p style="margin-top: 1rem; color: var(--text-secondary);">Processing...</p>
            </div>
        `;
    }

    clear() {
        try {
            // Clear all inputs
            const inputElements = document.querySelectorAll('.input-field input, .input-field textarea, .input-field select');
            inputElements.forEach(input => {
                input.value = '';
            });

            // Clear output
            if (this.outputElement) {
                this.outputElement.innerHTML = '<p class="placeholder-text">Your results will appear here...</p>';
            }

            this.lastResult = null;
            toastManager.info('All fields cleared');

        } catch (error) {
            handleError(error, 'Clearing');
        }
    }

    loadExample() {
        try {
            // Load example data
            // Customize based on {{EXAMPLE}} placeholder
            const exampleData = CONFIG.example;
            
            // Parse and populate inputs
            // This should be customized based on your input structure
            // Example:
            // const exampleInput = document.getElementById('inputField');
            // if (exampleInput) {
            //     exampleInput.value = exampleData;
            // }

            toastManager.info('Example loaded. Click "Process" to see the result.');

        } catch (error) {
            handleError(error, 'Loading example');
        }
    }

    async copyToClipboard() {
        try {
            if (!this.lastResult && !this.outputElement) {
                toastManager.warning('No results to copy');
                return;
            }

            const textToCopy = this.outputElement?.textContent || 
                             this.formatResult(this.lastResult) || 
                             'No content available';

            await navigator.clipboard.writeText(textToCopy);
            toastManager.success('Copied to clipboard!');

        } catch (error) {
            handleError(error, 'Copying to clipboard');
            // Fallback for older browsers
            this.fallbackCopy(textToCopy);
        }
    }

    fallbackCopy(text) {
        try {
            const textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.position = 'fixed';
            textArea.style.opacity = '0';
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            toastManager.success('Copied to clipboard!');
        } catch (error) {
            handleError(error, 'Fallback copy');
        }
    }

    exportResults() {
        try {
            if (!this.lastResult && !this.outputElement) {
                toastManager.warning('No results to export');
                return;
            }

            const data = this.lastResult || {
                output: this.outputElement.textContent,
                tool: CONFIG.toolTitle,
                timestamp: new Date().toISOString()
            };

            // Create export data
            const exportData = {
                tool: CONFIG.toolTitle,
                description: CONFIG.toolDescription,
                category: CONFIG.category,
                timestamp: new Date().toISOString(),
                data: data
            };

            // Convert to JSON
            const json = JSON.stringify(exportData, null, 2);
            
            // Create blob and download
            const blob = new Blob([json], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${CONFIG.toolTitle.replace(/\s+/g, '_')}_${Date.now()}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            toastManager.success('Results exported successfully!');

        } catch (error) {
            handleError(error, 'Exporting results');
        }
    }
}

// ============================================
// JSON-LD Schema Generator
// ============================================

class SchemaGenerator {
    constructor() {
        this.updateSchema();
    }

    updateSchema() {
        try {
            const schemaScript = document.getElementById('json-ld-schema');
            if (!schemaScript) return;

            const schema = {
                "@context": "https://schema.org",
                "@type": "WebApplication",
                "name": CONFIG.toolTitle,
                "description": CONFIG.toolDescription,
                "url": window.location.href,
                "applicationCategory": CONFIG.category,
                "operatingSystem": "Any",
                "offers": {
                    "@type": "Offer",
                    "price": "0",
                    "priceCurrency": "USD"
                },
                "aggregateRating": {
                    "@type": "AggregateRating",
                    "ratingValue": "5",
                    "ratingCount": "1"
                }
            };

            schemaScript.textContent = JSON.stringify(schema, null, 2);

        } catch (error) {
            handleError(error, 'Updating schema');
        }
    }
}

// ============================================
// Keyboard Shortcuts
// ============================================

function setupKeyboardShortcuts(ioManager) {
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + Enter to process
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            ioManager.process();
        }

        // Ctrl/Cmd + E to export
        if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
            e.preventDefault();
            ioManager.exportResults();
        }

        // Ctrl/Cmd + C (when output is focused) to copy
        if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
            const activeElement = document.activeElement;
            if (activeElement && activeElement.id === 'outputContent') {
                e.preventDefault();
                ioManager.copyToClipboard();
            }
        }
    });
}

// ============================================
// Initialization
// ============================================

let themeManager;
let toastManager;
let ioManager;
let schemaGenerator;

document.addEventListener('DOMContentLoaded', () => {
    try {
        // Initialize managers
        themeManager = new ThemeManager();
        toastManager = new ToastManager();
        ioManager = new IOManager();
        schemaGenerator = new SchemaGenerator();

        // Setup keyboard shortcuts
        setupKeyboardShortcuts(ioManager);

        // Show welcome message
        console.log(`${CONFIG.toolTitle} initialized successfully`);

    } catch (error) {
        console.error('Initialization error:', error);
        if (typeof toastManager !== 'undefined') {
            toastManager.error('Failed to initialize application');
        }
    }
});

// ============================================
// Utility Functions
// ============================================

// Export utility functions for use in custom logic
window.ToolUtils = {
    formatDate: (date) => new Date(date).toLocaleString(),
    formatNumber: (num, decimals = 2) => Number(num).toFixed(decimals),
    debounce: (func, wait) => {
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
    throttle: (func, limit) => {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
};

