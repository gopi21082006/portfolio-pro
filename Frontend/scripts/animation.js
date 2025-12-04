// Animation controller for PortfolioPro
class AnimationController {
    constructor() {
        this.initAnimations();
        this.setupIntersectionObserver();
        this.setupScrollAnimations();
        this.setupHoverEffects();
    }

    // Initialize all animations
    initAnimations() {
        this.animateHeroElements();
        this.animateOnLoad();
    }

    // Animate hero section elements
    animateHeroElements() {
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const ctaButton = document.querySelector('.cta-button');

        if (heroTitle) {
            heroTitle.style.opacity = '0';
            heroTitle.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                heroTitle.style.transition = 'all 0.8s ease';
                heroTitle.style.opacity = '1';
                heroTitle.style.transform = 'translateY(0)';
            }, 100);
        }

        if (heroSubtitle) {
            heroSubtitle.style.opacity = '0';
            heroSubtitle.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                heroSubtitle.style.transition = 'all 0.8s ease 0.3s';
                heroSubtitle.style.opacity = '1';
                heroSubtitle.style.transform = 'translateY(0)';
            }, 100);
        }

        if (ctaButton) {
            ctaButton.style.opacity = '0';
            ctaButton.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                ctaButton.style.transition = 'all 0.8s ease 0.6s';
                ctaButton.style.opacity = '1';
                ctaButton.style.transform = 'translateY(0)';
            }, 100);
        }
    }

    // Animate elements on page load
    animateOnLoad() {
        window.addEventListener('load', () => {
            // Animate floating cards
            const cards = document.querySelectorAll('.floating-card');
            cards.forEach((card, index) => {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0) rotate(0deg)';
                }, index * 200);
            });

            // Animate section titles
            const sectionTitles = document.querySelectorAll('.section-title');
            sectionTitles.forEach((title, index) => {
                setTimeout(() => {
                    title.classList.add('animate-slide-up');
                }, index * 300);
            });
        });
    }

    // Setup intersection observer for scroll animations
    setupIntersectionObserver() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-slide-up');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe elements for scroll animations
        const animatableElements = document.querySelectorAll(
            '.template-card, .form-section, .preview-container, .action-buttons'
        );

        animatableElements.forEach(element => {
            observer.observe(element);
        });
    }

    // Setup scroll-based animations
    setupScrollAnimations() {
        let lastScrollTop = 0;
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Animate navbar on scroll
            const navbar = document.querySelector('.navbar');
            if (scrollTop > 50) {
                navbar.style.transform = 'translateY(-100%)';
                setTimeout(() => {
                    navbar.style.transform = 'translateY(0)';
                    navbar.style.transition = 'transform 0.3s ease';
                }, 100);
            }

            // Parallax effect for hero section
            const heroSection = document.querySelector('.hero');
            if (heroSection) {
                const scrolled = scrollTop / 1000;
                heroSection.style.transform = `translateY(${scrolled * 50}px)`;
            }

            lastScrollTop = scrollTop;
        });
    }

    // Setup hover effects
    setupHoverEffects() {
        // Template card hover effects
        const templateCards = document.querySelectorAll('.template-card');
        templateCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) scale(1.02)';
                card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
                card.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
            });
        });

        // Button hover effects
        const buttons = document.querySelectorAll('.nav-btn, .auth-btn, .cta-button');
        buttons.forEach(button => {
            button.addEventListener('mouseenter', (e) => {
                const x = e.pageX - button.offsetLeft;
                const y = e.pageY - button.offsetTop;
                
                const ripple = document.createElement('span');
                ripple.style.cssText = `
                    position: absolute;
                    background: rgba(255, 255, 255, 0.3);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: ripple 0.6s linear;
                    pointer-events: none;
                    left: ${x}px;
                    top: ${y}px;
                    width: 100px;
                    height: 100px;
                    margin-left: -50px;
                    margin-top: -50px;
                `;
                
                button.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });
    }

    // Form section navigation animations
    navigateForm(direction) {
        const currentSection = document.querySelector('.form-section.active');
        const sections = document.querySelectorAll('.form-section');
        const currentIndex = Array.from(sections).indexOf(currentSection);
        const nextIndex = currentIndex + direction;

        if (nextIndex >= 0 && nextIndex < sections.length) {
            // Animate out current section
            currentSection.style.animation = 'slideOut 0.5s ease forwards';
            
            setTimeout(() => {
                currentSection.classList.remove('active');
                
                // Animate in next section
                const nextSection = sections[nextIndex];
                nextSection.classList.add('active');
                nextSection.style.animation = 'slideIn 0.5s ease forwards';
            }, 300);
        }
    }

    // Add CSS animations
    addAnimationStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translateX(${direction > 0 ? '50px' : '-50px'});
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            
            @keyframes slideOut {
                from {
                    opacity: 1;
                    transform: translateX(0);
                }
                to {
                    opacity: 0;
                    transform: translateX(${direction > 0 ? '-50px' : '50px'});
                }
            }
            
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
            
            .animate-slide-up {
                animation: slideUp 0.8s ease forwards;
            }
            
            @keyframes slideUp {
                from {
                    opacity: 0;
                    transform: translateY(50px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Show loading animation
    showLoading(element) {
        const loadingDiv = document.createElement('div');
        loadingDiv.className = 'loading-spinner';
        loadingDiv.style.cssText = `
            width: 40px;
            height: 40px;
            border: 4px solid #e9ecef;
            border-top: 4px solid #4361ee;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 20px auto;
        `;
        
        element.innerHTML = '';
        element.appendChild(loadingDiv);
        
        // Add spin animation if not already present
        if (!document.querySelector('style[data-spin-animation]')) {
            const style = document.createElement('style');
            style.setAttribute('data-spin-animation', 'true');
            style.textContent = `
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Hide loading animation
    hideLoading(element, content) {
        element.innerHTML = content;
    }

    // Pulse animation for important elements
    pulseElement(element, times = 3) {
        let count = 0;
        const interval = setInterval(() => {
            element.style.transform = 'scale(1.1)';
            setTimeout(() => {
                element.style.transform = 'scale(1)';
            }, 300);
            
            count++;
            if (count >= times) {
                clearInterval(interval);
            }
        }, 600);
    }

    // Shake animation for error states
    shakeElement(element) {
        element.style.animation = 'shake 0.5s ease';
        setTimeout(() => {
            element.style.animation = '';
        }, 500);
    }

    // Success animation
    successAnimation(element) {
        element.style.animation = 'scale 0.5s ease';
        setTimeout(() => {
            element.style.animation = '';
        }, 500);
    }
}

// Initialize animation controller
const animationController = new AnimationController();

// Global animation functions
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Scroll to element with animation
function smoothScrollTo(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Toggle element with animation
function toggleElement(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        if (element.style.display === 'none' || !element.style.display) {
            element.style.display = 'block';
            element.style.animation = 'fadeIn 0.5s ease';
        } else {
            element.style.animation = 'fadeOut 0.5s ease';
            setTimeout(() => {
                element.style.display = 'none';
            }, 500);
        }
    }
}