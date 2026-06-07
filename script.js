// ===================================
// TNCEC WEBSITE - JAVASCRIPT
// ===================================

// ===================================
// SMOOTH SCROLL & NAVBAR HIGHLIGHTING
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    document.querySelector('.navbar-toggler').click();
                }
            }
        });
    });

    // Update active nav link on scroll
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const sections = document.querySelectorAll('section[id]');

    function updateActiveLink() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 200;
            if (scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);
});

// ===================================
// NAVBAR SCROLL EFFECT
// ===================================

const navbar = document.querySelector('.navbar-transparent');

window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===================================
// BACK TO TOP BUTTON
// ===================================

const backToTopBtn = document.getElementById('backToTopBtn');

window.addEventListener('scroll', function() {
    if (window.scrollY > 500) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===================================
// FADE IN ANIMATIONS ON SCROLL
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all glass cards and other elements
document.querySelectorAll('.glass-card, .benefit-card, .focus-card, .mission-card, .future-item, .email-display').forEach(el => {
    el.style.opacity = '0';
    el.style.animation = 'fadeInUp 0.6s ease-out forwards';
    observer.observe(el);
});

// ===================================
// RIPPLE EFFECT ON BUTTONS
// ===================================

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple CSS
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }

    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }

    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===================================
// LAZY LOAD IMAGES (when added)
// ===================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===================================
// PARALLAX SCROLL EFFECT
// ===================================

window.addEventListener('scroll', function() {
    const hero = document.querySelector('.hero-background');
    if (hero) {
        const scrollPosition = window.pageYOffset;
        hero.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    }
});

// ===================================
// FORM HANDLING (if forms are added)
// ===================================

const handleFormSubmit = function(form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Add your form submission logic here
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';

        // Simulate submission
        setTimeout(() => {
            submitBtn.textContent = 'Success!';
            submitBtn.style.background = 'var(--color-accent)';
            
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                form.reset();
            }, 2000);
        }, 1000);
    });
};

// Apply to all forms if they exist
document.querySelectorAll('form').forEach(form => {
    handleFormSubmit(form);
});

// ===================================
// KEYBOARD NAVIGATION
// ===================================

document.addEventListener('keydown', function(e) {
    // Close mobile menu on Escape
    if (e.key === 'Escape') {
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            document.querySelector('.navbar-toggler').click();
        }
    }

    // Back to top on Home key
    if (e.key === 'Home') {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // Scroll to end on End key
    if (e.key === 'End') {
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth'
        });
    }
});

// ===================================
// PRINT STYLES
// ===================================

if (window.matchMedia) {
    const printMediaQuery = window.matchMedia('print');
    
    printMediaQuery.addListener(function(mq) {
        if (mq.matches) {
            // Hide non-essential elements when printing
            document.querySelector('.navbar').style.display = 'none';
            document.getElementById('backToTopBtn').style.display = 'none';
        }
    });
}

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================

// Debounce function for scroll events
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Throttle function for frequent events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===================================
// THEME PERSISTENCE (if dark/light mode added)
// ===================================

function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// ===================================
// CONSOLE WELCOME MESSAGE
// ===================================

console.log(
    `%c
    ╔════════════════════════════════════════════╗
    ║                                            ║
    ║   Tamil Nadu Chemical Engineers Community  ║
    ║                                            ║
    ║         Learn. Link. Lead.                 ║
    ║                                            ║
    ╚════════════════════════════════════════════╝
    `,
    'color: #00D4FF; font-family: monospace; font-weight: bold;'
);

console.log(
    '%cWelcome to TNCEC! 🚀\n%cBuilt with HTML5, CSS3, JavaScript, Bootstrap 5, and Font Awesome.',
    'color: #00D4FF; font-size: 16px; font-weight: bold;',
    'color: #94A3B8; font-size: 12px;'
);

// ===================================
// UTILITY: GET SECTION BY NAME
// ===================================

function navigateToSection(sectionName) {
    const section = document.getElementById(sectionName);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    } else {
        console.warn(`Section "${sectionName}" not found`);
    }
}

// Export for external use
window.TNCEC = {
    navigateToSection,
    toggleTheme,
    debounce,
    throttle
};

// ===================================
// ANALYTICS PLACEHOLDER
// ===================================

// Add your analytics code here
// Example: Google Analytics, Mixpanel, etc.

// ===================================
// SERVICE WORKER REGISTRATION (for PWA)
// ===================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('sw.js')
        //     .then(reg => console.log('SW registered'))
        //     .catch(err => console.log('SW registration failed'));
    });
}