/**
 * BODYFORGE — Splash Intro (splash.js)
 * Rule 12: single responsibility — intro animation only
 */
document.addEventListener('DOMContentLoaded', () => {
    const splash = document.getElementById('splash');
    if (!splash) return;

    // Phase 1: Show logo
    requestAnimationFrame(() => {
        splash.classList.add('show');
    });

    // Phase 2: Hold for 1s, then exit
    setTimeout(() => {
        splash.classList.add('exit');

        // Phase 3: Remove from DOM after exit animation
        setTimeout(() => {
            splash.classList.add('done');
            document.body.style.overflow = '';

            // Trigger typing effect
            const event = new CustomEvent('splashDone');
            document.dispatchEvent(event);
        }, 600);
    }, 1800);
});
