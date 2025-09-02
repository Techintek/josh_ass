// Testimonial Slider Implementation
// Testimonial Slider Implementation - Auto change every 3 seconds
class TestimonialSlider {
    constructor() {
        this.items = document.querySelectorAll('.testimonial-item');
        this.dots = document.querySelectorAll('.testimonial-dot');
        this.currentIndex = 0;
        this.interval = 3000; // Changed to 3 seconds
        this.timer = null;

        if (this.items.length > 0 && this.dots.length > 0) {
            this.init();
        }
    }

    init() {
        this.showSlide(0);
        this.startAutoSlide();
        this.addDotEventListeners();
        
        // Pause on hover
        const slider = document.querySelector('.testimonials-slider');
        if (slider) {
            slider.addEventListener('mouseenter', () => this.stopAutoSlide());
            slider.addEventListener('mouseleave', () => this.startAutoSlide());
        }
    }

    showSlide(index) {
        // Hide all slides
        this.items.forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });

        // Update dots - blue for inactive, white with blue border for active
        this.dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });

        this.currentIndex = index;
    }

    nextSlide() {
        const nextIndex = (this.currentIndex + 1) % this.items.length;
        this.showSlide(nextIndex);
    }

    goToSlide(index) {
        if (index >= 0 && index < this.items.length) {
            this.showSlide(index);
        }
    }

    startAutoSlide() {
        this.stopAutoSlide(); // Clear any existing timer
        this.timer = setInterval(() => {
            this.nextSlide();
        }, this.interval); // Now 3000ms (3 seconds)
    }

    stopAutoSlide() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }

    addDotEventListeners() {
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                this.stopAutoSlide();
                this.goToSlide(index);
                this.startAutoSlide(); // Restart auto-sliding after manual click
            });
        });
    }
}

// Initialize Testimonial Slider when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    new TestimonialSlider();
});

// Handle page visibility change to pause/resume slider
document.addEventListener('visibilitychange', function() {
    const slider = window.testimonialSlider;
    if (slider) {
        if (document.hidden) {
            slider.stopAutoSlide();
        } else {
            slider.startAutoSlide();
        }
    }
});
