// API Service for AI Learning Platform
const API_CONFIG = {
    BASE_URL: 'https://api.ailearningplatform.com/v1',
    ENDPOINTS: {
        AUTH: {
            LOGIN: '/auth/login',
            REGISTER: '/auth/register',
            LOGOUT: '/auth/logout',
            REFRESH: '/auth/refresh'
        },
        AI: {
            TUTOR: '/ai/tutor',
            DOUBT_SOLVER: '/ai/doubt-solver',
            STUDY_PLAN: '/ai/study-plan',
            CAREER_GUIDANCE: '/ai/career'
        },
        COURSES: {
            LIST: '/courses',
            DETAIL: '/courses/:id',
            ENROLL: '/courses/:id/enroll',
            PROGRESS: '/courses/:id/progress'
        },
        TESTS: {
            LIST: '/tests',
            START: '/tests/:id/start',
            SUBMIT: '/tests/:id/submit',
            RESULTS: '/tests/:id/results'
        },
        USER: {
            PROFILE: '/user/profile',
            PROGRESS: '/user/progress',
            ACHIEVEMENTS: '/user/achievements'
        }
    },
    TIMEOUT: 30000,
    RETRY_ATTEMPTS: 3
};

class APIService {
    constructor() {
        this.baseURL = API_CONFIG.BASE_URL;
        this.token = localStorage.getItem('auth_token');
        this.headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        };
        
        if (this.token) {
            this.headers['Authorization'] = `Bearer ${this.token}`;
        }
    }
    
    // Generic request method
    async request(endpoint, method = 'GET', data = null, params = {}) {
        const url = this.buildURL(endpoint, params);
        const options = {
            method,
            headers: this.headers,
            timeout: API_CONFIG.TIMEOUT
        };
        
        if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
            options.body = JSON.stringify(data);
        }
        
        try {
            const response = await this.fetchWithRetry(url, options);
            return await this.handleResponse(response);
        } catch (error) {
            return this.handleError(error);
        }
    }
    
    async fetchWithRetry(url, options, attempts = API_CONFIG.RETRY_ATTEMPTS) {
        for (let i = 0; i < attempts; i++) {
            try {
                const response = await fetch(url, options);
                return response;
            } catch (error) {
                if (i === attempts - 1) throw error;
                // Wait before retry (exponential backoff)
                await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, i)));
            }
        }
    }
    
    async handleResponse(response) {
        if (!response.ok) {
            if (response.status === 401) {
                // Token expired, try to refresh
                const refreshed = await this.refreshToken();
                if (refreshed) {
                    // Retry original request with new token
                    return this.request(...arguments);
                } else {
                    // Redirect to login
                    this.redirectToLogin();
                    throw new Error('Authentication required');
                }
            }
            
            const error = await response.json().catch(() => ({
                message: `HTTP ${response.status}: ${response.statusText}`
            }));
            throw new Error(error.message || 'Request failed');
        }
        
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            return await response.json();
        }
        
        return await response.text();
    }
    
    handleError(error) {
        console.error('API Error:', error);
        
        // Check for network errors
        if (!navigator.onLine) {
            throw new Error('No internet connection. Please check your network.');
        }
        
        // Check for timeout
        if (error.name === 'AbortError') {
            throw new Error('Request timeout. Please try again.');
        }
        
        throw error;
    }
    
    buildURL(endpoint, params = {}) {
        let url = `${this.baseURL}${endpoint}`;
        
        // Replace path parameters
        Object.keys(params).forEach(key => {
            if (url.includes(`:${key}`)) {
                url = url.replace(`:${key}`, encodeURIComponent(params[key]));
                delete params[key];
            }
        });
        
        // Add query parameters
        const queryParams = new URLSearchParams();
        Object.keys(params).forEach(key => {
            if (params[key] !== undefined && params[key] !== null) {
                queryParams.append(key, params[key]);
            }
        });
        
        const queryString = queryParams.toString();
        if (queryString) {
            url += `?${queryString}`;
        }
        
        return url;
    }
    
    async refreshToken() {
        try {
            const refreshToken = localStorage.getItem('refresh_token');
            if (!refreshToken) return false;
            
            const response = await fetch(`${this.baseURL}${API_CONFIG.ENDPOINTS.AUTH.REFRESH}`, {
                method: 'POST',
                headers: this.headers,
                body: JSON.stringify({ refresh_token: refreshToken })
            });
            
            if (response.ok) {
                const data = await response.json();
                this.setToken(data.access_token);
                return true;
            }
        } catch (error) {
            console.error('Token refresh failed:', error);
        }
        
        return false;
    }
    
    setToken(token) {
        this.token = token;
        this.headers['Authorization'] = `Bearer ${token}`;
        localStorage.setItem('auth_token', token);
    }
    
    clearToken() {
        this.token = null;
        delete this.headers['Authorization'];
        localStorage.removeItem('auth_token');
        localStorage.removeItem('refresh_token');
    }
    
    redirectToLogin() {
        this.clearToken();
        window.location.href = '/login.html';
    }
    
    // Authentication API Methods
    async login(credentials) {
        const response = await this.request(
            API_CONFIG.ENDPOINTS.AUTH.LOGIN,
            'POST',
            credentials
        );
        
        if (response.access_token) {
            this.setToken(response.access_token);
            if (response.refresh_token) {
                localStorage.setItem('refresh_token', response.refresh_token);
            }
        }
        
        return response;
    }
    
    async register(userData) {
        return await this.request(
            API_CONFIG.ENDPOINTS.AUTH.REGISTER,
            'POST',
            userData
        );
    }
    
    async logout() {
        try {
            await this.request(API_CONFIG.ENDPOINTS.AUTH.LOGOUT, 'POST');
        } finally {
            this.clearToken();
        }
    }
    
    // AI Tutor API Methods
    async askAITutor(question, context = {}) {
        return await this.request(
            API_CONFIG.ENDPOINTS.AI.TUTOR,
            'POST',
            {
                question,
                context: {
                    subject: context.subject || 'general',
                    history: context.history || [],
                    difficulty: context.difficulty || 'medium',
                    ...context
                }
            }
        );
    }
    
    async solveDoubt(doubt, options = {}) {
        const formData = new FormData();
        
        if (typeof doubt === 'string') {
            formData.append('text', doubt);
        } else if (doubt instanceof File) {
            formData.append('image', doubt);
        }
        
        Object.keys(options).forEach(key => {
            formData.append(key, options[key]);
        });
        
        // Create custom headers for FormData
        const headers = { ...this.headers };
        delete headers['Content-Type'];
        
        const response = await fetch(
            `${this.baseURL}${API_CONFIG.ENDPOINTS.AI.DOUBT_SOLVER}`,
            {
                method: 'POST',
                headers: headers,
                body: formData
            }
        );
        
        return await this.handleResponse(response);
    }
    
    async generateStudyPlan(requirements) {
        return await this.request(
            API_CONFIG.ENDPOINTS.AI.STUDY_PLAN,
            'POST',
            requirements
        );
    }
    
    async getCareerRecommendations(profile) {
        return await this.request(
            API_CONFIG.ENDPOINTS.AI.CAREER_GUIDANCE,
            'POST',
            profile
        );
    }
    
    // Courses API Methods
    async getCourses(filters = {}) {
        return await this.request(
            API_CONFIG.ENDPOINTS.COURSES.LIST,
            'GET',
            null,
            filters
        );
    }
    
    async getCourseDetails(courseId) {
        return await this.request(
            API_CONFIG.ENDPOINTS.COURSES.DETAIL.replace(':id', courseId)
        );
    }
    
    async enrollInCourse(courseId) {
        return await this.request(
            API_CONFIG.ENDPOINTS.COURSES.ENROLL.replace(':id', courseId),
            'POST'
        );
    }
    
    async updateCourseProgress(courseId, progress) {
        return await this.request(
            API_CONFIG.ENDPOINTS.COURSES.PROGRESS.replace(':id', courseId),
            'PUT',
            progress
        );
    }
    
    // Tests API Methods
    async getTests(filters = {}) {
        return await this.request(
            API_CONFIG.ENDPOINTS.TESTS.LIST,
            'GET',
            null,
            filters
        );
    }
    
    async startTest(testId) {
        return await this.request(
            API_CONFIG.ENDPOINTS.TESTS.START.replace(':id', testId),
            'POST'
        );
    }
    
    async submitTest(testId, answers) {
        return await this.request(
            API_CONFIG.ENDPOINTS.TESTS.SUBMIT.replace(':id', testId),
            'POST',
            { answers }
        );
    }
    
    async getTestResults(testId) {
        return await this.request(
            API_CONFIG.ENDPOINTS.TESTS.RESULTS.replace(':id', testId)
        );
    }
    
    // User API Methods
    async getUserProfile() {
        return await this.request(API_CONFIG.ENDPOINTS.USER.PROFILE);
    }
    
    async updateUserProfile(profile) {
        return await this.request(
            API_CONFIG.ENDPOINTS.USER.PROFILE,
            'PUT',
            profile
        );
    }
    
    async getUserProgress() {
        return await this.request(API_CONFIG.ENDPOINTS.USER.PROGRESS);
    }
    
    async getUserAchievements() {
        return await this.request(API_CONFIG.ENDPOINTS.USER.ACHIEVEMENTS);
    }
    
    // File Upload Helper
    async uploadFile(file, endpoint) {
        const formData = new FormData();
        formData.append('file', file);
        
        const headers = { ...this.headers };
        delete headers['Content-Type'];
        
        const response = await fetch(
            `${this.baseURL}${endpoint}`,
            {
                method: 'POST',
                headers: headers,
                body: formData
            }
        );
        
        return await this.handleResponse(response);
    }
    
    // Real-time Updates (WebSocket)
    initWebSocket() {
        if (!this.token) return null;
        
        const wsUrl = `wss://api.ailearningplatform.com/v1/ws?token=${this.token}`;
        const ws = new WebSocket(wsUrl);
        
        ws.onopen = () => {
            console.log('WebSocket connected');
        };
        
        ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            this.handleWebSocketMessage(data);
        };
        
        ws.onerror = (error) => {
            console.error('WebSocket error:', error);
        };
        
        ws.onclose = () => {
            console.log('WebSocket disconnected');
            // Attempt to reconnect after delay
            setTimeout(() => this.initWebSocket(), 5000);
        };
        
        return ws;
    }
    
    handleWebSocketMessage(data) {
        // Handle different types of real-time updates
        switch (data.type) {
            case 'study_reminder':
                this.showNotification('Study Reminder', data.message);
                break;
            case 'test_result':
                this.showNotification('Test Results Ready', data.message);
                break;
            case 'ai_response':
                // Handle real-time AI responses
                if (window.handleAIResponse) {
                    window.handleAIResponse(data);
                }
                break;
            case 'progress_update':
                // Update progress bars or statistics
                if (window.updateProgress) {
                    window.updateProgress(data);
                }
                break;
        }
    }
    
    showNotification(title, message) {
        // Check if browser supports notifications
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(title, {
                body: message,
                icon: '/assets/images/logo.png'
            });
        } else if ('Notification' in window && Notification.permission !== 'denied') {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    new Notification(title, {
                        body: message,
                        icon: '/assets/images/logo.png'
                    });
                }
            });
        }
        
        // Fallback to browser alert
        if (!('Notification' in window)) {
            alert(`${title}: ${message}`);
        }
    }
    
    // Cache Management
    async getWithCache(endpoint, params = {}, cacheKey = null) {
        const cache = localStorage.getItem('api_cache') || '{}';
        const cacheData = JSON.parse(cache);
        
        const key = cacheKey || `${endpoint}:${JSON.stringify(params)}`;
        const now = Date.now();
        const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
        
        // Check cache
        if (cacheData[key] && (now - cacheData[key].timestamp < CACHE_DURATION)) {
            return cacheData[key].data;
        }
        
        // Fetch fresh data
        try {
            const data = await this.request(endpoint, 'GET', null, params);
            
            // Update cache
            cacheData[key] = {
                data: data,
                timestamp: now
            };
            localStorage.setItem('api_cache', JSON.stringify(cacheData));
            
            return data;
        } catch (error) {
            // Return cached data even if expired if fetch fails
            if (cacheData[key]) {
                return cacheData[key].data;
            }
            throw error;
        }
    }
    
    clearCache(pattern = null) {
        if (!pattern) {
            localStorage.removeItem('api_cache');
            return;
        }
        
        const cache = localStorage.getItem('api_cache') || '{}';
        const cacheData = JSON.parse(cache);
        
        Object.keys(cacheData).forEach(key => {
            if (key.includes(pattern)) {
                delete cacheData[key];
            }
        });
        
        localStorage.setItem('api_cache', JSON.stringify(cacheData));
    }
}

// Create singleton instance
const apiService = new APIService();

// Initialize WebSocket connection
let webSocket = null;
if (apiService.token) {
    webSocket = apiService.initWebSocket();
}

// Export for use in other modules
window.APIService = APIService;
window.apiService = apiService;

// Demo mode simulation (for development without backend)
window.demoMode = {
    isActive: !apiService.token,
    
    simulateAIResponse: async function(question, context) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const responses = [
            `I understand your question about "${question.substring(0, 30)}...". In a real implementation, this would be processed by our AI engine.`,
            "This is a simulated AI response. In the live platform, you would get real AI-generated answers.",
            "Demo mode: The AI tutor is thinking about your question...",
            "For demonstration purposes, here's a sample answer. The actual AI would provide more detailed assistance."
        ];
        
        return {
            answer: responses[Math.floor(Math.random() * responses.length)],
            sources: ["AI Learning Platform Knowledge Base"],
            suggested_questions: ["Can you explain more?", "What are some examples?", "How do I practice this?"]
        };
    },
    
    simulateTestSubmission: function(testId, answers) {
        return {
            score: Math.floor(Math.random() * 30) + 70,
            correct: Math.floor(Math.random() * answers.length),
            total: answers.length,
            time_spent: Math.floor(Math.random() * 1800) + 600,
            percentile: Math.floor(Math.random() * 30) + 60
        };
    }
};

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        APIService,
        apiService,
        API_CONFIG
    };
}