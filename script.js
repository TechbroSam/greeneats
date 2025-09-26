// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', function () {
  // Select the header element for scroll effect
  const header = document.querySelector('header');

  // Select hamburger button and nav menu
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  // Function to handle scroll effect
  function handleScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  // Function to toggle hamburger menu
  function toggleMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  }

  // Add event listeners
  window.addEventListener('scroll', handleScroll);
  hamburger.addEventListener('click', toggleMenu);

  // Initial check for scroll effect
  handleScroll();
});