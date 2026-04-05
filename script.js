const newsData = [
    {
        id: 1,
        title: "Apple Announces Revolutionary Mixed Reality Interface",
        category: "Tech",
        date: "3 HOURS AGO",
        excerpt: "The tech giant revealed a new operating system designed entirely for spatial computing seamlessly integrating with reality.",
        image: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        title: "Global Supply Chains Brace for Semiconductor Shift",
        category: "Finance",
        date: "5 HOURS AGO",
        excerpt: "Markets react as leading manufacturers unveil next-generation atomic-scale transistors, promising massive performance leaps.",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        title: "The Rise of Neuromorphic Engineering",
        category: "Tech",
        date: "8 HOURS AGO",
        excerpt: "How brain-inspired chips are paving the way for ultra-low power applications in Edge AI and robotics.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        title: "Climate Summit Yields Unexpected Carbon Deal",
        category: "Politics",
        date: "12 HOURS AGO",
        excerpt: "Major emitters have agreed to an accelerated timeline for achieving net-negative emissions using direct air capture technology.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    // Render News Grid
    const newsGrid = document.getElementById('news-grid');
    if(newsGrid) {
        // Dummy cards replaced by hardcoded YouTube shorts in index.html
    }

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if(hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const spans = hamburger.querySelectorAll('span');
            if(navLinks.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // Scroll Reveal Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.scroll-reveal, .fade-in-up');
    hiddenElements.forEach(el => observer.observe(el));
});
