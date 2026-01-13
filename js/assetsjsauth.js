// Authentication JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize from main.js
    if (typeof validateForm === 'function') {
        validateForm('login-form');
        validateForm('register-form');
    }
    
    // Login Form Handler
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const remember = document.getElementById('remember')?.checked;
            
            // Simple client-side validation
            if (!email || !password) {
                alert('Please fill in all fields');
                return;
            }
            
            // Simulate API call
            simulateLogin({ email, password, remember })
                .then(response => {
                    if (response.success) {
                        // Store user data
                        localStorage.setItem('user', JSON.stringify(response.user));
                        localStorage.setItem('auth_token', response.token);
                        
                        if (remember) {
                            localStorage.setItem('remember_me', 'true');
                        }
                        
                        // Redirect to dashboard
                        window.location.href = 'dashboard.html';
                    } else {
                        alert(response.message || 'Login failed');
                    }
                })
                .catch(error => {
                    console.error('Login error:', error);
                    alert('An error occurred during login');
                });
        });
    }
    
    // Register Form Handler
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('fullname').value,
                email: document.getElementById('email').value,
                password: document.getElementById('password').value,
                educationLevel: document.getElementById('education-level').value,
                interests: getSelectedInterests(),
                agreeTerms: document.getElementById('terms').checked
            };
            
            // Validation
            if (!formData.name || !formData.email || !formData.password || !formData.educationLevel) {
                alert('Please fill in all required fields');
                return;
            }
            
            if (!formData.agreeTerms) {
                alert('Please agree to the terms and conditions');
                return;
            }
            
            // Password strength check
            if (formData.password.length < 6) {
                alert('Password must be at least 6 characters long');
                return;
            }
            
            // Simulate API call
            simulateRegistration(formData)
                .then(response => {
                    if (response.success) {
                        // Store user data
                        localStorage.setItem('user', JSON.stringify(response.user));
                        localStorage.setItem('auth_token', response.token);
                        
                        // Show success message
                        alert('Registration successful! Welcome to AI Learning Platform.');
                        
                        // Redirect to dashboard
                        window.location.href = 'dashboard.html';
                    } else {
                        alert(response.message || 'Registration failed');
                    }
                })
                .catch(error => {
                    console.error('Registration error:', error);
                    alert('An error occurred during registration');
                });
        });
        
        // Interest selection
        const interestTags = document.querySelectorAll('.interest-tag');
        const selectedInterests = new Set();
        
        interestTags.forEach(tag => {
            tag.addEventListener('click', function() {
                const interest = this.getAttribute('data-interest');
                
                if (selectedInterests.has(interest)) {
                    selectedInterests.delete(interest);
                    this.classList.remove('selected');
                } else {
                    if (selectedInterests.size < 5) { // Limit to 5 interests
                        selectedInterests.add(interest);
                        this.classList.add('selected');
                    } else {
                        alert('You can select up to 5 interests');
                    }
                }
                
                // Update hidden input or store in data attribute
                updateInterestsInput(selectedInterests);
            });
        });
        
        // Interest input
        const interestsInput = document.getElementById('interests-input');
        if (interestsInput) {
            interestsInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    const interest = this.value.trim();
                    
                    if (interest && selectedInterests.size < 5) {
                        // Add custom interest
                        selectedInterests.add(interest);
                        
                        // Create and add new tag
                        const newTag = document.createElement('span');
                        newTag.className = 'interest-tag selected';
                        newTag.textContent = interest;
                        newTag.setAttribute('data-interest', interest);
                        
                        // Add click handler to new tag
                        newTag.addEventListener('click', function() {
                            selectedInterests.delete(interest);
                            this.remove();
                            updateInterestsInput(selectedInterests);
                        });
                        
                        document.querySelector('.interest-tags').appendChild(newTag);
                        this.value = '';
                        updateInterestsInput(selectedInterests);
                    } else if (selectedInterests.size >= 5) {
                        alert('You can select up to 5 interests');
                    }
                }
            });
        }
    }
    
    // Social Login Buttons
    const socialButtons = document.querySelectorAll('.btn-social');
    socialButtons.forEach(button => {
        button.addEventListener('click', function() {
            const provider = this.classList.contains('google') ? 'google' : 'microsoft';
            
            // In a real app, this would redirect to OAuth provider
            alert(`${provider.charAt(0).toUpperCase() + provider.slice(1)} login would be implemented here`);
            
            // For demo purposes, simulate successful login
            if (confirm(`Demo: Would you like to simulate ${provider} login?`)) {
                simulateSocialLogin(provider)
                    .then(response => {
                        if (response.success) {
                            localStorage.setItem('user', JSON.stringify(response.user));
                            localStorage.setItem('auth_token', response.token);
                            window.location.href = 'dashboard.html';
                        }
                    });
            }
        });
    });
    
    // Forgot Password
    const forgotPasswordLink = document.querySelector('.forgot-password');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            
            const email = prompt('Please enter your email address to reset password:');
            if (email) {
                // Validate email
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    alert('Please enter a valid email address');
                    return;
                }
                
                // Simulate password reset request
                simulatePasswordReset(email)
                    .then(response => {
                        if (response.success) {
                            alert('Password reset instructions have been sent to your email.');
                        } else {
                            alert(response.message || 'Failed to send reset instructions');
                        }
                    })
                    .catch(() => {
                        alert('An error occurred. Please try again.');
                    });
            }
        });
    }
});

// Helper Functions
function getSelectedInterests() {
    const selectedTags = document.querySelectorAll('.interest-tag.selected');
    return Array.from(selectedTags).map(tag => tag.getAttribute('data-interest'));
}

function updateInterestsInput(interests) {
    // This function would update a hidden input or form data
    console.log('Selected interests:', Array.from(interests));
}

// Simulation Functions (Replace with real API calls in production)
function simulateLogin(credentials) {
    return new Promise((resolve) => {
        setTimeout(() => {
            // Demo user data
            const demoUsers = [
                { email: 'student@example.com', password: 'password123', name: 'John Doe' },
                { email: 'test@example.com', password: 'test123', name: 'Test Student' }
            ];
            
            const user = demoUsers.find(u => 
                u.email === credentials.email && u.password === credentials.password
            );
            
            if (user) {
                resolve({
                    success: true,
                    user: {
                        id: 1,
                        name: user.name,
                        email: user.email,
                        educationLevel: 'College',
                        interests: ['Mathematics', 'Science', 'Programming']
                    },
                    token: 'demo_jwt_token_here',
                    message: 'Login successful'
                });
            } else {
                resolve({
                    success: false,
                    message: 'Invalid email or password'
                });
            }
        }, 1000); // Simulate network delay
    });
}

function simulateRegistration(userData) {
    return new Promise((resolve) => {
        setTimeout(() => {
            // Check if email already exists (in demo)
            const existingUsers = JSON.parse(localStorage.getItem('demo_users') || '[]');
            const emailExists = existingUsers.some(u => u.email === userData.email);
            
            if (emailExists) {
                resolve({
                    success: false,
                    message: 'Email already registered'
                });
                return;
            }
            
            // Create new user
            const newUser = {
                id: existingUsers.length + 1,
                name: userData.name,
                email: userData.email,
                educationLevel: userData.educationLevel,
                interests: userData.interests,
                createdAt: new Date().toISOString()
            };
            
            // Save to local storage for demo
            existingUsers.push(newUser);
            localStorage.setItem('demo_users', JSON.stringify(existingUsers));
            
            resolve({
                success: true,
                user: newUser,
                token: 'demo_registration_token_here',
                message: 'Registration successful'
            });
        }, 1500);
    });
}

function simulateSocialLogin(provider) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                success: true,
                user: {
                    id: 100,
                    name: provider === 'google' ? 'Google User' : 'Microsoft User',
                    email: `${provider}.user@example.com`,
                    educationLevel: 'General',
                    interests: ['General Learning']
                },
                token: `${provider}_demo_token`
            });
        }, 1000);
    });
}

function simulatePasswordReset(email) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                success: true,
                message: 'Reset email sent (demo)'
            });
        }, 1000);
    });
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        simulateLogin,
        simulateRegistration,
        simulateSocialLogin,
        simulatePasswordReset
    };
}