// Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize dashboard
    loadDashboardData();
    setupDashboardInteractions();
    updateGreeting();
    
    // Check if user is logged in
    checkAuth();
});

function checkAuth() {
    const user = localStorage.getItem('user');
    const authToken = localStorage.getItem('auth_token');
    
    if (!user || !authToken) {
        // Redirect to login if not authenticated
        window.location.href = 'login.html';
        return;
    }
}

function loadDashboardData() {
    // Load user data
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    
    // Update UI with user data
    updateUserInfo(user);
    
    // Load dashboard stats
    loadDashboardStats();
    
    // Load today's plan
    loadTodaysPlan();
    
    // Load recent activity
    loadRecentActivity();
}

function updateUserInfo(user) {
    // Update username in multiple places
    const usernameElements = document.querySelectorAll('#username, #greeting-name, #student-name');
    usernameElements.forEach(el => {
        if (el && user.name) {
            el.textContent = user.name;
        }
    });
    
    // Update other user info
    const userLevelElement = document.querySelector('.user-level');
    if (userLevelElement && user.educationLevel) {
        userLevelElement.textContent = user.educationLevel;
    }
}

function updateGreeting() {
    const greetingElement = document.getElementById('greeting-name');
    const hour = new Date().getHours();
    let greeting = 'Hello';
    
    if (hour < 12) greeting = 'Good morning';
    else if (hour < 18) greeting = 'Good afternoon';
    else greeting = 'Good evening';
    
    if (greetingElement) {
        const name = greetingElement.textContent || 'Student';
        greetingElement.textContent = name;
        greetingElement.closest('.welcome-section').querySelector('h1').innerHTML = 
            `${greeting}, <span id="greeting-name">${name}</span>! 👋`;
    }
}

function loadDashboardStats() {
    // Simulate loading stats from API
    const stats = {
        activeCourses: 5,
        avgScore: '78%',
        studyHours: '24h',
        streakDays: '7 days',
        testsTaken: 12,
        avgTestScore: '78%',
        totalTestTime: '5h 30m',
        bestScore: '95%'
    };
    
    // Update stats cards
    Object.keys(stats).forEach(statId => {
        const element = document.getElementById(statId);
        if (element) {
            element.textContent = stats[statId];
        }
    });
}

function loadTodaysPlan() {
    // Sample plan data
    const todayPlan = [
        {
            time: '09:00 AM',
            title: 'Mathematics Practice',
            description: 'Algebra: Quadratic Equations',
            status: 'completed'
        },
        {
            time: '11:00 AM',
            title: 'Physics Chapter',
            description: "Newton's Laws of Motion",
            status: 'pending'
        },
        {
            time: '02:00 PM',
            title: 'English Practice',
            description: 'Grammar: Tenses & Articles',
            status: 'upcoming'
        },
        {
            time: '03:00 PM',
            title: 'Break Time',
            description: 'Take a 30-minute break',
            status: 'break'
        },
        {
            time: '04:00 PM',
            title: 'Practice Test',
            description: 'Mathematics Topic Test - Algebra',
            status: 'upcoming'
        }
    ];
    
    const planContainer = document.querySelector('.plan-items');
    if (!planContainer) return;
    
    // Clear existing plan items
    planContainer.innerHTML = '';
    
    // Add plan items
    todayPlan.forEach(item => {
        const planItem = document.createElement('div');
        planItem.className = 'plan-item';
        planItem.innerHTML = `
            <div class="plan-time">${item.time}</div>
            <div class="plan-details">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
            </div>
            <span class="plan-status ${item.status}">${getStatusText(item.status)}</span>
        `;
        
        // Add click event
        planItem.addEventListener('click', () => {
            if (item.status === 'upcoming') {
                startStudySession(item);
            } else if (item.status === 'pending') {
                continueStudySession(item);
            }
        });
        
        planContainer.appendChild(planItem);
    });
}

function getStatusText(status) {
    const statusMap = {
        'completed': 'Completed',
        'pending': 'In Progress',
        'upcoming': 'Upcoming',
        'break': 'Break'
    };
    return statusMap[status] || status;
}

function loadRecentActivity() {
    // Sample activity data
    const activities = [
        {
            type: 'ai-tutor',
            title: 'AI Tutor Session',
            description: 'Asked about photosynthesis in plants',
            time: '2 hours ago'
        },
        {
            type: 'test',
            title: 'Test Completed',
            description: 'Mathematics Quiz: Scored 85%',
            time: 'Yesterday'
        },
        {
            type: 'course',
            title: 'Course Progress',
            description: 'Completed Chapter 3 in Python Course',
            time: '2 days ago'
        },
        {
            type: 'achievement',
            title: 'Badge Earned',
            description: 'Earned "Fast Learner" Badge',
            time: '3 days ago'
        }
    ];
    
    const activityContainer = document.querySelector('.activity-list');
    if (!activityContainer) return;
    
    // Clear existing activities
    activityContainer.innerHTML = '';
    
    // Add activities
    activities.forEach(activity => {
        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        activityItem.innerHTML = `
            <div class="activity-icon">
                <i class="fas ${getActivityIcon(activity.type)}"></i>
            </div>
            <div class="activity-details">
                <h3>${activity.title}</h3>
                <p>${activity.description}</p>
                <span class="activity-time">${activity.time}</span>
            </div>
        `;
        
        activityContainer.appendChild(activityItem);
    });
}

function getActivityIcon(type) {
    const iconMap = {
        'ai-tutor': 'fa-robot',
        'test': 'fa-file-alt',
        'course': 'fa-book',
        'achievement': 'fa-trophy'
    };
    return iconMap[type] || 'fa-check-circle';
}

function setupDashboardInteractions() {
    // Quick action buttons
    const quickActions = document.querySelectorAll('.quick-action');
    quickActions.forEach(action => {
        action.addEventListener('click', function(e) {
            e.preventDefault();
            const actionType = this.querySelector('span').textContent;
            
            switch(actionType) {
                case 'Ask AI Tutor':
                    window.location.href = 'ai-tutor.html';
                    break;
                case 'Start Test':
                    window.location.href = 'tests.html';
                    break;
                case 'Solve Doubt':
                    window.location.href = 'doubt-solver.html';
                    break;
                case 'Add Study Time':
                    window.location.href = 'study-plan.html';
                    break;
            }
        });
    });
    
    // Mark plan item as complete
    document.addEventListener('click', function(e) {
        if (e.target.closest('.plan-status')) {
            const statusElement = e.target.closest('.plan-status');
            const planItem = statusElement.closest('.plan-item');
            
            if (statusElement.classList.contains('upcoming')) {
                if (confirm('Start this study session?')) {
                    statusElement.classList.remove('upcoming');
                    statusElement.classList.add('pending');
                    statusElement.textContent = 'In Progress';
                    
                    // Update plan item styling
                    planItem.style.backgroundColor = '#fff3cd';
                }
            } else if (statusElement.classList.contains('pending')) {
                if (confirm('Mark as completed?')) {
                    statusElement.classList.remove('pending');
                    statusElement.classList.add('completed');
                    statusElement.textContent = 'Completed';
                    
                    // Update plan item styling
                    planItem.style.backgroundColor = '#d4edda';
                    
                    // Update study hours
                    updateStudyHours(1); // Add 1 hour
                }
            }
        }
    });
    
    // View all plan button
    const viewAllBtn = document.querySelector('.btn-view-all');
    if (viewAllBtn) {
        viewAllBtn.addEventListener('click', function() {
            window.location.href = 'study-plan.html';
        });
    }
}

function startStudySession(item) {
    alert(`Starting: ${item.title}\n${item.description}`);
    
    // In a real app, this would:
    // 1. Start a timer
    // 2. Track study session
    // 3. Update progress
}

function continueStudySession(item) {
    alert(`Continuing: ${item.title}\n${item.description}`);
    
    // In a real app, this would:
    // 1. Resume from last saved point
    // 2. Continue tracking
}

function updateStudyHours(hours) {
    const studyHoursElement = document.getElementById('study-hours');
    if (studyHoursElement) {
        const currentHours = parseInt(studyHoursElement.textContent);
        if (!isNaN(currentHours)) {
            studyHoursElement.textContent = `${currentHours + hours}h`;
        }
    }
}

// Refresh dashboard data periodically
setInterval(() => {
    if (document.visibilityState === 'visible') {
        updateGreeting();
        // Could refresh other real-time data here
    }
}, 60000); // Every minute

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        loadDashboardData,
        updateGreeting,
        loadDashboardStats
    };
}