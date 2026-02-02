// Premium Industrial B2B Website - Smooth Interactions & Scroll Reveal

document.addEventListener('DOMContentLoaded', () => {
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Subtle hero parallax
    const heroBackground = document.querySelector('.hero-background');
    const hero = document.querySelector('.hero');
    
    if (heroBackground && hero) {
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            const heroHeight = hero.offsetHeight;
            
            if (currentScroll < heroHeight) {
                const scrollOffset = currentScroll * 0.2;
                heroBackground.style.transform = `translateY(${scrollOffset}px) scale(1.05)`;
            }
        }, { passive: true });
    }

    // Scroll reveal animations - Clean & Performant
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -80px 0px'
    });

    // Observe all sections
    const sections = document.querySelectorAll('section:not(.hero)');
    sections.forEach(section => {
        revealObserver.observe(section);
    });

    // Timeline items stagger animation
    const timelineItems = document.querySelectorAll('.timeline-item');
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                timelineObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    timelineItems.forEach(item => {
        timelineObserver.observe(item);
    });

    // Navbar removed scroll transition (no longer sticky)

    // Hero section visible immediately
    if (hero) {
        hero.style.opacity = '1';
        hero.style.transform = 'none';
    }
});
