/* Souradip Ghosh - Portfolio interactions. Smooth scroll lives in CSS. */

// Reveal scroll items once, as they enter the viewport
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    target.classList.add('reveal');
    revealObserver.unobserve(target);
  });
}, { rootMargin: '0px 0px -40px 0px', threshold: 0.1 });

document.querySelectorAll(
  '.skill-card, .path-list article, .about-lead, .about-details p, .project-card, .compact-project-card, .channel-card'
).forEach((el) => revealObserver.observe(el));

// Active nav link: one observer instead of a scroll handler reading layout
const navLinks = document.querySelectorAll('.nav-links a');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${target.id}`));
  });
}, { rootMargin: '-35% 0px -60% 0px' });

document.querySelectorAll('section[id], header[id]').forEach((s) => sectionObserver.observe(s));

// Card spotlight follows the pointer (hover devices only, one write per frame)
if (matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.project-card, .compact-project-card, .channel-card').forEach((card) => {
    let frame = 0;
    card.addEventListener('mousemove', (e) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - r.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - r.top}px`);
        frame = 0;
      });
    });
  });
}
