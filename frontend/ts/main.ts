import './navigation.js';
import './directory.js';
import './spotlight.js';

history.scrollRestoration = 'manual';
window.addEventListener('pageshow', () => {
  if (!location.hash) window.scrollTo(0, 0);
});

const glow = matchMedia('(any-hover: hover) and (prefers-reduced-motion: no-preference)');
document.addEventListener('pointermove', (event) => {
  if (!glow.matches || event.pointerType === 'touch') return;
  const control = event.target instanceof Element
    ? event.target.closest<HTMLElement>('.btn, .collections a, .panel a, .structure-list a, .entry > a, .trigger, .profile')
    : null;
  if (!control) return;
  const rect = control.getBoundingClientRect();
  control.style.setProperty('--x', event.clientX - rect.left + 'px');
  control.style.setProperty('--y', event.clientY - rect.top + 'px');
});

if (
  !matchMedia('(prefers-reduced-motion: reduce)').matches &&
  'IntersectionObserver' in window
) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
  });
  document.querySelectorAll('.reveal').forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) {
      el.classList.add('pending');
      observer.observe(el);
    }
  });
}
