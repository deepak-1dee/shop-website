document.addEventListener('DOMContentLoaded', () => {
    // --- Banner Carousel Logic ---
    const carousel = document.querySelector('.banner-carousel');
    const slides = document.querySelectorAll('.banner-slide');
    let currentSlide = 0;
    const totalSlides = slides.length;
    const slideInterval = 5000; // Change image every 5 seconds

    /**
     * Moves the carousel to the next slide.
     */
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }

    /**
     * Updates the CSS transform property to show the current slide.
     */
    function updateCarousel() {
        // Calculate the translateX value: -100% for slide 1, -200% for slide 2, etc.
        const offset = -currentSlide * (100 / totalSlides);
        carousel.style.transform = `translateX(${offset}%)`;
    }

    // Start the automatic rotation
    if (totalSlides > 1) {
        setInterval(nextSlide, slideInterval);
    }
    
    // --- Image Aspect Ratio Initialization (Optional but good practice) ---
    // Ensure the product images start with the correct size (already handled by CSS, 
    // but useful for JS-driven loading like the original code attributes suggest)
    document.querySelectorAll('.product-img').forEach(img => {
        // Simulate 'data-highres-loaded' attribute from your specification
        img.setAttribute('data-highres-loaded', 'true');
    });

    // NOTE: The header hover effect (delay of 0.5s) is handled purely in CSS 
    // using the `transition-delay` property, as requested.
});