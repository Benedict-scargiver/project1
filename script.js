// Mobile menu
const toggle = document.querySelector(".menu-toggle");
const navLinks = document.getElementById("navLinks");

document.documentElement.classList.add("js");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
}

toggle.addEventListener("click", () => {
  setMenu(!navLinks.classList.contains("open"));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form: not yet connected to a sending service
const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent =
    "Your message has not been sent. Please email info@msghana.com or call +233 302 797 266.";
});