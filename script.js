// script.js
// Handles responsive navigation and section reveal animations.

const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const revealElements = document.querySelectorAll('.reveal');
const yearElement = document.getElementById('year');

// Toggle mobile navigation menu.
navToggle?.addEventListener('click', () => {
  siteNav?.classList.toggle('active');
});

// Update footer year dynamically.
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Reveal sections once they enter the viewport.
const revealOnScroll = () => {
  const triggerPoint = window.innerHeight * 0.85;

  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    if (elementTop < triggerPoint) {
      element.classList.add('visible');
    }
  });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('DOMContentLoaded', revealOnScroll);
