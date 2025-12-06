// Animated Counter
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            clearInterval(timer);
            current = target;
        }
        element.textContent = Math.floor(current).toLocaleString('fa-IR');
    }, 16);
}

// Start counters when in view
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(document.getElementById('projectsCount'), 150);
            animateCounter(document.getElementById('volunteersCount'), 85);
            animateCounter(document.getElementById('solutionsCount'), 320);
            
            // Success rate counter
            const successElement = document.getElementById('successRate');
            let rate = 95;
            let current = 0;
            const interval = setInterval(() => {
                if (current >= rate) {
                    clearInterval(interval);
                } else {
                    current++;
                    successElement.textContent = current + '٪';
                }
            }, 20);
            
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

observer.observe(document.querySelector('.hero-stats'));

// Update Persian Time
function updateHomeTime() {
    const now = new Date();
    
    // Time
    const timeElement = document.getElementById('currentTime');
    if (timeElement) {
        const time = now.toLocaleTimeString('fa-IR', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        });
        timeElement.textContent = time;
    }
    
    // Date
    const dateElement = document.getElementById('currentDate');
    if (dateElement) {
        const date = now.toLocaleDateString('fa-IR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'long'
        });
        dateElement.textContent = date;
    }
}

// Update time every second
updateHomeTime();
setInterval(updateHomeTime, 1000);

// Add hover effects to feature cards
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Typewriter effect for hero title (optional)
const heroTitle = document.querySelector('.hero-title');
const originalText = heroTitle.textContent;
let charIndex = 0;

function typeWriter() {
    if (charIndex < originalText.length) {
        heroTitle.textContent = originalText.substring(0, charIndex + 1);
        charIndex++;
        setTimeout(typeWriter, 50);
    }
}

// Start typing effect after page load
setTimeout(typeWriter, 1000);
