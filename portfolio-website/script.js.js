// Portfolio Website JavaScript

// Sample Projects Data
const projects = [
    {
        id: 1,
        title: "FoodFlow - Food Delivery App",
        category: "ui-ux",
        description: "A modern food delivery app with AI-powered recommendations and seamless ordering experience.",
        image: "images/project1-uiux.jpg"
    },
    {
        id: 2,
        title: "Brew & Bean Café Branding",
        category: "graphic",
        description: "Complete brand identity for a specialty coffee shop including logo, packaging, and merchandise.",
        image: "images/project2-graphic.jpg"
    },
    {
        id: 3,
        title: "Urban Portrait Series",
        category: "photo",
        description: "A collection of street portraits capturing the diversity and energy of city life.",
        image: "images/project3-photo.jpg"
    },
    {
        id: 4,
        title: "Finance Dashboard UI",
        category: "ui-ux",
        description: "Dashboard interface for personal finance management with data visualization and analytics.",
        image: "images/project4-uiux.jpg"
    },
    {
        id: 5,
        title: "Music Festival Poster Series",
        category: "graphic",
        description: "Vibrant poster designs for a summer music festival campaign across digital and print media.",
        image: "images/project5-graphic.jpg"
    },
    {
        id: 6,
        title: "Product Photography - Cosmetics",
        category: "photo",
        description: "Commercial product shots for a luxury skincare brand with clean, minimalist styling.",
        image: "images/project6-photo.jpg"
    }
];

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializePortfolio();
    setupEventListeners();
    setupScrollAnimations();
});

// Initialize Portfolio
function initializePortfolio() {
    loadProjects();
    setupFilterButtons();
    setupMobileMenu();
}

// Load Projects into Grid
function loadProjects(filter = 'all') {
    const grid = document.getElementById('projectsGrid');
    const filteredProjects = filter === 'all' 
        ? projects 
        : projects.filter(project => project.category === filter);

    grid.innerHTML = filteredProjects.map(project => `
        <div class="project-card fade-in" data-category="${project.category}">
            <div class="project-image" style="background: linear-gradient(45deg, ${getCategoryColor(project.category)});">
                <!-- Image would be loaded here -->
            </div>
            <div class="project-info">
                <span class="project-category category-${project.category}">${getCategoryLabel(project.category)}</span>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
            </div>
        </div>
    `).join('');

    // Trigger animations after a short delay
    setTimeout(() => {
        document.querySelectorAll('.project-card').forEach(card => {
            card.classList.add('visible');
        });
    }, 100);
}

// Setup Filter Buttons
function setupFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Filter projects
            const filter = this.getAttribute('data-filter');
            loadProjects(filter);
        });
    });
}

// Setup Mobile Menu
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Setup Scroll Animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all elements with fade-in class
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Setup Event Listeners
function setupEventListeners() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add hover effects to skill cards
    document.querySelectorAll('.skill-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Helper Functions
function getCategoryColor(category) {
    const colors = {
        'ui-ux': '#FF6B35, #FF8E53',
        'graphic': '#2E294E, #4A4458',
        'photo': '#4A90E2, #6BA8E2'
    };
    return colors[category] || colors['ui-ux'];
}

function getCategoryLabel(category) {
    const labels = {
        'ui-ux': 'UI/UX Design',
        'graphic': 'Graphic Design',
        'photo': 'Photography'
    };
    return labels[category] || 'Design';
}

// Local Storage for Projects (for admin functionality)
function saveProjectsToLocalStorage() {
    localStorage.setItem('portfolioProjects', JSON.stringify(projects));
}

function loadProjectsFromLocalStorage() {
    const savedProjects = localStorage.getItem('portfolioProjects');
    if (savedProjects) {
        return JSON.parse(savedProjects);
    }
    return projects;
}

// Initialize when page loads
window.addEventListener('load', function() {
    // Add loading animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Export functions for use in admin panel
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        projects,
        loadProjects,
        saveProjectsToLocalStorage,
        loadProjectsFromLocalStorage
    };
}