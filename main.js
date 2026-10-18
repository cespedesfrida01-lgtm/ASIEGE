// Header con fondo al hacer scroll
const header = document.getElementById('header');
const alScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', alScroll);
alScroll();

// Menú móvil
const nav = document.getElementById('nav');
const toggle = document.getElementById('menu-toggle');
toggle.addEventListener('click', () => {
  const abierto = nav.classList.toggle('abierto');
  toggle.textContent = abierto ? '✕' : '☰';
});
nav.querySelectorAll('.nav__item > .nav__link').forEach(link => {
  link.addEventListener('click', e => {
    const item = link.parentElement;
    if (window.innerWidth <= 1080 && item.querySelector('.submenu')) {
      e.preventDefault();
      item.classList.toggle('abierto');
    }
  });
});
nav.querySelectorAll('.submenu a, .nav__acciones a').forEach(a =>
  a.addEventListener('click', () => { nav.classList.remove('abierto'); toggle.textContent = '☰'; })
);

// Animación de entrada
const observador = new IntersectionObserver(entradas => {
  entradas.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); observador.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.revelar').forEach(el => observador.observe(el));

// Contadores
document.querySelectorAll('[data-contar]').forEach(el => {
  const fin = +el.dataset.contar, sufijo = el.dataset.sufijo || '';
  let actual = 0;
  const paso = Math.max(1, Math.ceil(fin / 60));
  const t = setInterval(() => {
    actual = Math.min(fin, actual + paso);
    el.textContent = actual + sufijo;
    if (actual === fin) clearInterval(t);
  }, 25);
});

document.getElementById('anio').textContent = new Date().getFullYear();
