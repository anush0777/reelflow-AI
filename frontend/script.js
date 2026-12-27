// Common helper functions for ReelFlow AI Dashboard

// Show toast notifications
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelectorAll('.notification-toast');
    existing.forEach(n => n.remove());

    const notif = document.createElement('div');
    notif.className = `notification-toast alert alert-${type}`;
    notif.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 12px 20px;
        border-radius: var(--radius);
        box-shadow: var(--shadow-lg);
        animation: fadeInUp 0.3s ease;
        font-size: 0.875rem;
        font-weight: 500;
        max-width: 400px;
    `;

    const iconMap = {
        success: '✓',
        error: '✕',
        warning: '⚠',
        info: 'ℹ'
    };

    notif.innerHTML = `
        <span style="font-weight: bold; font-size: 1rem;">${iconMap[type] || 'ℹ'}</span>
        <span>${message}</span>
    `;

    document.body.appendChild(notif);

    setTimeout(() => {
        notif.style.transition = 'all 0.3s ease';
        notif.style.opacity = '0';
        notif.style.transform = 'translateY(10px)';
        setTimeout(() => notif.remove(), 300);
    }, 4000);
}

// Add smooth transitions on page loads
document.addEventListener('DOMContentLoaded', () => {
    // Add page transition class
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.25s ease-in-out';
    requestAnimationFrame(() => {
        document.body.style.opacity = '1';
    });
});
