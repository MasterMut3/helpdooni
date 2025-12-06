// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
}

// Live Persian Date in Footer
function updatePersianDate() {
    const now = new Date();
    const jalaliDate = new Intl.DateTimeFormat('fa-IR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    }).format(now);
    
    const dateElement = document.getElementById('liveDate');
    if (dateElement) {
        dateElement.textContent = jalaliDate;
    }
}

// Update date immediately and every second
updatePersianDate();
setInterval(updatePersianDate, 1000);

// Add fade-in animation to elements
document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.card, .footer-col, .nav-link');
    elements.forEach(el => {
        el.classList.add('fade-in');
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading state to buttons
document.querySelectorAll('.btn-primary, .btn-success').forEach(btn => {
    btn.addEventListener('click', function() {
        const originalText = this.textContent;
        this.textContent = 'لطفا صبر کنید...';
        this.disabled = true;
        
        // Reset after 2 seconds (for demo)
        setTimeout(() => {
            this.textContent = originalText;
            this.disabled = false;
        }, 2000);
    });
});
