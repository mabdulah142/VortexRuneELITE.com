// === PREMIUM TOAST NOTIFICATION SYSTEM ===

// Create toast container if it doesn't exist
function initToastContainer() {
    if (!document.getElementById('toast-container')) {
        const container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
}

// Show toast notification
function showToast(message, type = 'success', title = '', duration = 5000) {
    initToastContainer();

    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    // Icons for different types
    const icons = {
        success: 'ri-checkbox-circle-fill',
        error: 'ri-error-warning-fill',
        info: 'ri-information-fill',
        warning: 'ri-alert-fill'
    };

    // Default titles
    const titles = {
        success: title || 'Success!',
        error: title || 'Error',
        info: title || 'Info',
        warning: title || 'Warning'
    };

    toast.innerHTML = `
        <div class="toast-icon">
            <i class="${icons[type] || icons.success}"></i>
        </div>
        <div class="toast-content">
            <div class="toast-title">${titles[type]}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close">
            <i class="ri-close-line"></i>
        </button>
        <div class="toast-progress"></div>
    `;

    container.appendChild(toast);

    // Close button functionality
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => {
        removeToast(toast);
    });

    // Auto remove after duration
    if (duration > 0) {
        setTimeout(() => {
            removeToast(toast);
        }, duration);
    }

    // Play sound effect (optional - requires sound file)
    // new Audio('notification.mp3').play().catch(() => {});
}

// Remove toast with animation
function removeToast(toast) {
    toast.classList.add('removing');
    setTimeout(() => {
        if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
    }, 300);
}

// Convenience functions
function successToast(message, title = '') {
    showToast(message, 'success', title);
}

function errorToast(message, title = '') {
    showToast(message, 'error', title);
}

function infoToast(message, title = '') {
    showToast(message, 'info', title);
}

function warningToast(message, title = '') {
    showToast(message, 'warning', title);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initToastContainer);
