// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const links = document.getElementById('nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
links.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
});

// Footbridge demo: each step yields 4.5–6.8 J (figures from Har Kadam Bijli Ka model)
const NS = 'http://www.w3.org/2000/svg';
const steps = document.getElementById('steps');
const load = document.getElementById('load');
const lampGlow = document.getElementById('lamp-glow');
const joulesEl = document.getElementById('joules');
const countEl = document.getElementById('count');
const LAMP_FULL_J = 100; // energy at which the lamp is fully lit
let joules = 0, count = 0;

document.getElementById('step-btn').addEventListener('click', () => {
  const x = 60 + Math.random() * 340; // along the deck (x 20–440)
  const foot = document.createElementNS(NS, 'ellipse');
  foot.setAttribute('class', 'foot');
  foot.setAttribute('cx', x);
  foot.setAttribute('cy', 146);
  foot.setAttribute('rx', 9);
  foot.setAttribute('ry', 5);
  steps.appendChild(foot);
  setTimeout(() => foot.remove(), 1200);

  // cable from deck down, along the ground, up the lamp post
  load.setAttribute('d', `M${x} 162V285H540V120H506`);
  const len = load.getTotalLength();
  load.style.transition = 'none';
  load.style.strokeDasharray = len;
  load.style.strokeDashoffset = len;
  load.getBoundingClientRect(); // force reflow so the draw restarts
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    load.style.transition = 'stroke-dashoffset .7s ease-out';
  }
  load.style.strokeDashoffset = 0;

  joules += 4.5 + Math.random() * 2.3;
  count += 1;
  joulesEl.textContent = joules.toFixed(1);
  countEl.textContent = count;
  lampGlow.style.opacity = Math.min(joules / LAMP_FULL_J, 1);
});
