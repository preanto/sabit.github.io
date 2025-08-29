/**
 * JavaScript for Sabit Ahamed Preanto's Academic Website
 * This file handles all interactive functionality including navigation,
 * animations, and form handling.
 */

// ===== DOM ELEMENTS =====
const navbar = document.getElementById('navbar');
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contact-form');

// ===== MOBILE MENU FUNCTIONALITY =====
/**
 * Toggle mobile navigation menu
 * Shows/hides the mobile menu and animates the hamburger icon
 */
function toggleMobileMenu() {
    mobileMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Update aria-expanded for accessibility
    const isActive = navMenu.classList.contains('active');
    mobileMenu.setAttribute('aria-expanded', isActive.toString());
}

// Add event listener for mobile menu toggle
if (mobileMenu) {
    mobileMenu.addEventListener('click', toggleMobileMenu);
}

// ===== SMOOTH SCROLLING NAVIGATION =====
/**
 * Handle smooth scrolling when navigation links are clicked
 * Automatically closes mobile menu after clicking
 */
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Get the target section ID from href
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            // Calculate offset to account for fixed navbar
            const navbarHeight = navbar ? navbar.offsetHeight : 70;
            const targetPosition = targetSection.offsetTop - navbarHeight - 10;
            
            // Smooth scroll to target
            window.scrollTo({
                top: Math.max(0, targetPosition),
                behavior: 'smooth'
            });
            
            // Update active link immediately
            updateActiveNavLink(targetId.substring(1));
        }
        
        // Close mobile menu if open
        if (navMenu && navMenu.classList.contains('active')) {
            toggleMobileMenu();
        }
    });
});

// ===== NAVBAR SCROLL EFFECTS =====
/**
 * Add/remove navbar shadow and transparency based on scroll position
 * Highlights active section in navigation
 */
function handleNavbarScroll() {
    const scrollY = window.scrollY;
    
    // Add shadow when scrolling
    if (navbar) {
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
            navbar.style.boxShadow = 'var(--shadow-lg)';
        } else {
            navbar.classList.remove('scrolled');
            navbar.style.boxShadow = 'var(--shadow-sm)';
        }
    }
    
    // Update active navigation link based on scroll position
    updateActiveNavLink();
}

// ===== ACTIVE NAVIGATION LINK HIGHLIGHTING =====
/**
 * Highlight the navigation link corresponding to the current section in view
 */
function updateActiveNavLink(forcedSection = null) {
    let currentSection = forcedSection;
    
    if (!currentSection) {
        const sections = document.querySelectorAll('section[id]');
        const navbarHeight = navbar ? navbar.offsetHeight : 70;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - navbarHeight - 50;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
    }
    
    // Remove active class from all links
    navLinks.forEach(link => {
        link.classList.remove('active');
        
        // Add active class to current section link
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// ===== SCROLL ANIMATIONS =====
/**
 * Intersection Observer for fade-in animations
 * Elements with 'fade-in' class will animate when they come into view
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

/**
 * Initialize scroll animations
 * Add fade-in class to elements that should animate on scroll
 */
function initScrollAnimations() {
    // Select elements to animate
    const animateElements = [
        '.card',
        '.hero-content',
        '.about-content',
        '.section-title'
    ];
    
    animateElements.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((element, index) => {
            element.classList.add('fade-in');
            element.style.animationDelay = `${index * 0.1}s`;
            observer.observe(element);
        });
    });
}

// ===== CONTACT FORM HANDLING =====
/**
 * Handle contact form submission
 * Validates form and provides user feedback
 */
function handleContactForm(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const subject = formData.get('subject').trim();
    const message = formData.get('message').trim();
    
    // Basic validation
    if (!name || !email || !subject || !message) {
        showFormMessage('Please fill in all fields.', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showFormMessage('Please enter a valid email address.', 'error');
        return;
    }
    
    // Show loading state
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Opening Email Client...';
    submitButton.disabled = true;
    submitButton.classList.add('loading');
    
    // Create comprehensive mailto link
    const emailSubject = `Website Contact: ${subject}`;
    const emailBody = `Hello Sabit,

I am contacting you through your academic website.

Name: ${name}
Email: ${email}

Message:
${message}

Best regards,
${name}`;
    
    const mailtoLink = `mailto:preanto15-5059@diu.edu.bd?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    
    // Simulate processing time then open email client
    setTimeout(() => {
        try {
            // Open email client
            window.location.href = mailtoLink;
            
            // Reset form and button
            contactForm.reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            submitButton.classList.remove('loading');
            
            showFormMessage('Email client opened! Please send your message from there.', 'success');
        } catch (error) {
            console.error('Error opening email client:', error);
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            submitButton.classList.remove('loading');
            
            showFormMessage('Please email directly: preanto15-5059@diu.edu.bd', 'info');
        }
    }, 1000);
}

/**
 * Show form submission message
 * @param {string} message - Message to display
 * @param {string} type - Message type ('success', 'error', or 'info')
 */
function showFormMessage(message, type) {
    // Remove existing message
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageElement = document.createElement('div');
    messageElement.className = `form-message status status--${type === 'error' ? 'error' : (type === 'info' ? 'info' : 'success')}`;
    messageElement.textContent = message;
    messageElement.style.cssText = `
        margin-top: var(--space-16);
        padding: var(--space-12);
        border-radius: var(--radius-base);
        font-weight: var(--font-weight-medium);
    `;
    
    // Insert message after form
    contactForm.appendChild(messageElement);
    
    // Auto-remove message after 7 seconds
    setTimeout(() => {
        if (messageElement.parentNode) {
            messageElement.remove();
        }
    }, 7000);
}

// Add event listener for contact form
if (contactForm) {
    contactForm.addEventListener('submit', handleContactForm);
}

// ===== SCROLL TO TOP FUNCTIONALITY =====
/**
 * Create and handle scroll to top button
 */
function createScrollToTopButton() {
    const scrollButton = document.createElement('button');
    scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollButton.className = 'scroll-to-top';
    scrollButton.setAttribute('aria-label', 'Scroll to top');
    
    // Add styles
    scrollButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--color-primary);
        color: var(--color-btn-primary-text);
        border: none;
        cursor: pointer;
        font-size: var(--font-size-lg);
        box-shadow: var(--shadow-lg);
        transition: all var(--duration-normal) var(--ease-standard);
        opacity: 0;
        visibility: hidden;
        transform: translateY(20px);
        z-index: 1000;
    `;
    
    // Add hover effects
    scrollButton.addEventListener('mouseenter', () => {
        scrollButton.style.background = 'var(--color-primary-hover)';
        scrollButton.style.transform = 'translateY(-2px) scale(1.05)';
    });
    
    scrollButton.addEventListener('mouseleave', () => {
        scrollButton.style.background = 'var(--color-primary)';
        scrollButton.style.transform = window.scrollY > 300 ? 'translateY(0) scale(1)' : 'translateY(20px) scale(1)';
    });
    
    // Add click handler
    scrollButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Show/hide based on scroll position
    function toggleScrollButton() {
        if (window.scrollY > 300) {
            scrollButton.style.opacity = '1';
            scrollButton.style.visibility = 'visible';
            scrollButton.style.transform = 'translateY(0) scale(1)';
        } else {
            scrollButton.style.opacity = '0';
            scrollButton.style.visibility = 'hidden';
            scrollButton.style.transform = 'translateY(20px) scale(1)';
        }
    }
    
    // Add to page
    document.body.appendChild(scrollButton);
    
    // Add scroll listener
    window.addEventListener('scroll', toggleScrollButton);
}

// ===== TYPING EFFECT FOR HERO SECTION =====
/**
 * Add typing effect to hero tagline (optional enhancement)
 */
function initTypingEffect() {
    const tagline = document.querySelector('.hero-tagline');
    if (!tagline) return;
    
    const originalText = tagline.textContent;
    const typingSpeed = 50;
    let charIndex = 0;
    
    // Clear original text
    tagline.textContent = '';
    tagline.style.borderRight = '2px solid var(--color-primary)';
    
    // Add blinking cursor animation
    if (!document.getElementById('typing-styles')) {
        const style = document.createElement('style');
        style.id = 'typing-styles';
        style.textContent = `
            @keyframes blink {
                0%, 50% { border-right-color: var(--color-primary); }
                51%, 100% { border-right-color: transparent; }
            }
            .typing { animation: blink 1s infinite; }
        `;
        document.head.appendChild(style);
    }
    
    tagline.classList.add('typing');
    
    function typeText() {
        if (charIndex < originalText.length) {
            tagline.textContent += originalText.charAt(charIndex);
            charIndex++;
            setTimeout(typeText, typingSpeed);
        } else {
            // Remove cursor after typing is complete
            setTimeout(() => {
                tagline.style.borderRight = 'none';
                tagline.classList.remove('typing');
            }, 1000);
        }
    }
    
    // Start typing effect after page loads
    setTimeout(typeText, 1500);
}

// ===== KEYBOARD NAVIGATION =====
/**
 * Enhance keyboard navigation accessibility
 */
function initKeyboardNavigation() {
    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#about';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: var(--color-primary);
        color: var(--color-btn-primary-text);
        padding: 8px;
        text-decoration: none;
        border-radius: 4px;
        z-index: 1001;
        transition: top 0.3s;
    `;
    
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '6px';
    });
    
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // ESC key to close mobile menu
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
            toggleMobileMenu();
        }
    });
}

// ===== ACCESSIBILITY ENHANCEMENTS =====
/**
 * Add focus indicators and ARIA labels where needed
 */
function enhanceAccessibility() {
    // Add aria-labels to social links
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        const icon = link.querySelector('i');
        if (icon) {
            if (icon.classList.contains('fa-envelope')) {
                link.setAttribute('aria-label', 'Send email');
            } else if (icon.classList.contains('fa-github')) {
                link.setAttribute('aria-label', 'Visit GitHub profile');
            } else if (icon.classList.contains('fa-linkedin')) {
                link.setAttribute('aria-label', 'Visit LinkedIn profile');
            } else if (icon.classList.contains('fa-graduation-cap')) {
                link.setAttribute('aria-label', 'Visit Google Scholar profile');
            }
        }
    });
    
    // Add role and aria-label to navigation
    if (navMenu) {
        navMenu.setAttribute('role', 'navigation');
        navMenu.setAttribute('aria-label', 'Main navigation');
    }
    
    // Add aria-expanded to mobile menu toggle
    if (mobileMenu) {
        mobileMenu.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-label', 'Toggle navigation menu');
    }
}

// ===== INITIALIZATION =====
/**
 * Initialize all functionality when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('Sabit Ahamed Preanto\'s website loaded successfully!');
    
    // Initialize all features
    initScrollAnimations();
    createScrollToTopButton();
    initTypingEffect();
    initKeyboardNavigation();
    enhanceAccessibility();
    
    // Set initial active nav link
    updateActiveNavLink();
    
    // Ensure mobile menu works on page load
    if (mobileMenu && navMenu) {
        mobileMenu.setAttribute('aria-expanded', 'false');
    }
});

// ===== SCROLL EVENT LISTENERS =====
let ticking = false;

/**
 * Throttle scroll events for better performance
 */
function handleScroll() {
    if (!ticking) {
        requestAnimationFrame(() => {
            handleNavbarScroll();
            ticking = false;
        });
        ticking = true;
    }
}

// Add scroll event listener
window.addEventListener('scroll', handleScroll);

// ===== RESIZE EVENT LISTENERS =====
/**
 * Handle window resize events
 */
window.addEventListener('resize', () => {
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768 && navMenu && navMenu.classList.contains('active')) {
        toggleMobileMenu();
    }
});

// ===== ERROR HANDLING =====
/**
 * Global error handler for better user experience
 */
window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
});

// ===== UTILITY FUNCTIONS =====
/**
 * Debounce function for performance optimization
 */
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func(...args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func(...args);
    };
}

/**
 * Throttle function for performance optimization
 */
function throttle(func, limit) {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}