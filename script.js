const themeToggle = document.querySelector("#theme-toggle");
const root = document.documentElement;
const savedTheme = localStorage.getItem("portfolio-theme");

function setTheme(theme) {
  const isDark = theme === "dark";
  root.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.textContent = isDark ? "Switch to light mode" : "Switch to dark mode";
}

setTheme(savedTheme === "dark" ? "dark" : "light");

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  localStorage.setItem("portfolio-theme", nextTheme);
});

const contactForm = document.querySelector("#contact-form");
const emailInput = document.querySelector("#email");
const emailFeedback = document.querySelector("#email-feedback");

function showEmailFeedback(message, isSuccess = false) {
  emailFeedback.textContent = message;
  emailFeedback.classList.toggle("is-success", isSuccess);
  emailInput.setAttribute("aria-invalid", String(!isSuccess && message.length > 0));
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  emailInput.value = emailInput.value.trim();

  if (!emailInput.value) {
    showEmailFeedback("Please enter your email address.");
    emailInput.focus();
    return;
  }

  if (emailInput.validity.typeMismatch) {
    showEmailFeedback("Enter a valid email address, such as name@example.com.");
    emailInput.focus();
    return;
  }

  showEmailFeedback("", false);
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  showEmailFeedback("Thanks! Your email looks valid. This demo form is ready to connect to a service.", true);
});

emailInput.addEventListener("input", () => {
  if (!emailInput.value || emailInput.validity.typeMismatch) {
    showEmailFeedback("");
    return;
  }
  showEmailFeedback("", false);
});

const backToTop = document.querySelector("#back-to-top");

function updateBackToTopVisibility() {
  backToTop.hidden = window.scrollY < 420;
}

window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
backToTop.addEventListener("click", () => {
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  window.scrollTo({ top: 0, behavior });
});
updateBackToTopVisibility();
