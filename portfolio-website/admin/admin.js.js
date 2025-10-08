// Admin JavaScript for Project Management

document.addEventListener('DOMContentLoaded', function() {
    const projectForm = document.getElementById('projectForm');
    
    projectForm.addEventListener('submit', function(e) {
        e.preventDefault();
        addNewProject();
    });
});

function addNewProject() {
    const title = document.getElementById('projectTitle').value;
    const category = document.getElementById('projectCategory').value;
    const description = document.getElementById('projectDescription').value;
    const image = document.getElementById('projectImage').value;
    const details = document.getElementById('projectDetails').value;

    const newProject = {
        id: Date.now(), // Simple ID generation
        title: title,
        category: category,
        description: description,
        image: image || `images/project${Math.floor(Math.random() * 6) + 1}-${category}.jpg`,
        details: details
    };

    // Save to localStorage
    saveProject(newProject);
    
    // Show success message
    alert('Project added successfully!');
    
    // Reset form
    projectForm.reset();
    
    // Redirect to portfolio
    setTimeout(() => {
        window.location.href = '../index.html';
    }, 1000);
}

function saveProject(project) {
    let projects = JSON.parse(localStorage.getItem('portfolioProjects')) || [];
    projects.push(project);
    localStorage.setItem('portfolioProjects', JSON.stringify(projects));
}

// Load projects from localStorage in main portfolio
function loadProjectsFromLocalStorage() {
    const savedProjects = localStorage.getItem('portfolioProjects');
    return savedProjects ? JSON.parse(savedProjects) : null;
}