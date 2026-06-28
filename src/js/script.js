const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

const revealElements = document.querySelectorAll('.reveal, .hero-content, .hero-visual, .section-heading, .feature-card, .product-card, .testimonial-card, .about-content, .about-collage, .footer-top, .footer-bottom');

navToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
});

const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.dataset.filter;

    productCards.forEach((card) => {
      const category = card.dataset.category;
      const matches = filter === 'all' || filter === category;
      card.style.display = matches ? 'block' : 'none';
    });
  });
});

document.querySelector('.newsletter')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const input = event.currentTarget.querySelector('input');
  if (input) {
    input.value = '';
    alert('Thanks for subscribing to TasteFast!');
  }
});

revealElements.forEach((element, index) => {
  element.classList.add('reveal');
  element.style.transitionDelay = `${Math.min(index * 0.08, 0.32)}s`;
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((element) => observer.observe(element));

window.addEventListener('load', () => {
  document.querySelector('.hero-content')?.classList.add('visible');
  document.querySelector('.hero-visual')?.classList.add('visible');
});
