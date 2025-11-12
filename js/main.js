// Active link highlight
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".nav-link");
  links.forEach(link => {
    link.addEventListener("click", () => {
      links.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });
});

// Form validation
function validateForm() {
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");

  if (!name.value || name.value.length < 2) {
    alert("Please enter a valid name.");
    return false;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.value.match(emailPattern)) {
    alert("Please enter a valid email.");
    return false;
  }

  if (!message.value || message.value.length < 10) {
    alert("Message must be at least 10 characters.");
    return false;
  }

  return true;
}

// Today’s Special badge
const badge = document.getElementById("specialBadge");
if (badge && new Date().getDay() === 5) {
  badge.classList.remove("d-none");
}
// Dark mode toggle
const toggle = document.getElementById("darkToggle");
const body = document.body;

// Load saved mode
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
}

// Toggle on click
toggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  const mode = body.classList.contains("dark-mode") ? "dark" : "light";
  localStorage.setItem("theme", mode);
});