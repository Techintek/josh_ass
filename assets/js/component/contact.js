// Contact Form and Modal Functionality
class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.modal = document.getElementById('successModal');
        this.modalClose = document.getElementById('modalClose');
        
        this.init();
    }

    init() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }

        if (this.modalClose) {
            this.modalClose.addEventListener('click', () => this.closeModal());
        }

        // Close modal when clicking outside
        if (this.modal) {
            this.modal.addEventListener('click', (e) => {
                if (e.target === this.modal) {
                    this.closeModal();
                }
            });
        }

        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('show')) {
                this.closeModal();
            }
        });
    }

    handleSubmit(e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(this.form);
        const name = formData.get('name').trim();
        const email = formData.get('email').trim();
        const message = formData.get('message').trim();

        // Basic validation
        if (!this.validateForm(name, email, message)) {
            return;
        }

        // Simulate form submission
        this.submitForm(name, email, message);
    }

    validateForm(name, email, message) {
        let isValid = true;

        // Name validation
        if (!name) {
            this.showFieldError('name', 'Name is required');
            isValid = false;
        }

        // Email validation
        if (!email) {
            this.showFieldError('email', 'Email is required');
            isValid = false;
        } else if (!this.isValidEmail(email)) {
            this.showFieldError('email', 'Please enter a valid email address');
            isValid = false;
        }

        // Message validation
        if (!message) {
            this.showFieldError('message', 'Message is required');
            isValid = false;
        }

        return isValid;
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    showFieldError(fieldName, message) {
        const field = document.getElementById(fieldName);
        if (field) {
            // Remove existing error message
            const existingError = field.parentNode.querySelector('.error-message');
            if (existingError) {
                existingError.remove();
            }

            // Add error styling
            field.style.borderColor = '#ff4444';
            field.style.backgroundColor = '#fff5f5';

            // Create error message
            const errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            errorElement.style.cssText = `
                color: #ff4444;
                font-size: 14px;
                margin-top: 5px;
                font-family: var(--font-family-primary);
            `;
            errorElement.textContent = message;

            // Insert error message after field
            field.parentNode.insertBefore(errorElement, field.nextSibling);

            // Remove error styling when user starts typing
            field.addEventListener('input', () => {
                field.style.borderColor = '';
                field.style.backgroundColor = '';
                if (errorElement.parentNode) {
                    errorElement.remove();
                }
            }, { once: true });
        }
    }

    submitForm(name, email, message) {
        // Show loading state
        const submitButton = this.form.querySelector('.submit-button');
        const originalText = submitButton.textContent;
        
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;

        // Simulate API call delay
        setTimeout(() => {
            // Reset form
            this.form.reset();
            
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;

            // Show success modal
            this.showModal();

            // Log form data (for development)
            console.log('Form submitted:', { name, email, message });
        }, 1500);
    }

    showModal() {
        if (this.modal) {
            this.modal.classList.add('show');
            this.modal.style.display = 'flex';
            
            // Prevent body scroll when modal is open
            document.body.style.overflow = 'hidden';
        }
    }

    closeModal() {
        if (this.modal) {
            this.modal.classList.remove('show');
            this.modal.style.display = 'none';
            
            // Restore body scroll
            document.body.style.overflow = 'auto';
        }
    }
}

// Initialize contact form when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    new ContactForm();
});
