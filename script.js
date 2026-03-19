const emailForm = document.getElementById('emailform');
const emailInput = document.getElementById('emailinput');
const errorMessage = document.getElementById('message');
const errorIcon = document.getElementById('erroricon');

// The "Standard" Email RegEx
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}


emailForm.addEventListener('submit', (e) => {
    const currentEmail = emailInput.value;

    const isValid = validateEmail(currentEmail);

    if (!isValid) {
        e.preventDefault();

        errorMessage.textContent = "Please provide a valid email.";
        errorMessage.style.color = "red";

        emailForm.classList.add('error-border');

        errorIcon.classList.add('show-icon');
        errorIcon.classList.remove('hidden-icon');

    } else {
        emailInput.classList.remove('error-border');

        errorIcon.classList.remove('show-icon');
        errorIcon.classList.add('hidden-icon');
        errorMessage.textContent = "";
    }

})