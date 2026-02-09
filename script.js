// Custom Cursor
const cursorDot = document.getElementById("cursor-dot");
const cursorOutline = document.getElementById("cursor-outline");

window.addEventListener("mousemove", (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Dot follows precisely
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Outline follows with slight delay
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Hover effects for cursor
const hoverElements = document.querySelectorAll('a, button, .portfolio-item');

hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorOutline.style.width = '60px'; // Grow
        cursorOutline.style.height = '60px';
        cursorOutline.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
        cursorDot.style.backgroundColor = 'var(--accent-secondary)';
    });

    el.addEventListener('mouseleave', () => {
        cursorOutline.style.width = '40px'; // Shrink back
        cursorOutline.style.height = '40px';
        cursorOutline.style.backgroundColor = 'transparent';
        cursorDot.style.backgroundColor = 'var(--accent-primary)';
    });
});

// Scroll Animations (Intersection Observer)
const scrollElements = document.querySelectorAll("[data-scroll]");

const elementInView = (el, dividend = 1) => {
    const elementTop = el.getBoundingClientRect().top;
    return (
        elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
    );
};

const displayScrollElement = (element) => {
    element.classList.add("in-view");
};

const hideScrollElement = (element) => {
    element.classList.remove("in-view");
};

const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
        if (elementInView(el, 1.25)) {
            displayScrollElement(el);

            // Trigger number animation if it's a stat
            if (el.classList.contains("stats-row") || el.closest(".stats-row")) {
                // Logic handled separately or improved here
            }
        }
    });
};

window.addEventListener("scroll", () => {
    handleScrollAnimation();
});

// Initial check
handleScrollAnimation();

// Number Counter Animation
const stats = document.querySelectorAll('.number');
let statsAnimated = false;

const startStatsAnimation = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            stats.forEach(stat => {
                const target = +stat.getAttribute('data-target');
                const increment = target / 50; // Speed

                const updateCount = () => {
                    const count = +stat.innerText;
                    if (count < target) {
                        stat.innerText = Math.ceil(count + increment);
                        setTimeout(updateCount, 40);
                    } else {
                        stat.innerText = target;
                    }
                };
                updateCount();
            });
            statsAnimated = true;
        }
    });
};

const statsObserver = new IntersectionObserver(startStatsAnimation, {
    root: null,
    threshold: 0.5
});

if (document.querySelector('.stats-row')) {
    statsObserver.observe(document.querySelector('.stats-row'));
}


// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active'); // Add css for active state if needed

    // Simple inline toggle for now
    if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
    } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '80px';
        navLinks.style.right = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'rgba(10, 10, 10, 0.95)';
        navLinks.style.padding = '2rem';
        navLinks.style.textAlign = 'center';
    }
});

// Smooth Scroll for Anchor Links (Handled by CSS mainly, but for fallback)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }

        // Close mobile menu if open
        if (window.innerWidth <= 900) {
            navLinks.style.display = 'none';
            mobileMenu.classList.remove('is-active'); // Clean up state
        }
    });
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 900) {
        navLinks.style.display = ''; // Clear inline styles
        navLinks.style.flexDirection = '';
        navLinks.style.position = '';
        navLinks.style.top = '';
        navLinks.style.width = '';
        navLinks.style.background = '';
    }
});

// Glitch Text Effect on Hover (Optional extra)
const glitchText = document.querySelector('.glitch');
if (glitchText) {
    glitchText.addEventListener('mouseover', () => {
        glitchText.setAttribute('data-text', 'RAMESH TARD'); // Reset or scramble
    });
}
