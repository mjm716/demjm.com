// Mobile nav
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
});

// Carousel arrows (works for every [data-carousel])
document.querySelectorAll('[data-carousel]').forEach(carousel => {
  const track = carousel.querySelector('[data-track]');
  const prev = carousel.querySelector('[data-prev]');
  const next = carousel.querySelector('[data-next]');
  const amount = () => track.clientWidth * 0.85;

  prev?.addEventListener('click', () => track.scrollBy({ left: -amount(), behavior: 'smooth' }));
  next?.addEventListener('click', () => track.scrollBy({ left: amount(), behavior: 'smooth' }));
});
