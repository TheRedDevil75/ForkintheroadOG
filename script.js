/* ==========================================
   FORK IN THE ROAD — script.js
   ========================================== */

// --- Sticky nav on scroll ---
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// --- Mobile nav toggle ---
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// --- Smooth scroll for anchor links ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// --- Parallax on hero background ---
const heroBg = document.querySelector('.hero__bg');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  if (scrolled < window.innerHeight && heroBg) {
    heroBg.style.transform = `translateY(${scrolled * 0.35}px)`;
  }
});

// --- Fade-in on scroll (Intersection Observer) ---
const fadeTargets = document.querySelectorAll(
  '.about__grid, .about__text, .music__card, .show-card, ' +
  '.gallery__item, .booking__form, .contact-card, ' +
  '.section__title, .section__sub, .music__embed'
);

fadeTargets.forEach(el => el.classList.add('fade-in'));

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

fadeTargets.forEach(el => fadeObserver.observe(el));

// Stagger delays for card groups
document.querySelectorAll('.music__card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.12}s`;
});

document.querySelectorAll('.show-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.09}s`;
});

document.querySelectorAll('.gallery__item').forEach((item, i) => {
  item.style.transitionDelay = `${i * 0.06}s`;
});

// --- Gallery lightbox ---
const galleryItems    = document.querySelectorAll('.gallery__item');
const lightbox        = document.getElementById('lightbox');
const lightboxContent = document.getElementById('lightboxContent');
const lightboxClose   = document.getElementById('lightboxClose');
const lightboxPrev    = document.getElementById('lightboxPrev');
const lightboxNext    = document.getElementById('lightboxNext');

let currentIndex = 0;
const totalItems = galleryItems.length;

function openLightbox(index) {
  currentIndex = index;
  updateLightboxContent();
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

function prevItem() {
  currentIndex = (currentIndex - 1 + totalItems) % totalItems;
  updateLightboxContent();
}

function nextItem() {
  currentIndex = (currentIndex + 1) % totalItems;
  updateLightboxContent();
}

function updateLightboxContent() {
  const item = galleryItems[currentIndex];
  const img = item.querySelector('img');
  lightboxContent.innerHTML = img
    ? `<img src="${img.src}" alt="${img.alt}" style="max-width:80vw;max-height:80vh;object-fit:contain;border-radius:3px;">`
    : `<p style="color:#7a8470;font-family:var(--font-heading);letter-spacing:.1em">Photo ${currentIndex + 1}</p>`;
}

galleryItems.forEach((item, i) => {
  item.addEventListener('click', () => openLightbox(i));
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', prevItem);
lightboxNext.addEventListener('click', nextItem);

// Close lightbox on background click
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape')      closeLightbox();
  if (e.key === 'ArrowLeft')   prevItem();
  if (e.key === 'ArrowRight')  nextItem();
});

// --- Booking form ---
const bookingForm = document.getElementById('bookingForm');

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const btn = bookingForm.querySelector('button[type="submit"]');
  const name = bookingForm.querySelector('#name').value;

  btn.textContent = `Thanks${name ? ', ' + name.split(' ')[0] : ''}! We'll be in touch.`;
  btn.style.background    = 'transparent';
  btn.style.borderColor   = 'var(--gold)';
  btn.style.color         = 'var(--gold)';
  btn.style.cursor        = 'default';
  btn.disabled = true;

  // TODO: Replace with real form handler — Formspree, Netlify Forms, etc.
  // Example Formspree: set form action="https://formspree.io/f/YOUR_ID" method="POST"
  // and remove this submit listener, or use fetch() for AJAX submission.
});
