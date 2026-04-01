// ==================== PAGE NAVIGATION ==================== //
function navigateTo(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Update active nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageId) {
            link.classList.add('active');
        }
    });
}

// ==================== PAGE INITIALIZATION ==================== //
document.addEventListener('DOMContentLoaded', () => {
    // Set up navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.dataset.page;
            navigateTo(pageId);
        });
    });

    // Set home as default active page
    navigateTo('home');

    // Form submission handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }

    // Add scroll animations
    addScrollAnimations();

    // Add parallax effect to anime character
    addParallaxEffect();
});

// ==================== FORM HANDLING ==================== //
function handleFormSubmit(e) {
    // Don't prevent default - let Formspree handle it
    // But we'll add client-side validation first
    
    const form = e.target;
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const message = form.querySelector('textarea').value;

    // Validate form
    if (!name || !email || !message) {
        e.preventDefault();
        showNotification('Please fill in all fields!', 'error');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        e.preventDefault();
        showNotification('Please enter a valid email address!', 'error');
        return;
    }

    // Show loading message
    showNotification('Sending your message...', 'info');
    
    // Allow form to submit to Formspree (default behavior)
    // Formspree will handle the actual submission
}

// ==================== NOTIFICATION SYSTEM ==================== //
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1.5rem;
        background: ${type === 'success' ? 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)' : 
                     type === 'error' ? 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)' : 
                     'linear-gradient(135deg, #3498db 0%, #2980b9 100%)'};
        color: white;
        border-radius: 10px;
        font-weight: 600;
        z-index: 10000;
        animation: slideInNotification 0.4s ease;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    // Auto remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutNotification 0.4s ease';
        setTimeout(() => notification.remove(), 400);
    }, 4000);
}

// ==================== SCROLL ANIMATIONS ==================== //
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all skill cards and other animated elements
    document.querySelectorAll('.skill-card, .project-card, .contact-card, .education-card').forEach(el => {
        observer.observe(el);
    });
}

// ==================== PARALLAX EFFECT ==================== //
function addParallaxEffect() {
    const character = document.querySelector('.anime-girl');
    if (!character) return;

    document.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth / 2 - e.clientX) / 50;
        const y = (window.innerHeight / 2 - e.clientY) / 50;
        character.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
    });

    // Reset on mouse leave
    document.addEventListener('mouseleave', () => {
        character.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
}

// ==================== ANIMATIONS FOR NOTIFICATIONS ==================== //
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInNotification {
        from {
            opacity: 0;
            transform: translateX(400px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutNotification {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(400px);
        }
    }
`;
document.head.appendChild(style);