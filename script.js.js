document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    if (name && email && message) {
        document.getElementById('form-response').textContent = 'Thank you for your message! We\'ll get back to you soon.';
        document.getElementById('contact-form').reset();
    } else {
        document.getElementById('form-response').textContent = 'Please fill in all fields.';
    }
});