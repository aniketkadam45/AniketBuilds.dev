/* ================================
   NAVBAR + SCROLL BEHAVIOR
================================ */

const navbar = document.querySelector('.custom-navbar');
const menu = document.querySelector('.navbar-collapse');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

let lastScroll = 0;
let isScrollingByClick = false;

window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    // Hide / show navbar
    if (!menu?.classList.contains('show') && !isScrollingByClick) {
        if (currentScroll > lastScroll && currentScroll > 100) {
            navbar?.classList.add('hidden');
        } else {
            navbar?.classList.remove('hidden');
        }
    }

    lastScroll = currentScroll;

    // Active link update
    sections.forEach(section => {
        const top = section.offsetTop - navbar.offsetHeight - 5;
        const bottom = top + section.offsetHeight;

        if (currentScroll >= top && currentScroll < bottom) {
            navLinks.forEach(link => link.classList.remove('active'));
            const active = document.querySelector(`.nav-link[href="#${section.id}"]`);
            if (active) active.classList.add('active');
        }
    });
});

// Show navbar when mouse near top
window.addEventListener('mousemove', e => {
    if (e.clientY <= 50) navbar?.classList.remove('hidden');
});

// Smooth scroll
navLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (!target) return;

        const offset = -navbar.offsetHeight;
        const y = target.getBoundingClientRect().top + window.scrollY + offset;

        isScrollingByClick = true;
        window.scrollTo({ top: y, behavior: 'smooth' });

        setTimeout(() => (isScrollingByClick = false), 600);

        if (menu?.classList.contains('show')) {
            bootstrap.Collapse.getInstance(menu)?.hide();
        }
    });
});

/* ================================
   MOBILE MENU
================================ */

const menuToggle = document.querySelector('.menu-toggle');
const navLinksContainer = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

menuToggle?.addEventListener('click', () => {
    navLinksContainer.classList.toggle('active');
    menuToggle.innerHTML = navLinksContainer.classList.contains('active')
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
});

navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinksContainer.classList.remove('active');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

/* ================================
   TYPING ANIMATION (WORKING)
================================ */

const typingElement = document.querySelector('.typing-text');

if (typingElement) {
    const roles = [
        'Full Stack Developer',
        'Java / Spring Boot Expert',
        'MERN Stack Developer',
        'Problem Solver'
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeWriter() {
        const current = roles[roleIndex];

        if (isDeleting) {
            typingElement.textContent = current.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = current.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? 50 : 100;

        // Word fully typed
        if (!isDeleting && charIndex === current.length) {
            speed = 2000;
            isDeleting = true;
        }

        // Word fully deleted
        if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = 500;
        }

        setTimeout(typeWriter, speed);
    }

    setTimeout(typeWriter, 1000);
}


/* =========================================
   SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(
    ".section-header, .skill-category, .project-card, .timeline-item, .info-card, .option-card, .about-image, .about-text"
);

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal-show");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

revealElements.forEach(el => {
    el.classList.add("reveal-hidden");
    revealObserver.observe(el);
});

/* ================================
   PROJECT SLIDER (HORIZONTAL)
================================ */

const grid = document.getElementById("projectsGrid");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dots = document.querySelectorAll(".dot");
const sets = document.querySelectorAll(".project-set");

let currentIndex = 0;
const totalSets = sets.length;

function updateSlider() {
    grid.style.transform = `translateX(-${currentIndex * 100}%)`;

    // update dots
    dots.forEach(dot => {
        dot.classList.toggle(
            "active",
            Number(dot.dataset.set) === currentIndex + 1
        );
    });

    // update buttons
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === totalSets - 1;
}

prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
    }
});

nextBtn.addEventListener("click", () => {
    if (currentIndex < totalSets - 1) {
        currentIndex++;
        updateSlider();
    }
});

dots.forEach(dot => {
    dot.addEventListener("click", () => {
        currentIndex = Number(dot.dataset.set) - 1;
        updateSlider();
    });
});

// keyboard support
document.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") prevBtn.click();
    if (e.key === "ArrowRight") nextBtn.click();
});

// init
updateSlider();


/* ================================
   CONTACT FORM + NOTIFICATION
================================ */

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async e => {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('.submit-btn');
        const btnText = submitBtn.querySelector('.btn-text');
        const originalText = btnText.textContent;

        submitBtn.disabled = true;
        btnText.textContent = 'Sending...';

        try {
            await new Promise(res => setTimeout(res, 1500));
            showNotification('Message sent successfully!', 'success');
            contactForm.reset();
        } catch {
            showNotification('Failed to send message.', 'error');
        } finally {
            submitBtn.disabled = false;
            btnText.textContent = originalText;
        }
    });
}

function showNotification(message, type) {
    document.querySelector('.notification')?.remove();

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;

    document.body.appendChild(notification);
    setTimeout(() => notification.classList.add('show'), 10);

    setTimeout(() => notification.remove(), 5000);

    notification.querySelector('.notification-close').onclick = () =>
        notification.remove();
}