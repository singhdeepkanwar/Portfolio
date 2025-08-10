document.addEventListener('DOMContentLoaded', () => {
    const menuIcon = document.getElementById('menu-icon');
    const navLinks = document.querySelector('.nav-links');

    if (menuIcon) {
        menuIcon.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Optional: Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });

    // Set active link in navbar
    const currentLocation = window.location.href;
    const navLinksList = document.querySelectorAll('.nav-links a');

    navLinksList.forEach(link => {
        if(link.href === currentLocation) {
            link.classList.add('active');
        }
    });
});