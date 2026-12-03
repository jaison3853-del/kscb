const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  nav.classList.remove('open');
}

menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});

nav.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    closeMenu();
    menu.focus();
  }
});

const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const progress = document.querySelector('.progress');
const hero = document.querySelector('.hero');
let frame = 0;

function updateScroll() {
  const distance = document.documentElement.scrollHeight - window.innerHeight;
  const fraction = distance > 0 ? Math.max(0, Math.min(1, window.scrollY / distance)) : 0;
  progress.style.transform = 'scaleX(' + fraction + ')';
  const shift = motion.matches ? 0 : Math.min(16, Math.max(0, window.scrollY * 0.05));
  hero?.style.setProperty('--photo-shift', shift + 'px');
  frame = 0;
}

function queueScroll() {
  if (!frame) frame = requestAnimationFrame(updateScroll);
}

window.addEventListener('scroll', queueScroll, { passive: true });
window.addEventListener('resize', queueScroll);
motion.addEventListener('change', queueScroll);
updateScroll();

if (!motion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.remove('pending');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });

  for (const element of document.querySelectorAll('.reveal')) {
    if (element.getBoundingClientRect().top >= window.innerHeight) {
      element.classList.add('pending');
      observer.observe(element);
    }
  }
}
