/**
 * BODYFORGE — Typing Effect (typing.js)
 * Rule 12: single responsibility — typing animation only
 * Rule 11: DOM cached at init
 */
(function () {
    const TYPING_SPEED = 60;

    function startTyping(element, text, speed) {
        let index = 0;
        element.textContent = '';
        element.classList.add('typing-cursor');

        const interval = setInterval(() => {
            element.textContent += text[index];
            index++;

            if (index >= text.length) {
                clearInterval(interval);
                // Keep cursor blinking after done
            }
        }, speed);
    }

    // Wait for splash to finish
    document.addEventListener('splashDone', () => {
        const target = document.querySelector('.typing-target');
        if (!target) return;

        const text = target.getAttribute('data-text');
        if (text) {
            startTyping(target, text, TYPING_SPEED);
        }
    });

    // Fallback: if no splash, start after 500ms
    setTimeout(() => {
        const splash = document.getElementById('splash');
        if (!splash || splash.classList.contains('done')) return;

        const target = document.querySelector('.typing-target');
        if (target && !target.classList.contains('typing-cursor')) {
            const text = target.getAttribute('data-text');
            if (text) startTyping(target, text, TYPING_SPEED);
        }
    }, 4000);
})();
