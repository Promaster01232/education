// Test Results JavaScript
document.addEventListener('DOMContentLoaded', function() {
    loadTestResults();
    setupResultInteractions();
    loadReviewQuestions();
});

function loadTestResults() {
    // Get test results from URL or localStorage
    const urlParams = new URLSearchParams(window.location.search);
    const testId = urlParams.get('test');
    const score = urlParams.get('score');
    
    let results = null;
    
    if (testId && score) {
        // Results from just completed test
        results = {
            testId: testId,
            score: parseInt(score),
            testTitle: "Mathematics Topic Test",
            subject: "Mathematics",
            date: new Date().toISOString(),
            answers: {},
            timeSpent: 1800 // 30 minutes in seconds
        };
        
        // Save to history if not already saved
        saveToHistory(results);
    } else {
        // Load from history
        const testHistory = JSON.parse(localStorage.getItem('test_history') || '[]');
        if (testHistory.length > 0) {
            results = testHistory[testHistory.length - 1];
        }
    }
    
    if (!results) {
        // No results found, redirect to tests
        window.location.href = 'tests.html';
        return;
    }
    
    // Display results
    displayResults(results);
    loadPerformanceAnalysis(results);
    loadAIRecommendations(results);
}

function saveToHistory(results) {
    let testHistory = JSON.parse(localStorage.getItem('test_history') || '[]');
    
    // Check if this test is already in history
    const existingIndex = testHistory.findIndex(r => 
        r.testId === results.testId && 
        new Date(r.completedAt).toDateString() === new Date().toDateString()
    );
    
    if (existingIndex === -1) {
        testHistory.push(results);
        localStorage.setItem('test_history', JSON.stringify(testHistory));
    }
}

function displayResults(results) {
    // Update score
    document.querySelector('.score-value').textContent = `${results.score}%`;
    
    // Update score breakdown
    const correct = Math.round(results.score / 100 * 20); // Assuming 20 questions
    document.querySelector('.breakdown-item .value').textContent = `${correct}/20`;
    
    // Update time taken
    const minutes = Math.floor(results.timeSpent / 60);
    const seconds = results.timeSpent % 60;
    document.querySelectorAll('.breakdown-item .value')[1].textContent = 
        `${minutes}:${seconds.toString().padStart(2, '0')} / 30:00`;
    
    // Update accuracy
    document.querySelectorAll('.breakdown-item .value')[2].textContent = 
        `${Math.round(results.score * 0.85)}%`;
    
    // Update rank
    const rank = results.score >= 90 ? 'Top 10%' : 
                 results.score >= 80 ? 'Top 25%' : 
                 results.score >= 70 ? 'Top 50%' : 
                 results.score >= 60 ? 'Top 75%' : 'Average';
    document.querySelectorAll('.breakdown-item .value')[3].textContent = rank;
    
    // Update test title
    document.querySelector('.result-title p').textContent = results.testTitle;
}

function loadPerformanceAnalysis(results) {
    // This would normally come from detailed analysis
    // For demo, we'll generate sample data
    
    const analysis = {
        topics: [
            { name: 'Linear Equations', score: 90 },
            { name: 'Quadratic Equations', score: 85 },
            { name: 'Polynomials', score: 75 },
            { name: 'Inequalities', score: 60 }
        ],
        timeStats: {
            averagePerQuestion: 73, // seconds
            fastest: 45,
            slowest: 200,
            reviewTime: 330
        },
        difficulty: {
            easy: { correct: 8, total: 8, percent: 100 },
            medium: { correct: 6, total: 8, percent: 75 },
            hard: { correct: 2, total: 4, percent: 50 }
        }
    };
    
    // Display topic performance
    const topicContainer = document.querySelector('.topic-performance');
    if (topicContainer) {
        topicContainer.innerHTML = analysis.topics.map(topic => `
            <div class="topic-item">
                <span class="topic-name">${topic.name}</span>
                <div class="topic-progress">
                    <div class="progress-bar">
                        <div class="progress" style="width: ${topic.score}%"></div>
                    </div>
                    <span class="topic-score">${topic.score}%</span>
                </div>
            </div>
        `).join('');
    }
    
    // Display time analysis
    const timeContainer = document.querySelector('.time-analysis');
    if (timeContainer) {
        timeContainer.innerHTML = `
            <div class="time-item">
                <span class="time-label">Average Time per Question</span>
                <span class="time-value">${Math.floor(analysis.timeStats.averagePerQuestion / 60)}:${(analysis.timeStats.averagePerQuestion % 60).toString().padStart(2, '0')} min</span>
            </div>
            <div class="time-item">
                <span class="time-label">Fastest Question</span>
                <span class="time-value">${analysis.timeStats.fastest} sec</span>
            </div>
            <div class="time-item">
                <span class="time-label">Slowest Question</span>
                <span class="time-value">${Math.floor(analysis.timeStats.slowest / 60)}:${(analysis.timeStats.slowest % 60).toString().padStart(2, '0')} min</span>
            </div>
            <div class="time-item">
                <span class="time-label">Review Time</span>
                <span class="time-value">${Math.floor(analysis.timeStats.reviewTime / 60)}:${(analysis.timeStats.reviewTime % 60).toString().padStart(2, '0')} min</span>
            </div>
        `;
    }
    
    // Display difficulty analysis
    const difficultyContainer = document.querySelector('.difficulty-analysis');
    if (difficultyContainer) {
        difficultyContainer.innerHTML = `
            <div class="difficulty-item">
                <span class="difficulty-label">Easy Questions</span>
                <div class="difficulty-stats">
                    <span class="difficulty-count">${analysis.difficulty.easy.correct}/${analysis.difficulty.easy.total} correct</span>
                    <span class="difficulty-percent">${analysis.difficulty.easy.percent}%</span>
                </div>
            </div>
            <div class="difficulty-item">
                <span class="difficulty-label">Medium Questions</span>
                <div class="difficulty-stats">
                    <span class="difficulty-count">${analysis.difficulty.medium.correct}/${analysis.difficulty.medium.total} correct</span>
                    <span class="difficulty-percent">${analysis.difficulty.medium.percent}%</span>
                </div>
            </div>
            <div class="difficulty-item">
                <span class="difficulty-label">Hard Questions</span>
                <div class="difficulty-stats">
                    <span class="difficulty-count">${analysis.difficulty.hard.correct}/${analysis.difficulty.hard.total} correct</span>
                    <span class="difficulty-percent">${analysis.difficulty.hard.percent}%</span>
                </div>
            </div>
        `;
    }
}

function loadAIRecommendations(results) {
    // Generate AI recommendations based on performance
    const recommendations = {
        weakTopics: ['Inequalities', 'Polynomial Functions'],
        practiceTests: ['Algebra Advanced Practice Test', 'Inequalities Mastery Test', 'Complete Mathematics Revision'],
        studyPlan: [
            '30 min daily on inequalities',
            'Weekly revision of polynomials',
            'Take 2 practice tests per week'
        ]
    };
    
    // Display recommendations
    const recommendationCards = document.querySelectorAll('.recommendation-card');
    
    if (recommendationCards[0]) {
        recommendationCards[0].querySelector('ul').innerHTML = recommendations.weakTopics
            .map(topic => `<li><strong>${topic}:</strong> Practice solving complex problems</li>`)
            .join('');
    }
    
    if (recommendationCards[1]) {
        recommendationCards[1].querySelector('ul').innerHTML = recommendations.practiceTests
            .map(test => `<li>${test}</li>`)
            .join('');
    }
    
    if (recommendationCards[2]) {
        recommendationCards[2].querySelector('.study-plan-suggestions').innerHTML = recommendations.studyPlan
            .map(item => `
                <div class="plan-item">
                    <i class="fas fa-clock"></i>
                    <span>${item}</span>
                </div>
            `).join('');
    }
}

function loadReviewQuestions() {
    // Sample review questions
    const reviewQuestions = [
        {
            id: 1,
            question: "Solve for x: 2x + 5 = 15",
            userAnswer: "x = 5",
            correctAnswer: "x = 5",
            isCorrect: true,
            difficulty: "easy",
            timeSpent: "45s",
            explanation: "Subtract 5 from both sides: 2x = 10, then divide by 2: x = 5"
        },
        {
            id: 2,
            question: "What is the solution to x² - 5x + 6 = 0?",
            userAnswer: "x = 1, 6",
            correctAnswer: "x = 2, 3",
            isCorrect: false,
            difficulty: "medium",
            timeSpent: "2m 30s",
            explanation: "Factor the quadratic: (x-2)(x-3)=0, so x=2 or x=3"
        },
        {
            id: 3,
            question: "Simplify: 3(x + 4) - 2(x - 1)",
            userAnswer: "x + 14",
            correctAnswer: "x + 14",
            isCorrect: true,
            difficulty: "easy",
            timeSpent: "1m 15s",
            explanation: "3(x+4) = 3x+12, -2(x-1) = -2x+2, sum: x+14"
        }
    ];
    
    const reviewContainer = document.getElementById('review-questions');
    if (!reviewContainer) return;
    
    reviewContainer.innerHTML = reviewQuestions.map(q => `
        <div class="review-question ${q.isCorrect ? 'correct' : 'incorrect'}">
            <div class="review-question-header">
                <h4>Question ${q.id}</h4>
                <span class="question-difficulty ${q.difficulty}">${q.difficulty}</span>
                <span class="question-time"><i class="fas fa-clock"></i> ${q.timeSpent}</span>
            </div>
            <div class="review-question-text">
                <p>${q.question}</p>
            </div>
            <div class="review-answers">
                <div class="answer-row">
                    <span class="answer-label">Your Answer:</span>
                    <span class="user-answer ${q.isCorrect ? 'correct' : 'incorrect'}">${q.userAnswer}</span>
                </div>
                ${!q.isCorrect ? `
                    <div class="answer-row">
                        <span class="answer-label">Correct Answer:</span>
                        <span class="correct-answer">${q.correctAnswer}</span>
                    </div>
                ` : ''}
            </div>
            <div class="review-explanation">
                <p><strong>Explanation:</strong> ${q.explanation}</p>
            </div>
            <div class="review-actions">
                <button class="btn-save-note">
                    <i class="fas fa-sticky-note"></i> Save Note
                </button>
                <button class="btn-practice-similar">
                    <i class="fas fa-redo"></i> Practice Similar
                </button>
            </div>
        </div>
    `).join('');
}

function setupResultInteractions() {
    // Download result button
    const downloadBtn = document.getElementById('download-result');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', downloadResult);
    }
    
    // Share result button
    const shareBtn = document.getElementById('share-result');
    if (shareBtn) {
        shareBtn.addEventListener('click', shareResult);
    }
    
    // Review filters
    const reviewFilters = document.querySelectorAll('.review-filter');
    reviewFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            reviewFilters.forEach(f => f.classList.remove('active'));
            this.classList.add('active');
            filterReviewQuestions(this.getAttribute('data-filter'));
        });
    });
}

function downloadResult() {
    // Create a printable version of the results
    const resultContent = document.querySelector('.test-results-container').innerHTML;
    
    // Create a new window with the results
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Test Results - AI Learning Platform</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 20px; }
                .score-card { border: 2px solid #4A00E0; padding: 20px; margin: 20px 0; }
                .progress-bar { height: 10px; background: #e0e0e0; border-radius: 5px; overflow: hidden; }
                .progress { height: 100%; background: #4A00E0; }
                .btn { display: none; }
                @media print {
                    .no-print { display: none; }
                }
            </style>
        </head>
        <body>
            <h1>Test Results</h1>
            <p>Generated on ${new Date().toLocaleDateString()}</p>
            ${resultContent}
            <div class="no-print">
                <p>Click Print in your browser to save as PDF</p>
                <button onclick="window.print()">Print Results</button>
            </div>
        </body>
        </html>
    `);
    printWindow.document.close();
}

function shareResult() {
    const score = document.querySelector('.score-value').textContent;
    const testTitle = document.querySelector('.result-title p').textContent;
    
    const shareText = `I scored ${score} on "${testTitle}" using AI Learning Platform! 🎯`;
    
    if (navigator.share) {
        navigator.share({
            title: 'My Test Results',
            text: shareText,
            url: window.location.href
        });
    } else {
        // Fallback: Copy to clipboard
        navigator.clipboard.writeText(shareText + '\n' + window.location.href)
            .then(() => alert('Results copied to clipboard! Share it anywhere.'));
    }
}

function filterReviewQuestions(filter) {
    const questions = document.querySelectorAll('.review-question');
    
    questions.forEach(question => {
        switch(filter) {
            case 'all':
                question.style.display = 'block';
                break;
            case 'incorrect':
                if (question.classList.contains('incorrect')) {
                    question.style.display = 'block';
                } else {
                    question.style.display = 'none';
                }
                break;
            case 'marked':
                // In real app, check if question was marked
                question.style.display = 'block'; // Demo
                break;
            case 'difficult':
                if (question.querySelector('.question-difficulty.hard')) {
                    question.style.display = 'block';
                } else {
                    question.style.display = 'none';
                }
                break;
        }
    });
}

// Load performance trend
function loadPerformanceTrend() {
    // Get test history
    const testHistory = JSON.parse(localStorage.getItem('test_history') || '[]');
    
    if (testHistory.length === 0) return;
    
    // Calculate trend
    const scores = testHistory.map(test => test.score);
    const averageScore = scores.reduce((a, b) => a + b, 0) / scores.length;
    const bestScore = Math.max(...scores);
    
    // Update trend display
    const trendContainer = document.querySelector('.trend-stats');
    if (trendContainer) {
        trendContainer.innerHTML = `
            <div class="trend-up">
                <i class="fas fa-arrow-up"></i>
                <span>Average Score: ${Math.round(averageScore)}%</span>
            </div>
            <div class="trend-consistency">
                <i class="fas fa-chart-bar"></i>
                <span>Best Score: ${bestScore}%</span>
            </div>
        `;
    }
}

// Call this function when page loads
loadPerformanceTrend();

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        displayResults,
        loadPerformanceAnalysis,
        loadAIRecommendations,
        calculateScore: (score, total) => Math.round((score / total) * 100)
    };
}