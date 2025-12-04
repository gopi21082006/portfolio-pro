// Authentication Service for PortfolioPro
class AuthService {
    constructor() {
        this.apiBaseUrl = 'http://localhost:8080/api'; // Spring Boot backend URL
        this.currentUser = null;
        this.initFirebase();
        this.checkAuthState();
    }

    // Initialize Firebase
    initFirebase() {
        // Firebase Configuration
        const firebaseConfig = {
            apiKey: "YOUR_FIREBASE_API_KEY",
            authDomain: "your-project.firebaseapp.com",
            projectId: "your-project-id",
            storageBucket: "your-project.appspot.com",
            messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
            appId: "YOUR_APP_ID"
        };

        // Initialize Firebase
        if (!firebase.apps.length) {
            firebase.initializeApp(firebaseConfig);
        }
        
        this.auth = firebase.auth();
        this.provider = new firebase.auth.GoogleAuthProvider();
        
        // Add scopes
        this.provider.addScope('profile');
        this.provider.addScope('email');
        
        // Set up auth state listener
        this.auth.onAuthStateChanged((user) => {
            this.handleAuthStateChange(user);
        });
    }

    // Check initial auth state
    checkAuthState() {
        const userData = this.getUserData();
        if (userData) {
            this.currentUser = userData;
            this.updateUI(true);
        }
    }

    // Sign in with Google
    async signInWithGoogle() {
        try {
            this.showNotification('Signing in...', 'info');
            
            const result = await this.auth.signInWithPopup(this.provider);
            const idToken = await result.user.getIdToken();
            
            // Verify token with backend
            const response = await this.verifyTokenWithBackend(idToken);
            
            if (response.status === 'success') {
                this.currentUser = {
                    ...response,
                    photoURL: result.user.photoURL
                };
                
                this.saveUserData(this.currentUser);
                this.updateUI(true);
                this.showNotification('Successfully signed in!', 'success');
                
                // Load saved portfolio if exists
                this.loadUserPortfolio();
            }
            
        } catch (error) {
            console.error('Sign in error:', error);
            this.showNotification('Sign in failed: ' + error.message, 'error');
        }
    }

    // Verify token with Spring Boot backend
    async verifyTokenWithBackend(idToken) {
        try {
            const response = await fetch(`${this.apiBaseUrl}/auth/verify`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ idToken })
            });

            if (!response.ok) {
                throw new Error('Token verification failed');
            }

            return await response.json();
        } catch (error) {
            console.error('Token verification error:', error);
            throw error;
        }
    }

    // Handle auth state changes
    async handleAuthStateChange(user) {
        if (user) {
            const idToken = await user.getIdToken();
            const response = await this.verifyTokenWithBackend(idToken);
            
            if (response.status === 'success') {
                this.currentUser = {
                    ...response,
                    photoURL: user.photoURL
                };
                this.saveUserData(this.currentUser);
                this.updateUI(true);
            }
        } else {
            this.currentUser = null;
            this.clearUserData();
            this.updateUI(false);
        }
    }

    // Sign out
    async signOut() {
        try {
            await this.auth.signOut();
            this.currentUser = null;
            this.clearUserData();
            this.showNotification('Successfully signed out', 'success');
        } catch (error) {
            console.error('Sign out error:', error);
            this.showNotification('Sign out failed', 'error');
        }
    }

    // Save user data to localStorage
    saveUserData(userData) {
        localStorage.setItem('portfolio_user', JSON.stringify(userData));
    }

    // Get user data from localStorage
    getUserData() {
        const userData = localStorage.getItem('portfolio_user');
        return userData ? JSON.parse(userData) : null;
    }

    // Clear user data
    clearUserData() {
        localStorage.removeItem('portfolio_user');
        localStorage.removeItem('portfolio_data');
    }

    // Update UI based on auth state
    updateUI(isSignedIn) {
        const authButtons = document.getElementById('authButtons');
        const userInfo = document.getElementById('userInfo');
        const authNotice = document.getElementById('authNotice');
        const saveBtn = document.getElementById('saveBtn');
        const loadBtn = document.getElementById('loadBtn');

        if (isSignedIn && this.currentUser) {
            // Show user info
            authButtons.style.display = 'none';
            userInfo.style.display = 'flex';
            
            // Update user info
            document.getElementById('userName').textContent = this.currentUser.name || this.currentUser.email;
            
            if (this.currentUser.photoURL) {
                document.getElementById('userAvatar').src = this.currentUser.photoURL;
            }
            
            // Hide auth notice
            authNotice.style.display = 'none';
            
            // Enable save and load buttons
            if (saveBtn) saveBtn.disabled = false;
            if (loadBtn) loadBtn.disabled = false;
            
            // Update form with user data
            this.prefillUserData();
            
        } else {
            // Show auth buttons
            authButtons.style.display = 'block';
            userInfo.style.display = 'none';
            
            // Show auth notice
            authNotice.style.display = 'block';
            
            // Disable save and load buttons
            if (saveBtn) saveBtn.disabled = true;
            if (loadBtn) loadBtn.disabled = true;
        }
    }

    // Prefill form with user data
    prefillUserData() {
        if (!this.currentUser) return;
        
        const emailInput = document.getElementById('email');
        if (emailInput && this.currentUser.email && !emailInput.value) {
            emailInput.value = this.currentUser.email;
        }
    }

    // Save portfolio to backend
    async savePortfolio(portfolioData) {
        if (!this.currentUser) {
            this.showNotification('Please sign in to save your portfolio', 'error');
            return false;
        }

        try {
            this.showNotification('Saving portfolio...', 'info');
            
            const response = await fetch(`${this.apiBaseUrl}/portfolio/save/${this.currentUser.uid}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(portfolioData)
            });

            if (!response.ok) {
                throw new Error('Failed to save portfolio');
            }

            this.showNotification('Portfolio saved successfully!', 'success');
            return true;
            
        } catch (error) {
            console.error('Save portfolio error:', error);
            this.showNotification('Failed to save portfolio', 'error');
            return false;
        }
    }

    // Load portfolio from backend
    async loadPortfolio() {
        if (!this.currentUser) {
            this.showNotification('Please sign in to load your portfolio', 'error');
            return null;
        }

        try {
            this.showNotification('Loading portfolio...', 'info');
            
            const response = await fetch(`${this.apiBaseUrl}/portfolio/load/${this.currentUser.uid}`);
            
            if (!response.ok) {
                throw new Error('Failed to load portfolio');
            }

            const data = await response.json();
            
            if (Object.keys(data).length > 0) {
                this.showNotification('Portfolio loaded successfully!', 'success');
                return data;
            } else {
                this.showNotification('No saved portfolio found', 'info');
                return null;
            }
            
        } catch (error) {
            console.error('Load portfolio error:', error);
            this.showNotification('Failed to load portfolio', 'error');
            return null;
        }
    }

    // Load user portfolio
    async loadUserPortfolio() {
        const portfolioData = await this.loadPortfolio();
        if (portfolioData) {
            // Populate form with loaded data
            this.populateFormWithData(portfolioData);
        }
    }

    // Populate form with data
    populateFormWithData(data) {
        try {
            // Personal Information
            if (data.fullName) document.getElementById('fullName').value = data.fullName;
            if (data.jobTitle) document.getElementById('jobTitle').value = data.jobTitle;
            if (data.email) document.getElementById('email').value = data.email;
            if (data.phone) document.getElementById('phone').value = data.phone;
            if (data.bio) document.getElementById('bio').value = data.bio;
            if (data.location) document.getElementById('location').value = data.location;
            if (data.website) document.getElementById('website').value = data.website;
            
            // Social Links
            if (data.linkedin) document.getElementById('linkedin').value = data.linkedin;
            if (data.github) document.getElementById('github').value = data.github;
            if (data.twitter) document.getElementById('twitter').value = data.twitter;
            if (data.dribbble) document.getElementById('dribbble').value = data.dribbble;
            
            // Skills
            if (data.skills && Array.isArray(data.skills)) {
                const skillsList = document.getElementById('skillsList');
                skillsList.innerHTML = '';
                data.skills.forEach(skill => {
                    this.addSkillToDisplay(skill);
                });
            }
            
            // TODO: Add population for experience, education, projects
            
            this.showNotification('Form populated with saved data', 'success');
        } catch (error) {
            console.error('Error populating form:', error);
        }
    }

    // Add skill to display
    addSkillToDisplay(skill) {
        const skillsList = document.getElementById('skillsList');
        const skillTag = document.createElement('div');
        skillTag.className = 'skill-tag';
        skillTag.innerHTML = `
            ${skill}
            <button class="remove-skill" onclick="removeSkill(this)">×</button>
        `;
        skillsList.appendChild(skillTag);
    }

    // Show notification
    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());

        // Create new notification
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

    // Get current user
    getCurrentUser() {
        return this.currentUser;
    }

    // Check if user is authenticated
    isAuthenticated() {
        return this.currentUser !== null;
    }

    // Get user ID
    getUserId() {
        return this.currentUser ? this.currentUser.uid : null;
    }
}

// Initialize auth service
const authService = new AuthService();

// Global functions for HTML onclick
function signInWithGoogle() {
    authService.signInWithGoogle();
}

function signOut() {
    authService.signOut();
}

async function savePortfolio() {
    // Get form data
    const portfolioData = {
        fullName: document.getElementById('fullName').value,
        jobTitle: document.getElementById('jobTitle').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        bio: document.getElementById('bio').value,
        location: document.getElementById('location').value,
        website: document.getElementById('website').value,
        linkedin: document.getElementById('linkedin').value,
        github: document.getElementById('github').value,
        twitter: document.getElementById('twitter').value,
        dribbble: document.getElementById('dribbble').value,
        skills: Array.from(document.querySelectorAll('.skill-tag')).map(tag => 
            tag.textContent.replace('×', '').trim()
        ),
        // Add other fields as needed
        timestamp: new Date().toISOString()
    };

    const saved = await authService.savePortfolio(portfolioData);
    return saved;
}

async function loadSavedPortfolio() {
    const portfolioData = await authService.loadPortfolio();
    if (portfolioData) {
        authService.populateFormWithData(portfolioData);
    }
}