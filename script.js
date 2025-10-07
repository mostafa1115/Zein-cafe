

// Scroll animation for drinks
function animateOnScroll() {
    const drinks = document.querySelectorAll('.drink.animate');
    const triggerBottom = window.innerHeight * 0.85;
    drinks.forEach(drink => {
        const boxTop = drink.getBoundingClientRect().top;
        if (boxTop < triggerBottom) {
            drink.classList.add('visible');
        } else {
            drink.classList.remove('visible');
        }
    });
}
window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// Smooth scroll for navigation
const navLinks = document.querySelectorAll('.nav a, .btn');
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
        }
    });
});
