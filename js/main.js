// Initialize AOS (Animate on Scroll)
AOS.init({
    duration: 1000,
    once: true
});

// Mobile Navigation Toggle and Navbar Scroll Hide/Show
// Preloader
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    preloader.classList.add('fade-out');
    // Add a minimum display time before starting fade
    setTimeout(() => {
        preloader.classList.add('fade-out');
        // Wait for fade animation to complete before hiding
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 3000);
    }, 1000);
});

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS
    AOS.init();

    // Navigation
    const navbar = document.querySelector('.navbar');
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    let lastScrollY = window.scrollY;
    let scrollTimeout;

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Handle navbar hide/show on scroll
    function handleScroll() {
        const currentScrollY = window.scrollY;

        if (currentScrollY > lastScrollY && currentScrollY > 50) {
            navbar.classList.add('hidden');
        } else {
            navbar.classList.remove('hidden');
        }

        lastScrollY = currentScrollY;
    }

    // Add scroll event listener with throttling
    window.addEventListener('scroll', () => {
        if (!scrollTimeout) {
            scrollTimeout = setTimeout(() => {
                handleScroll();
                scrollTimeout = null;
            }, 100);
        }
    });

    // Video Slider
    const sliderContainer = document.querySelector('.video-slider-container');
    const slides = document.querySelectorAll('.video-slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dotsContainer = document.querySelector('.slider-dots');
    let currentSlide = 0;

    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    function updateDots() {
        document.querySelectorAll('.dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }

    function goToSlide(index) {
        const slideWidth = slides[0].offsetWidth + 16; // 16px is the gap
        currentSlide = index;
        sliderContainer.scrollTo({
            left: slideWidth * index,
            behavior: 'smooth'
        });
        updateDots();
    }

    function nextSlide() {
        if (currentSlide < slides.length - 1) {
            goToSlide(currentSlide + 1);
        }
    }

    function prevSlide() {
        if (currentSlide > 0) {
            goToSlide(currentSlide - 1);
        }
    }

    // Event listeners for slider
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    // Update dots on scroll
    sliderContainer.addEventListener('scroll', () => {
        const slideWidth = slides[0].offsetWidth + 16;
        currentSlide = Math.round(sliderContainer.scrollLeft / slideWidth);
        updateDots();
    });
});
