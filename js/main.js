/**
 * BODYFORGE — Main Interactions (main.js)
 * Rule 9: Intersection Observer for fade-in
 * Rule 10: passive scroll
 * Rule 11: DOM cached at init
 */
document.addEventListener('DOMContentLoaded', () => {

    // ===== DOM CACHE =====
    const header = document.getElementById('header');
    const scrollTopBtn = document.getElementById('scrollTop');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const fadeElements = document.querySelectorAll('.fade-in');
    const navLinks = document.querySelectorAll('.nav-link, .nav-logo');

    // ===== 1. SCROLL FADE-IN (IO) =====
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    fadeElements.forEach(el => fadeObserver.observe(el));

    // ===== 2. SCROLL HANDLER (rAF + passive) =====
    const SCROLL_TOP_THRESHOLD = 300;
    let ticking = false;

    const handleScroll = () => {
        const scrollY = window.scrollY;

        if (scrollY > 0) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        if (scrollY > SCROLL_TOP_THRESHOLD) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }

        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(handleScroll);
            ticking = true;
        }
    }, { passive: true });

    // ===== 3. SCROLL-TO-TOP =====
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ===== 4. SMOOTH SCROLL (nav links) =====
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    navMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                }
            }
        });
    });

    // ===== 5. MOBILE HAMBURGER =====
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Initial
    handleScroll();
});
