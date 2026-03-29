document.addEventListener("DOMContentLoaded", () => {
    initNavbarScroll();
    initPropertyFilters();
    initRevealAnimations();
    initParallaxHero();
});

/* =========================
   NAVBAR SCROLL EFFECT
========================= */
function initNavbarScroll() {
    const navbar = document.querySelector(".navbar");

    if (!navbar) return;

    const handleScroll = () => {
        if (window.scrollY > 30) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
}

/* =========================
   PROPERTY FILTERS
========================= */
function initPropertyFilters() {
    const filterBtns = document.querySelectorAll(".filter-btn");
    const propertyCards = document.querySelectorAll(".property-card");

    if (!filterBtns.length || !propertyCards.length) return;

    const filterProperties = (category) => {
        propertyCards.forEach((card, index) => {
            const cardCategory = card.getAttribute("data-category");

            if (category === "all" || cardCategory === category) {
                card.style.animation = "none";
                card.offsetHeight; // relance animation
                card.style.animation = `fadeIn 0.5s ease forwards`;
                card.style.animationDelay = `${index * 0.05}s`;
                card.classList.add("show");
            } else {
                card.classList.remove("show");
                card.style.animation = "none";
            }
        });
    };

    filterProperties("all");

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");
            filterProperties(filterValue);
        });
    });
}

/* =========================
   REVEAL ON SCROLL
========================= */
function initRevealAnimations() {
    const revealElements = document.querySelectorAll(
        ".section, .property-card, .card-col, .signature-box, .intro-text, .intro-card"
    );

    if (!revealElements.length) return;

    revealElements.forEach((el) => {
        el.classList.add("reveal");
    });

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    obs.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
        }
    );

    revealElements.forEach((el) => observer.observe(el));
}

/* =========================
   HERO PARALLAX LIGHT
========================= */
function initParallaxHero() {
    const hero = document.querySelector(".hero");

    if (!hero) return;

    window.addEventListener("scroll", () => {
        const offset = window.scrollY * 0.25;
        hero.style.backgroundPosition = `center calc(50% + ${offset}px)`;
    });
}