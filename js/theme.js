// Theme Toggle Functionality
document.addEventListener('DOMContentLoaded', function () {
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Check for saved theme preference or default to 'light'
    const currentTheme = localStorage.getItem('theme') || 'light';
    htmlElement.classList.toggle('dark', currentTheme === 'dark');

    // Theme toggle event
    themeToggle.addEventListener('click', function () {
        const isDark = htmlElement.classList.toggle('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');

        // Add animation
        themeToggle.classList.add('rotate-180');
        setTimeout(() => {
            themeToggle.classList.remove('rotate-180');
        }, 300);
    });
});