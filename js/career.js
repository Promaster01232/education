// Career Guidance JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initCareerPage();
    loadCareerRecommendations();
    loadSkillAnalysis();
    setupCareerInteractions();
});

function initCareerPage() {
    // Initialize career assessment
    setupCareerAssessment();
    
    // Initialize career paths
    setupCareerPaths();
    
    // Initialize interview preparation
    setupInterviewPreparation();
    
    // Initialize resume builder
    setupResumeBuilder();
}

function setupCareerAssessment() {
    const assessmentBtn = document.getElementById('start-assessment');
    if (!assessmentBtn) return;
    
    assessmentBtn.addEventListener('click', function() {
        // Show assessment modal
        showAssessmentModal();
    });
}

function showAssessmentModal() {
    const modal = document.createElement('div');
    modal.className = 'assessment-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2><i class="fas fa-clipboard-check"></i> Career Assessment</h2>
                <button class="close-modal">&times;</button>
            </div>
            <div class="modal-body">
                <div class="assessment-progress">
                    <div class="progress-bar">
                        <div class="progress" style="width: 0%"></div>
                    </div>
                    <span class="progress-text">Question 1 of 10</span>
                </div>
                
                <div class="assessment-question">
                    <h3 id="question-text">What type of activities do you enjoy most?</h3>
                    <div class="assessment-options" id="assessment-options">
                        <!-- Options will be loaded here -->
                    </div>
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn-prev" disabled>Previous</button>
                <button class="btn-next">Next</button>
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
        max-width: 600px;
        width: 100%;
        padding: 2rem;
    `;
    
    // Load first question
    loadAssessmentQuestion(0);
    
    // Setup event listeners
    setupAssessmentControls(modal);
}

const assessmentQuestions = [
    {
        question: "What type of activities do you enjoy most?",
        options: [
            { text: "Solving complex problems", value: "analytical" },
            { text: "Helping and caring for others", value: "social" },
            { text: "Creating art or designing things", value: "creative" },
            { text: "Leading and organizing people", value: "leadership" },
            { text: "Working with technology", value: "technical" }
        ]
    },
    {
        question: "What are your strongest subjects?",
        options: [
            { text: "Mathematics and Science", value: "stem" },
            { text: "Languages and Literature", value: "humanities" },
            { text: "Business and Economics", value: "business" },
            { text: "Arts and Design", value: "arts" },
            { text: "Computer Science", value: "computers" }
        ]
    },
    {
        question: "What work environment do you prefer?",
        options: [
            { text: "Office with regular hours", value: "office" },
            { text: "Flexible remote work", value: "remote" },
            { text: "Field work or travel", value: "field" },
            { text: "Laboratory or research facility", value: "lab" },
            { text: "Creative studio", value: "studio" }
        ]
    },
    {
        question: "What's most important to you in a career?",
        options: [
            { text: "High earning potential", value: "money" },
            { text: "Job stability", value: "stability" },
            { text: "Work-life balance", value: "balance" },
            { text: "Making a difference", value: "impact" },
            { text: "Creative freedom", value: "freedom" }
        ]
    },
    {
        question: "Which skills do you want to develop?",
        options: [
            { text: "Technical and analytical skills", value: "technical" },
            { text: "Communication and people skills", value: "communication" },
            { text: "Leadership and management", value: "leadership" },
            { text: "Creative and design skills", value: "creative" },
            { text: "Research and analysis", value: "research" }
        ]
    }
];

let currentQuestion = 0;
let assessmentAnswers = {};

function loadAssessmentQuestion(index) {
    if (index < 0 || index >= assessmentQuestions.length) return;
    
    currentQuestion = index;
    const question = assessmentQuestions[index];
    
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('assessment-options');
    
    if (questionText) {
        questionText.textContent = question.question;
    }
    
    if (optionsContainer) {
        optionsContainer.innerHTML = question.options.map((option, i) => `
            <div class="assessment-option" data-value="${option.value}" data-index="${i}">
                <div class="option-selector">
                    <div class="option-circle"></div>
                </div>
                <div class="option-text">${option.text}</div>
            </div>
        `).join('');
        
        // Add click handlers
        optionsContainer.querySelectorAll('.assessment-option').forEach(option => {
            option.addEventListener('click', function() {
                // Remove selected class from all options
                optionsContainer.querySelectorAll('.assessment-option').forEach(opt => {
                    opt.classList.remove('selected');
                });
                
                // Add selected class to clicked option
                this.classList.add('selected');
                
                // Store answer
                const value = this.getAttribute('data-value');
                assessmentAnswers[index] = value;
                
                // Enable next button
                document.querySelector('.btn-next').disabled = false;
            });
        });
        
        // Restore previous selection if exists
        if (assessmentAnswers[index]) {
            const selectedOption = optionsContainer.querySelector(`[data-value="${assessmentAnswers[index]}"]`);
            if (selectedOption) {
                selectedOption.classList.add('selected');
                document.querySelector('.btn-next').disabled = false;
            }
        }
    }
    
    // Update progress
    const progress = ((index + 1) / assessmentQuestions.length) * 100;
    const progressBar = document.querySelector('.assessment-progress .progress');
    const progressText = document.querySelector('.progress-text');
    
    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }
    
    if (progressText) {
        progressText.textContent = `Question ${index + 1} of ${assessmentQuestions.length}`;
    }
    
    // Update button states
    const prevBtn = document.querySelector('.btn-prev');
    const nextBtn = document.querySelector('.btn-next');
    
    if (prevBtn) {
        prevBtn.disabled = index === 0;
    }
    
    if (nextBtn) {
        nextBtn.textContent = index === assessmentQuestions.length - 1 ? 'Finish' : 'Next';
    }
}

function setupAssessmentControls(modal) {
    // Next button
    const nextBtn = modal.querySelector('.btn-next');
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            if (currentQuestion < assessmentQuestions.length - 1) {
                loadAssessmentQuestion(currentQuestion + 1);
            } else {
                // Finish assessment
                finishAssessment(modal);
            }
        });
    }
    
    // Previous button
    const prevBtn = modal.querySelector('.btn-prev');
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            if (currentQuestion > 0) {
                loadAssessmentQuestion(currentQuestion - 1);
            }
        });
    }
    
    // Close button
    const closeBtn = modal.querySelector('.close-modal');
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            document.body.removeChild(modal);
        });
    }
    
    // Close on background click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            if (confirm('Are you sure you want to cancel the assessment?')) {
                document.body.removeChild(modal);
            }
        }
    });
}

function finishAssessment(modal) {
    // Analyze answers
    const careerRecommendations = analyzeAssessment(assessmentAnswers);
    
    // Show results
    showAssessmentResults(careerRecommendations, modal);
}

function analyzeAssessment(answers) {
    // Simple analysis based on answer patterns
    // In real app, this would be more sophisticated
    
    const scores = {
        technology: 0,
        healthcare: 0,
        business: 0,
        creative: 0,
        education: 0
    };
    
    // Count occurrences of each value
    Object.values(answers).forEach(value => {
        switch(value) {
            case 'analytical':
            case 'stem':
            case 'technical':
                scores.technology += 2;
                scores.business += 1;
                break;
            case 'social':
                scores.healthcare += 2;
                scores.education += 1;
                break;
            case 'creative':
            case 'arts':
            case 'studio':
                scores.creative += 2;
                break;
            case 'leadership':
            case 'business':
            case 'office':
                scores.business += 2;
                scores.technology += 1;
                break;
            case 'humanities':
                scores.education += 2;
                scores.creative += 1;
                break;
        }
    });
    
    // Get top 3 careers
    const sortedCareers = Object.entries(scores)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3);
    
    return sortedCareers.map(([career, score]) => ({
        career: career,
        score: score,
        match: Math.round((score / (assessmentQuestions.length * 2)) * 100)
    }));
}

function showAssessmentResults(recommendations, modal) {
    modal.querySelector('.modal-body').innerHTML = `
        <div class="assessment-results">
            <h3><i class="fas fa-chart-line"></i> Your Career Assessment Results</h3>
            <p>Based on your answers, here are your top career matches:</p>
            
            <div class="career-matches">
                ${recommendations.map((rec, index) => `
                    <div class="career-match">
                        <div class="match-rank">${index + 1}</div>
                        <div class="match-details">
                            <h4>${getCareerTitle(rec.career)}</h4>
                            <p>${getCareerDescription(rec.career)}</p>
                            <div class="match-score">
                                <div class="progress-bar">
                                    <div class="progress" style="width: ${rec.match}%"></div>
                                </div>
                                <span>${rec.match}% Match</span>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <div class="results-actions">
                <button class="btn-view-careers" onclick="viewCareerDetails('${recommendations[0].career}')">
                    <i class="fas fa-eye"></i> Explore Top Career
                </button>
                <button class="btn-save-results">
                    <i class="fas fa-save"></i> Save Results
                </button>
            </div>
        </div>
    `;
    
    modal.querySelector('.modal-actions').innerHTML = `
        <button class="btn-restart" onclick="restartAssessment()">
            <i class="fas fa-redo"></i> Retake Assessment
        </button>
        <button class="btn-close-results">
            <i class="fas fa-times"></i> Close
        </button>
    `;
    
    // Add event listeners for new buttons
    modal.querySelector('.btn-close-results').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.querySelector('.btn-save-results').addEventListener('click', () => {
        saveAssessmentResults(recommendations);
        alert('Results saved to your profile!');
    });
}

function getCareerTitle(career) {
    const titles = {
        technology: 'Technology & IT',
        healthcare: 'Healthcare & Medicine',
        business: 'Business & Management',
        creative: 'Creative Arts & Design',
        education: 'Education & Research'
    };
    return titles[career] || career;
}

function getCareerDescription(career) {
    const descriptions = {
        technology: 'Software development, data science, cybersecurity, AI/ML',
        healthcare: 'Doctors, nurses, medical research, healthcare administration',
        business: 'Management, finance, marketing, entrepreneurship',
        creative: 'Design, arts, media, entertainment, writing',
        education: 'Teaching, research, academic administration, training'
    };
    return descriptions[career] || 'Career in this field';
}

function saveAssessmentResults(recommendations) {
    const results = {
        date: new Date().toISOString(),
        recommendations: recommendations,
        answers: assessmentAnswers
    };
    
    localStorage.setItem('career_assessment_results', JSON.stringify(results));
}

function restartAssessment() {
    currentQuestion = 0;
    assessmentAnswers = {};
    
    // Reload the modal with first question
    const modal = document.querySelector('.assessment-modal');
    if (modal) {
        modal.querySelector('.modal-body').innerHTML = `
            <div class="assessment-progress">
                <div class="progress-bar">
                    <div class="progress" style="width: 0%"></div>
                </div>
                <span class="progress-text">Question 1 of ${assessmentQuestions.length}</span>
            </div>
            
            <div class="assessment-question">
                <h3 id="question-text"></h3>
                <div class="assessment-options" id="assessment-options"></div>
            </div>
        `;
        
        loadAssessmentQuestion(0);
    }
}

function setupCareerPaths() {
    const exploreButtons = document.querySelectorAll('.btn-explore');
    exploreButtons.forEach(button => {
        button.addEventListener('click', function() {
            const field = this.getAttribute('data-field');
            showCareerDetails(field);
        });
    });
}

function showCareerDetails(field) {
    const careerDetails = {
        technology: {
            title: 'Technology & IT Careers',
            description: 'High-growth field with excellent earning potential',
            careers: [
                { title: 'Software Developer', salary: '₹6-20 LPA', growth: '22%' },
                { title: 'Data Scientist', salary: '₹8-25 LPA', growth: '31%' },
                { title: 'Cybersecurity Analyst', salary: '₹5-18 LPA', growth: '33%' },
                { title: 'AI/ML Engineer', salary: '₹10-30 LPA', growth: '40%' }
            ],
            education: 'B.Tech/BCA/MCA, certifications',
            skills: 'Programming, problem-solving, algorithms'
        },
        medical: {
            title: 'Healthcare Careers',
            description: 'Stable and rewarding profession helping others',
            careers: [
                { title: 'Doctor', salary: '₹8-30 LPA', growth: '13%' },
                { title: 'Surgeon', salary: '₹15-50 LPA', growth: '14%' },
                { title: 'Pharmacist', salary: '₹4-15 LPA', growth: '6%' },
                { title: 'Medical Researcher', salary: '₹6-20 LPA', growth: '17%' }
            ],
            education: 'MBBS/BDS/B.Pharm, specialization',
            skills: 'Medical knowledge, empathy, attention to detail'
        }
    };
    
    const details = careerDetails[field];
    if (!details) return;
    
    const modal = document.createElement('div');
    modal.className = 'career-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2><i class="fas fa-briefcase"></i> ${details.title}</h2>
                <button class="close-modal">&times;</button>
            </div>
            <div class="modal-body">
                <p class="career-description">${details.description}</p>
                
                <h3>Popular Career Paths:</h3>
                <div class="career-list">
                    ${details.careers.map(career => `
                        <div class="career-item">
                            <h4>${career.title}</h4>
                            <div class="career-stats">
                                <span><i class="fas fa-money-bill-wave"></i> ${career.salary}</span>
                                <span><i class="fas fa-chart-line"></i> Growth: ${career.growth}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <h3>Education Requirements:</h3>
                <p>${details.education}</p>
                
                <h3>Key Skills Needed:</h3>
                <p>${details.skills}</p>
                
                <div class="career-actions">
                    <button class="btn-save-career">
                        <i class="fas fa-heart"></i> Save Career
                    </button>
                    <button class="btn-learning-path">
                        <i class="fas fa-road"></i> View Learning Path
                    </button>
                </div>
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
        max-width: 600px;
        width: 100%;
        padding: 2rem;
        max-height: 80vh;
        overflow-y: auto;
    `;
    
    // Close button
    modal.querySelector('.close-modal').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
    
    // Save career button
    modal.querySelector('.btn-save-career').addEventListener('click', () => {
        saveCareerInterest(field, details.title);
    });
    
    // Learning path button
    modal.querySelector('.btn-learning-path').addEventListener('click', () => {
        showLearningPath(field);
    });
}

function saveCareerInterest(field, title) {
    let savedCareers = JSON.parse(localStorage.getItem('saved_careers') || '[]');
    
    if (!savedCareers.some(career => career.field === field)) {
        savedCareers.push({
            field: field,
            title: title,
            savedAt: new Date().toISOString()
        });
        
        localStorage.setItem('saved_careers', JSON.stringify(savedCareers));
        alert('Career saved to your interests!');
    } else {
        alert('This career is already saved.');
    }
}

function showLearningPath(field) {
    alert(`Learning path for ${field} would be shown here`);
    // In real app, this would show a detailed learning roadmap
}

function loadCareerRecommendations() {
    const container = document.getElementById('ai-recommendations');
    if (!container) return;
    
    // Load saved assessment results or show default recommendations
    const savedResults = JSON.parse(localStorage.getItem('career_assessment_results') || 'null');
    
    if (savedResults && savedResults.recommendations) {
        // Show personalized recommendations
        container.innerHTML = savedResults.recommendations.map(rec => `
            <div class="recommendation-card">
                <div class="recommendation-header">
                    <h3>${getCareerTitle(rec.career)}</h3>
                    <span class="match-badge">${rec.match}% Match</span>
                </div>
                <p>${getCareerDescription(rec.career)}</p>
                <div class="recommendation-actions">
                    <button class="btn-explore" data-field="${rec.career}">
                        Explore
                    </button>
                    <button class="btn-save" onclick="saveCareerInterest('${rec.career}', '${getCareerTitle(rec.career)}')">
                        Save
                    </button>
                </div>
            </div>
        `).join('');
    } else {
        // Show default recommendations
        const defaultRecommendations = [
            { career: 'technology', match: 85 },
            { career: 'business', match: 72 },
            { career: 'creative', match: 65 }
        ];
        
        container.innerHTML = defaultRecommendations.map(rec => `
            <div class="recommendation-card">
                <div class="recommendation-header">
                    <h3>${getCareerTitle(rec.career)}</h3>
                    <span class="match-badge">Recommended</span>
                </div>
                <p>${getCareerDescription(rec.career)}</p>
                <div class="recommendation-actions">
                    <button class="btn-explore" data-field="${rec.career}">
                        Explore
                    </button>
                    <button class="btn-save" onclick="saveCareerInterest('${rec.career}', '${getCareerTitle(rec.career)}')">
                        Save
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    // Add event listeners to explore buttons
    container.querySelectorAll('.btn-explore').forEach(button => {
        button.addEventListener('click', function() {
            const field = this.getAttribute('data-field');
            showCareerDetails(field);
        });
    });
}

function loadSkillAnalysis() {
    // Sample skill data
    const currentSkills = [
        { skill: 'Mathematics', level: 85 },
        { skill: 'Problem Solving', level: 80 },
        { skill: 'Basic Programming', level: 70 },
        { skill: 'Communication', level: 75 },
        { skill: 'Research', level: 65 }
    ];
    
    const requiredSkills = [
        { skill: 'Advanced Mathematics', level: 90 },
        { skill: 'Algorithm Design', level: 85 },
        { skill: 'Software Development', level: 80 },
        { skill: 'Data Structures', level: 85 },
        { skill: 'Team Collaboration', level: 75 }
    ];
    
    // Display current skills
    const currentContainer = document.getElementById('current-skills');
    if (currentContainer) {
        currentContainer.innerHTML = currentSkills.map(skill => `
            <div class="skill-item">
                <span class="skill-name">${skill.skill}</span>
                <div class="skill-level">
                    <div class="level-bar">
                        <div class="level-fill" style="width: ${skill.level}%"></div>
                    </div>
                    <span class="level-text">${skill.level}%</span>
                </div>
            </div>
        `).join('');
    }
    
    // Display required skills
    const requiredContainer = document.getElementById('required-skills');
    if (requiredContainer) {
        requiredContainer.innerHTML = requiredSkills.map(skill => `
            <div class="skill-item">
                <span class="skill-name">${skill.skill}</span>
                <div class="skill-level">
                    <div class="level-bar">
                        <div class="level-fill" style="width: ${skill.level}%"></div>
                    </div>
                    <span class="level-text">${skill.level}%</span>
                </div>
            </div>
        `).join('');
    }
    
    // Calculate and display skill gaps
    const gapContainer = document.getElementById('gap-items');
    if (gapContainer) {
        const gaps = calculateSkillGaps(currentSkills, requiredSkills);
        gapContainer.innerHTML = gaps.map(gap => `
            <div class="gap-item">
                <span class="gap-skill">${gap.skill}</span>
                <div class="gap-details">
                    <span class="gap-current">Current: ${gap.current}%</span>
                    <span class="gap-required">Required: ${gap.required}%</span>
                    <span class="gap-difference">Need: +${gap.difference}%</span>
                </div>
            </div>
        `).join('');
    }
}

function calculateSkillGaps(current, required) {
    const gaps = [];
    
    // Find matching skills and calculate gaps
    required.forEach(reqSkill => {
        const curSkill = current.find(cur => 
            cur.skill.toLowerCase().includes(reqSkill.skill.toLowerCase().split(' ')[0]) ||
            reqSkill.skill.toLowerCase().includes(cur.skill.toLowerCase().split(' ')[0])
        );
        
        if (curSkill) {
            const difference = Math.max(0, reqSkill.level - curSkill.level);
            if (difference > 10) { // Only show significant gaps
                gaps.push({
                    skill: reqSkill.skill,
                    current: curSkill.level,
                    required: reqSkill.level,
                    difference: difference
                });
            }
        } else {
            // Skill not in current list
            gaps.push({
                skill: reqSkill.skill,
                current: 0,
                required: reqSkill.level,
                difference: reqSkill.level
            });
        }
    });
    
    return gaps.slice(0, 5); // Return top 5 gaps
}

function setupCareerInteractions() {
    // Interview practice buttons
    const practiceButtons = document.querySelectorAll('.btn-practice');
    practiceButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.textContent.toLowerCase();
            
            if (action.includes('ai mock')) {
                startAIMockInterview();
            } else if (action.includes('video')) {
                startVideoPractice();
            } else if (action.includes('download')) {
                downloadInterviewQuestions();
            }
        });
    });
    
    // Resume builder buttons
    const resumeButtons = document.querySelectorAll('.btn-resume');
    resumeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.textContent.toLowerCase();
            
            if (action.includes('build')) {
                buildResumeWithAI();
            } else if (action.includes('download')) {
                downloadResumeTemplate();
            } else if (action.includes('preview')) {
                previewResumeSamples();
            }
        });
    });
}

function startAIMockInterview() {
    alert('AI Mock Interview would start here. You would answer questions and get AI feedback.');
    // In real app, this would integrate with AI Tutor
}

function startVideoPractice() {
    alert('Video practice session would start with recording and self-review capabilities.');
}

function downloadInterviewQuestions() {
    // Create and download a sample interview questions file
    const questions = [
        "Tell me about yourself.",
        "Why should we hire you?",
        "Where do you see yourself in 5 years?",
        "What are your strengths and weaknesses?",
        "Why do you want to work here?"
    ];
    
    const content = questions.map((q, i) => `${i + 1}. ${q}`).join('\n\n');
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'interview-questions.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function buildResumeWithAI() {
    alert('AI Resume Builder would open. It would ask about your experience and generate a professional resume.');
}

function downloadResumeTemplate() {
    alert('Resume template would download in Word/PDF format.');
}

function previewResumeSamples() {
    alert('Would show sample resumes for different industries and experience levels.');
}

function setupInterviewPreparation() {
    // This function could load dynamic interview questions
    // or set up interactive interview practice features
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        analyzeAssessment,
        calculateSkillGaps,
        getCareerTitle,
        getCareerDescription
    };
}