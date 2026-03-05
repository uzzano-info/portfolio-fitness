/**
 * BODYFORGE — Counter Animation (counter.js)
 * Rule 9: Intersection Observer
 * Rule 11: DOM cached at init
 * Rule 12: single responsibility — counting only
 */
(function () {
    const DURATION = 2000;
    const THRESHOLD = 0.3;

    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    function formatNumber(num) {
        return num.toLocaleString('ko-KR');
    }

    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'), 10);
        const suffix = element.getAttribute('data-suffix') || '';
        const prefix = element.getAttribute('data-prefix') || '';
        const start = performance.now();

        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / DURATION, 1);
            const eased = easeOutCubic(progress);
            const current = Math.round(eased * target);

            element.textContent = prefix + formatNumber(current) + suffix;

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    document.addEventListener('DOMContentLoaded', () => {
        const counters = document.querySelectorAll('.counter-number');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: THRESHOLD });

        counters.forEach(counter => observer.observe(counter));
    });
})();
