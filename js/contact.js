document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            if (!form.hasAttribute('data-netlify')) {
                e.preventDefault();
                
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const message = document.getElementById('message').value;
                
                if (name && email && message) {
                    formStatus.textContent = 'Thank you for your message! I will get back to you within 24-48 hours.';
                    formStatus.className = 'form-status success';
                    form.reset();
                    
                    setTimeout(() => {
                        formStatus.style.display = 'none';
                    }, 8000);
                } else {
                    formStatus.textContent = 'Please fill in all required fields.';
                    formStatus.className = 'form-status error';
                }
            }
        });
        
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('invalid', function(e) {
                e.preventDefault();
                this.classList.add('error');
            });
            
            input.addEventListener('input', function() {
                this.classList.remove('error');
                if (formStatus.classList.contains('error')) {
                    formStatus.style.display = 'none';
                }
            });
        });
    }
});
