/**
 * BODYFORGE — Parallax Scroll (parallax.js)
 * Rule 3: rAF for performance, disabled on mobile
 * Rule 10: passive event listener
 * Rule 12: single responsibility — parallax only
 */
(function () {
    const PARALLAX_FACTOR = 0.4;
    const MOBILE_BP = 767;

    let isMobile = window.innerWidth <= MOBILE_BP;
    let ticking = false;

    function updateParallax() {
        if (isMobile) return;

        const elements = document.querySelectorAll('.parallax-bg');
        const scrollY = window.scrollY;

        elements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const sectionTop = el.offsetTop;
            const offset = (scrollY - sectionTop) * PARALLAX_FACTOR;
            el.style.backgroundPositionY = offset + 'px';
        });

        ticking = false;
    }

    function onScroll() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    window.addEventListener('resize', () => {
        isMobile = window.innerWidth <= MOBILE_BP;
        if (isMobile) {
            document.querySelectorAll('.parallax-bg').forEach(el => {
                el.style.backgroundPositionY = '';
            });
        }
    }, { passive: true });
})();
