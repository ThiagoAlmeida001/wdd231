const menuToggle = document.querySelector('#menu-toggle');
const navMenu = document.querySelector('#nav-menu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        menuToggle.textContent = navMenu.classList.contains('open') ? '✖' : '☰';
    });
}

const yearSpan = document.querySelector('#currentyear');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

const lastModifiedPara = document.querySelector('#lastModified');
if (lastModifiedPara) {
    lastModifiedPara.textContent = `Last Modified: ${document.lastModified}`;
}

const visitBanner = document.querySelector('#visit-message');
if (visitBanner) {
    const lastVisit = localStorage.getItem('scooterLastVisit');
    const now = Date.now();

    if (!lastVisit) {
        visitBanner.textContent = "Welcome, Rider! Explore our Santiago routes and scooter reviews.";
    } else {
        const daysSince = Math.floor((now - Number(lastVisit)) / (1000 * 60 * 60 * 24));
        if (daysSince < 1) {
            visitBanner.textContent = "Back so soon! Ready for your next ride in Santiago?";
        } else if (daysSince === 1) {
            visitBanner.textContent = "Welcome back! You last visited 1 day ago.";
        } else {
            visitBanner.textContent = `Welcome back! You last visited ${daysSince} days ago.`;
        }
    }

    localStorage.setItem('scooterLastVisit', now);
}
