// Theme toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  const icon = themeToggle.querySelector('i');
  icon.classList.toggle('fa-moon');
  icon.classList.toggle('fa-sun');
});

// Smooth scroll + active nav link
const navLinks = document.querySelectorAll('.nav-links a, .side-dock a');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
});

// Animate skill bars on scroll into view
const skillEls = document.querySelectorAll('.skill');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target.querySelector('.bar-fill');
      const level = entry.target.getAttribute('data-level');
      fill.style.width = level + '%';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
skillEls.forEach(el => observer.observe(el));

// Contact form
// const form = document.getElementById('contactForm');
// form.addEventListener('submit', (e) => {
//   e.preventDefault();
//   const btn = form.querySelector('button');
//   const original = btn.innerHTML;
//   btn.innerHTML = 'Message Sent <i class="fa-solid fa-check"></i>';
//   form.reset();
//   setTimeout(() => { btn.innerHTML = original; }, 2500);
// });


// Certificate lightbox
(function () {
  const box = document.getElementById('certLightbox');
  if (!box) return;
  const big = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');
  const open = (card) => {
    const img = card.querySelector('.cert-img img');
    if (!img) return; // no photo yet
    big.src = img.src;
    big.alt = img.alt;
    const title = card.querySelector('h4');
    cap.textContent = title ? title.textContent : '';
    box.classList.add('open');
    box.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    box.classList.remove('open');
    box.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  document.querySelectorAll('.cert-card').forEach((card) => {
    card.addEventListener('click', () => open(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(card); }
    });
  });
  box.addEventListener('click', (e) => { if (e.target !== big) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
})();
