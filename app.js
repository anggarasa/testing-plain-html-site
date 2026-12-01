const bookBtn = document.getElementById('book-btn');
const statusEl = document.getElementById('status');
const chips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('.card');
let bookings = 0;

if (window.gsap) {
  window.gsap.fromTo('.stagger', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out' });
  document.querySelectorAll('.draw-line').forEach((path) => {
    const len = path.getTotalLength();
    window.gsap.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.out' });
  });
}

let motionAnimate = null;
import('https://cdn.jsdelivr.net/npm/motion@11.13.5/+esm')
  .then((mod) => {
    motionAnimate = mod.animate;
  })
  .catch(() => {});

if (bookBtn && statusEl) {
  bookBtn.addEventListener('click', () => {
    bookings += 1;
    statusEl.textContent = `Reservasi trial #${bookings} tercatat untuk sesi 17:30 WIB.`;
    if (motionAnimate) motionAnimate(statusEl, { scale: [0.96, 1] }, { duration: 0.25 });
  });
}

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const target = chip.getAttribute('data-program') || 'Semua';
    chips.forEach((c) => c.classList.toggle('active', c === chip));
    cards.forEach((card) => {
      const show = target === 'Semua' || card.getAttribute('data-category') === target;
      card.style.display = show ? 'block' : 'none';
      if (show && motionAnimate) motionAnimate(card, { opacity: [0.4, 1], scale: [0.97, 1] }, { duration: 0.25 });
    });
  });
});
