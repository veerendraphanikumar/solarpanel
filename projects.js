// Project filtering functionality with dropdown and smooth animations
const filterDropdown = document.querySelector('[data-filter-control]');
const projectCards = document.querySelectorAll('.project-card-full');
const countBadge = document.querySelector('.project-count-badge .count-number');

// Add initial animation setup
projectCards.forEach(card => {
    card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
});

// Dropdown change event listener
if (filterDropdown) {
    filterDropdown.addEventListener('change', (e) => {
        const filterValue = e.target.value;
        
        // Add visual feedback to dropdown
        filterDropdown.style.transform = 'scale(0.98)';
        setTimeout(() => {
            filterDropdown.style.transform = '';
        }, 150);
        
        // Fade out all cards first
        projectCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.95)';
        });
        
        // Then show/hide based on filter with stagger animation
        setTimeout(() => {
            let visibleIndex = 0;
            projectCards.forEach((card) => {
                if (filterValue === 'all') {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, visibleIndex * 50); // Stagger animation
                    visibleIndex++;
                } else {
                    const category = card.getAttribute('data-category');
                    if (category === filterValue) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, visibleIndex * 50); // Stagger animation
                        visibleIndex++;
                    } else {
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 200);
                    }
                }
            });
            
            // Update project count after filtering
            setTimeout(() => {
                updateProjectCount();
            }, 400);
        }, 200);
    });
}

// View details button functionality
document.querySelectorAll('.view-details-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        // Add smooth button press effect
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            btn.style.transform = 'scale(1)';
        }, 100);
        
        alert('Project details coming soon! Contact us for more information.');
    });
});

// Add smooth scroll behavior when filtering
function smoothScrollToProjects() {
    const projectsSection = document.querySelector('.projects-gallery');
    if (projectsSection) {
        const offset = 100;
        const elementPosition = projectsSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// Intersection Observer for fade-in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe project cards on initial load
projectCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    observer.observe(card);
});

// Add count indicator for filtered results
function updateProjectCount() {
    const visibleCards = Array.from(projectCards).filter(card => 
        card.style.display !== 'none' && window.getComputedStyle(card).opacity !== '0'
    );
    
    if (countBadge) {
        countBadge.textContent = visibleCards.length;
    }
}

// Initialize count on page load
document.addEventListener('DOMContentLoaded', () => {
    updateProjectCount();
});

console.log('Projects page loaded successfully with dropdown filtering!');
