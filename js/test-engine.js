// Test Engine JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Check which page we're on
    if (document.querySelector('.tests-container')) {
        initTestsPage();
    } else if (document.querySelector('.test-session-container')) {
        initTestSession();
    }
});

// Test data
const testData = {
    tests: [
        {
            id: 1,
            title: 'Algebra Basics Test',
            description: 'Test your understanding of basic algebraic concepts',
            subject: 'mathematics',
            type: 'topic',
            level: 'easy',
            duration: 15,
            questions: 10,
            attempts: 1250,
            avgScore: '72%'
        },
        {
            id: 2,
            title: 'Complete Mathematics Assessment',
            description: 'Comprehensive mathematics test covering all topics',
            subject: 'mathematics',
            type: 'mock',
            level: 'medium',
            duration: 60,
            questions: 25,
            attempts: 850,
            avgScore: '65%'
        },
        {
            id: 3,
            title: 'Physics Fundamentals Quiz',
            description: 'Test your physics basics and concepts',
            subject: 'physics',
            type: 'topic',
            level: 'easy',
            duration: 20,
            questions: 15,
            attempts: 980,
            avgScore: '68%'
        },
        {
            id: 4,
            title: 'Chemistry Advanced Test',
            description: 'Advanced chemistry concepts and problem solving',
            subject: 'chemistry',
            type: 'chapter',
            level: 'hard',
            duration: 45,
            questions: 30,
            attempts: 520,
            avgScore: '58%'
        },
        {
            id: 5,
            title: 'English Grammar Mastery',
            description: 'Test your English grammar and vocabulary',
            subject: 'english',
            type: 'adaptive',
            level: 'medium',
            duration: 30,
            questions: 20,
            attempts: 1200,
            avgScore: '75%'
        },
        {
            id: 6,
            title: 'JEE Mathematics Mock Test',
            description: 'Full-length JEE mathematics practice test',
            subject: 'mathematics',
            type: 'mock',
            level: 'hard',
            duration: 180,
            questions: 75,
            attempts: 320,
            avgScore: '52%'
        }
    ],
    
    questions: [
        {
            id: 1,
            testId: 1,
            text: "Solve for x: 2x + 5 = 15",
            type: "mcq",
            options: ["x = 5", "x = 10", "x = 7.5", "x = 20"],
            correctAnswer: 0,
            explanation: "Subtract 5 from both sides: 2x = 10, then divide by 2: x = 5",
            difficulty: "easy",
            topic: "Linear Equations"
        },
        {
            id: 2,
            testId: 1,
            text: "What is the solution to x² - 5x + 6 = 0?",
            type: "mcq",
            options: ["x = 2, 3", "x = -2, -3", "x = 1, 6", "x = -1, -6"],
            correctAnswer: 0,
            explanation: "Factor the quadratic: (x-2)(x-3)=0, so x=2 or x=3",
            difficulty: "medium",
            topic: "Quadratic Equations"
        },
        {
            id: 3,
            testId: 1,
            text: "Simplify: 3(x + 4) - 2(x - 1)",
            type: "mcq",
            options: ["x + 14", "x + 10", "5x + 10", "x + 2"],
            correctAnswer: 0,
            explanation: "3(x+4) = 3x+12, -2(x-1) = -2x+2, sum: x+14",
            difficulty: "easy",
            topic: "Algebraic Expressions"
        }
    ]
};

let currentTest = null;
let currentQuestionIndex = 0;
let userAnswers = {};
let testTimer = null;
let timeRemaining = 0;
let testStarted = false;

function initTestsPage() {
    loadTests();
    setupTestFilters();
    loadRecommendedTests();
    loadTestStats();
    loadUpcomingTests();
    setupTestGeneration();
}

function loadTests() {
    const testsGrid = document.getElementById('tests-grid');
    if (!testsGrid) return;
    
    // Clear existing tests
    testsGrid.innerHTML = '';
    
    // Filter tests
    const filteredTests = filterTests();
    
    if (filteredTests.length === 0) {
        testsGrid.innerHTML = `
            <div class="no-tests">
                <i class="fas fa-search"></i>
                <h3>No tests found</h3>
                <p>Try adjusting your filters</p>
            </div>
        `;
        return;
    }
    
    // Create test cards
    filteredTests.forEach(test => {
        const testCard = createTestCard(test);
        testsGrid.appendChild(testCard);
    });
}

function filterTests(filterType = null) {
    const subjectFilter = document.getElementById('subject-filter')?.value || 'all';
    const levelFilter = document.getElementById('level-filter')?.value || 'all';
    const durationFilter = document.getElementById('duration-filter')?.value || 'all';
    
    return testData.tests.filter(test => {
        // Filter by type if specified
        if (filterType && filterType !== test.type) {
            return false;
        }
        
        // Subject filter
        if (subjectFilter !== 'all' && subjectFilter !== test.subject) {
            return false;
        }
        
        // Level filter
        if (levelFilter !== 'all' && levelFilter !== test.level) {
            return false;
        }
        
        // Duration filter
        if (durationFilter !== 'all') {
            const duration = test.duration;
            if (durationFilter === 'short' && duration > 15) return false;
            if (durationFilter === 'medium' && (duration <= 15 || duration > 30)) return false;
            if (durationFilter === 'long' && duration <= 30) return false;
        }
        
        return true;
    });
}

function createTestCard(test) {
    const card = document.createElement('div');
    card.className = 'test-card';
    
    card.innerHTML = `
        <div class="test-header">
            <h3>${test.title}</h3>
            <p>${test.description}</p>
        </div>
        <div class="test-body">
            <div class="test-meta">
                <span><i class="fas fa-book"></i> ${test.subject}</span>
                <span><i class="fas fa-clock"></i> ${test.duration} min</span>
                <span><i class="fas fa-question-circle"></i> ${test.questions} Q</span>
            </div>
            <div class="test-difficulty ${test.level}">${test.level}</div>
            <p class="test-description">Average Score: ${test.avgScore} | Attempts: ${test.attempts}</p>
            <button class="btn-start-test" data-test-id="${test.id}">
                <i class="fas fa-play"></i> Start Test
            </button>
        </div>
    `;
    
    return card;
}

function setupTestFilters() {
    // Apply filter button
    const applyFilterBtn = document.getElementById('apply-filter');
    if (applyFilterBtn) {
        applyFilterBtn.addEventListener('click', loadTests);
    }
    
    // Type filter buttons
    window.filterTests = function(type) {
        const filtered = testData.tests.filter(test => test.type === type);
        loadFilteredTests(filtered, `${type.charAt(0).toUpperCase() + type.slice(1)} Tests`);
    };
    
    // Quick filter by subject
    const subjectFilter = document.getElementById('subject-filter');
    if (subjectFilter) {
        subjectFilter.addEventListener('change', loadTests);
    }
    
    const levelFilter = document.getElementById('level-filter');
    if (levelFilter) {
        levelFilter.addEventListener('change', loadTests);
    }
    
    const durationFilter = document.getElementById('duration-filter');
    if (durationFilter) {
        durationFilter.addEventListener('change', loadTests);
    }
}

function loadFilteredTests(tests, title) {
    const testsGrid = document.getElementById('tests-grid');
    if (!testsGrid) return;
    
    testsGrid.innerHTML = '';
    
    if (tests.length === 0) {
        testsGrid.innerHTML = `
            <div class="no-tests">
                <i class="fas fa-search"></i>
                <h3>No ${title.toLowerCase()} found</h3>
                <p>Try different filters</p>
            </div>
        `;
        return;
    }
    
    tests.forEach(test => {
        const testCard = createTestCard(test);
        testsGrid.appendChild(testCard);
    });
    
    // Scroll to tests section
    testsGrid.scrollIntoView({ behavior: 'smooth' });
}

function loadRecommendedTests() {
    const recommendedContainer = document.getElementById('recommended-tests');
    if (!recommendedContainer) return;
    
    // In a real app, this would be based on user's learning history
    const recommended = testData.tests.slice(0, 3);
    
    recommendedContainer.innerHTML = recommended.map(test => `
        <div class="test-card recommended">
            <div class="test-header">
                <h3>${test.title}</h3>
                <p>${test.description}</p>
            </div>
            <div class="test-body">
                <div class="test-meta">
                    <span><i class="fas fa-book"></i> ${test.subject}</span>
                    <span><i class="fas fa-clock"></i> ${test.duration} min</span>
                </div>
                <button class="btn-start-test" data-test-id="${test.id}">
                    <i class="fas fa-play"></i> Take Test
                </button>
            </div>
        </div>
    `).join('');
}

function loadTestStats() {
    // Sample stats - in real app, this would come from user data
    const stats = {
        'tests-taken': 12,
        'avg-test-score': '78%',
        'total-test-time': '5h 30m',
        'best-score': '95%'
    };
    
    Object.keys(stats).forEach(statId => {
        const element = document.getElementById(statId);
        if (element) {
            element.textContent = stats[statId];
        }
    });
}

function loadUpcomingTests() {
    const upcomingContainer = document.getElementById('upcoming-tests');
    if (!upcomingContainer) return;
    
    // Sample upcoming tests
    const upcoming = [
        { title: 'Weekly Mathematics Challenge', date: 'Tomorrow, 10:00 AM', duration: '30 min' },
        { title: 'Physics Monthly Test', date: 'Oct 30, 2024', duration: '45 min' },
        { title: 'English Proficiency Test', date: 'Nov 5, 2024', duration: '60 min' }
    ];
    
    upcomingContainer.innerHTML = upcoming.map(test => `
        <div class="upcoming-test">
            <div class="upcoming-test-info">
                <h4>${test.title}</h4>
                <p><i class="fas fa-calendar"></i> ${test.date}</p>
                <p><i class="fas fa-clock"></i> ${test.duration}</p>
            </div>
            <button class="btn-remind">
                <i class="fas fa-bell"></i> Remind Me
            </button>
        </div>
    `).join('');
}

function setupTestGeneration() {
    const generateBtn = document.getElementById('generate-test');
    if (!generateBtn) return;
    
    generateBtn.addEventListener('click', function() {
        const subject = document.getElementById('custom-subject').value;
        const topic = document.getElementById('custom-topic').value;
        const questions = document.getElementById('custom-questions').value;
        const duration = document.getElementById('custom-duration').value;
        
        if (!topic.trim()) {
            alert('Please enter a topic');
            return;
        }
        
        // Generate custom test
        const customTest = {
            id: Date.now(),
            title: `${subject} - ${topic}`,
            description: `Custom test on ${topic}`,
            subject: subject,
            type: 'custom',
            level: 'medium',
            duration: parseInt(duration),
            questions: parseInt(questions),
            attempts: 0,
            avgScore: 'N/A'
        };
        
        // Store custom test
        let customTests = JSON.parse(localStorage.getItem('custom_tests') || '[]');
        customTests.push(customTest);
        localStorage.setItem('custom_tests', JSON.stringify(customTests));
        
        alert(`Custom test generated: ${customTest.title}\n${questions} questions, ${duration} minutes`);
        
        // Clear form
        document.getElementById('custom-topic').value = '';
        document.getElementById('custom-questions').value = 10;
        document.getElementById('custom-duration').value = 30;
    });
}

// Test Session Functions
function initTestSession() {
    // Get test ID from URL or localStorage
    const urlParams = new URLSearchParams(window.location.search);
    const testId = urlParams.get('test') || localStorage.getItem('current_test');
    
    if (!testId) {
        window.location.href = 'tests.html';
        return;
    }
    
    // Load test
    currentTest = testData.tests.find(t => t.id == testId);
    if (!currentTest) {
        // Check custom tests
        const customTests = JSON.parse(localStorage.getItem('custom_tests') || '[]');
        currentTest = customTests.find(t => t.id == testId);
    }
    
    if (!currentTest) {
        alert('Test not found');
        window.location.href = 'tests.html';
        return;
    }
    
    // Initialize test session
    setupTestSession();
    
    // Show instructions modal
    showInstructions();
}

function setupTestSession() {
    // Update test info
    document.getElementById('test-title').textContent = currentTest.title;
    document.getElementById('test-subject').textContent = currentTest.subject;
    document.getElementById('test-duration').textContent = currentTest.duration + ':00';
    document.getElementById('test-questions').textContent = currentTest.questions;
    
    // Set timer
    timeRemaining = currentTest.duration * 60;
    updateTimerDisplay();
    
    // Initialize question numbers
    generateQuestionNumbers();
    
    // Load first question
    loadQuestion(0);
    
    // Setup event listeners
    setupTestEventListeners();
}

function showInstructions() {
    const modal = document.getElementById('instructions-modal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

function hideInstructions() {
    const modal = document.getElementById('instructions-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function setupTestEventListeners() {
    // Start test button
    const startBtn = document.getElementById('start-test');
    if (startBtn) {
        startBtn.addEventListener('click', startTest);
    }
    
    // Cancel test button
    const cancelBtn = document.getElementById('cancel-test');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to cancel the test?')) {
                window.location.href = 'tests.html';
            }
        });
    }
    
    // Navigation buttons
    const prevBtn = document.getElementById('prev-question');
    const nextBtn = document.getElementById('next-question');
    
    if (prevBtn) prevBtn.addEventListener('click', () => navigateQuestion(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => navigateQuestion(1));
    
    // Mark for review
    const markBtn = document.getElementById('mark-review');
    if (markBtn) {
        markBtn.addEventListener('click', toggleMarkForReview);
    }
    
    // Clear response
    const clearBtn = document.getElementById('clear-response');
    if (clearBtn) {
        clearBtn.addEventListener('click', clearResponse);
    }
    
    // Submit test
    const submitBtn = document.getElementById('submit-test');
    if (submitBtn) {
        submitBtn.addEventListener('click', submitTest);
    }
    
    // End test
    const endBtn = document.getElementById('end-test');
    if (endBtn) {
        endBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to end the test?')) {
                submitTest();
            }
        });
    }
    
    // AI Help
    const helpBtn = document.getElementById('toggle-help');
    if (helpBtn) {
        helpBtn.addEventListener('click', showAIHelp);
    }
}

function startTest() {
    testStarted = true;
    hideInstructions();
    
    // Start timer
    startTimer();
    
    // Enable all controls
    document.querySelectorAll('.btn-nav, #mark-review, #clear-response').forEach(btn => {
        btn.disabled = false;
    });
}

function startTimer() {
    testTimer = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        
        if (timeRemaining <= 0) {
            clearInterval(testTimer);
            submitTest();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    
    const timerElement = document.getElementById('time-left');
    if (timerElement) {
        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    
    // Update time left in header
    const timeLeftElement = document.getElementById('time-left');
    if (timeLeftElement) {
        timeLeftElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
}

function generateQuestionNumbers() {
    const container = document.getElementById('question-numbers');
    if (!container) return;
    
    container.innerHTML = '';
    
    for (let i = 1; i <= currentTest.questions; i++) {
        const numberDiv = document.createElement('div');
        numberDiv.className = 'question-number';
        numberDiv.textContent = i;
        numberDiv.dataset.index = i - 1;
        
        if (i === 1) {
            numberDiv.classList.add('current');
        }
        
        numberDiv.addEventListener('click', () => {
            const index = parseInt(numberDiv.dataset.index);
            loadQuestion(index);
        });
        
        container.appendChild(numberDiv);
    }
}

function loadQuestion(index) {
    if (index < 0 || index >= currentTest.questions) return;
    
    currentQuestionIndex = index;
    
    // Update current question number display
    document.getElementById('current-question-number').textContent = index + 1;
    
    // Update question numbers highlighting
    document.querySelectorAll('.question-number').forEach((num, i) => {
        num.classList.remove('current');
        if (i === index) {
            num.classList.add('current');
        }
        
        // Update answered status
        if (userAnswers[i]) {
            num.classList.add('answered');
        } else {
            num.classList.remove('answered');
        }
        
        // Update marked status
        if (userAnswers[i] && userAnswers[i].marked) {
            num.classList.add('marked-review');
        } else {
            num.classList.remove('marked-review');
        }
    });
    
    // Update answered count
    updateAnsweredCount();
    
    // Load question content
    displayQuestion(index);
}

function displayQuestion(index) {
    // For demo, use sample questions. In real app, fetch from server
    const question = testData.questions[index] || {
        text: `Sample question ${index + 1}: What is ${index + 1} * ${index + 1}?`,
        type: 'mcq',
        options: [
            `${(index + 1) * (index + 1)}`,
            `${(index + 1) * index}`,
            `${index * index}`,
            `${(index + 2) * (index + 1)}`
        ],
        correctAnswer: 0,
        explanation: `Because ${index + 1} × ${index + 1} = ${(index + 1) * (index + 1)}`,
        difficulty: index % 3 === 0 ? 'easy' : index % 3 === 1 ? 'medium' : 'hard',
        topic: 'Sample Topic'
    };
    
    // Display question text
    const questionContent = document.getElementById('question-content');
    if (questionContent) {
        questionContent.innerHTML = `
            <div class="question-text">
                <p>${question.text}</p>
            </div>
            ${question.type === 'mcq' ? `
                <div class="question-instructions">
                    <p><i class="fas fa-info-circle"></i> Select the correct answer</p>
                </div>
            ` : ''}
        `;
    }
    
    // Display options for MCQ
    const optionsContainer = document.getElementById('question-options');
    if (optionsContainer && question.type === 'mcq') {
        optionsContainer.innerHTML = '';
        
        question.options.forEach((option, optionIndex) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';
            if (userAnswers[index] && userAnswers[index].answer === optionIndex) {
                optionDiv.classList.add('selected');
            }
            
            optionDiv.innerHTML = `
                <div class="option-label">${String.fromCharCode(65 + optionIndex)}</div>
                <div class="option-text">${option}</div>
            `;
            
            optionDiv.addEventListener('click', () => selectOption(optionIndex));
            optionsContainer.appendChild(optionDiv);
        });
    }
    
    // Update mark for review button
    const markBtn = document.getElementById('mark-review');
    if (markBtn) {
        if (userAnswers[index] && userAnswers[index].marked) {
            markBtn.innerHTML = '<i class="fas fa-flag"></i> Unmark Review';
            markBtn.classList.add('marked');
        } else {
            markBtn.innerHTML = '<i class="far fa-flag"></i> Mark for Review';
            markBtn.classList.remove('marked');
        }
    }
}

function selectOption(optionIndex) {
    // Save answer
    if (!userAnswers[currentQuestionIndex]) {
        userAnswers[currentQuestionIndex] = {};
    }
    userAnswers[currentQuestionIndex].answer = optionIndex;
    userAnswers[currentQuestionIndex].timestamp = Date.now();
    
    // Update UI
    document.querySelectorAll('.option').forEach((option, i) => {
        option.classList.remove('selected');
        if (i === optionIndex) {
            option.classList.add('selected');
        }
    });
    
    // Update question number status
    const questionNumber = document.querySelector(`.question-number[data-index="${currentQuestionIndex}"]`);
    if (questionNumber) {
        questionNumber.classList.add('answered');
    }
    
    updateAnsweredCount();
}

function toggleMarkForReview() {
    if (!userAnswers[currentQuestionIndex]) {
        userAnswers[currentQuestionIndex] = {};
    }
    
    userAnswers[currentQuestionIndex].marked = !userAnswers[currentQuestionIndex].marked;
    
    // Update UI
    const markBtn = document.getElementById('mark-review');
    const questionNumber = document.querySelector(`.question-number[data-index="${currentQuestionIndex}"]`);
    
    if (userAnswers[currentQuestionIndex].marked) {
        markBtn.innerHTML = '<i class="fas fa-flag"></i> Unmark Review';
        markBtn.classList.add('marked');
        if (questionNumber) {
            questionNumber.classList.add('marked-review');
        }
    } else {
        markBtn.innerHTML = '<i class="far fa-flag"></i> Mark for Review';
        markBtn.classList.remove('marked');
        if (questionNumber) {
            questionNumber.classList.remove('marked-review');
        }
    }
}

function clearResponse() {
    delete userAnswers[currentQuestionIndex];
    
    // Update UI
    document.querySelectorAll('.option').forEach(option => {
        option.classList.remove('selected');
    });
    
    const questionNumber = document.querySelector(`.question-number[data-index="${currentQuestionIndex}"]`);
    if (questionNumber) {
        questionNumber.classList.remove('answered');
        questionNumber.classList.remove('marked-review');
    }
    
    const markBtn = document.getElementById('mark-review');
    if (markBtn) {
        markBtn.innerHTML = '<i class="far fa-flag"></i> Mark for Review';
        markBtn.classList.remove('marked');
    }
    
    updateAnsweredCount();
}

function navigateQuestion(direction) {
    const newIndex = currentQuestionIndex + direction;
    if (newIndex >= 0 && newIndex < currentTest.questions) {
        loadQuestion(newIndex);
    }
}

function updateAnsweredCount() {
    const answeredCount = Object.keys(userAnswers).length;
    const answeredElement = document.getElementById('answered-count');
    if (answeredElement) {
        answeredElement.textContent = answeredCount;
    }
}

function showAIHelp() {
    // For demo, show a generic hint
    const helpContent = document.getElementById('ai-help-content');
    if (!helpContent) return;
    
    const hints = [
        "Try breaking down the problem into smaller steps.",
        "Look for keywords that indicate what mathematical operation to use.",
        "Check if you can eliminate obviously wrong answers first.",
        "Remember the basic formulas and concepts related to this topic.",
        "Try working backwards from the answer choices."
    ];
    
    const randomHint = hints[Math.floor(Math.random() * hints.length)];
    
    helpContent.innerHTML = `
        <p><strong>AI Hint:</strong> ${randomHint}</p>
        <p class="hint-note"><i class="fas fa-info-circle"></i> Using hints may affect your final score.</p>
    `;
    
    // Record hint usage
    if (!userAnswers[currentQuestionIndex]) {
        userAnswers[currentQuestionIndex] = {};
    }
    if (!userAnswers[currentQuestionIndex].hints) {
        userAnswers[currentQuestionIndex].hints = [];
    }
    userAnswers[currentQuestionIndex].hints.push(randomHint);
}

function submitTest() {
    if (testTimer) {
        clearInterval(testTimer);
    }
    
    // Calculate score
    const score = calculateScore();
    
    // Save test results
    saveTestResults(score);
    
    // Redirect to results page
    window.location.href = `test-result.html?test=${currentTest.id}&score=${score}`;
}

function calculateScore() {
    let correct = 0;
    let total = currentTest.questions;
    
    // For demo, simulate scoring
    Object.keys(userAnswers).forEach(index => {
        // In real app, compare with correct answers
        // For demo, random correctness
        if (Math.random() > 0.5) {
            correct++;
        }
    });
    
    return Math.round((correct / total) * 100);
}

function saveTestResults(score) {
    const results = {
        testId: currentTest.id,
        testTitle: currentTest.title,
        score: score,
        answers: userAnswers,
        timeSpent: (currentTest.duration * 60) - timeRemaining,
        completedAt: new Date().toISOString()
    };
    
    // Save to localStorage
    let testHistory = JSON.parse(localStorage.getItem('test_history') || '[]');
    testHistory.push(results);
    localStorage.setItem('test_history', JSON.stringify(testHistory));
    
    // Update test stats
    updateTestStats(results);
}

function updateTestStats(results) {
    // Update user's test statistics
    let userStats = JSON.parse(localStorage.getItem('user_stats') || '{}');
    
    if (!userStats.tests) {
        userStats.tests = {
            total: 0,
            averageScore: 0,
            totalTime: 0,
            bestScore: 0
        };
    }
    
    userStats.tests.total++;
    userStats.tests.totalTime += results.timeSpent;
    
    // Update average score
    const totalScore = (userStats.tests.averageScore * (userStats.tests.total - 1)) + results.score;
    userStats.tests.averageScore = totalScore / userStats.tests.total;
    
    // Update best score
    if (results.score > userStats.tests.bestScore) {
        userStats.tests.bestScore = results.score;
    }
    
    localStorage.setItem('user_stats', JSON.stringify(userStats));
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        testData,
        filterTests,
        createTestCard,
        calculateScore
    };
}