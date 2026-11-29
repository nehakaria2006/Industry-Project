document.getElementById('contactForm').addEventListener('submit', function (event) {
    event.preventDefault();

    clearErrors();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');

    let isValid = true;

    if (name.value.trim() === '') {
        showError('nameError', 'Name is required');
        isValid = false;
    }

    if (!validateEmail(email.value)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }

    if (subject.value.trim() === '') {
        showError('subjectError', 'Subject is required');
        isValid = false;
    }

    if (message.value.trim() === '') {
        showError('messageError', 'Message cannot be empty');
        isValid = false;
    }

    if (isValid) {
        alert('Message sent successfully!');
        document.getElementById('contactForm').reset(); // Clear the form
    }
});

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(error => {
        error.style.display = 'none';
    });
}
/*https://www.w3schools.com/jsref/jsref_obj_error.asp*/
/*https://www.youtube.com/watch?v=orBQesFBkXg*/
