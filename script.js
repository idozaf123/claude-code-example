// Modal Management
const modal = document.getElementById('authModal');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const closeBtn = document.querySelector('.close');

// Buttons
const loginBtn = document.getElementById('loginBtn');
const getStartedBtn = document.getElementById('getStartedBtn');
const ctaBtn = document.getElementById('ctaBtn');
const showRegisterLink = document.getElementById('showRegister');
const showLoginLink = document.getElementById('showLogin');

// Forms
const loginFormElement = document.getElementById('loginFormElement');
const registerFormElement = document.getElementById('registerFormElement');

// Error displays
const loginError = document.getElementById('loginError');
const registerError = document.getElementById('registerError');

// Open modal functions
function openLoginModal() {
    modal.style.display = 'block';
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
    clearErrors();
}

function openRegisterModal() {
    modal.style.display = 'block';
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
    clearErrors();
}

// Close modal
function closeModal() {
    modal.style.display = 'none';
    clearForms();
    clearErrors();
}

// Clear forms
function clearForms() {
    loginFormElement.reset();
    registerFormElement.reset();
}

// Clear errors
function clearErrors() {
    loginError.classList.remove('show');
    registerError.classList.remove('show');
    loginError.textContent = '';
    registerError.textContent = '';
}

// Show error
function showError(element, message) {
    element.textContent = message;
    element.classList.add('show');
}

// Event Listeners
loginBtn.addEventListener('click', openLoginModal);
getStartedBtn.addEventListener('click', openRegisterModal);
ctaBtn.addEventListener('click', openRegisterModal);
closeBtn.addEventListener('click', closeModal);

showRegisterLink.addEventListener('click', (e) => {
    e.preventDefault();
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
    clearErrors();
});

showLoginLink.addEventListener('click', (e) => {
    e.preventDefault();
    registerForm.style.display = 'none';
    loginForm.style.display = 'block';
    clearErrors();
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Password validation function
function validatePassword(password) {
    if (password.length < 8) {
        return 'Password must be at least 8 characters long';
    }
    if (password.length > 12) {
        return 'Password must not exceed 12 characters';
    }
    return null;
}

// Login Form Submission
loginFormElement.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();

    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!username || !password) {
        showError(loginError, 'Please fill in all fields');
        return;
    }

    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.ok) {
            // Success - redirect to dashboard
            alert('Login successful! Welcome back.');
            window.location.href = '/dashboard.html';
        } else {
            showError(loginError, data.error || 'Login failed. Please try again.');
        }
    } catch (error) {
        showError(loginError, 'Connection error. Please try again later.');
        console.error('Login error:', error);
    }
});

// Register Form Submission
registerFormElement.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();

    const username = document.getElementById('registerUsername').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;

    // Validation
    if (!username || !password || !confirmPassword) {
        showError(registerError, 'Please fill in all fields');
        return;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
        showError(registerError, passwordError);
        return;
    }

    if (password !== confirmPassword) {
        showError(registerError, 'Passwords do not match');
        return;
    }

    try {
        const response = await fetch('/api/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.ok) {
            // Success - show login form
            alert('Account created successfully! Please login.');
            registerForm.style.display = 'none';
            loginForm.style.display = 'block';
            clearForms();
        } else {
            showError(registerError, data.error || 'Registration failed. Please try again.');
        }
    } catch (error) {
        showError(registerError, 'Connection error. Please try again later.');
        console.error('Registration error:', error);
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.12)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
    }

    lastScroll = currentScroll;
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature cards and other elements
document.querySelectorAll('.feature-card, .step, .stat').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// Interactive hover effects for finance cards
const financeCards = document.querySelectorAll('.finance-card');
financeCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Add ripple effect to buttons
document.querySelectorAll('.btn-primary, .btn-login').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple CSS dynamically
const style = document.createElement('style');
style.textContent = `
    .btn-primary, .btn-login {
        position: relative;
        overflow: hidden;
    }
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Real-time password validation feedback
const registerPassword = document.getElementById('registerPassword');
const passwordHint = document.querySelector('.password-hint');

if (registerPassword && passwordHint) {
    registerPassword.addEventListener('input', (e) => {
        const password = e.target.value;
        const length = password.length;

        if (length === 0) {
            passwordHint.style.color = '#5D6D7E';
            passwordHint.textContent = 'Password must be between 8-12 characters';
        } else if (length < 8) {
            passwordHint.style.color = '#E74C3C';
            passwordHint.textContent = `Password too short (${length}/8 minimum)`;
        } else if (length > 12) {
            passwordHint.style.color = '#E74C3C';
            passwordHint.textContent = `Password too long (${length}/12 maximum)`;
        } else {
            passwordHint.style.color = '#7BC9A6';
            passwordHint.textContent = `Password strength: Good (${length} characters)`;
        }
    });
}

// Prevent console errors if dashboard doesn't exist yet
console.log('FamilyFinance Landing Page Loaded');
