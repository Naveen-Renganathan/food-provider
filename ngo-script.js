// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin);

// Loading and initialization
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    setupEventListeners();
    initializeCounters();
    initializeParallax();
    setupFormHandlers();
    setupFileUploads();
});

// Navigation scroll effect
let lastScrollY = 0;
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Hide/show navbar on scroll
    if (currentScrollY > lastScrollY && currentScrollY > 200) {
        gsap.to(navbar, {duration: 0.3, y: -100});
    } else {
        gsap.to(navbar, {duration: 0.3, y: 0});
    }
    
    lastScrollY = currentScrollY;
});

// GSAP Animations
function initializeAnimations() {
    // Hero animations
    gsap.timeline({delay: 0.5})
        .from('.hero-badge', {duration: 0.8, opacity: 0, y: 30, ease: 'power2.out'})
        .from('.hero-title .title-line', {duration: 1, opacity: 0, y: 50, stagger: 0.2, ease: 'power2.out'}, '-=0.3')
        .from('.title-highlight', {duration: 1.2, opacity: 0, scale: 0.8, ease: 'back.out(1.7)'}, '-=0.5')
        .from('.hero-subtitle', {duration: 0.8, opacity: 0, y: 30, ease: 'power2.out'}, '-=0.3')
        .from('.stat-card', {duration: 0.6, opacity: 0, y: 40, stagger: 0.1, ease: 'power2.out'}, '-=0.2')
        .from('.hero-buttons .btn-primary', {duration: 0.8, opacity: 0, scale: 0.8, ease: 'back.out(1.7)'}, '-=0.3')
        .from('.hero-buttons .btn-secondary', {duration: 0.8, opacity: 0, scale: 0.8, ease: 'back.out(1.7)'}, '-=0.6');

    // Hero visual animations
    gsap.from('.impact-circle', {duration: 1.5, scale: 0, rotation: 180, ease: 'back.out(1.7)', delay: 1});
    gsap.from('.feature-card', {duration: 0.8, opacity: 0, y: 50, stagger: 0.2, ease: 'power2.out', delay: 1.5});

    // Scroll-triggered animations
    gsap.utils.toArray('.service-card').forEach((card, i) => {
        gsap.from(card, {
            duration: 0.8,
            opacity: 0,
            y: 50,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            }
        });
    });

    // Impact section animations
    gsap.from('.impact-text', {
        duration: 1,
        opacity: 0,
        x: -50,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.impact-text',
            start: 'top 70%',
        }
    });

    gsap.from('.impact-visual', {
        duration: 1,
        opacity: 0,
        x: 50,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.impact-visual',
            start: 'top 70%',
        }
    });

    // Registration form animations
    gsap.from('.registration-info', {
        duration: 1,
        opacity: 0,
        x: -50,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.registration-info',
            start: 'top 70%',
        }
    });

    gsap.from('.registration-form', {
        duration: 1,
        opacity: 0,
        x: 50,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.registration-form',
            start: 'top 70%',
        }
    });

    // Stagger form sections
    gsap.from('.form-section', {
        duration: 0.6,
        opacity: 0,
        y: 30,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.ngo-form',
            start: 'top 60%',
        }
    });
}

// Parallax effects
function initializeParallax() {
    // Floating elements parallax
    gsap.utils.toArray('.floating-elements > div').forEach(element => {
        gsap.to(element, {
            y: -50,
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });
    });

    // Impact background parallax
    gsap.to('.impact-bg', {
        yPercent: -50,
        ease: 'none',
        scrollTrigger: {
            trigger: '.impact',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
        }
    });
}

// Counter animation
function initializeCounters() {
    const counters = document.querySelectorAll('[data-count]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        
        gsap.to(counter, {
            innerText: target,
            duration: 2,
            ease: 'power2.out',
            snap: { innerText: 1 },
            scrollTrigger: {
                trigger: counter,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });
    });
}

// Event listeners setup
function setupEventListeners() {
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });

    // Button hover effects
    setupButtonEffects();
    
    // Mobile menu
    setupMobileMenu();
    
    // Modal handlers
    setupModalHandlers();
}

// Smooth scroll function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const navbar = document.querySelector('.navbar');
        const navbarHeight = navbar.offsetHeight;
        
        gsap.to(window, {
            duration: 1,
            scrollTo: {
                y: section.offsetTop - navbarHeight,
                autoKill: false
            },
            ease: 'power2.out'
        });
    }
}

// Button effects
function setupButtonEffects() {
    // Primary button ripple effect
    document.querySelectorAll('.btn-primary').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = this.querySelector('.btn-ripple');
            if (ripple) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                gsap.set(ripple, { x: x, y: y, scale: 0 });
                gsap.to(ripple, { scale: 4, opacity: 0, duration: 0.6, ease: 'power2.out' });
            }
        });
    });

    // Hover animations for service cards
    document.querySelectorAll('.service-card').forEach(card => {
        const icon = card.querySelector('.service-icon');
        
        card.addEventListener('mouseenter', () => {
            gsap.to(icon, { scale: 1.1, rotation: 5, duration: 0.3, ease: 'power2.out' });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(icon, { scale: 1, rotation: 0, duration: 0.3, ease: 'power2.out' });
        });
    });

    // Impact card hover effects
    document.querySelectorAll('.impact-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, { scale: 1.05, duration: 0.3, ease: 'power2.out' });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, { scale: 1, duration: 0.3, ease: 'power2.out' });
        });
    });
}

// Mobile menu
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            
            if (!document.querySelector('.mobile-menu')) {
                createMobileMenu();
            }
            
            const mobileMenu = document.querySelector('.mobile-menu');
            mobileMenu.classList.toggle('active');
        });
    }
}

function createMobileMenu() {
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu';
    mobileMenu.innerHTML = `
        <div class="mobile-menu-content">
            <ul class="mobile-nav-links">
                <li><a href="#home" onclick="closeMobileMenu()">Home</a></li>
                <li><a href="#services" onclick="closeMobileMenu()">Services</a></li>
                <li><a href="#impact" onclick="closeMobileMenu()">Impact</a></li>
                <li><a href="#registration" onclick="closeMobileMenu()">Join Us</a></li>
            </ul>
            <div class="mobile-auth-buttons">
                <button class="btn-login" onclick="openLoginModal(); closeMobileMenu();">
                    <i class="fas fa-sign-in-alt"></i>
                    Login
                </button>
                <a href="food-provider.html" class="btn-provider" onclick="closeMobileMenu();">
                    <i class="fas fa-building"></i>
                    For Providers
                </a>
            </div>
        </div>
    `;
    
    // Add mobile menu styles
    const style = document.createElement('style');
    style.textContent = `
        .mobile-menu {
            position: fixed;
            top: 0;
            right: -100%;
            width: 80%;
            max-width: 300px;
            height: 100%;
            background: var(--white);
            z-index: 9999;
            transition: right 0.3s ease;
            box-shadow: -5px 0 20px rgba(0,0,0,0.1);
        }
        .mobile-menu.active {
            right: 0;
        }
        .mobile-menu-content {
            padding: 5rem 2rem 2rem;
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }
        .mobile-nav-links {
            list-style: none;
            margin: 0;
            padding: 0;
        }
        .mobile-nav-links li {
            margin-bottom: 1.5rem;
        }
        .mobile-nav-links a {
            text-decoration: none;
            color: var(--text-dark);
            font-size: 1.1rem;
            font-weight: 500;
            display: block;
            padding: 0.5rem 0;
            transition: color 0.3s ease;
        }
        .mobile-nav-links a:hover {
            color: var(--primary-color);
        }
        .mobile-auth-buttons {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }
        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(mobileMenu);
}

function closeMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    hamburger?.classList.remove('active');
    mobileMenu?.classList.remove('active');
}

// Modal handlers
function setupModalHandlers() {
    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (event.target === modal) {
                closeModal(modal.id);
            }
        });
    });

    // Escape key to close modals
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const openModal = document.querySelector('.modal[style*="block"]');
            if (openModal) {
                closeModal(openModal.id);
            }
        }
    });
}

function openLoginModal() {
    const modal = document.getElementById('loginModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    gsap.from('.modal-content', {
        duration: 0.5,
        scale: 0.7,
        opacity: 0,
        ease: 'back.out(1.7)'
    });
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    gsap.to('.modal-content', {
        duration: 0.3,
        scale: 0.7,
        opacity: 0,
        ease: 'power2.in',
        onComplete: () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Form handling
function setupFormHandlers() {
    const ngoForm = document.querySelector('.ngo-form');
    if (ngoForm) {
        ngoForm.addEventListener('submit', handleNGORegistration);
    }

    const loginForm = document.querySelector('#loginModal form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Real-time form validation
    setupFormValidation();
}

function handleNGORegistration(e) {
    e.preventDefault();
    
    const submitBtn = document.querySelector('.btn-submit');
    const formData = new FormData(e.target);
    
    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    // Validate form
    if (!validateNGOForm(formData)) {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        return;
    }
    
    // Simulate API call
    setTimeout(() => {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        
        // Show success modal
        showSuccessModal();
        
        // Reset form
        e.target.reset();
        resetFileUploads();
        
        console.log('NGO Registration Data:', Object.fromEntries(formData));
    }, 3000);
}

function validateNGOForm(formData) {
    let isValid = true;
    const requiredFields = [
        'ngoName', 'registrationNumber', 'establishedYear', 'ngoType',
        'contactPerson', 'designation', 'email', 'phone',
        'address', 'city', 'state', 'serviceRadius', 'pinCode',
        'mealCapacity', 'staffCount'
    ];
    
    // Clear previous errors
    document.querySelectorAll('.form-error').forEach(error => error.remove());
    
    requiredFields.forEach(field => {
        const value = formData.get(field);
        if (!value || value.trim() === '') {
            showFieldError(field, 'This field is required');
            isValid = false;
        }
    });
    
    // Email validation
    const email = formData.get('email');
    if (email && !isValidEmail(email)) {
        showFieldError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Phone validation
    const phone = formData.get('phone');
    if (phone && !isValidPhone(phone)) {
        showFieldError('phone', 'Please enter a valid phone number');
        isValid = false;
    }
    
    // Pin code validation
    const pinCode = formData.get('pinCode');
    if (pinCode && !/^\d{6}$/.test(pinCode)) {
        showFieldError('pinCode', 'Pin code must be 6 digits');
        isValid = false;
    }
    
    // Check if at least one focus area is selected
    const focusAreas = formData.getAll('focusAreas');
    if (focusAreas.length === 0) {
        showFieldError('focusAreas', 'Please select at least one focus area');
        isValid = false;
    }
    
    // Check if at least one availability slot is selected
    const availability = formData.getAll('availability');
    if (availability.length === 0) {
        showFieldError('availability', 'Please select at least one availability slot');
        isValid = false;
    }
    
    // Check terms acceptance
    const terms = formData.get('terms');
    if (!terms) {
        showFieldError('terms', 'Please accept the terms and conditions');
        isValid = false;
    }
    
    // File validation
    const requiredFiles = ['registrationCert', 'idProof'];
    requiredFiles.forEach(field => {
        const fileInput = document.querySelector(`input[name="${field}"]`);
        if (!fileInput.files.length) {
            showFieldError(field, 'This document is required');
            isValid = false;
        }
    });
    
    return isValid;
}

function showFieldError(fieldName, message) {
    const field = document.querySelector(`input[name="${fieldName}"], select[name="${fieldName}"], textarea[name="${fieldName}"]`);
    if (!field) {
        // For checkbox groups
        const checkboxGroup = document.querySelector(`input[name="${fieldName}"]`);
        if (checkboxGroup) {
            const container = checkboxGroup.closest('.checkbox-group') || checkboxGroup.closest('.form-group');
            showError(container, message);
        }
        return;
    }
    
    showError(field, message);
}

function showError(element, message) {
    // Remove existing error
    const existingError = element.parentNode.querySelector('.form-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Create error element
    const errorElement = document.createElement('div');
    errorElement.className = 'form-error';
    errorElement.style.cssText = `
        color: var(--danger-color);
        font-size: 0.8rem;
        margin-top: 0.5rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    `;
    errorElement.innerHTML = `<i class="fas fa-exclamation-triangle"></i>${message}`;
    
    // Add error to DOM
    if (element.classList.contains('checkbox-group')) {
        element.parentNode.appendChild(errorElement);
    } else {
        element.parentNode.appendChild(errorElement);
    }
    
    // Add error styling to field
    element.style.borderColor = 'var(--danger-color)';
    
    // Animate error
    gsap.from(errorElement, {
        duration: 0.3,
        opacity: 0,
        y: -10,
        ease: 'power2.out'
    });
}

function setupFormValidation() {
    // Real-time validation for email
    const emailInput = document.querySelector('input[name="email"]');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            const error = this.parentNode.querySelector('.form-error');
            if (error) error.remove();
            
            if (this.value && !isValidEmail(this.value)) {
                showError(this, 'Please enter a valid email address');
            } else {
                this.style.borderColor = '';
            }
        });
    }
    
    // Real-time validation for phone
    const phoneInput = document.querySelector('input[name="phone"]');
    if (phoneInput) {
        phoneInput.addEventListener('blur', function() {
            const error = this.parentNode.querySelector('.form-error');
            if (error) error.remove();
            
            if (this.value && !isValidPhone(this.value)) {
                showError(this, 'Please enter a valid phone number');
            } else {
                this.style.borderColor = '';
            }
        });
    }
    
    // Clear errors on input
    document.querySelectorAll('input, select, textarea').forEach(field => {
        field.addEventListener('input', function() {
            const error = this.parentNode.querySelector('.form-error');
            if (error) {
                error.remove();
                this.style.borderColor = '';
            }
        });
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[+]?[\d\s\-\(\)]{10,15}$/;
    return phoneRegex.test(phone);
}

function handleLogin(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const submitBtn = e.target.querySelector('button[type="submit"]');
    
    // Show loading state
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Close modal and show success
        closeModal('loginModal');
        showNotification('Login successful! Welcome back.', 'success');
        
        console.log('Login attempt:', {
            email: formData.get('email'),
            password: formData.get('password')
        });
    }, 2000);
}

// File upload handling
function setupFileUploads() {
    document.querySelectorAll('.file-upload-area').forEach(area => {
        const input = area.querySelector('input[type="file"]');
        
        input.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                area.classList.add('has-file');
                area.querySelector('p').textContent = file.name;
                area.querySelector('i').className = 'fas fa-check-circle';
            }
        });
        
        // Drag and drop
        area.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.borderColor = 'var(--primary-color)';
            this.style.background = 'rgba(37, 99, 235, 0.05)';
        });
        
        area.addEventListener('dragleave', function(e) {
            e.preventDefault();
            this.style.borderColor = '';
            this.style.background = '';
        });
        
        area.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.borderColor = '';
            this.style.background = '';
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                input.files = files;
                const changeEvent = new Event('change', { bubbles: true });
                input.dispatchEvent(changeEvent);
            }
        });
    });
}

function resetFileUploads() {
    document.querySelectorAll('.file-upload-area').forEach(area => {
        area.classList.remove('has-file');
        area.querySelector('p').textContent = 'Upload PDF/Image';
        area.querySelector('i').className = 'fas fa-cloud-upload-alt';
    });
}

// Success modal
function showSuccessModal() {
    const modal = document.getElementById('successModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    gsap.from('.success-modal', {
        duration: 0.8,
        scale: 0.5,
        opacity: 0,
        ease: 'back.out(1.7)'
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentNode.parentNode.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--white);
        border-radius: var(--border-radius);
        box-shadow: var(--shadow-xl);
        z-index: 10001;
        border-left: 4px solid var(--${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'primary'}-color);
        max-width: 400px;
    `;
    
    const content = notification.querySelector('.notification-content');
    content.style.cssText = `
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem 1.5rem;
    `;
    
    const icon = notification.querySelector('i:first-child');
    icon.style.color = `var(--${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'primary'}-color)`;
    
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        cursor: pointer;
        color: var(--text-light);
        padding: 0;
        margin-left: auto;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    gsap.from(notification, {
        duration: 0.5,
        x: 100,
        opacity: 0,
        ease: 'power2.out'
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            gsap.to(notification, {
                duration: 0.3,
                x: 100,
                opacity: 0,
                ease: 'power2.in',
                onComplete: () => notification.remove()
            });
        }
    }, 5000);
}

function getNotificationIcon(type) {
    switch(type) {
        case 'success': return 'check-circle';
        case 'error': return 'exclamation-triangle';
        case 'warning': return 'exclamation-triangle';
        default: return 'info-circle';
    }
}

// Video player function
function playVideo() {
    showNotification('Video player feature coming soon!', 'info');
}

// Utility functions
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Performance optimization
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe elements for lazy loading
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.service-card, .benefit, .impact-card').forEach(el => {
        observer.observe(el);
    });
});

// Global functions (accessible from HTML)
window.scrollToSection = scrollToSection;
window.openLoginModal = openLoginModal;
window.closeModal = closeModal;
window.closeMobileMenu = closeMobileMenu;
window.playVideo = playVideo;