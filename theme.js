document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('sparkle-toggle');
    const body = document.body;
    const localStorageKey = 'sparkleMode';

    // Function to apply the theme based on the toggle state
    const applyTheme = (isSparkle) => {
        if (isSparkle) {
            body.classList.add('sparkle-mode');
        } else {
            body.classList.remove('sparkle-mode');
        }
    };

    // Check localStorage on page load and apply the theme
    const savedTheme = localStorage.getItem(localStorageKey);
    if (savedTheme === 'true') {
        toggle.checked = true;
        applyTheme(true);
    }

    // Add event listener for the toggle switch
    toggle.addEventListener('change', () => {
        const isSparkle = toggle.checked;
        applyTheme(isSparkle);
        localStorage.setItem(localStorageKey, isSparkle);
    });
});