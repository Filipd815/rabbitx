AOS.init();

// Navigation
const navSlide = () => {
    const burger = document.querySelector('.nav__burger');
    const nav = document.querySelector('.nav__list');
    const navLinks = document.querySelectorAll('.nav__item')

    burger.addEventListener('click', () => {
        // Toggle Nav
        nav.classList.toggle('active');

        // Animate Links
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });

        // Burger Animation
        burger.classList.toggle('toggle');
    });
}

navSlide();

LottieInteractivity.create({
    player: '#heroAnimation',
    mode: "load",
    actions: [
        {
            type: "hold"
        }
    ]
});

LottieInteractivity.create({
    player: '#scrollTriggerAnimation',
    mode: 'scroll',
    container: ".scroll-trigger",
    actions: [
        {
            visibility: [0, 1.0],
            type: "seek",
            frames: [0, 800],
        },
    ]
});

function isInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top <= 600;
}


const box = document.querySelector('.permission');

document.addEventListener('scroll', function () {
    if (isInViewport(box)) {
        box.classList.add('active');
    } else {
        box.classList.remove('active');
    }
}, {
    passive: true
});

LottieInteractivity.create({
    player: '#permissionScrollTriggerAnimation',
    mode: 'scroll',
    container: ".permission",
    actions: [
        {
            visibility: [0, 1.0],
            type: "seek",
            frames: [0, 350],
        },
    ]
});

















