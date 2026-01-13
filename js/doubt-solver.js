// AI Doubt Solver JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initDoubtSolver();
    setupEventListeners();
    loadDoubtHistory();
});

function initDoubtSolver() {
    // Initialize input method tabs
    const methodTabs = document.querySelectorAll('.method-tab');
    if (methodTabs.length > 0) {
        methodTabs[0].click(); // Activate first tab
    }
    
    // Initialize subject dropdown
    const subjectSelect = document.getElementById('subject');
    if (subjectSelect) {
        subjectSelect.addEventListener('change', function() {
            localStorage.setItem('doubt_subject', this.value);
        });
        
        // Load saved subject
        const savedSubject = localStorage.getItem('doubt_subject');
        if (savedSubject) {
            subjectSelect.value = savedSubject;
        }
    }
}

function setupEventListeners() {
    // Method tab switching
    const methodTabs = document.querySelectorAll('.method-tab');
    methodTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const method = this.getAttribute('data-method');
            
            // Update active tab
            methodTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding content
            document.querySelectorAll('.method-content').forEach(content => {
                content.classList.remove('active');
            });
            
            const targetContent = document.getElementById(`${method}-input`);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
    
    // Solve doubt button
    const solveBtn = document.getElementById('solve-doubt');
    if (solveBtn) {
        solveBtn.addEventListener('click', solveDoubt);
    }
    
    // Clear input button
    const clearBtn = document.getElementById('clear-input');
    if (clearBtn) {
        clearBtn.addEventListener('click', clearInput);
    }
    
    // Quick doubt buttons
    const quickDoubtBtns = document.querySelectorAll('.quick-doubt');
    quickDoubtBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const doubt = this.getAttribute('data-doubt');
            document.getElementById('doubt-text').value = doubt;
            solveDoubt();
        });
    });
    
    // Solution controls
    const copyBtn = document.getElementById('copy-solution');
    const saveBtn = document.getElementById('save-solution');
    const speakBtn = document.getElementById('speak-solution');
    
    if (copyBtn) {
        copyBtn.addEventListener('click', copySolution);
    }
    
    if (saveBtn) {
        saveBtn.addEventListener('click', saveSolution);
    }
    
    if (speakBtn) {
        speakBtn.addEventListener('click', speakSolution);
    }
    
    // Image upload
    const imageUpload = document.getElementById('image-upload');
    if (imageUpload) {
        imageUpload.addEventListener('change', handleImageUpload);
    }
    
    // Voice recording
    const recordBtn = document.getElementById('start-recording');
    if (recordBtn) {
        recordBtn.addEventListener('click', toggleVoiceRecording);
    }
}

function solveDoubt() {
    const doubtText = document.getElementById('doubt-text').value.trim();
    const subject = document.getElementById('subject').value;
    
    if (!doubtText) {
        alert('Please enter your doubt');
        return;
    }
    
    // Show loading state
    showLoading();
    
    // Simulate AI processing
    setTimeout(() => {
        const solution = generateSolution(doubtText, subject);
        displaySolution(solution);
        
        // Save to history
        saveToHistory(doubtText, solution, subject);
        
        // Show similar questions
        showSimilarQuestions(doubtText, subject);
    }, 1500);
}

function showLoading() {
    const solutionContent = document.getElementById('solution-content');
    if (!solutionContent) return;
    
    solutionContent.innerHTML = `
        <div class="loading-solution">
            <i class="fas fa-spinner fa-spin"></i>
            <h3>AI is analyzing your doubt...</h3>
            <p>Generating step-by-step solution</p>
        </div>
    `;
}

function generateSolution(doubt, subject) {
    // This is a demo function. In production, this would call an AI API
    
    const solutions = {
        mathematics: {
            steps: [
                "Identify the type of equation or problem",
                "Extract given information and what needs to be found",
                "Apply appropriate mathematical principles",
                "Solve step by step with explanations",
                "Verify the solution"
            ],
            example: "For equation 2x + 5 = 15:\nStep 1: Subtract 5 from both sides → 2x = 10\nStep 2: Divide both sides by 2 → x = 5\nStep 3: Verify: 2(5) + 5 = 15 ✓"
        },
        science: {
            steps: [
                "Identify the scientific concept involved",
                "Explain the underlying principles",
                "Provide real-world examples",
                "Address specific aspects of the doubt",
                "Summarize key takeaways"
            ],
            example: "Photosynthesis:\n1. Process by which plants convert light energy to chemical energy\n2. Occurs in chloroplasts\n3. Equation: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂\n4. Importance: Produces oxygen and food"
        },
        english: {
            steps: [
                "Identify grammar or language concept",
                "Explain rules and exceptions",
                "Provide examples of correct usage",
                "Compare with similar concepts",
                "Offer practice suggestions"
            ],
            example: "Tenses in English:\n1. Present: I study, I am studying\n2. Past: I studied, I was studying\n3. Future: I will study, I will be studying"
        },
        programming: {
            steps: [
                "Understand the programming problem",
                "Explain the algorithm or approach",
                "Provide code example",
                "Explain each part of the code",
                "Suggest best practices"
            ],
            example: "For loop in Python:\nfor i in range(5):\n    print(i)\n# Output: 0 1 2 3 4"
        },
        general: {
            steps: [
                "Break down the question into key points",
                "Provide comprehensive explanation",
                "Include relevant examples",
                "Address all aspects of the doubt",
                "Offer additional resources for learning"
            ],
            example: "General problem-solving approach:\n1. Understand the problem\n2. Plan your approach\n3. Execute step by step\n4. Review and verify"
        }
    };
    
    const subjectData = solutions[subject] || solutions.general;
    
    return `
        <h3>Step-by-Step Solution:</h3>
        <div class="solution-steps">
            ${subjectData.steps.map((step, index) => `
                <div class="step">
                    <span class="step-number">${index + 1}</span>
                    <span class="step-text">${step}</span>
                </div>
            `).join('')}
        </div>
        
        <h3>Example Solution:</h3>
        <div class="example-solution">
            <pre>${subjectData.example}</pre>
        </div>
        
        <h3>Key Concepts:</h3>
        <div class="key-concepts">
            <ul>
                <li>Understanding fundamental principles</li>
                <li>Applying correct methodology</li>
                <li>Verifying results</li>
                <li>Learning from mistakes</li>
            </ul>
        </div>
        
        <h3>Practice Suggestions:</h3>
        <div class="practice-suggestions">
            <p>Try solving 3-5 similar problems to reinforce your understanding.</p>
            <button class="btn-practice" onclick="window.location.href='tests.html'">
                <i class="fas fa-play"></i> Try Practice Questions
            </button>
        </div>
    `;
}

function displaySolution(solution) {
    const solutionContent = document.getElementById('solution-content');
    if (!solutionContent) return;
    
    solutionContent.innerHTML = solution;
}

function copySolution() {
    const solutionContent = document.getElementById('solution-content');
    if (!solutionContent) return;
    
    const text = solutionContent.innerText;
    
    navigator.clipboard.writeText(text)
        .then(() => {
            alert('Solution copied to clipboard!');
        })
        .catch(err => {
            console.error('Failed to copy:', err);
            alert('Failed to copy solution');
        });
}

function saveSolution() {
    const doubt = document.getElementById('doubt-text').value;
    const solution = document.getElementById('solution-content').innerText;
    
    if (!doubt || !solution) {
        alert('No solution to save');
        return;
    }
    
    // Get existing saved solutions
    let savedSolutions = JSON.parse(localStorage.getItem('saved_solutions') || '[]');
    
    const solutionData = {
        id: Date.now(),
        doubt: doubt,
        solution: solution,
        subject: document.getElementById('subject').value,
        date: new Date().toISOString()
    };
    
    savedSolutions.push(solutionData);
    localStorage.setItem('saved_solutions', JSON.stringify(savedSolutions));
    
    alert('Solution saved successfully!');
}

function speakSolution() {
    const solutionContent = document.getElementById('solution-content');
    if (!solutionContent) return;
    
    const text = solutionContent.innerText;
    
    if (!('speechSynthesis' in window)) {
        alert('Text-to-speech not supported in your browser');
        return;
    }
    
    // Cancel any ongoing speech
    speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text.substring(0, 1000)); // Limit length
    utterance.rate = 0.9; // Slower for better comprehension
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    
    speechSynthesis.speak(utterance);
}

function clearInput() {
    document.getElementById('doubt-text').value = '';
    document.getElementById('image-preview').innerHTML = '';
    document.getElementById('voice-preview').innerHTML = '';
}

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const preview = document.getElementById('image-preview');
    if (!preview) return;
    
    // Validate file type
    if (!file.type.match('image.*')) {
        alert('Please select an image file');
        return;
    }
    
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        preview.innerHTML = `
            <img src="${e.target.result}" alt="Uploaded doubt image">
            <button class="btn-remove-image" onclick="removeImage()">
                <i class="fas fa-times"></i>
            </button>
        `;
    };
    
    reader.readAsDataURL(file);
}

function removeImage() {
    document.getElementById('image-preview').innerHTML = '';
    document.getElementById('image-upload').value = '';
}

let isRecording = false;
let mediaRecorder = null;
let audioChunks = [];

function toggleVoiceRecording() {
    const recordBtn = document.getElementById('start-recording');
    const status = document.getElementById('recording-status');
    const preview = document.getElementById('voice-preview');
    
    if (!isRecording) {
        startRecording(recordBtn, status, preview);
    } else {
        stopRecording(recordBtn, status, preview);
    }
}

function startRecording(recordBtn, status, preview) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert('Voice recording not supported in your browser');
        return;
    }
    
    navigator.mediaDevices.getUserMedia({ audio: true })
        .then(stream => {
            isRecording = true;
            mediaRecorder = new MediaRecorder(stream);
            audioChunks = [];
            
            mediaRecorder.addEventListener('dataavailable', event => {
                audioChunks.push(event.data);
            });
            
            mediaRecorder.addEventListener('stop', () => {
                const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
                const audioUrl = URL.createObjectURL(audioBlob);
                
                preview.innerHTML = `
                    <audio controls src="${audioUrl}"></audio>
                    <button class="btn-process-audio" onclick="processAudio('${audioUrl}')">
                        <i class="fas fa-cog"></i> Process Audio
                    </button>
                `;
            });
            
            mediaRecorder.start();
            recordBtn.innerHTML = '<i class="fas fa-stop"></i> Stop Recording';
            status.textContent = 'Recording...';
            status.style.color = '#ff4757';
        })
        .catch(err => {
            console.error('Error accessing microphone:', err);
            alert('Could not access microphone. Please check permissions.');
        });
}

function stopRecording(recordBtn, status, preview) {
    if (mediaRecorder && isRecording) {
        mediaRecorder.stop();
        isRecording = false;
        
        recordBtn.innerHTML = '<i class="fas fa-microphone"></i> Start Recording';
        status.textContent = 'Recording stopped';
        status.style.color = '#4CAF50';
        
        // Stop all tracks
        mediaRecorder.stream.getTracks().forEach(track => track.stop());
    }
}

function processAudio(audioUrl) {
    alert('Audio processing would be implemented here to convert speech to text');
    // In production, this would send audio to a speech-to-text API
}

function saveToHistory(doubt, solution, subject) {
    let history = JSON.parse(localStorage.getItem('doubt_history') || '[]');
    
    const historyItem = {
        id: Date.now(),
        doubt: doubt,
        solution: solution.substring(0, 500), // Store preview
        subject: subject,
        date: new Date().toISOString()
    };
    
    history.unshift(historyItem); // Add to beginning
    
    // Keep only last 50 items
    if (history.length > 50) {
        history = history.slice(0, 50);
    }
    
    localStorage.setItem('doubt_history', JSON.stringify(history));
    
    // Update history display
    loadDoubtHistory();
}

function loadDoubtHistory() {
    const history = JSON.parse(localStorage.getItem('doubt_history') || '[]');
    const historyContainer = document.getElementById('doubt-history');
    
    if (!historyContainer || history.length === 0) return;
    
    historyContainer.innerHTML = history.map(item => `
        <div class="history-item">
            <div class="history-doubt">
                <strong>${item.subject.toUpperCase()}:</strong> ${item.doubt.substring(0, 100)}...
            </div>
            <div class="history-date">
                ${new Date(item.date).toLocaleDateString()}
            </div>
            <button class="btn-view-history" onclick="viewHistoryItem(${item.id})">
                <i class="fas fa-eye"></i>
            </button>
        </div>
    `).join('');
}

function viewHistoryItem(id) {
    const history = JSON.parse(localStorage.getItem('doubt_history') || '[]');
    const item = history.find(h => h.id === id);
    
    if (item) {
        document.getElementById('doubt-text').value = item.doubt;
        document.getElementById('subject').value = item.subject;
        solveDoubt();
    }
}

function showSimilarQuestions(doubt, subject) {
    // This would normally call an API to get similar questions
    // For demo, we'll show some sample questions
    
    const sampleQuestions = {
        mathematics: [
            "Solve quadratic equation: x² - 5x + 6 = 0",
            "Find derivative of f(x) = 3x² + 2x - 1",
            "Calculate area of circle with radius 7cm",
            "Simplify expression: (2x + 3)(x - 4)"
        ],
        science: [
            "Explain Newton's laws of motion",
            "What is chemical bonding?",
            "Describe photosynthesis process",
            "Explain human digestive system"
        ],
        english: [
            "Difference between affect and effect",
            "How to write formal letter?",
            "Explain past perfect tense",
            "What are synonyms for 'happy'?"
        ]
    };
    
    const questions = sampleQuestions[subject] || [];
    const container = document.getElementById('similar-questions');
    
    if (!container) return;
    
    if (questions.length === 0) {
        container.innerHTML = '<p>No similar questions found.</p>';
        return;
    }
    
    container.innerHTML = questions.map(q => `
        <div class="similar-question" onclick="fillQuestion('${q}')">
            <i class="fas fa-question-circle"></i>
            <span>${q}</span>
        </div>
    `).join('');
}

function fillQuestion(question) {
    document.getElementById('doubt-text').value = question;
    solveDoubt();
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        generateSolution,
        solveDoubt,
        saveToHistory
    };
}