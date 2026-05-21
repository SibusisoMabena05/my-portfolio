function revealOnScroll() {
    const elements = document.querySelectorAll(".reveal");

    elements.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.classList.add("active");
        }
    });
}

// Run on scroll
window.addEventListener("scroll", revealOnScroll);

// Run on page load (VERY IMPORTANT FIX)
window.addEventListener("load", revealOnScroll);