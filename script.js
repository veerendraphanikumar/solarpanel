// Navbar — add solid background on scroll
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        navbar.classList.toggle('scrolled', window.scrollY > 20);
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    });
});

// Zip code search
const searchBtn = document.querySelector('.search-btn');
const searchInput = document.querySelector('.search-box input');

if (searchBtn && searchInput) {
    const runSearch = () => {
        const location = searchInput.value.trim();
        if (location) {
            alert(`Checking solar savings for: ${location}`);
        } else {
            alert('Please enter your zip code');
        }
    };
    searchBtn.addEventListener('click', runSearch);
    searchInput.addEventListener('keypress', e => {
        if (e.key === 'Enter') runSearch();
    });
}

// FAQ accordion — first item open by default
document.querySelectorAll('.faq-item').forEach((item, index) => {
    const question = item.querySelector('h3');
    const answer = item.querySelector('p');
    if (!question || !answer) return;

    answer.style.overflow = 'hidden';
    answer.style.transition = 'max-height 0.25s ease, opacity 0.25s ease';

    const setOpen = (open) => {
        item.classList.toggle('open', open);
        answer.style.maxHeight = open ? answer.scrollHeight + 'px' : '0';
        answer.style.opacity = open ? '1' : '0';
        answer.style.marginTop = open ? '0.5rem' : '0';
    };

    setOpen(index === 0);
    question.style.cursor = 'pointer';
    question.addEventListener('click', () => setOpen(!item.classList.contains('open')));
});

// Card reveal animation (subtle)
const animatedCards = document.querySelectorAll(
    '.show-card, .show-solution-card, .show-step, .show-type-card, .show-project-list article, .show-faq .faq-item'
);

if (animatedCards.length) {
    animatedCards.forEach(card => card.classList.add('card-animate'));

    if ('IntersectionObserver' in window) {
        const cardObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        animatedCards.forEach(card => cardObserver.observe(card));
    } else {
        animatedCards.forEach(card => card.classList.add('in-view'));
    }
}
