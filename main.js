// Nav scroll shadow
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) io.unobserve(e.target), e.target.classList.add('in'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Drag-to-scroll for about cards
const aboutTrack = document.querySelector('.about-cards');
if (aboutTrack) {
  let isDown = false;
  let startX = 0;
  let scrollStart = 0;
  let hasDragged = false;

  aboutTrack.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    isDown = true;
    hasDragged = false;
    startX = e.clientX;
    scrollStart = aboutTrack.scrollLeft;
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) {
      hasDragged = true;
      aboutTrack.classList.add('is-dragging');
    }
    if (hasDragged) {
      aboutTrack.scrollLeft = scrollStart - dx;
    }
  });

  window.addEventListener('mouseup', () => {
    if (!isDown) return;
    isDown = false;
    aboutTrack.classList.remove('is-dragging');
  });

  aboutTrack.addEventListener('dragstart', (e) => {
    e.preventDefault();
  });

  aboutTrack.addEventListener('click', (e) => {
    if (hasDragged) {
      e.preventDefault();
      e.stopPropagation();
      hasDragged = false;
    }
  }, true);
}

// FAQ accordion
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach((item) => {
  const trigger = item.querySelector('.faq-trigger');
  if (!trigger) return;

  trigger.addEventListener('click', () => {
    const willOpen = !item.classList.contains('is-open');
    faqItems.forEach((other) => {
      other.classList.remove('is-open');
      const otherTrigger = other.querySelector('.faq-trigger');
      if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
    });
    if (willOpen) {
      item.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    }
  });
});
