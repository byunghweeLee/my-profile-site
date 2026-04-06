// Typing animation
const typingText = "개발자";
const typingElement = document.getElementById("typing-text");
let typingIndex = 0;

function typeWriter() {
    if (typingIndex < typingText.length) {
        typingElement.textContent += typingText.charAt(typingIndex);
        typingIndex++;
        setTimeout(typeWriter, 100);
    }
}

// Start typing animation when page loads
window.addEventListener("load", () => {
    typeWriter();
});

// Navbar scroll effect
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

    // Update active nav link based on scroll position
    updateActiveNavLink();
});

function updateActiveNavLink() {
    const sections = ["hero", "about", "skills", "portfolio", "contact"];
    let currentSection = "hero";

    for (const sectionId of sections) {
        const section = document.getElementById(sectionId);
        if (section && section.offsetTop <= window.scrollY + 100) {
            currentSection = sectionId;
        }
    }

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
}

// Mobile menu toggle
mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
});

// Close mobile menu on link click
navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
    });
});

// Smooth scroll for nav links
navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = link.getAttribute("href").substring(1);
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, observerOptions);

// Observe all fade-in-section elements
document.querySelectorAll(".fade-in-section").forEach((element) => {
    observer.observe(element);
});

// Email copy functionality
const copyEmailBtn = document.getElementById("copy-email-btn");
const copyFeedback = document.getElementById("copy-feedback");
const email = "qudgnlggu@nvaer.com";

copyEmailBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(email).then(() => {
        copyFeedback.classList.remove("hidden");

        setTimeout(() => {
            copyFeedback.classList.add("hidden");
        }, 2000);
    });
});

// Add some smooth animation to hero section on load
document.addEventListener("DOMContentLoaded", () => {
    const heroSection = document.getElementById("hero");
    if (heroSection) {
        heroSection.style.opacity = "1";
    }
});

// Parallax effect for background blobs (optional enhancement)
document.addEventListener("mousemove", (e) => {
    const blobs = document.querySelectorAll(".animate-blob");
    if (blobs.length === 0) return;

    const moveX = (e.clientX / window.innerWidth) * 20;
    const moveY = (e.clientY / window.innerHeight) * 20;

    blobs.forEach((blob, index) => {
        const offset = (index + 1) * 5;
        blob.style.transform = `translate(calc(${moveX}px * ${offset}), calc(${moveY}px * ${offset})) scale(1)`;
    });
});
