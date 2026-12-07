const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const successMsg = document.getElementById("successMsg");

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setError(input, errorElement, message) {
  errorElement.textContent = message;
  if (message) {
    input.classList.add("invalid");
  } else {
    input.classList.remove("invalid");
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  successMsg.textContent = "";
  let valid = true;

  if (nameInput.value.trim() === "") {
    setError(nameInput, nameError, "Name is required.");
    valid = false;
  } else {
    setError(nameInput, nameError, "");
  }

  if (emailInput.value.trim() === "") {
    setError(emailInput, emailError, "Email is required.");
    valid = false;
  } else if (!isValidEmail(emailInput.value.trim())) {
    setError(emailInput, emailError, "Please enter a valid email address.");
    valid = false;
  } else {
    setError(emailInput, emailError, "");
  }

  if (messageInput.value.trim().length < 10) {
    setError(messageInput, messageError, "Message must be at least 10 characters.");
    valid = false;
  } else {
    setError(messageInput, messageError, "");
  }

  if (valid) {
    successMsg.textContent = "Thank you! Your message has been sent.";
    form.reset();
  }
});