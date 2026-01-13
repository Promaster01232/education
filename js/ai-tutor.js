// AI Tutor JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AI Tutor
    initAITutor();
    setupEventListeners();
    loadChatHistory();
});

function initAITutor() {
    // Set current subject
    const activeSubjectBtn = document.querySelector('.subject-btn.active');
    if (activeSubjectBtn) {
        const subject = activeSubjectBtn.getAttribute('data-subject');
        localStorage.setItem('current_subject', subject);
    }
    
    // Initialize voice recognition if available
    initVoiceRecognition();
}

function setupEventListeners() {
    // Subject selection
    const subjectButtons = document.querySelectorAll('.subject-btn');
    subjectButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            subjectButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const subject = this.getAttribute('data-subject');
            localStorage.setItem('current_subject', subject);
            
            // Notify AI about subject change
            addAIMessage(`I've switched to ${subject} mode. How can I help you with ${subject}?`);
        });
    });
    
    // Quick question buttons
    const quickButtons = document.querySelectorAll('.quick-btn');
    quickButtons.forEach(button => {
        button.addEventListener('click', function() {
            const question = this.getAttribute('data-question');
            document.getElementById('message-input').value = question;
            sendMessage();
        });
    });
    
    // Send button and enter key
    const sendBtn = document.getElementById('send-btn');
    const messageInput = document.getElementById('message-input');
    
    if (sendBtn && messageInput) {
        sendBtn.addEventListener('click', sendMessage);
        
        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
    }
    
    // Clear chat button
    const clearBtn = document.getElementById('clear-chat');
    if (clearBtn) {
        clearBtn.addEventListener('click', clearChat);
    }
    
    // Voice input button
    const voiceBtn = document.getElementById('voice-input');
    if (voiceBtn) {
        voiceBtn.addEventListener('click', toggleVoiceInput);
    }
    
    // File/image upload buttons
    const uploadImageBtn = document.getElementById('upload-image');
    const attachFileBtn = document.getElementById('attach-file');
    
    if (uploadImageBtn) {
        uploadImageBtn.addEventListener('click', () => {
            alert('Image upload feature would be implemented here');
        });
    }
    
    if (attachFileBtn) {
        attachFileBtn.addEventListener('click', () => {
            alert('File attachment feature would be implemented here');
        });
    }
    
    // Speak question button
    const speakBtn = document.getElementById('speak-question');
    if (speakBtn) {
        speakBtn.addEventListener('click', () => {
            const message = document.getElementById('message-input').value;
            if (message) {
                speakText(message);
            } else {
                alert('Please type a question first');
            }
        });
    }
    
    // Change subject button
    const changeSubjectBtn = document.getElementById('change-subject');
    if (changeSubjectBtn) {
        changeSubjectBtn.addEventListener('click', () => {
            const subjects = ['general', 'math', 'science', 'english', 'programming'];
            const currentSubject = localStorage.getItem('current_subject') || 'general';
            const currentIndex = subjects.indexOf(currentSubject);
            const nextIndex = (currentIndex + 1) % subjects.length;
            const nextSubject = subjects[nextIndex];
            
            // Update UI
            subjectButtons.forEach(btn => btn.classList.remove('active'));
            const nextSubjectBtn = document.querySelector(`.subject-btn[data-subject="${nextSubject}"]`);
            if (nextSubjectBtn) {
                nextSubjectBtn.classList.add('active');
                localStorage.setItem('current_subject', nextSubject);
                addAIMessage(`Switched to ${nextSubject} mode. How can I help you?`);
            }
        });
    }
}

function sendMessage() {
    const input = document.getElementById('message-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message to chat
    addUserMessage(message);
    
    // Clear input
    input.value = '';
    
    // Simulate AI thinking
    showTypingIndicator();
    
    // Simulate AI response after delay
    setTimeout(() => {
        removeTypingIndicator();
        getAIResponse(message);
    }, 1000);
}

function addUserMessage(message) {
    const chatMessages = document.getElementById('chat-messages');
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user-message';
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-user"></i>
        </div>
        <div class="message-content">
            <p>${escapeHtml(message)}</p>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Save to history
    saveMessageToHistory('user', message);
}

function addAIMessage(message, isTyping = false) {
    const chatMessages = document.getElementById('chat-messages');
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ai-message ${isTyping ? 'typing' : ''}`;
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <p>${escapeHtml(message)}</p>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    if (!isTyping) {
        // Save to history
        saveMessageToHistory('ai', message);
    }
}

function showTypingIndicator() {
    addAIMessage('...', true);
}

function removeTypingIndicator() {
    const typingMessages = document.querySelectorAll('.ai-message.typing');
    typingMessages.forEach(msg => msg.remove());
}

function getAIResponse(userMessage) {
    const subject = localStorage.getItem('current_subject') || 'general';
    
    // Simulate AI response based on subject and message
    const response = generateAIResponse(userMessage, subject);
    
    // Add AI response to chat
    addAIMessage(response);
    
    // Speak response if voice is enabled
    if (localStorage.getItem('voice_enabled') === 'true') {
        speakText(response);
    }
}

function generateAIResponse(message, subject) {
    // Simple rule-based responses for demo
    // In a real app, this would call an AI API
    
    const responses = {
        math: [
            "Let me help you with that math problem. First, let's break it down step by step...",
            "That's an interesting math question! Here's how to solve it...",
            "I can help you with math. Based on your question, here's the solution approach...",
            "For math problems, it's important to understand the underlying concepts. Let me explain..."
        ],
        science: [
            "That's a great science question! Let me explain the concept...",
            "Science is all about understanding how things work. Here's what you need to know...",
            "I can help with that science topic. Let me break it down for you...",
            "Based on scientific principles, here's the explanation..."
        ],
        english: [
            "Let me help you with English. Here's the correct usage...",
            "That's a good language question. Here's how to use it properly...",
            "For English grammar, remember these rules...",
            "Let me explain the language concept you're asking about..."
        ],
        programming: [
            "I can help with that code! Here's how to implement it...",
            "That's a programming concept. Let me explain with examples...",
            "For coding problems, here's the approach you should take...",
            "Let me help you debug that code issue..."
        ],
        general: [
            "I understand your question. Let me help you with that...",
            "That's an interesting question! Here's what I think...",
            "Let me explain that in simple terms...",
            "Based on my knowledge, here's the answer..."
        ]
    };
    
    // Check for specific keywords
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
        return `Hello! I'm your AI Tutor. How can I help you with ${subject} today?`;
    }
    
    if (lowerMessage.includes('thank')) {
        return "You're welcome! Is there anything else you'd like to learn?";
    }
    
    if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye')) {
        return "Goodbye! Don't hesitate to come back if you have more questions.";
    }
    
    // Select random response based on subject
    const subjectResponses = responses[subject] || responses.general;
    const randomResponse = subjectResponses[Math.floor(Math.random() * subjectResponses.length)];
    
    // Add more specific response based on message content
    let specificResponse = "";
    
    if (lowerMessage.includes('solve') && lowerMessage.includes('=')) {
        specificResponse = "\n\nStep-by-step solution:\n1. Identify the equation type\n2. Isolate the variable\n3. Apply appropriate operations\n4. Verify the solution";
    } else if (lowerMessage.includes('explain') || lowerMessage.includes('what is')) {
        specificResponse = "\n\nHere's a detailed explanation with examples to help you understand better.";
    } else if (lowerMessage.includes('how to')) {
        specificResponse = "\n\nHere are the steps to accomplish that:\n1. First step\n2. Second step\n3. Third step\n4. Final step";
    }
    
    return randomResponse + specificResponse;
}

function clearChat() {
    if (confirm('Are you sure you want to clear the chat history?')) {
        const chatMessages = document.getElementById('chat-messages');
        if (chatMessages) {
            // Keep only the initial greeting
            const initialMessage = chatMessages.querySelector('.ai-message:first-child');
            chatMessages.innerHTML = '';
            if (initialMessage) {
                chatMessages.appendChild(initialMessage);
            }
        }
        
        // Clear local storage history
        localStorage.removeItem('chat_history');
    }
}

function initVoiceRecognition() {
    // Check if browser supports speech recognition
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        document.getElementById('voice-input').style.display = 'none';
        return;
    }
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    
    let isListening = false;
    
    window.toggleVoiceInput = function() {
        const voiceBtn = document.getElementById('voice-input');
        
        if (!isListening) {
            // Start listening
            recognition.start();
            voiceBtn.innerHTML = '<i class="fas fa-microphone-slash"></i> Stop';
            voiceBtn.style.color = '#ff4757';
            isListening = true;
        } else {
            // Stop listening
            recognition.stop();
            voiceBtn.innerHTML = '<i class="fas fa-microphone"></i> Voice';
            voiceBtn.style.color = '';
            isListening = false;
        }
    };
    
    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript;
        document.getElementById('message-input').value = transcript;
        
        // Auto-send if it sounds like a question
        if (transcript.trim().endsWith('?')) {
            setTimeout(sendMessage, 500);
        }
    };
    
    recognition.onerror = function(event) {
        console.error('Speech recognition error:', event.error);
        alert('Voice recognition failed: ' + event.error);
        
        // Reset button
        const voiceBtn = document.getElementById('voice-input');
        voiceBtn.innerHTML = '<i class="fas fa-microphone"></i> Voice';
        voiceBtn.style.color = '';
        isListening = false;
    };
    
    recognition.onend = function() {
        // Reset button if not manually stopped
        if (isListening) {
            const voiceBtn = document.getElementById('voice-input');
            voiceBtn.innerHTML = '<i class="fas fa-microphone"></i> Voice';
            voiceBtn.style.color = '';
            isListening = false;
        }
    };
}

function speakText(text) {
    if (!('speechSynthesis' in window)) {
        console.warn('Text-to-speech not supported');
        return;
    }
    
    // Cancel any ongoing speech
    speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    
    speechSynthesis.speak(utterance);
}

function saveMessageToHistory(sender, message) {
    let chatHistory = JSON.parse(localStorage.getItem('chat_history') || '[]');
    
    chatHistory.push({
        sender: sender,
        message: message,
        timestamp: new Date().toISOString(),
        subject: localStorage.getItem('current_subject') || 'general'
    });
    
    // Keep only last 100 messages
    if (chatHistory.length > 100) {
        chatHistory = chatHistory.slice(-100);
    }
    
    localStorage.setItem('chat_history', JSON.stringify(chatHistory));
}

function loadChatHistory() {
    const chatHistory = JSON.parse(localStorage.getItem('chat_history') || '[]');
    const chatMessages = document.getElementById('chat-messages');
    
    if (!chatMessages || chatHistory.length === 0) return;
    
    // Clear existing messages except initial greeting
    const initialMessage = chatMessages.querySelector('.ai-message:first-child');
    chatMessages.innerHTML = '';
    if (initialMessage) {
        chatMessages.appendChild(initialMessage);
    }
    
    // Load history
    chatHistory.forEach(msg => {
        if (msg.sender === 'user') {
            addUserMessage(msg.message);
        } else {
            addAIMessage(msg.message);
        }
    });
    
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        generateAIResponse,
        escapeHtml,
        initAITutor
    };
}