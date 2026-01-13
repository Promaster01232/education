// Courses JavaScript
document.addEventListener('DOMContentLoaded', function() {
    loadCourses();
    setupCourseFilters();
    loadRecommendedCourses();
    setupCourseInteractions();
});

// Sample course data
const coursesData = [
    {
        id: 1,
        title: 'Mathematics Mastery',
        description: 'Complete mathematics course from basics to advanced',
        category: 'mathematics',
        level: 'intermediate',
        duration: '40 hours',
        lectures: 120,
        rating: 4.5,
        students: 2450,
        price: 0,
        featured: true,
        instructor: 'Dr. Sarah Johnson'
    },
    {
        id: 2,
        title: 'Physics Fundamentals',
        description: 'Learn physics concepts with real-world applications',
        category: 'science',
        level: 'beginner',
        duration: '30 hours',
        lectures: 80,
        rating: 4.3,
        students: 1800,
        price: 0,
        featured: false,
        instructor: 'Prof. Michael Chen'
    },
    {
        id: 3,
        title: 'Python Programming',
        description: 'Learn Python from scratch to advanced level',
        category: 'programming',
        level: 'beginner',
        duration: '35 hours',
        lectures: 100,
        rating: 4.8,
        students: 3200,
        price: 0,
        featured: true,
        instructor: 'Alex Johnson'
    },
    {
        id: 4,
        title: 'English Grammar',
        description: 'Master English grammar and writing skills',
        category: 'english',
        level: 'intermediate',
        duration: '25 hours',
        lectures: 70,
        rating: 4.2,
        students: 1500,
        price: 0,
        featured: false,
        instructor: 'Emma Wilson'
    },
    {
        id: 5,
        title: 'Chemistry Basics',
        description: 'Understand fundamental chemistry concepts',
        category: 'science',
        level: 'beginner',
        duration: '28 hours',
        lectures: 75,
        rating: 4.4,
        students: 1900,
        price: 0,
        featured: false,
        instructor: 'Dr. Robert Kim'
    },
    {
        id: 6,
        title: 'Web Development',
        description: 'Build websites with HTML, CSS, and JavaScript',
        category: 'programming',
        level: 'intermediate',
        duration: '45 hours',
        lectures: 130,
        rating: 4.7,
        students: 2800,
        price: 0,
        featured: false,
        instructor: 'Sarah Miller'
    },
    {
        id: 7,
        title: 'JEE Mathematics',
        description: 'Complete preparation for JEE mathematics',
        category: 'jee',
        level: 'advanced',
        duration: '60 hours',
        lectures: 180,
        rating: 4.9,
        students: 3500,
        price: 0,
        featured: true,
        instructor: 'Prof. Rajesh Kumar'
    },
    {
        id: 8,
        title: 'NEET Biology',
        description: 'Comprehensive biology for NEET preparation',
        category: 'neet',
        level: 'advanced',
        duration: '55 hours',
        lectures: 160,
        rating: 4.8,
        students: 3100,
        price: 0,
        featured: false,
        instructor: 'Dr. Priya Sharma'
    }
];

function loadCourses() {
    const coursesGrid = document.getElementById('courses-grid');
    if (!coursesGrid) return;
    
    // Clear existing courses
    coursesGrid.innerHTML = '';
    
    // Filter courses based on active filters
    const filteredCourses = filterCourses();
    
    if (filteredCourses.length === 0) {
        coursesGrid.innerHTML = `
            <div class="no-courses">
                <i class="fas fa-search"></i>
                <h3>No courses found</h3>
                <p>Try adjusting your filters</p>
            </div>
        `;
        return;
    }
    
    // Create course cards
    filteredCourses.forEach(course => {
        const courseCard = createCourseCard(course);
        coursesGrid.appendChild(courseCard);
    });
}

function createCourseCard(course) {
    const card = document.createElement('div');
    card.className = 'course-card';
    if (course.featured) card.classList.add('featured');
    
    card.innerHTML = `
        ${course.featured ? '<div class="course-badge">Featured</div>' : ''}
        <div class="course-image" style="background: ${getCourseColor(course.category)};">
            <i class="${getCourseIcon(course.category)}"></i>
        </div>
        <div class="course-content">
            <h3>${course.title}</h3>
            <p class="course-description">${course.description}</p>
            <div class="course-meta">
                <span><i class="fas fa-clock"></i> ${course.duration}</span>
                <span><i class="fas fa-video"></i> ${course.lectures} lectures</span>
                <span><i class="fas fa-signal"></i> ${course.level}</span>
            </div>
            <div class="course-rating">
                <div class="stars">
                    ${generateStars(course.rating)}
                </div>
                <span>${course.rating} (${course.students} students)</span>
            </div>
            <div class="course-actions">
                <button class="btn-enroll" data-course-id="${course.id}">
                    ${course.price === 0 ? 'Enroll Free' : `$${course.price}`}
                </button>
                <button class="btn-preview" data-course-id="${course.id}">
                    <i class="fas fa-eye"></i> Preview
                </button>
            </div>
        </div>
    `;
    
    return card;
}

function getCourseColor(category) {
    const colors = {
        mathematics: 'linear-gradient(135deg, #667eea, #764ba2)',
        science: 'linear-gradient(135deg, #00ff9d, #00b8ff)',
        programming: 'linear-gradient(135deg, #ff7e5f, #feb47b)',
        english: 'linear-gradient(135deg, #8E2DE2, #4A00E0)',
        jee: 'linear-gradient(135deg, #ff416c, #ff4b2b)',
        neet: 'linear-gradient(135deg, #3CA55C, #B5AC49)',
        upsc: 'linear-gradient(135deg, #2193b0, #6dd5ed)'
    };
    
    return colors[category] || 'linear-gradient(135deg, #4A00E0, #8E2DE2)';
}

function getCourseIcon(category) {
    const icons = {
        mathematics: 'fas fa-calculator',
        science: 'fas fa-flask',
        programming: 'fas fa-code',
        english: 'fas fa-language',
        jee: 'fas fa-graduation-cap',
        neet: 'fas fa-stethoscope',
        upsc: 'fas fa-landmark'
    };
    
    return icons[category] || 'fas fa-book';
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
    let stars = '';
    
    // Full stars
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    // Half star
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    // Empty stars
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

function filterCourses() {
    const searchTerm = document.getElementById('course-search')?.value.toLowerCase() || '';
    const categoryFilter = document.getElementById('category-filter')?.value || 'all';
    const levelFilter = document.getElementById('level-filter')?.value || 'all';
    const activeCategory = document.querySelector('.category-tag.active')?.getAttribute('data-category') || 'all';
    
    return coursesData.filter(course => {
        // Search term filter
        if (searchTerm && !course.title.toLowerCase().includes(searchTerm) && 
            !course.description.toLowerCase().includes(searchTerm)) {
            return false;
        }
        
        // Category filter
        if (categoryFilter !== 'all' && categoryFilter !== course.category) {
            return false;
        }
        
        // Level filter
        if (levelFilter !== 'all' && levelFilter !== course.level) {
            return false;
        }
        
        // Active category tag filter
        if (activeCategory !== 'all' && activeCategory !== course.category) {
            return false;
        }
        
        return true;
    });
}

function setupCourseFilters() {
    // Search input
    const searchInput = document.getElementById('course-search');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(loadCourses, 300));
    }
    
    // Category filter
    const categoryFilter = document.getElementById('category-filter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', loadCourses);
    }
    
    // Level filter
    const levelFilter = document.getElementById('level-filter');
    if (levelFilter) {
        levelFilter.addEventListener('change', loadCourses);
    }
    
    // Category tags
    const categoryTags = document.querySelectorAll('.category-tag');
    categoryTags.forEach(tag => {
        tag.addEventListener('click', function() {
            categoryTags.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            loadCourses();
        });
    });
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function loadRecommendedCourses() {
    // This would normally fetch from an API based on user's learning history
    // For demo, we'll show top-rated courses
    
    const recommendedContainer = document.getElementById('recommended-courses');
    if (!recommendedContainer) return;
    
    const recommended = coursesData
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 4);
    
    recommendedContainer.innerHTML = recommended.map(course => `
        <div class="course-card">
            <div class="course-image" style="background: ${getCourseColor(course.category)};">
                <i class="${getCourseIcon(course.category)}"></i>
            </div>
            <div class="course-content">
                <h3>${course.title}</h3>
                <p class="course-description">${course.description}</p>
                <div class="course-rating">
                    <div class="stars">
                        ${generateStars(course.rating)}
                    </div>
                </div>
                <button class="btn-enroll" onclick="window.location.href='course-detail.html?course=${course.id}'">
                    View Course
                </button>
            </div>
        </div>
    `).join('');
}

function setupCourseInteractions() {
    // Enroll buttons
    document.addEventListener('click', function(e) {
        if (e.target.closest('.btn-enroll')) {
            const button = e.target.closest('.btn-enroll');
            const courseId = button.getAttribute('data-course-id');
            enrollInCourse(courseId);
        }
        
        if (e.target.closest('.btn-preview')) {
            const button = e.target.closest('.btn-preview');
            const courseId = button.getAttribute('data-course-id');
            previewCourse(courseId);
        }
    });
    
    // Course card clicks
    const courseCards = document.querySelectorAll('.course-card:not(.featured)');
    courseCards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.btn-enroll') && !e.target.closest('.btn-preview')) {
                const courseId = this.querySelector('.btn-enroll')?.getAttribute('data-course-id');
                if (courseId) {
                    window.location.href = `course-detail.html?course=${courseId}`;
                }
            }
        });
    });
}

function enrollInCourse(courseId) {
    const course = coursesData.find(c => c.id == courseId);
    if (!course) return;
    
    // Check if user is logged in
    const user = localStorage.getItem('user');
    if (!user) {
        if (confirm('You need to login to enroll in courses. Go to login page?')) {
            window.location.href = 'login.html';
        }
        return;
    }
    
    // Get enrolled courses
    let enrolledCourses = JSON.parse(localStorage.getItem('enrolled_courses') || '[]');
    
    // Check if already enrolled
    if (enrolledCourses.includes(courseId)) {
        alert(`You're already enrolled in "${course.title}"`);
        return;
    }
    
    // Enroll user
    enrolledCourses.push(courseId);
    localStorage.setItem('enrolled_courses', JSON.stringify(enrolledCourses));
    
    // Update UI
    updateEnrollmentCount();
    
    alert(`Successfully enrolled in "${course.title}"!`);
}

function previewCourse(courseId) {
    const course = coursesData.find(c => c.id == courseId);
    if (!course) return;
    
    // In a real app, this would show a course preview video
    alert(`Course Preview: ${course.title}\n\nThis would show a preview video in the full application.`);
}

function updateEnrollmentCount() {
    const enrolledCourses = JSON.parse(localStorage.getItem('enrolled_courses') || '[]');
    
    // Update count in dashboard if available
    const activeCoursesElement = document.getElementById('active-courses');
    if (activeCoursesElement) {
        activeCoursesElement.textContent = enrolledCourses.length;
    }
}

// Load user's enrolled courses
function loadEnrolledCourses() {
    const enrolledContainer = document.getElementById('enrolled-courses');
    if (!enrolledContainer) return;
    
    const enrolledIds = JSON.parse(localStorage.getItem('enrolled_courses') || '[]');
    const enrolledCourses = coursesData.filter(course => enrolledIds.includes(course.id));
    
    if (enrolledCourses.length === 0) {
        enrolledContainer.innerHTML = `
            <div class="no-courses">
                <i class="fas fa-book-open"></i>
                <h3>No enrolled courses</h3>
                <p>Browse courses and enroll to start learning</p>
                <a href="courses.html" class="btn-primary">Browse Courses</a>
            </div>
        `;
        return;
    }
    
    enrolledContainer.innerHTML = enrolledCourses.map(course => `
        <div class="enrolled-course-card">
            <div class="course-header">
                <h3>${course.title}</h3>
                <span class="course-category">${course.category}</span>
            </div>
            <div class="course-progress">
                <div class="progress-bar">
                    <div class="progress" style="width: ${Math.floor(Math.random() * 100)}%"></div>
                </div>
                <span class="progress-text">${Math.floor(Math.random() * 100)}% Complete</span>
            </div>
            <div class="course-actions">
                <button class="btn-continue" onclick="window.location.href='course-detail.html?course=${course.id}'">
                    <i class="fas fa-play"></i> Continue
                </button>
                <button class="btn-view">
                    <i class="fas fa-eye"></i> View
                </button>
            </div>
        </div>
    `).join('');
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        coursesData,
        filterCourses,
        createCourseCard,
        getCourseColor,
        getCourseIcon,
        generateStars
    };
}