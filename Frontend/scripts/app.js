// Main application controller for PortfolioPro
class PortfolioApp {
    constructor() {
        this.init();
    }

    // Initialize application
    init() {
        this.setupEventListeners();
        this.initializeSmoothScrolling();
        this.initializeFormValidation();
        this.setupTemplateInteractions();
        this.checkAuthState();
    }

    // Setup event listeners
    setupEventListeners() {
        // Navigation scroll spy
        window.addEventListener('scroll', this.handleScrollSpy.bind(this));

        // Form auto-save
        this.setupFormAutoSave();

        // Responsive navigation
        this.setupResponsiveNav();

        // Theme switching
        this.setupThemeSwitching();

        // Portfolio loading
        this.setupPortfolioLoading();
    }

    // Handle scroll spy for navigation
    handleScrollSpy() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLink.classList.add('active');
            } else {
                navLink.classList.remove('active');
            }
        });
    }

    // Initialize smooth scrolling
    initializeSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // Initialize form validation
    initializeFormValidation() {
        const form = document.getElementById('portfolioForm');
        if (!form) return;

        // Real-time validation for email fields
        const emailFields = form.querySelectorAll('input[type="email"]');
        emailFields.forEach(field => {
            field.addEventListener('blur', () => {
                this.validateEmailField(field);
            });
        });

        // Real-time validation for URL fields
        const urlFields = form.querySelectorAll('input[type="url"]');
        urlFields.forEach(field => {
            field.addEventListener('blur', () => {
                this.validateUrlField(field);
            });
        });

        // Real-time character counter for textareas
        const textareas = form.querySelectorAll('textarea');
        textareas.forEach(textarea => {
            this.setupCharacterCounter(textarea);
        });
    }

    // Validate email field
    validateEmailField(field) {
        const email = field.value.trim();
        if (!email) return;

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            this.showFieldError(field, 'Please enter a valid email address');
            return false;
        }

        this.clearFieldError(field);
        return true;
    }

    // Validate URL field
    validateUrlField(field) {
        const url = field.value.trim();
        if (!url) return;

        try {
            new URL(url);
            this.clearFieldError(field);
            return true;
        } catch (_) {
            this.showFieldError(field, 'Please enter a valid URL');
            return false;
        }
    }

    // Setup character counter for textarea
    setupCharacterCounter(textarea) {
        const maxLength = textarea.maxLength || 1000;
        const counterId = `${textarea.id}-counter`;
        
        // Create counter element
        let counter = document.getElementById(counterId);
        if (!counter) {
            counter = document.createElement('div');
            counter.id = counterId;
            counter.className = 'char-counter';
            counter.style.cssText = `
                font-size: 0.875rem;
                color: #6c757d;
                text-align: right;
                margin-top: 0.25rem;
            `;
            textarea.parentNode.appendChild(counter);
        }

        // Update counter on input
        const updateCounter = () => {
            const currentLength = textarea.value.length;
            counter.textContent = `${currentLength}/${maxLength}`;
            
            if (currentLength > maxLength * 0.9) {
                counter.style.color = '#f72585';
            } else if (currentLength > maxLength * 0.7) {
                counter.style.color = '#f8961e';
            } else {
                counter.style.color = '#6c757d';
            }
        };

        textarea.addEventListener('input', updateCounter);
        updateCounter(); // Initial update
    }

    // Show field error
    showFieldError(field, message) {
        this.clearFieldError(field);
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            color: #f72585;
            font-size: 0.875rem;
            margin-top: 0.25rem;
        `;
        
        field.parentNode.appendChild(errorDiv);
        field.style.borderColor = '#f72585';
    }

    // Clear field error
    clearFieldError(field) {
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
        field.style.borderColor = '';
    }

    // Setup form auto-save
    setupFormAutoSave() {
        const form = document.getElementById('portfolioForm');
        if (!form) return;

        let saveTimeout;
        const formInputs = form.querySelectorAll('input, textarea, select');
        
        formInputs.forEach(input => {
            input.addEventListener('input', () => {
                clearTimeout(saveTimeout);
                saveTimeout = setTimeout(() => {
                    this.autoSaveForm();
                }, 2000); // Save after 2 seconds of inactivity
            });
        });
    }

    // Auto-save form data
    autoSaveForm() {
        if (!authService.isAuthenticated()) return;

        const formData = this.collectFormData();
        if (Object.keys(formData).length > 0) {
            authService.savePortfolio(formData).then(success => {
                if (success) {
                    console.log('Form auto-saved');
                }
            });
        }
    }

    // Collect form data
    collectFormData() {
        const form = document.getElementById('portfolioForm');
        if (!form) return {};

        const formData = {};
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            if (input.name && input.value) {
                // Handle array inputs
                if (input.name.includes('[]')) {
                    const baseName = input.name.replace('[]', '');
                    if (!formData[baseName]) {
                        formData[baseName] = [];
                    }
                    formData[baseName].push(input.value);
                } else {
                    formData[input.name] = input.value;
                }
            }
        });

        // Add skills
        const skillTags = document.querySelectorAll('.skill-tag');
        formData.skills = Array.from(skillTags).map(tag => 
            tag.textContent.replace('×', '').trim()
        );

        return formData;
    }

    // Setup responsive navigation
    setupResponsiveNav() {
        const navbar = document.querySelector('.navbar');
        const navMenu = document.querySelector('.nav-menu');
        
        if (!navbar || !navMenu) return;

        // Create mobile menu button
        const mobileMenuBtn = document.createElement('button');
        mobileMenuBtn.className = 'mobile-menu-btn';
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        mobileMenuBtn.style.cssText = `
            background: none;
            border: none;
            color: #4361ee;
            font-size: 1.5rem;
            cursor: pointer;
            display: none;
        `;

        navbar.querySelector('.nav-container').appendChild(mobileMenuBtn);

        // Toggle mobile menu
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                navMenu.style.display = 'flex';
                mobileMenuBtn.style.display = 'none';
            } else {
                mobileMenuBtn.style.display = 'block';
                navMenu.style.display = 'none';
            }
        });

        // Initial check
        window.dispatchEvent(new Event('resize'));
    }

    // Setup theme switching
    setupThemeSwitching() {
        const themeButtons = document.querySelectorAll('.theme-btn');
        const templateCards = document.querySelectorAll('.template-card');
        
        themeButtons.forEach(button => {
            button.addEventListener('click', () => {
                const theme = button.dataset.theme;
                this.applyTheme(theme);
            });
        });

        templateCards.forEach(card => {
            card.addEventListener('click', () => {
                const template = card.dataset.template;
                this.applyTheme(template);
            });
        });
    }

    // Apply theme
    applyTheme(theme) {
        // Update active states
        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.theme === theme) {
                btn.classList.add('active');
            }
        });

        document.querySelectorAll('.template-card').forEach(card => {
            card.classList.remove('active');
            if (card.dataset.template === theme) {
                card.classList.add('active');
            }
        });

        // Apply theme-specific styles
        const root = document.documentElement;
        
        switch(theme) {
            case 'modern':
                root.style.setProperty('--primary-color', '#4361ee');
                root.style.setProperty('--secondary-color', '#3a0ca3');
                break;
            case 'creative':
                root.style.setProperty('--primary-color', '#f72585');
                root.style.setProperty('--secondary-color', '#7209b7');
                break;
            case 'professional':
                root.style.setProperty('--primary-color', '#2c3e50');
                root.style.setProperty('--secondary-color', '#3498db');
                break;
        }

        // Update live preview
        if (window.portfolioBuilder) {
            window.portfolioBuilder.updateLivePreview();
        }
    }

    // Setup portfolio loading
    setupPortfolioLoading() {
        const loadBtn = document.getElementById('loadBtn');
        if (loadBtn) {
            loadBtn.addEventListener('click', async () => {
                const portfolioData = await authService.loadPortfolio();
                if (portfolioData) {
                    this.populateFormWithData(portfolioData);
                }
            });
        }
    }

    // Populate form with data
    populateFormWithData(data) {
        try {
            // Personal Information
            if (data.fullName) this.setInputValue('fullName', data.fullName);
            if (data.jobTitle) this.setInputValue('jobTitle', data.jobTitle);
            if (data.email) this.setInputValue('email', data.email);
            if (data.phone) this.setInputValue('phone', data.phone);
            if (data.bio) this.setInputValue('bio', data.bio);
            if (data.location) this.setInputValue('location', data.location);
            if (data.website) this.setInputValue('website', data.website);
            
            // Social Links
            if (data.linkedin) this.setInputValue('linkedin', data.linkedin);
            if (data.github) this.setInputValue('github', data.github);
            if (data.twitter) this.setInputValue('twitter', data.twitter);
            if (data.dribbble) this.setInputValue('dribbble', data.dribbble);
            
            // Skills
            if (data.skills && Array.isArray(data.skills)) {
                const skillsList = document.getElementById('skillsList');
                if (skillsList) {
                    skillsList.innerHTML = '';
                    data.skills.forEach(skill => {
                        const skillTag = document.createElement('div');
                        skillTag.className = 'skill-tag';
                        skillTag.innerHTML = `
                            ${skill}
                            <button class="remove-skill" onclick="removeSkillTag(this)">×</button>
                        `;
                        skillsList.appendChild(skillTag);
                    });
                    
                    // Update portfolio builder skills
                    if (window.portfolioBuilder) {
                        window.portfolioBuilder.skills = data.skills;
                    }
                }
            }
            
            this.showNotification('Portfolio data loaded successfully!', 'success');
        } catch (error) {
            console.error('Error populating form:', error);
            this.showNotification('Error loading portfolio data', 'error');
        }
    }

    // Set input value
    setInputValue(id, value) {
        const element = document.getElementById(id);
        if (element) {
            element.value = value;
        }
    }

    // Check auth state
    checkAuthState() {
        // Check if user is authenticated
        if (authService.isAuthenticated()) {
            // Load saved portfolio
            authService.loadUserPortfolio();
        }
    }

    // Show notification
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 9999;
            animation: slideInRight 0.3s ease;
            background: ${type === 'success' ? '#4cc9f0' : type === 'error' ? '#f72585' : '#4361ee'};
        `;

        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }

    // Global utility functions
    static formatDate(date) {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    static truncateText(text, maxLength = 100) {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
    }

    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    static throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.portfolioApp = new PortfolioApp();
});

// Global helper functions
function removeSkillTag(button) {
    const skillTag = button.parentNode;
    skillTag.remove();
    
    // Update portfolio builder skills
    if (window.portfolioBuilder) {
        const skillName = skillTag.textContent.replace('×', '').trim();
        window.portfolioBuilder.skills = window.portfolioBuilder.skills.filter(s => s !== skillName);
        window.portfolioBuilder.updateLivePreview();
    }
}

// Export configuration for Vercel deployment
const vercelConfig = {
    "version": 2,
    "builds": [
        {
            "src": "index.html",
            "use": "@vercel/static"
        }
    ],
    "routes": [
        {
            "src": "/(.*)",
            "dest": "/index.html"
        }
    ]
};

// Save configuration to localStorage
if (typeof localStorage !== 'undefined') {
    localStorage.setItem('vercelConfig', JSON.stringify(vercelConfig));
}