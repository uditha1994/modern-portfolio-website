// Theme Toggle Functionality
document.addEventListener('DOMContentLoaded', function () {
    const themeToggleDesktop = document.getElementById('theme-toggle-desktop');
    const themeToggleMobile = document.getElementById('theme-toggle-mobile');
    const htmlElement = document.documentElement;

    // Check for saved theme preference or default to 'light'
    const currentTheme = localStorage.getItem('theme') || 'light';
    htmlElement.classList.toggle('dark', currentTheme === 'dark');

    // Function to toggle theme
    function toggleTheme(button) {
        const isDark = htmlElement.classList.toggle('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');

        // Add rotation animation
        if (button) {
            button.style.transform = 'rotate(360deg)';
            setTimeout(() => {
                button.style.transform = 'rotate(0deg)';
            }, 300);
        }
    }

    // Desktop button
    if (themeToggleDesktop) {
        themeToggleDesktop.addEventListener('click', function () {
            toggleTheme(this);
        });
    }

    // Mobile button
    if (themeToggleMobile) {
        themeToggleMobile.addEventListener('click', function () {
            toggleTheme(this);
        });
    }
});