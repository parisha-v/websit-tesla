// script.js
// Handles mobile nav toggle, smooth scroll and contact form behaviour.

// Mobile nav toggle
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
navToggle.addEventListener('click', () => {
  nav.classList.toggle('show');
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e){
    const href = this.getAttribute('href');
    if(href === '#') return;
    if(href.startsWith('#')){
      e.preventDefault();
      const target = document.querySelector(href);
      if(target){
        target.scrollIntoView({behavior:'smooth',block:'start'});
        // close mobile nav after click
        if(nav.classList.contains('show')) nav.classList.remove('show');
      }
    }
  });
});

// Contact form — client-side only. It opens mail client with prefilled subject/body.
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const message = document.getElementById('message').value.trim();
  if(!name || !message){
    alert('Please provide your name and a short message.');
    return;
  }
  const email = 'parisha2309@gmail.com';
  const subject = encodeURIComponent('Portfolio message from ' + name);
  const body = encodeURIComponent(message + '\n\n— ' + name);
  // Open default mail client; this keeps the site simple (no backend required)
  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
});

// Put current year in footer
document.getElementById('year').textContent = new Date().getFullYear();
