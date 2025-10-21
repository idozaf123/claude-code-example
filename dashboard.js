// Load user information
async function loadUserInfo() {
    try {
        const response = await fetch('/api/user');
        if (response.ok) {
            const data = await response.json();
            document.getElementById('username').textContent = data.user.username;
        } else {
            // If not authenticated, redirect to home
            window.location.href = '/';
        }
    } catch (error) {
        console.error('Error loading user info:', error);
        window.location.href = '/';
    }
}

// Logout functionality
document.getElementById('logoutBtn').addEventListener('click', async () => {
    try {
        const response = await fetch('/api/logout', {
            method: 'POST'
        });

        if (response.ok) {
            window.location.href = '/';
        } else {
            alert('Logout failed. Please try again.');
        }
    } catch (error) {
        console.error('Logout error:', error);
        alert('Connection error. Please try again.');
    }
});

// Animate progress bars on load
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.budget-progress, .goal-progress, .progress-bar');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });
}

// Menu item interactivity
const menuItems = document.querySelectorAll('.menu-item');
menuItems.forEach(item => {
    item.addEventListener('click', function() {
        menuItems.forEach(i => i.classList.remove('active'));
        this.classList.add('active');
    });
});

// Add hover effect to cards
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.16)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
    });
});

// Interactive transaction items
const transactionItems = document.querySelectorAll('.transaction-item');
transactionItems.forEach(item => {
    item.addEventListener('click', function() {
        alert('Transaction details would be shown here');
    });
});

// Goal items interactivity
const goalItems = document.querySelectorAll('.goal-item');
goalItems.forEach(item => {
    item.addEventListener('click', function() {
        alert('Goal details and editing options would be shown here');
    });
});

// View all transactions button
const viewAllBtn = document.querySelector('.view-all-btn');
if (viewAllBtn) {
    viewAllBtn.addEventListener('click', function() {
        alert('Full transaction history would be shown here');
    });
}

// Sidebar menu tooltips
menuItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        const text = this.querySelector('span:last-child').textContent;
        this.setAttribute('title', text);
    });
});

// Simulate real-time updates (demo purposes)
function simulateUpdates() {
    // This would be connected to real data in production
    setInterval(() => {
        const summaryValues = document.querySelectorAll('.summary-value');
        // Add subtle pulse effect to show "live" data
        summaryValues.forEach(value => {
            value.style.opacity = '0.7';
            setTimeout(() => {
                value.style.opacity = '1';
            }, 300);
        });
    }, 30000); // Every 30 seconds
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
    loadUserInfo();
    animateProgressBars();
    simulateUpdates();
    console.log('Dashboard loaded successfully');
});

// Handle visibility change to refresh data when user returns
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        loadUserInfo();
    }
});
