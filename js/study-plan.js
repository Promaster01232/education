// Study Plan JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initStudyPlan();
    loadStudyPlan();
    setupPlanInteractions();
    loadGoals();
});

function initStudyPlan() {
    // Set current date
    updateCurrentDate();
    
    // Initialize tabs
    setupPlanTabs();
    
    // Initialize weekly calendar
    setupWeeklyCalendar();
}

function updateCurrentDate() {
    const now = new Date();
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        dateElement.textContent = now.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
    
    // Update week display
    const weekElement = document.getElementById('current-week');
    if (weekElement) {
        const weekNumber = getWeekNumber(now);
        weekElement.textContent = `Week ${weekNumber}, ${now.getFullYear()}`;
    }
}

function getWeekNumber(date) {
    const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    const pastDaysOfYear = (date - firstDayOfYear) / 86400000;
    return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
}

function setupPlanTabs() {
    const tabs = document.querySelectorAll('.plan-tab');
    const contents = document.querySelectorAll('.plan-content');
    
    tabs.forEach(tab => {
        if (!tab.id || tab.id !== 'generate-plan') {
            tab.addEventListener('click', function() {
                const tabName = this.getAttribute('data-tab');
                
                // Update active tab
                tabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Show corresponding content
                contents.forEach(content => {
                    content.classList.remove('active');
                    if (content.id === `${tabName}-plan` || content.id === `${tabName}-section`) {
                        content.classList.add('active');
                    }
                });
            });
        }
    });
}

function loadStudyPlan() {
    // Load today's plan from localStorage or generate default
    const savedPlan = JSON.parse(localStorage.getItem('daily_plan') || 'null');
    
    if (savedPlan) {
        displayDailyPlan(savedPlan);
    } else {
        generateDefaultPlan();
    }
    
    // Load study stats
    loadStudyStats();
}

function generateDefaultPlan() {
    const defaultPlan = [
        {
            time: '09:00 - 10:00',
            title: 'Mathematics Practice',
            description: 'Algebra: Quadratic Equations',
            status: 'completed'
        },
        {
            time: '11:00 - 12:30',
            title: 'Physics Chapter',
            description: "Newton's Laws of Motion",
            status: 'in-progress'
        },
        {
            time: '14:00 - 15:00',
            title: 'English Practice',
            description: 'Grammar: Tenses & Articles',
            status: 'upcoming'
        },
        {
            time: '15:00 - 15:30',
            title: 'Break Time',
            description: 'Take a 30-minute break',
            status: 'break'
        },
        {
            time: '16:00 - 17:30',
            title: 'Practice Test',
            description: 'Mathematics Topic Test - Algebra',
            status: 'upcoming'
        }
    ];
    
    displayDailyPlan(defaultPlan);
    savePlan(defaultPlan);
}

function displayDailyPlan(plan) {
    const timeline = document.querySelector('.daily-timeline');
    if (!timeline) return;
    
    timeline.innerHTML = plan.map(item => `
        <div class="timeline-item ${item.status}">
            <div class="timeline-time">${item.time}</div>
            <div class="timeline-content">
                <div class="timeline-header">
                    <h3>${item.title}</h3>
                    <span class="status-badge ${item.status}">${getStatusText(item.status)}</span>
                </div>
                <p>${item.description}</p>
                <div class="timeline-actions">
                    ${item.status === 'completed' ? `
                        <button class="btn-review">
                            <i class="fas fa-redo"></i> Review
                        </button>
                        <button class="btn-notes">
                            <i class="fas fa-sticky-note"></i> Notes
                        </button>
                    ` : item.status === 'in-progress' ? `
                        <button class="btn-start" onclick="startStudySession('${item.title}')">
                            <i class="fas fa-play"></i> Continue
                        </button>
                        <button class="btn-reschedule">
                            <i class="fas fa-clock"></i> Reschedule
                        </button>
                    ` : item.status === 'upcoming' ? `
                        <button class="btn-start" onclick="startStudySession('${item.title}')">
                            <i class="fas fa-play"></i> Start
                        </button>
                        <button class="btn-snooze">
                            <i class="fas fa-clock"></i> Snooze
                        </button>
                    ` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

function getStatusText(status) {
    const statusMap = {
        'completed': 'Completed',
        'in-progress': 'In Progress',
        'upcoming': 'Upcoming',
        'break': 'Break'
    };
    return statusMap[status] || status;
}

function savePlan(plan) {
    localStorage.setItem('daily_plan', JSON.stringify(plan));
}

function loadStudyStats() {
    // Load from localStorage or use defaults
    const stats = JSON.parse(localStorage.getItem('study_stats') || '{}');
    
    const defaultStats = {
        streak: 7,
        totalStudyTime: 45, // hours
        productivity: 85,
        points: 1250
    };
    
    const finalStats = { ...defaultStats, ...stats };
    
    // Update UI
    document.getElementById('streak-days').textContent = `${finalStats.streak} Days`;
    document.getElementById('study-time').textContent = `${finalStats.totalStudyTime}h`;
    
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers[1]) statNumbers[1].textContent = `${finalStats.totalStudyTime}h`;
    if (statNumbers[2]) statNumbers[2].textContent = `${finalStats.productivity}%`;
    if (statNumbers[3]) statNumbers[3].textContent = finalStats.points;
}

function setupPlanInteractions() {
    // Date navigation
    const prevDayBtn = document.getElementById('prev-day');
    const nextDayBtn = document.getElementById('next-day');
    
    if (prevDayBtn) {
        prevDayBtn.addEventListener('click', () => navigateDay(-1));
    }
    
    if (nextDayBtn) {
        nextDayBtn.addEventListener('click', () => navigateDay(1));
    }
    
    // Week navigation
    const prevWeekBtn = document.getElementById('prev-week');
    const nextWeekBtn = document.getElementById('next-week');
    
    if (prevWeekBtn) {
        prevWeekBtn.addEventListener('click', () => navigateWeek(-1));
    }
    
    if (nextWeekBtn) {
        nextWeekBtn.addEventListener('click', () => navigateWeek(1));
    }
    
    // Generate plan button
    const generateBtn = document.getElementById('generate-plan');
    if (generateBtn) {
        generateBtn.addEventListener('click', generateAIPlan);
    }
    
    // Generate AI plan form
    const generateAIBtn = document.getElementById('generate-ai-plan');
    if (generateAIBtn) {
        generateAIBtn.addEventListener('click', generateCustomAIPlan);
    }
    
    // Add goal button
    const addGoalBtn = document.getElementById('add-goal');
    if (addGoalBtn) {
        addGoalBtn.addEventListener('click', addNewGoal);
    }
    
    // Range inputs
    const studyHours = document.getElementById('study-hours');
    const studyDays = document.getElementById('study-days');
    
    if (studyHours) {
        studyHours.addEventListener('input', function() {
            document.getElementById('hours-value').textContent = `${this.value} hours/day`;
        });
    }
    
    if (studyDays) {
        studyDays.addEventListener('input', function() {
            document.getElementById('days-value').textContent = `${this.value} days/week`;
        });
    }
}

function navigateDay(direction) {
    // This would load plan for previous/next day
    alert(`Would load plan for ${direction > 0 ? 'next' : 'previous'} day`);
    // In real app, this would fetch plan for that date
}

function navigateWeek(direction) {
    alert(`Would load plan for ${direction > 0 ? 'next' : 'previous'} week`);
    // In real app, this would fetch weekly plan
}

function setupWeeklyCalendar() {
    const calendar = document.querySelector('.weekly-calendar');
    if (!calendar) return;
    
    // Generate calendar for current week
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    
    let calendarHTML = '<div class="week-days">';
    
    // Day headers
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    days.forEach(day => {
        calendarHTML += `<div class="day-header">${day}</div>`;
    });
    calendarHTML += '</div>';
    
    calendarHTML += '<div class="week-grid">';
    
    // Generate days
    for (let i = 0; i < 7; i++) {
        const day = new Date(startOfWeek);
        day.setDate(startOfWeek.getDate() + i);
        
        const date = day.getDate();
        const month = day.getMonth() + 1;
        
        // Sample study sessions for each day
        const sessions = getStudySessionsForDay(day);
        
        calendarHTML += `
            <div class="day-cell ${i === new Date().getDay() ? 'today' : ''}">
                <div class="day-date">${date}/${month}</div>
                <div class="day-sessions">
                    ${sessions.map(session => `
                        <div class="session ${session.type}">
                            <span class="session-time">${session.time}</span>
                            <span class="session-subject">${session.subject}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    calendarHTML += '</div>';
    calendar.innerHTML = calendarHTML;
}

function getStudySessionsForDay(date) {
    // This would normally come from the study plan
    // For demo, generate random sessions
    const subjects = ['Math', 'Physics', 'English', 'Chemistry', 'Programming'];
    const sessions = [];
    
    // 0-3 sessions per day
    const sessionCount = Math.floor(Math.random() * 4);
    
    for (let i = 0; i < sessionCount; i++) {
        const hour = 9 + Math.floor(Math.random() * 8); // Between 9 AM and 5 PM
        const subject = subjects[Math.floor(Math.random() * subjects.length)];
        
        sessions.push({
            time: `${hour}:00`,
            subject: subject,
            type: ['study', 'test', 'review'][Math.floor(Math.random() * 3)]
        });
    }
    
    return sessions;
}

function generateAIPlan() {
    // Show AI plan generator section
    document.querySelector('.ai-plan-generator').scrollIntoView({ behavior: 'smooth' });
}

function generateCustomAIPlan() {
    const goalType = document.getElementById('goal-type').value;
    const studyHours = document.getElementById('study-hours').value;
    const studyDays = document.getElementById('study-days').value;
    const startDate = document.getElementById('start-date').value;
    const targetDate = document.getElementById('target-date').value;
    
    if (!startDate || !targetDate) {
        alert('Please select start and target dates');
        return;
    }
    
    // Generate plan based on inputs
    const plan = generateStudyPlan({
        goalType,
        dailyHours: parseInt(studyHours),
        weeklyDays: parseInt(studyDays),
        startDate: new Date(startDate),
        targetDate: new Date(targetDate)
    });
    
    // Display generated plan
    displayGeneratedPlan(plan);
    
    // Save plan
    saveGeneratedPlan(plan);
}

function generateStudyPlan(config) {
    // This would use AI to generate a personalized plan
    // For demo, return a sample plan
    
    const days = Math.ceil((config.targetDate - config.startDate) / (1000 * 60 * 60 * 24));
    const totalStudyHours = days * config.dailyHours;
    
    return {
        id: Date.now(),
        title: `${config.goalType} Study Plan`,
        description: `Generated plan for ${config.goalType} preparation`,
        config: config,
        totalDays: days,
        totalStudyHours: totalStudyHours,
        dailySchedule: generateDailySchedule(config),
        milestones: generateMilestones(config, days),
        createdAt: new Date().toISOString()
    };
}

function generateDailySchedule(config) {
    // Generate sample daily schedule
    const schedules = {
        exam: [
            { time: '09:00-10:30', activity: 'Concept Study', subject: 'Mathematics' },
            { time: '11:00-12:30', activity: 'Practice Problems', subject: 'Physics' },
            { time: '14:00-15:30', activity: 'Revision', subject: 'Chemistry' },
            { time: '16:00-17:00', activity: 'Test Practice', subject: 'Mixed' }
        ],
        course: [
            { time: '10:00-11:30', activity: 'Video Lectures', subject: 'Course Topic' },
            { time: '12:00-13:00', activity: 'Reading', subject: 'Course Material' },
            { time: '15:00-16:00', activity: 'Assignments', subject: 'Practice' }
        ],
        skill: [
            { time: '09:00-10:30', activity: 'Learning', subject: 'New Concept' },
            { time: '11:00-12:00', activity: 'Practice', subject: 'Hands-on' },
            { time: '16:00-17:00', activity: 'Project Work', subject: 'Application' }
        ]
    };
    
    return schedules[config.goalType] || schedules.exam;
}

function generateMilestones(config, totalDays) {
    const milestones = [];
    const weekCount = Math.ceil(totalDays / 7);
    
    for (let i = 1; i <= weekCount; i++) {
        milestones.push({
            week: i,
            target: `Complete ${i * 5}% of syllabus`,
            activities: [
                `Week ${i} review`,
                `Practice test ${i}`,
                `Concept mastery check`
            ]
        });
    }
    
    return milestones;
}

function displayGeneratedPlan(plan) {
    const modal = document.createElement('div');
    modal.className = 'plan-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2><i class="fas fa-magic"></i> AI Study Plan Generated!</h2>
                <button class="close-modal">&times;</button>
            </div>
            <div class="modal-body">
                <h3>${plan.title}</h3>
                <p>${plan.description}</p>
                
                <div class="plan-summary">
                    <div class="summary-item">
                        <i class="fas fa-calendar"></i>
                        <div>
                            <span class="label">Duration</span>
                            <span class="value">${plan.totalDays} days</span>
                        </div>
                    </div>
                    <div class="summary-item">
                        <i class="fas fa-clock"></i>
                        <div>
                            <span class="label">Total Study Time</span>
                            <span class="value">${plan.totalStudyHours} hours</span>
                        </div>
                    </div>
                    <div class="summary-item">
                        <i class="fas fa-bullseye"></i>
                        <div>
                            <span class="label">Study Days/Week</span>
                            <span class="value">${plan.config.weeklyDays} days</span>
                        </div>
                    </div>
                </div>
                
                <h4>Daily Schedule:</h4>
                <div class="daily-schedule">
                    ${plan.dailySchedule.map(item => `
                        <div class="schedule-item">
                            <span class="time">${item.time}</span>
                            <span class="activity">${item.activity}</span>
                            <span class="subject">${item.subject}</span>
                        </div>
                    `).join('')}
                </div>
                
                <h4>Weekly Milestones:</h4>
                <div class="milestones">
                    ${plan.milestones.slice(0, 4).map(milestone => `
                        <div class="milestone">
                            <h5>Week ${milestone.week}</h5>
                            <p>${milestone.target}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn-apply-plan" onclick="applyGeneratedPlan(${plan.id})">
                    <i class="fas fa-check"></i> Apply This Plan
                </button>
                <button class="btn-customize-plan">
                    <i class="fas fa-edit"></i> Customize
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Style the modal
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        padding: 20px;
    `;
    
    modal.querySelector('.modal-content').style.cssText = `
        background: white;
        border-radius: 15px;
        max-width: 800px;
        max-height: 80vh;
        overflow-y: auto;
        padding: 2rem;
    `;
    
    // Close modal
    modal.querySelector('.close-modal').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

function applyGeneratedPlan(planId) {
    // Apply the generated plan
    alert('Study plan applied successfully!');
    // In real app, this would save as current plan
    window.location.reload();
}

function saveGeneratedPlan(plan) {
    let generatedPlans = JSON.parse(localStorage.getItem('generated_plans') || '[]');
    generatedPlans.push(plan);
    localStorage.setItem('generated_plans', JSON.stringify(generatedPlans));
}

function loadGoals() {
    const goals = JSON.parse(localStorage.getItem('study_goals') || '[]');
    
    if (goals.length === 0) {
        // Add sample goals
        const sampleGoals = [
            {
                id: 1,
                title: 'Mathematics Mastery',
                description: 'Complete Algebra and Calculus courses with 90%+ scores',
                priority: 'high',
                progress: 65,
                targetDate: '2024-12-15'
            },
            {
                id: 2,
                title: 'Physics Fundamentals',
                description: 'Master Mechanics and Thermodynamics concepts',
                priority: 'medium',
                progress: 40,
                targetDate: '2024-11-30'
            },
            {
                id: 3,
                title: 'Programming Skills',
                description: 'Learn Python programming basics',
                priority: 'low',
                progress: 25,
                targetDate: '2025-01-15'
            }
        ];
        
        localStorage.setItem('study_goals', JSON.stringify(sampleGoals));
        displayGoals(sampleGoals);
    } else {
        displayGoals(goals);
    }
}

function displayGoals(goals) {
    const goalsGrid = document.querySelector('.goals-grid');
    if (!goalsGrid) return;
    
    goalsGrid.innerHTML = goals.map(goal => `
        <div class="goal-card">
            <div class="goal-header">
                <h3>${goal.title}</h3>
                <span class="goal-priority ${goal.priority}">${goal.priority} Priority</span>
            </div>
            <p>${goal.description}</p>
            <div class="goal-progress">
                <div class="progress-bar">
                    <div class="progress" style="width: ${goal.progress}%"></div>
                </div>
                <span class="progress-text">${goal.progress}% Complete</span>
            </div>
            <div class="goal-deadline">
                <i class="fas fa-calendar"></i>
                <span>Target: ${new Date(goal.targetDate).toLocaleDateString()}</span>
            </div>
            <div class="goal-actions">
                <button class="btn-edit-goal" onclick="editGoal(${goal.id})">Edit</button>
                <button class="btn-track-goal" onclick="trackGoal(${goal.id})">Track</button>
            </div>
        </div>
    `).join('');
}

function addNewGoal() {
    const title = prompt('Enter goal title:');
    if (!title) return;
    
    const description = prompt('Enter goal description:');
    if (!description) return;
    
    const priority = prompt('Priority (high/medium/low):', 'medium');
    if (!['high', 'medium', 'low'].includes(priority)) {
        alert('Priority must be high, medium, or low');
        return;
    }
    
    const targetDate = prompt('Target date (YYYY-MM-DD):', 
        new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
    
    const newGoal = {
        id: Date.now(),
        title,
        description,
        priority,
        progress: 0,
        targetDate
    };
    
    let goals = JSON.parse(localStorage.getItem('study_goals') || '[]');
    goals.push(newGoal);
    localStorage.setItem('study_goals', JSON.stringify(goals));
    
    displayGoals(goals);
}

function editGoal(goalId) {
    let goals = JSON.parse(localStorage.getItem('study_goals') || '[]');
    const goalIndex = goals.findIndex(g => g.id === goalId);
    
    if (goalIndex === -1) return;
    
    const goal = goals[goalIndex];
    
    const newProgress = prompt('Update progress (0-100):', goal.progress);
    if (newProgress !== null) {
        const progress = parseInt(newProgress);
        if (!isNaN(progress) && progress >= 0 && progress <= 100) {
            goals[goalIndex].progress = progress;
            localStorage.setItem('study_goals', JSON.stringify(goals));
            displayGoals(goals);
        } else {
            alert('Please enter a number between 0 and 100');
        }
    }
}

function trackGoal(goalId) {
    alert('Goal tracking would open detailed tracking view');
    // In real app, this would show detailed progress tracking
}

// Global function for starting study sessions
window.startStudySession = function(sessionTitle) {
    alert(`Starting: ${sessionTitle}`);
    // In real app, this would start a timer and track the session
};

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        generateStudyPlan,
        getStatusText,
        getWeekNumber,
        generateDailySchedule
    };
}