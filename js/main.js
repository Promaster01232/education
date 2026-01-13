// Main JavaScript File - Common Functions

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    }
    
    // Tab Switching Functionality
    function setupTabs(tabButtonsSelector, tabContentsSelector, activeClass = 'active') {
        const tabButtons = document.querySelectorAll(tabButtonsSelector);
        const tabContents = document.querySelectorAll(tabContentsSelector);
        
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons and contents
                tabButtons.forEach(btn => btn.classList.remove(activeClass));
                tabContents.forEach(content => content.classList.remove(activeClass));
                
                // Add active class to clicked button and corresponding content
                button.classList.add(activeClass);
                const tabId = button.getAttribute('data-tab');
                const tabContent = document.getElementById(tabId);
                if (tabContent) {
                    tabContent.classList.add(activeClass);
                }
            });
        });
    }
    
    // Setup tab functionality for different pages
    setupTabs('.profile-tab', '.tab-content');
    setupTabs('.plan-tab', '.plan-content');
    setupTabs('.tab-btn', '.tab-content');
    setupTabs('.method-tab', '.method-content');
    
    // Form Validation
    function validateForm(formId) {
        const form = document.getElementById(formId);
        if (!form) return;
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    showError(input, 'This field is required');
                    isValid = false;
                } else {
                    clearError(input);
                    
                    // Email validation
                    if (input.type === 'email') {
                        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        if (!emailRegex.test(input.value)) {
                            showError(input, 'Please enter a valid email address');
                            isValid = false;
                        }
                    }
                    
                    // Password validation
                    if (input.type === 'password' && input.id === 'password') {
                        if (input.value.length < 6) {
                            showError(input, 'Password must be at least 6 characters');
                            isValid = false;
                        }
                    }
                    
                    // Confirm password validation
                    if (input.type === 'password' && input.id === 'confirm-password') {
                        const password = document.getElementById('password');
                        if (password && input.value !== password.value) {
                            showError(input, 'Passwords do not match');
                            isValid = false;
                        }
                    }
                }
            });
            
            if (isValid) {
                showSuccess('Form submitted successfully!');
                // In a real app, you would submit to server here
                // form.submit();
            }
        });
    }
    
    // Error handling functions
    function showError(input, message) {
        const formGroup = input.closest('.form-group');
        if (!formGroup) return;
        
        let errorElement = formGroup.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            formGroup.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
        errorElement.style.color = '#ff4757';
        errorElement.style.fontSize = '0.85rem';
        errorElement.style.marginTop = '0.25rem';
        
        input.style.borderColor = '#ff4757';
    }
    
    function clearError(input) {
        const formGroup = input.closest('.form-group');
        if (!formGroup) return;
        
        const errorElement = formGroup.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
        
        input.style.borderColor = '#e0e0e0';
    }
    
    function showSuccess(message) {
        // Create or find success message container
        let successContainer = document.querySelector('.success-message');
        if (!successContainer) {
            successContainer = document.createElement('div');
            successContainer.className = 'success-message';
            document.body.appendChild(successContainer);
        }
        
        // Style the success message
        successContainer.textContent = message;
        successContainer.style.position = 'fixed';
        successContainer.style.top = '20px';
        successContainer.style.right = '20px';
        successContainer.style.background = '#4CAF50';
        successContainer.style.color = 'white';
        successContainer.style.padding = '1rem 1.5rem';
        successContainer.style.borderRadius = '5px';
        successContainer.style.zIndex = '9999';
        successContainer.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
        successContainer.style.animation = 'slideIn 0.3s ease';
        
        // Remove after 3 seconds
        setTimeout(() => {
            successContainer.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (successContainer.parentNode) {
                    successContainer.parentNode.removeChild(successContainer);
                }
            }, 300);
        }, 3000);
    }
    
    // Add CSS animations for success message
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    // Initialize form validation
    validateForm('login-form');
    validateForm('register-form');
    validateForm('profile-form');
    validateForm('password-form');
    
    // Show/Hide Password Toggle
    const showPasswordButtons = document.querySelectorAll('.show-password');
    showPasswordButtons.forEach(button => {
        button.addEventListener('click', function() {
            const passwordInput = this.closest('.password-input').querySelector('input');
            const icon = this.querySelector('i');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.className = 'fas fa-eye-slash';
            } else {
                passwordInput.type = 'password';
                icon.className = 'fas fa-eye';
            }
        });
    });
    
    // Password Strength Meter
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            const strengthBar = this.closest('.form-group').querySelector('.strength-bar .progress');
            const strengthText = this.closest('.form-group').querySelector('.strength-text');
            
            if (!strengthBar || !strengthText) return;
            
            const password = this.value;
            let strength = 0;
            
            // Length check
            if (password.length >= 8) strength += 25;
            if (password.length >= 12) strength += 25;
            
            // Character variety checks
            if (/[a-z]/.test(password)) strength += 15;
            if (/[A-Z]/.test(password)) strength += 15;
            if (/[0-9]/.test(password)) strength += 10;
            if (/[^A-Za-z0-9]/.test(password)) strength += 10;
            
            // Update UI
            strengthBar.style.width = strength + '%';
            
            if (strength < 50) {
                strengthBar.style.background = '#ff4757';
                strengthText.textContent = 'Password strength: Weak';
            } else if (strength < 75) {
                strengthBar.style.background = '#FFA500';
                strengthText.textContent = 'Password strength: Medium';
            } else {
                strengthBar.style.background = '#4CAF50';
                strengthText.textContent = 'Password strength: Strong';
            }
        });
    }
    
    // Logout Functionality
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                // Clear any stored user data
                localStorage.removeItem('user');
                localStorage.removeItem('auth_token');
                // Redirect to home page
                window.location.href = 'index.html';
            }
        });
    }
    
    // Theme Switcher
    const themeRadios = document.querySelectorAll('input[name="theme"]');
    themeRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const theme = this.value;
            document.body.className = theme;
            localStorage.setItem('theme', theme);
        });
    });
    
    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.body.className = savedTheme;
        const radio = document.querySelector(`input[name="theme"][value="${savedTheme}"]`);
        if (radio) radio.checked = true;
    }
    
    // Back to Top Button
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTop.className = 'back-to-top';
    backToTop.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #4A00E0, #8E2DE2);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        box-shadow: 0 5px 15px rgba(74, 0, 224, 0.3);
        z-index: 1000;
        transition: all 0.3s ease;
    `;
    document.body.appendChild(backToTop);
    
    backToTop.addEventListener('mouseenter', () => {
        backToTop.style.transform = 'translateY(-5px)';
    });
    
    backToTop.addEventListener('mouseleave', () => {
        backToTop.style.transform = 'translateY(0)';
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.style.display = 'flex';
        } else {
            backToTop.style.display = 'none';
        }
    });
    
    // Load user data if available
    const user = localStorage.getItem('user');
    if (user) {
        try {
            const userData = JSON.parse(user);
            // Update UI with user data
            const usernameElements = document.querySelectorAll('#username, #greeting-name, #student-name');
            usernameElements.forEach(el => {
                if (el && userData.name) {
                    el.textContent = userData.name;
                }
            });
            
            const emailElement = document.getElementById('email');
            if (emailElement && userData.email) {
                emailElement.textContent = userData.email;
            }
            
            const fullNameElement = document.getElementById('full-name');
            if (fullNameElement && userData.name) {
                fullNameElement.textContent = userData.name;
            }
        } catch (e) {
            console.error('Error parsing user data:', e);
        }
    }
    
    // Admin Panel Navigation
    const adminMenuLinks = document.querySelectorAll('.admin-menu a');
    adminMenuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            
            // Hide all content sections
            document.querySelectorAll('.admin-content').forEach(section => {
                section.style.display = 'none';
            });
            
            // Show target section
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.style.display = 'block';
            }
            
            // Update active menu item
            adminMenuLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
});

// Helper function to format dates
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Helper function to format time
function formatTime(minutes) {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
}

// Export functions for use in other modules
window.formatDate = formatDate;
window.formatTime = formatTime;