document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const inputs = form.querySelectorAll('input, textarea');

    // Add floating effect or focus styles if needed
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', () => {
            if (input.value === '') {
                input.parentElement.classList.remove('focused');
            }
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Basic Validation
        let isValid = true;
        const formData = {};

        inputs.forEach(input => {
            if (input.hasAttribute('required') && !input.value.trim()) {
                isValid = false;
                shakeInput(input);
            } else {
                formData[input.name] = input.value;
            }
        });

        if (isValid) {
            // Simulate form submission
            const btn = form.querySelector('.submit-btn');
            const originalText = btn.innerText;

            btn.innerText = 'Sending...';
            btn.disabled = true;
            btn.style.opacity = '0.7';

            setTimeout(() => {
                alert(`Thank you, ${formData.name}! Your message has been sent successfully.`);
                form.reset();
                btn.innerText = originalText;
                btn.disabled = false;
                btn.style.opacity = '1';
            }, 1500);
        }
    });

    function shakeInput(input) {
        input.style.animation = 'shake 0.5s ease';
        input.style.borderColor = '#ff357a';

        setTimeout(() => {
            input.style.animation = '';
            input.style.borderColor = 'rgba(255, 255, 255, 0.2)';
        }, 500);
    }
});

// Add shake animation dynamically
const style = document.createElement('style');
style.innerHTML = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);
