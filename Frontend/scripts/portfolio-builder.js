// Portfolio Builder for PortfolioPro
class PortfolioBuilder {
    constructor() {
        this.currentTheme = 'modern';
        this.formData = {};
        this.skills = [];
        this.experienceItems = 1;
        this.educationItems = 1;
        this.projectItems = 1;
        
        this.initFormNavigation();
        this.initThemeSelector();
        this.initTemplateSelection();
        this.initFormListeners();
        this.updateLivePreview();
    }

    // Initialize form navigation
    initFormNavigation() {
        const sections = document.querySelectorAll('.form-section');
        const nextButtons = document.querySelectorAll('.next-btn');
        const prevButtons = document.querySelectorAll('.prev-btn');
        
        // Show first section
        if (sections.length > 0) {
            sections[0].classList.add('active');
        }

        // Next button click handler
        nextButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigateToNextSection();
            });
        });

        // Previous button click handler
        prevButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigateToPrevSection();
            });
        });
    }

    // Navigate to next section
    navigateToNextSection() {
        const activeSection = document.querySelector('.form-section.active');
        const sections = document.querySelectorAll('.form-section');
        const currentIndex = Array.from(sections).indexOf(activeSection);
        
        if (currentIndex < sections.length - 1) {
            // Validate current section
            if (!this.validateCurrentSection(activeSection.id)) {
                return;
            }
            
            // Animate transition
            activeSection.style.opacity = '0';
            activeSection.style.transform = 'translateX(-20px)';
            
            setTimeout(() => {
                activeSection.classList.remove('active');
                sections[currentIndex + 1].classList.add('active');
                sections[currentIndex + 1].style.opacity = '0';
                sections[currentIndex + 1].style.transform = 'translateX(20px)';
                
                setTimeout(() => {
                    sections[currentIndex + 1].style.transition = 'all 0.3s ease';
                    sections[currentIndex + 1].style.opacity = '1';
                    sections[currentIndex + 1].style.transform = 'translateX(0)';
                }, 10);
            }, 300);
        }
    }

    // Navigate to previous section
    navigateToPrevSection() {
        const activeSection = document.querySelector('.form-section.active');
        const sections = document.querySelectorAll('.form-section');
        const currentIndex = Array.from(sections).indexOf(activeSection);
        
        if (currentIndex > 0) {
            // Animate transition
            activeSection.style.opacity = '0';
            activeSection.style.transform = 'translateX(20px)';
            
            setTimeout(() => {
                activeSection.classList.remove('active');
                sections[currentIndex - 1].classList.add('active');
                sections[currentIndex - 1].style.opacity = '0';
                sections[currentIndex - 1].style.transform = 'translateX(-20px)';
                
                setTimeout(() => {
                    sections[currentIndex - 1].style.transition = 'all 0.3s ease';
                    sections[currentIndex - 1].style.opacity = '1';
                    sections[currentIndex - 1].style.transform = 'translateX(0)';
                }, 10);
            }, 300);
        }
    }

    // Validate current section
    validateCurrentSection(sectionId) {
        switch(sectionId) {
            case 'personal-info':
                return this.validatePersonalInfo();
            case 'social-links':
                return this.validateSocialLinks();
            case 'experience':
                return this.validateExperience();
            case 'education':
                return this.validateEducation();
            case 'projects':
                return this.validateProjects();
            default:
                return true;
        }
    }

    // Validate personal information
    validatePersonalInfo() {
        const requiredFields = ['fullName', 'jobTitle', 'email', 'bio'];
        let isValid = true;

        requiredFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (!field.value.trim()) {
                this.showFieldError(field, 'This field is required');
                isValid = false;
            } else {
                this.clearFieldError(field);
            }
        });

        // Validate email format
        const emailField = document.getElementById('email');
        if (emailField.value && !this.isValidEmail(emailField.value)) {
            this.showFieldError(emailField, 'Please enter a valid email address');
            isValid = false;
        }

        return isValid;
    }

    // Validate social links
    validateSocialLinks() {
        const socialFields = ['linkedin', 'github', 'twitter', 'dribbble'];
        let isValid = true;

        socialFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field.value && !this.isValidUrl(field.value)) {
                this.showFieldError(field, 'Please enter a valid URL');
                isValid = false;
            } else {
                this.clearFieldError(field);
            }
        });

        return isValid;
    }

    // Validate experience
    validateExperience() {
        const experienceItems = document.querySelectorAll('.experience-item');
        let isValid = true;

        experienceItems.forEach((item, index) => {
            const inputs = item.querySelectorAll('input[required], textarea[required]');
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    this.showFieldError(input, 'This field is required');
                    isValid = false;
                } else {
                    this.clearFieldError(input);
                }
            });
        });

        return isValid;
    }

    // Validate education
    validateEducation() {
        const educationItems = document.querySelectorAll('.education-item');
        let isValid = true;

        educationItems.forEach(item => {
            const inputs = item.querySelectorAll('input[required]');
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    this.showFieldError(input, 'This field is required');
                    isValid = false;
                } else {
                    this.clearFieldError(input);
                }
            });
        });

        return isValid;
    }

    // Validate projects
    validateProjects() {
        const projectItems = document.querySelectorAll('.project-item');
        let isValid = true;

        projectItems.forEach(item => {
            const titleInput = item.querySelector('input[name="projectTitle[]"]');
            if (!titleInput.value.trim()) {
                this.showFieldError(titleInput, 'Project title is required');
                isValid = false;
            } else {
                this.clearFieldError(titleInput);
            }
        });

        return isValid;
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
            animation: shake 0.5s ease;
        `;
        
        field.parentNode.appendChild(errorDiv);
        field.style.borderColor = '#f72585';
        
        // Shake animation
        field.style.animation = 'shake 0.5s ease';
        setTimeout(() => {
            field.style.animation = '';
        }, 500);
    }

    // Clear field error
    clearFieldError(field) {
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
        field.style.borderColor = '';
    }

    // Initialize theme selector
    initThemeSelector() {
        const themeButtons = document.querySelectorAll('.theme-btn');
        
        themeButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                themeButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                button.classList.add('active');
                
                // Update current theme
                this.currentTheme = button.dataset.theme;
                
                // Update preview
                this.updateLivePreview();
            });
        });
    }

    // Initialize template selection
    initTemplateSelection() {
        const templateCards = document.querySelectorAll('.template-card');
        
        templateCards.forEach(card => {
            card.addEventListener('click', () => {
                // Remove active state from all cards
                templateCards.forEach(c => c.classList.remove('active'));
                
                // Add active state to clicked card
                card.classList.add('active');
                
                // Update current theme
                this.currentTheme = card.dataset.template;
                
                // Update theme buttons
                const themeButton = document.querySelector(`.theme-btn[data-theme="${this.currentTheme}"]`);
                if (themeButton) {
                    document.querySelectorAll('.theme-btn').forEach(btn => btn.classList.remove('active'));
                    themeButton.classList.add('active');
                }
                
                // Update preview
                this.updateLivePreview();
            });
        });
    }

    // Initialize form listeners
    initFormListeners() {
        // Real-time input listeners
        const formInputs = document.querySelectorAll('#portfolioForm input, #portfolioForm textarea');
        
        formInputs.forEach(input => {
            input.addEventListener('input', () => {
                this.updateLivePreview();
            });
        });

        // Form submit handler
        const form = document.getElementById('portfolioForm');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.generatePortfolio();
        });
    }

    // Add skill
    addSkill() {
        const skillInput = document.getElementById('skillInput');
        const skill = skillInput.value.trim();
        
        if (skill && !this.skills.includes(skill)) {
            this.skills.push(skill);
            this.updateSkillsDisplay();
            skillInput.value = '';
            this.updateLivePreview();
        }
    }

    // Update skills display
    updateSkillsDisplay() {
        const skillsList = document.getElementById('skillsList');
        skillsList.innerHTML = '';
        
        this.skills.forEach(skill => {
            const skillTag = document.createElement('div');
            skillTag.className = 'skill-tag';
            skillTag.innerHTML = `
                ${skill}
                <button class="remove-skill" onclick="portfolioBuilder.removeSkill('${skill}')">×</button>
            `;
            skillsList.appendChild(skillTag);
        });
    }

    // Remove skill
    removeSkill(skill) {
        this.skills = this.skills.filter(s => s !== skill);
        this.updateSkillsDisplay();
        this.updateLivePreview();
    }

    // Add experience item
    addExperience() {
        const container = document.getElementById('experienceContainer');
        const newItem = document.createElement('div');
        newItem.className = 'experience-item';
        newItem.innerHTML = `
            <input type="text" name="expTitle[]" placeholder="Job Title" required>
            <input type="text" name="expCompany[]" placeholder="Company" required>
            <input type="text" name="expDuration[]" placeholder="Duration (e.g., 2020-2022)" required>
            <textarea name="expDescription[]" placeholder="Job Description"></textarea>
        `;
        container.appendChild(newItem);
        this.experienceItems++;
    }

    // Add education item
    addEducation() {
        const container = document.getElementById('educationContainer');
        const newItem = document.createElement('div');
        newItem.className = 'education-item';
        newItem.innerHTML = `
            <input type="text" name="eduDegree[]" placeholder="Degree" required>
            <input type="text" name="eduInstitution[]" placeholder="Institution" required>
            <input type="text" name="eduYear[]" placeholder="Year" required>
        `;
        container.appendChild(newItem);
        this.educationItems++;
    }

    // Add project item
    addProject() {
        const container = document.getElementById('projectsContainer');
        const newItem = document.createElement('div');
        newItem.className = 'project-item';
        newItem.innerHTML = `
            <input type="text" name="projectTitle[]" placeholder="Project Title" required>
            <textarea name="projectDescription[]" placeholder="Project Description"></textarea>
            <input type="url" name="projectLink[]" placeholder="Project URL (optional)">
            <input type="text" name="projectTech[]" placeholder="Technologies Used">
        `;
        container.appendChild(newItem);
        this.projectItems++;
    }

    // Update live preview
    updateLivePreview() {
        const preview = document.getElementById('livePreview');
        if (!preview) return;

        // Get form data
        this.collectFormData();

        // Generate preview based on theme
        let previewHTML = '';
        
        switch(this.currentTheme) {
            case 'modern':
                previewHTML = this.generateModernPreview();
                break;
            case 'creative':
                previewHTML = this.generateCreativePreview();
                break;
            case 'professional':
                previewHTML = this.generateProfessionalPreview();
                break;
        }

        preview.innerHTML = previewHTML;
    }

    // Collect form data
    collectFormData() {
        this.formData = {
            // Personal Info
            fullName: document.getElementById('fullName').value,
            jobTitle: document.getElementById('jobTitle').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            bio: document.getElementById('bio').value,
            location: document.getElementById('location').value,
            website: document.getElementById('website').value,
            
            // Social Links
            linkedin: document.getElementById('linkedin').value,
            github: document.getElementById('github').value,
            twitter: document.getElementById('twitter').value,
            dribbble: document.getElementById('dribbble').value,
            
            // Skills
            skills: this.skills,
            
            // TODO: Add experience, education, projects data collection
        };
    }

    // Generate modern theme preview
    generateModernPreview() {
        return `
            <div class="preview-modern" style="font-family: 'Segoe UI', sans-serif;">
                <div style="background: linear-gradient(45deg, #4361ee, #3a0ca3); color: white; padding: 2rem; border-radius: 12px 12px 0 0;">
                    <h2 style="margin: 0; font-size: 1.8rem;">${this.formData.fullName || 'Your Name'}</h2>
                    <p style="margin: 0.5rem 0 0; opacity: 0.9;">${this.formData.jobTitle || 'Your Job Title'}</p>
                </div>
                
                <div style="padding: 2rem;">
                    <div style="display: flex; gap: 2rem; margin-bottom: 2rem;">
                        <div style="flex: 1;">
                            <h3 style="color: #4361ee; margin-bottom: 1rem;">About Me</h3>
                            <p style="color: #666; line-height: 1.6;">${this.formData.bio || 'Professional bio will appear here...'}</p>
                        </div>
                        
                        <div style="flex: 1;">
                            <h3 style="color: #4361ee; margin-bottom: 1rem;">Contact</h3>
                            <p style="margin: 0.5rem 0; color: #666;">
                                <i class="fas fa-envelope"></i> ${this.formData.email || 'email@example.com'}
                            </p>
                            <p style="margin: 0.5rem 0; color: #666;">
                                <i class="fas fa-phone"></i> ${this.formData.phone || '+1 234 567 8900'}
                            </p>
                            <p style="margin: 0.5rem 0; color: #666;">
                                <i class="fas fa-map-marker-alt"></i> ${this.formData.location || 'Your Location'}
                            </p>
                        </div>
                    </div>
                    
                    ${this.formData.skills.length > 0 ? `
                    <div style="margin-bottom: 2rem;">
                        <h3 style="color: #4361ee; margin-bottom: 1rem;">Skills</h3>
                        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                            ${this.formData.skills.map(skill => `
                                <span style="background: #4361ee; color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.875rem;">
                                    ${skill}
                                </span>
                            `).join('')}
                        </div>
                    </div>
                    ` : ''}
                    
                    ${this.formData.linkedin || this.formData.github || this.formData.twitter ? `
                    <div>
                        <h3 style="color: #4361ee; margin-bottom: 1rem;">Connect</h3>
                        <div style="display: flex; gap: 1rem;">
                            ${this.formData.linkedin ? `
                                <a href="${this.formData.linkedin}" style="color: #4361ee; text-decoration: none;">
                                    <i class="fab fa-linkedin"></i> LinkedIn
                                </a>
                            ` : ''}
                            ${this.formData.github ? `
                                <a href="${this.formData.github}" style="color: #4361ee; text-decoration: none;">
                                    <i class="fab fa-github"></i> GitHub
                                </a>
                            ` : ''}
                            ${this.formData.twitter ? `
                                <a href="${this.formData.twitter}" style="color: #4361ee; text-decoration: none;">
                                    <i class="fab fa-twitter"></i> Twitter
                                </a>
                            ` : ''}
                        </div>
                    </div>
                    ` : ''}
                </div>
            </div>
        `;
    }

    // Generate creative theme preview
    generateCreativePreview() {
        return `
            <div class="preview-creative" style="font-family: 'Arial', sans-serif;">
                <div style="background: linear-gradient(45deg, #f093fb, #f5576c); padding: 3rem 2rem; color: white; text-align: center; border-radius: 12px;">
                    <h1 style="font-size: 2.5rem; margin: 0; font-weight: 800;">${this.formData.fullName || 'Your Name'}</h1>
                    <p style="font-size: 1.2rem; margin: 0.5rem 0 0; opacity: 0.9;">${this.formData.jobTitle || 'Creative Professional'}</p>
                </div>
                
                <div style="padding: 2rem;">
                    <div style="text-align: center; margin-bottom: 2rem;">
                        <h2 style="color: #f5576c; position: relative; display: inline-block;">
                            About
                            <span style="position: absolute; bottom: -5px; left: 0; width: 100%; height: 3px; background: #f5576c;"></span>
                        </h2>
                        <p style="color: #666; max-width: 600px; margin: 1rem auto; line-height: 1.6;">
                            ${this.formData.bio || 'Tell your story here...'}
                        </p>
                    </div>
                    
                    ${this.formData.skills.length > 0 ? `
                    <div style="text-align: center; margin-bottom: 2rem;">
                        <h2 style="color: #f5576c; position: relative; display: inline-block;">
                            Expertise
                            <span style="position: absolute; bottom: -5px; left: 0; width: 100%; height: 3px; background: #f5576c;"></span>
                        </h2>
                        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5rem; margin-top: 1rem;">
                            ${this.formData.skills.map(skill => `
                                <span style="background: linear-gradient(45deg, #f093fb, #f5576c); color: white; padding: 0.5rem 1.5rem; border-radius: 25px; font-weight: 600;">
                                    ${skill}
                                </span>
                            `).join('')}
                        </div>
                    </div>
                    ` : ''}
                </div>
            </div>
        `;
    }

    // Generate professional theme preview
    generateProfessionalPreview() {
        return `
            <div class="preview-professional" style="font-family: 'Georgia', serif;">
                <div style="background: #2c3e50; color: white; padding: 2rem; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <h1 style="margin: 0; font-size: 2rem; font-weight: 300;">${this.formData.fullName || 'John Doe'}</h1>
                        <p style="margin: 0.5rem 0 0; color: #bdc3c7;">${this.formData.jobTitle || 'Professional Title'}</p>
                    </div>
                    <div style="text-align: right;">
                        <p style="margin: 0.25rem 0; color: #bdc3c7; font-size: 0.9rem;">
                            <i class="fas fa-envelope"></i> ${this.formData.email || 'email@example.com'}
                        </p>
                        <p style="margin: 0.25rem 0; color: #bdc3c7; font-size: 0.9rem;">
                            <i class="fas fa-phone"></i> ${this.formData.phone || '+1 234 567 8900'}
                        </p>
                    </div>
                </div>
                
                <div style="padding: 2rem; background: #ecf0f1; min-height: 200px;">
                    <div style="background: white; padding: 2rem; border-radius: 4px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                        <h2 style="color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 0.5rem; margin-bottom: 1rem;">
                            Professional Summary
                        </h2>
                        <p style="color: #7f8c8d; line-height: 1.6;">
                            ${this.formData.bio || 'Experienced professional with a proven track record...'}
                        </p>
                        
                        ${this.formData.skills.length > 0 ? `
                        <h2 style="color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 0.5rem; margin-top: 2rem; margin-bottom: 1rem;">
                            Core Competencies
                        </h2>
                        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                            ${this.formData.skills.map(skill => `
                                <span style="background: #3498db; color: white; padding: 0.25rem 0.75rem; border-radius: 3px; font-size: 0.875rem;">
                                    ${skill}
                                </span>
                            `).join('')}
                        </div>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    }

    // Generate final portfolio
    generatePortfolio() {
        // Validate all sections
        if (!this.validateAllSections()) {
            this.showNotification('Please fill all required fields', 'error');
            return;
        }

        // Collect all data
        this.collectFormData();

        // Generate final portfolio HTML
        const finalPreview = document.getElementById('finalPreview');
        finalPreview.innerHTML = this.generateFinalPortfolioHTML();

        // Scroll to preview section
        smoothScrollTo('preview');

        // Show success message
        this.showNotification('Portfolio generated successfully!', 'success');
    }

    // Validate all sections
    validateAllSections() {
        const sections = ['personal-info', 'social-links', 'experience', 'education', 'projects'];
        
        for (const sectionId of sections) {
            if (!this.validateCurrentSection(sectionId)) {
                // Navigate to the section with error
                this.navigateToSection(sectionId);
                return false;
            }
        }
        
        return true;
    }

    // Navigate to specific section
    navigateToSection(sectionId) {
        const sections = document.querySelectorAll('.form-section');
        const targetSection = document.getElementById(sectionId);
        
        if (!targetSection) return;
        
        // Remove active class from all sections
        sections.forEach(section => section.classList.remove('active'));
        
        // Add active class to target section
        targetSection.classList.add('active');
        
        // Scroll to builder section
        smoothScrollTo('builder');
    }

    // Generate final portfolio HTML
    generateFinalPortfolioHTML() {
        const portfolioData = this.formData;
        
        return `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>${portfolioData.fullName || 'My Portfolio'}</title>
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
                <style>
                    body {
                        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                        line-height: 1.6;
                        color: #333;
                        max-width: 1200px;
                        margin: 0 auto;
                        padding: 20px;
                    }
                    
                    .portfolio-header {
                        background: linear-gradient(45deg, #4361ee, #3a0ca3);
                        color: white;
                        padding: 3rem 2rem;
                        border-radius: 12px;
                        margin-bottom: 2rem;
                    }
                    
                    .portfolio-header h1 {
                        margin: 0;
                        font-size: 2.5rem;
                    }
                    
                    .portfolio-header .title {
                        font-size: 1.2rem;
                        opacity: 0.9;
                        margin: 0.5rem 0 0;
                    }
                    
                    .section {
                        margin-bottom: 2rem;
                        padding: 2rem;
                        background: #f8f9fa;
                        border-radius: 8px;
                    }
                    
                    .section h2 {
                        color: #4361ee;
                        border-bottom: 2px solid #4361ee;
                        padding-bottom: 0.5rem;
                        margin-bottom: 1rem;
                    }
                    
                    .skills-grid {
                        display: flex;
                        flex-wrap: wrap;
                        gap: 0.5rem;
                    }
                    
                    .skill-tag {
                        background: #4361ee;
                        color: white;
                        padding: 0.5rem 1rem;
                        border-radius: 20px;
                        font-size: 0.875rem;
                    }
                    
                    .contact-info {
                        display: flex;
                        flex-wrap: wrap;
                        gap: 1rem;
                    }
                    
                    .contact-item {
                        display: flex;
                        align-items: center;
                        gap: 0.5rem;
                    }
                    
                    @media print {
                        body {
                            padding: 0;
                        }
                        
                        .section {
                            break-inside: avoid;
                        }
                    }
                </style>
            </head>
            <body>
                <header class="portfolio-header">
                    <h1>${portfolioData.fullName || 'Your Name'}</h1>
                    <p class="title">${portfolioData.jobTitle || 'Professional Title'}</p>
                </header>
                
                <section class="section" id="about">
                    <h2>About Me</h2>
                    <p>${portfolioData.bio || 'Professional bio goes here...'}</p>
                </section>
                
                <section class="section" id="contact">
                    <h2>Contact Information</h2>
                    <div class="contact-info">
                        ${portfolioData.email ? `
                            <div class="contact-item">
                                <i class="fas fa-envelope"></i>
                                <span>${portfolioData.email}</span>
                            </div>
                        ` : ''}
                        
                        ${portfolioData.phone ? `
                            <div class="contact-item">
                                <i class="fas fa-phone"></i>
                                <span>${portfolioData.phone}</span>
                            </div>
                        ` : ''}
                        
                        ${portfolioData.location ? `
                            <div class="contact-item">
                                <i class="fas fa-map-marker-alt"></i>
                                <span>${portfolioData.location}</span>
                            </div>
                        ` : ''}
                        
                        ${portfolioData.website ? `
                            <div class="contact-item">
                                <i class="fas fa-globe"></i>
                                <a href="${portfolioData.website}" target="_blank">${portfolioData.website}</a>
                            </div>
                        ` : ''}
                    </div>
                </section>
                
                ${portfolioData.skills.length > 0 ? `
                <section class="section" id="skills">
                    <h2>Skills & Expertise</h2>
                    <div class="skills-grid">
                        ${portfolioData.skills.map(skill => `
                            <span class="skill-tag">${skill}</span>
                        `).join('')}
                    </div>
                </section>
                ` : ''}
                
                ${portfolioData.linkedin || portfolioData.github || portfolioData.twitter ? `
                <section class="section" id="social">
                    <h2>Connect With Me</h2>
                    <div class="contact-info">
                        ${portfolioData.linkedin ? `
                            <div class="contact-item">
                                <i class="fab fa-linkedin"></i>
                                <a href="${portfolioData.linkedin}" target="_blank">LinkedIn</a>
                            </div>
                        ` : ''}
                        
                        ${portfolioData.github ? `
                            <div class="contact-item">
                                <i class="fab fa-github"></i>
                                <a href="${portfolioData.github}" target="_blank">GitHub</a>
                            </div>
                        ` : ''}
                        
                        ${portfolioData.twitter ? `
                            <div class="contact-item">
                                <i class="fab fa-twitter"></i>
                                <a href="${portfolioData.twitter}" target="_blank">Twitter</a>
                            </div>
                        ` : ''}
                    </div>
                </section>
                ` : ''}
                
                <footer style="text-align: center; margin-top: 3rem; padding-top: 2rem; border-top: 1px solid #dee2e6; color: #6c757d;">
                    <p>Generated with PortfolioPro • ${new Date().getFullYear()}</p>
                </footer>
                
                <script>
                    // Print functionality
                    document.addEventListener('keydown', (e) => {
                        if (e.ctrlKey && e.key === 'p') {
                            e.preventDefault();
                            window.print();
                        }
                    });
                </script>
            </body>
            </html>
        `;
    }

    // Download portfolio
    downloadPortfolio() {
        const finalPreview = document.getElementById('finalPreview');
        const portfolioHTML = finalPreview.innerHTML;
        
        // Create blob
        const blob = new Blob([portfolioHTML], { type: 'text/html' });
        
        // Create download link
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'my-portfolio.html';
        
        // Trigger download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        this.showNotification('Portfolio downloaded successfully!', 'success');
    }

    // Deploy to Vercel (simulated)
    deployToVercel() {
        this.showNotification('Deploying to Vercel...', 'info');
        
        setTimeout(() => {
            this.showNotification('Portfolio deployed successfully!', 'success');
        }, 2000);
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

    // Utility functions
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    isValidUrl(url) {
        try {
            new URL(url);
            return true;
        } catch (_) {
            return false;
        }
    }
}

// Initialize portfolio builder
const portfolioBuilder = new PortfolioBuilder();

// Global functions for HTML onclick
function addSkill() {
    portfolioBuilder.addSkill();
}

function addExperience() {
    portfolioBuilder.addExperience();
}

function addEducation() {
    portfolioBuilder.addEducation();
}

function addProject() {
    portfolioBuilder.addProject();
}

function navigateForm(direction) {
    if (direction > 0) {
        portfolioBuilder.navigateToNextSection();
    } else {
        portfolioBuilder.navigateToPrevSection();
    }
}

function generatePortfolio() {
    portfolioBuilder.generatePortfolio();
}

function downloadPortfolio() {
    portfolioBuilder.downloadPortfolio();
}

function deployToVercel() {
    portfolioBuilder.deployToVercel();
}

function scrollToBuilder() {
    smoothScrollTo('builder');
}