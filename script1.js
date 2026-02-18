// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    setupNavigation();
    setupFormInteractions();
    setupAnimations();
    setupActionCards();
    setupFileUpload();
    setupFormValidation();
    loadStoredData();
    addDynamicStyles();
}

// Navigation Setup
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Smooth scroll to section
            const targetId = this.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Action Cards Setup
function setupActionCards() {
    const actionCards = document.querySelectorAll('.action-card');
    
    actionCards.forEach(card => {
        card.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            handleActionClick(action);
        });
        
        // Add hover effect
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Handle Action Card Clicks
function handleActionClick(action) {
    switch(action) {
        case 'log-food':
            document.getElementById('log-food').scrollIntoView({
                behavior: 'smooth'
            });
            break;
        case 'schedule':
            showScheduleModal();
            break;
        case 'track':
            showTrackingModal();
            break;
        default:
            console.log('Action not implemented:', action);
    }
}

// Form Interactions Setup
function setupFormInteractions() {
    const form = document.getElementById('foodForm');
    
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
        
        // Add input animations
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.classList.add('focused');
                addRippleEffect(this);
            });
            
            input.addEventListener('blur', function() {
                this.parentElement.classList.remove('focused');
            });
            
            input.addEventListener('input', function() {
                validateField(this);
            });
        });
    }
}

// Add Ripple Effect
function addRippleEffect(element) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    element.parentElement.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Form Validation
function setupFormValidation() {
    const form = document.getElementById('foodForm');
    if (!form) return;
    
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        field.addEventListener('blur', function() {
            validateField(this);
        });
    });
}

// Validate Individual Field
function validateField(field) {
    const value = field.value.trim();
    const fieldGroup = field.parentElement;
    
    // Remove existing error messages
    const existingError = fieldGroup.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Remove error styling
    field.classList.remove('error');
    
    // Validate required fields
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, 'This field is required');
        return false;
    }
    
    // Validate specific field types
    switch(field.type) {
        case 'email':
            if (value && !isValidEmail(value)) {
                showFieldError(field, 'Please enter a valid email address');
                return false;
            }
            break;
        case 'tel':
            if (value && !isValidPhone(value)) {
                showFieldError(field, 'Please enter a valid phone number');
                return false;
            }
            break;
    }
    
    return true;
}

// Show Field Error
function showFieldError(field, message) {
    field.classList.add('error');
    
    const errorDiv = document.createElement('div');
    errorDiv.classList.add('error-message');
    errorDiv.textContent = message;
    errorDiv.style.color = '#ef4444';
    errorDiv.style.fontSize = '0.9rem';
    errorDiv.style.marginTop = '0.5rem';
    
    field.parentElement.appendChild(errorDiv);
}

// Email Validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone Validation
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// File Upload Setup
function setupFileUpload() {
    const fileUploadArea = document.getElementById('fileUploadArea');
    const fileInput = document.getElementById('foodImage');
    const imagePreview = document.getElementById('imagePreview');
    
    if (fileUploadArea && fileInput) {
        fileUploadArea.addEventListener('click', () => {
            fileInput.click();
        });
        
        fileUploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            fileUploadArea.classList.add('drag-over');
        });
        
        fileUploadArea.addEventListener('dragleave', () => {
            fileUploadArea.classList.remove('drag-over');
        });
        
        fileUploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            fileUploadArea.classList.remove('drag-over');
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                handleFileSelect(files[0]);
            }
        });
        
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                handleFileSelect(e.target.files[0]);
            }
        });
    }
}

// Handle File Selection
function handleFileSelect(file) {
    if (!file.type.startsWith('image/')) {
        showNotification('Please select an image file', 'error');
        return;
    }
    
    if (file.size > 5 * 1024 * 1024) { // 5MB limit
        showNotification('File size must be less than 5MB', 'error');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        displayImagePreview(e.target.result);
    };
    reader.readAsDataURL(file);
}

// Display Image Preview
function displayImagePreview(imageSrc) {
    const imagePreview = document.getElementById('imagePreview');
    imagePreview.innerHTML = `
        <img src="${imageSrc}" alt="Food preview" style="max-width: 200px; max-height: 200px; border-radius: 10px;">
        <button type="button" class="remove-image" onclick="removeImagePreview()">
            <i class="fas fa-times"></i>
        </button>
    `;
    imagePreview.style.display = 'block';
}

// Remove Image Preview
function removeImagePreview() {
    const imagePreview = document.getElementById('imagePreview');
    const fileInput = document.getElementById('foodImage');
    
    imagePreview.style.display = 'none';
    imagePreview.innerHTML = '';
    fileInput.value = '';
}

// Handle Form Submit
function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    // Validate all fields
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showNotification('Please fill in all required fields correctly', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<div class="loading"></div> Submitting...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Store data
        const foodData = {
            id: Date.now(),
            foodType: formData.get('foodType'),
            quantity: formData.get('quantity'),
            description: formData.get('description'),
            expiryTime: formData.get('expiryTime'),
            pickupTime: formData.get('pickupTime'),
            specialNotes: formData.get('specialNotes'),
            timestamp: new Date().toISOString(),
            status: 'pending'
        };
        
        saveFoodData(foodData);
        
        // Reset form
        form.reset();
        removeImagePreview();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Show success modal
        showSuccessModal();
        
        // Update recent donations
        updateRecentDonations();
        
    }, 2000);
}

// Save Food Data (using in-memory storage instead of localStorage)
let storedDonations = [];

function saveFoodData(foodData) {
    storedDonations.unshift(foodData);
    
    // Keep only last 10 donations
    if (storedDonations.length > 10) {
        storedDonations = storedDonations.slice(0, 10);
    }
}

// Load Stored Data
function loadStoredData() {
    updateRecentDonations();
    updateImpactStats();
}

// Update Recent Donations
function updateRecentDonations() {
    const donationsGrid = document.querySelector('.donations-grid');
    
    if (donationsGrid && storedDonations.length > 0) {
        donationsGrid.innerHTML = '';
        
        storedDonations.slice(0, 3).forEach(donation => {
            const donationCard = createDonationCard(donation);
            donationsGrid.appendChild(donationCard);
        });
    }
}

// Create Donation Card
function createDonationCard(donation) {
    const card = document.createElement('div');
    card.className = 'donation-card';
    
    const timeAgo = getTimeAgo(donation.timestamp);
    const statusClass = `status-${donation.status}`;
    const statusIcon = getStatusIcon(donation.status);
    const statusText = donation.status.charAt(0).toUpperCase() + donation.status.slice(1);
    
    card.innerHTML = `
        <div class="donation-header">
            <div class="donation-status ${statusClass}">
                <i class="fas fa-${statusIcon}"></i>
                <span>${statusText}</span>
            </div>
            <div class="donation-date">${timeAgo}</div>
        </div>
        <div class="donation-content">
            <h3>${donation.description || 'Food Donation'}</h3>
            <p>Quantity: <strong>${donation.quantity}</strong></p>
            <div class="donation-stats">
                <span class="stat">${donation.foodType}</span>
                <span class="stat">NGOs Notified</span>
            </div>
        </div>
    `;
    
    return card;
}

// Get Status Icon
function getStatusIcon(status) {
    const icons = {
        'pending': 'clock',
        'confirmed': 'handshake',
        'completed': 'check-circle',
        'cancelled': 'times-circle'
    };
    return icons[status] || 'clock';
}

// Get Time Ago
function getTimeAgo(timestamp) {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInSeconds = Math.floor((now - time) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} mins ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    return `${Math.floor(diffInSeconds / 86400)} days ago`;
}

// Update Impact Stats
function updateImpactStats() {
    const completedDonations = storedDonations.filter(d => d.status === 'completed');
    
    // Calculate stats
    const totalMeals = completedDonations.length * 45; // Average 45 meals per donation
    const peopleFed = Math.floor(totalMeals * 0.7); // Estimate people fed
    const wasteReduced = completedDonations.length * 5; // 5kg per donation
    const ngosHelped = Math.min(completedDonations.length * 2, 12); // Max 12 NGOs
    
    // Update DOM
    updateStatValue('.impact-card:nth-child(1) h3', totalMeals);
    updateStatValue('.impact-card:nth-child(2) h3', peopleFed);
    updateStatValue('.impact-card:nth-child(3) h3', wasteReduced + 'kg');
    updateStatValue('.impact-card:nth-child(4) h3', ngosHelped);
}

// Update Stat Value
function updateStatValue(selector, value) {
    const element = document.querySelector(selector);
    if (element) {
        element.textContent = value;
    }
}

// Show Success Modal
function showSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'block';
        
        // Add animation class
        modal.classList.add('fade-in');
        
        // Auto close after 5 seconds
        setTimeout(() => {
            closeModal();
        }, 5000);
    }
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'none';
        modal.classList.remove('fade-in');
    }
}

// Show Notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'error' ? 'exclamation-triangle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        z-index: 3000;
        animation: slideInRight 0.3s ease-out;
        box-shadow: 0 10px 20px rgba(0,0,0,0.1);
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Setup Animations
function setupAnimations() {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, { threshold: 0.1 });
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.action-card, .donation-card, .impact-card');
    animateElements.forEach(el => observer.observe(el));
    
    // Animate numbers
    animateNumbers();
}

// Animate Numbers
function animateNumbers() {
    const numberElements = document.querySelectorAll('.stat-number, .impact-content h3');
    
    numberElements.forEach(element => {
        const finalValue = parseInt(element.textContent);
        if (!isNaN(finalValue)) {
            let currentValue = 0;
            const increment = Math.ceil(finalValue / 50);
            
            const timer = setInterval(() => {
                currentValue += increment;
                if (currentValue >= finalValue) {
                    currentValue = finalValue;
                    clearInterval(timer);
                }
                element.textContent = currentValue;
            }, 50);
        }
    });
}

// Show Schedule Modal
function showScheduleModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <i class="fas fa-calendar-alt"></i>
                <h3>Schedule Pickup</h3>
            </div>
            <div class="modal-body">
                <p>This feature allows you to set regular pickup schedules with NGOs.</p>
                <p>Coming soon in the next update!</p>
            </div>
            <div class="modal-footer">
                <button class="modal-btn" onclick="this.closest('.modal').remove()">Close</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'block';
}

// Show Tracking Modal
function showTrackingModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <i class="fas fa-map-marker-alt"></i>
                <h3>Track Donations</h3>
            </div>
            <div class="modal-body">
                <p>View detailed tracking information for all your donations.</p>
                <p>Real-time tracking coming soon!</p>
            </div>
            <div class="modal-footer">
                <button class="modal-btn" onclick="this.closest('.modal').remove()">Close</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'block';
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
    }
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

// Add Dynamic CSS Styles
function addDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        /* Additional CSS animations and styles */
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }

        .loading {
            width: 20px;
            height: 20px;
            border: 2px solid #ffffff;
            border-top: 2px solid transparent;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            display: inline-block;
        }

        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        .form-group.focused label {
            color: #667eea;
            transform: scale(0.9);
        }

        .form-group input.error,
        .form-group select.error,
        .form-group textarea.error {
            border-color: #ef4444;
            box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
        }

        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(102, 126, 234, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }

        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }

        .drag-over {
            border-color: #667eea;
            background: rgba(102, 126, 234, 0.05);
        }

        .animate-in {
            animation: slideInUp 0.8s ease-out;
        }

        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .remove-image {
            position: absolute;
            top: 10px;
            right: 10px;
            background: rgba(239, 68, 68, 0.8);
            color: white;
            border: none;
            border-radius: 50%;
            width: 30px;
            height: 30px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.8rem;
            transition: all 0.3s ease;
        }

        .remove-image:hover {
            background: #ef4444;
            transform: scale(1.1);
        }

        .fade-in {
            animation: fadeIn 0.5s ease-out;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
            .hero-content {
                grid-template-columns: 1fr;
                text-align: center;
            }

            .hero-title {
                font-size: 2.5rem;
            }

            .hero-stats {
                justify-content: center;
            }

            .form-row {
                grid-template-columns: 1fr;
            }

            .nav-container {
                flex-direction: column;
                gap: 1rem;
            }

            .nav-menu {
                flex-wrap: wrap;
                justify-content: center;
            }

            .actions-grid,
            .donations-grid,
            .impact-grid {
                grid-template-columns: 1fr;
            }
        }

        @media (max-width: 480px) {
            .hero-title {
                font-size: 2rem;
            }

            .section-title {
                font-size: 2rem;
            }

            .food-form {
                padding: 1.5rem;
            }

            .modal-content {
                margin: 20% auto;
                width: 95%;
            }
        }
    `;
    
    document.head.appendChild(style);
}

// Initialize data with some sample donations for demo
function initializeSampleData() {
    const sampleDonations = [
        {
            id: 1,
            foodType: 'Cooked Meals',
            quantity: '45 plates',
            description: 'Mixed Vegetable Curry',
            expiryTime: '4',
            pickupTime: '18:00',
            specialNotes: 'Vegetarian meal',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
            status: 'completed'
        },
        {
            id: 2,
            foodType: 'Packaged Food',
            quantity: '20 items',
            description: 'Fresh Bread & Pastries',
            expiryTime: '12',
            pickupTime: '19:00',
            specialNotes: 'Fresh baked goods',
            timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30 mins ago
            status: 'pending'
        },
        {
            id: 3,
            foodType: 'Cooked Meals',
            quantity: '60 plates',
            description: 'Rice & Dal Combo',
            expiryTime: '6',
            pickupTime: '18:00',
            specialNotes: 'Protein rich meal',
            timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(), // 1 hour ago
            status: 'confirmed'
        }
    ];
    
    storedDonations = sampleDonations;
}

// Initialize sample data on load
document.addEventListener('DOMContentLoaded', function() {
    initializeSampleData();
});