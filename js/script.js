// Handle menu toggle for mobile
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
}

// Handle WhatsApp button
const whatsappBtn = document.querySelector('.whatsapp-btn');
if (whatsappBtn) {
  whatsappBtn.addEventListener('click', () => {
    window.open('https://wa.me/201012345678', '_blank'); // Replace with actual number
  });
}

// Handle Facebook button
const facebookBtn = document.querySelector('.facebook-btn');
if (facebookBtn) {
  facebookBtn.addEventListener('click', () => {
    window.open('https://www.facebook.com/papasrestaurant', '_blank'); // Replace with actual page
  });
}
