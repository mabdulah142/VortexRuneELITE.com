// === AUTO-HIDE NAVIGATION (PREMIUM $10K STYLE) ===

let lastScrollTop = 0;
let navbar = document.querySelector('.navbar');
let ticking = false;

// Auto-hide on scroll down, show on scroll up
window.addEventListener('scroll', function () {
    if (!ticking) {
        window.requestAnimationFrame(function () {
            let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

            if (scrollTop > lastScrollTop && scrollTop > 100) {
                // Scrolling DOWN - hide navbar
                navbar.style.transform = 'translateY(-100%)';
                navbar.style.opacity = '0';
            } else if (scrollTop < lastScrollTop) {
                // Scrolling UP - show navbar
                navbar.style.transform = 'translateY(0)';
                navbar.style.opacity = '1';
            }

            // Always show at top of page
            if (scrollTop <= 50) {
                navbar.style.transform = 'translateY(0)';
                navbar.style.opacity = '1';
            }

            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
            ticking = false;
        });
        ticking = true;
    }
});

// Show navbar when mouse near top of screen
document.addEventListener('mousemove', function (e) {
    if (e.clientY < 100) {
        // Mouse near top - show navbar
        navbar.style.transform = 'translateY(0)';
        navbar.style.opacity = '1';
    }
});

// Also show navbar when hovering over it
navbar.addEventListener('mouseenter', function () {
    navbar.style.transform = 'translateY(0)';
    navbar.style.opacity = '1';
});
