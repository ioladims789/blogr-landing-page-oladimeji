function toggleMenu(){

  const navLinks = document.getElementById("navLinks");

  navLinks.classList.toggle("active");

}

const emailForm = document.getElementById('emailForm');
const emailInput = document.getElementById('emailInput');
const emailError = document.getElementById('emailError');

if (emailForm && emailInput && emailError) {
  emailForm.addEventListener('submit', function(event) {
    if (!emailInput.value) {
      event.preventDefault();
      emailError.textContent = 'Please enter your email address.';
      emailInput.focus();
      return;
    }

    if (!emailInput.checkValidity()) {
      event.preventDefault();
      emailError.textContent = 'oniadeoyemathew@gmail.com';
      emailInput.focus();
      return;
    }

    emailError.textContent = '';
    // Submit action can be handled here if needed.
  });

  emailInput.addEventListener('input', function() {
    emailError.textContent = '';
  });
}