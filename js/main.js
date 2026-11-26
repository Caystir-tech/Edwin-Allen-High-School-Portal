// Student: Cayandra Hall | ID: 2506737 | BSc Computing | Lab: Thursday 1:00–3:00 PM
// Shared navigation and public contact form interactions.
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => mainNav.classList.toggle('menu-open'));
}
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }
    document.getElementById('contactStatus').textContent =
      'Thank you. Your message passed validation. This demonstration does not send emails.';
    contactForm.reset();
  });
}
