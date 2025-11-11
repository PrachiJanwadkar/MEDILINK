// -----------------------------
// Medilink - main.js
// Author: Prachi Janwadkar
// Year: 2025
// -----------------------------

// 🌟 Sticky Navbar on Scroll
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// 🌈 Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// 👁️ Fade-in Animations on Scroll
const fadeEls = document.querySelectorAll(".fade-in, .fade-delay");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 }
);

fadeEls.forEach(el => observer.observe(el));

// 🔁 Add .show animation class
// CSS counterpart in style.css should have:
// .fade-in.show { opacity: 1; transform: translateY(0); }

document.addEventListener("DOMContentLoaded", () => {
  fadeEls.forEach(el => el.classList.add("fade-in"));
});

// 📱 Mobile Navbar Toggle (Optional)
const menuBtn = document.querySelector("#menu-btn");
const navLinks = document.querySelector("#nav-links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("hidden");
  });
}

// -----------------------------
// 🧠 Form Interaction Feedback
// -----------------------------
const forms = document.querySelectorAll("form");
forms.forEach(form => {
  form.addEventListener("submit", e => {
    e.preventDefault();
    alert("Your submission was received successfully!");
    form.reset();
  });
});
