const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

// Reveal sections smoothly as they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

// Gentle pointer tilt on larger screens for a subtle 3D feel.
const frame = document.querySelector('.photo-frame');
const heroArt = document.querySelector('.hero-art');
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  heroArt.addEventListener('mousemove', event => {
    const bounds = heroArt.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    frame.style.animation = 'none';
    frame.style.transform = `rotateY(${-10 + x * 13}deg) rotateX(${3 - y * 10}deg) translateY(-5px)`;
  });
  heroArt.addEventListener('mouseleave', () => {
    frame.style.animation = '';
    frame.style.transform = '';
  });
}
