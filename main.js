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
async function cargarNoticiasASIEGE() {
  const contenedor = document.getElementById('contenedor-noticias');
  if (!contenedor) return; // Si la página actual no tiene este contenedor, no hace nada

  try {
    // Petición a la API pública del WordPress de la asociación
    const respuesta = await fetch('https://asiege.org/wp-json/wp/v2/posts?_embed&per_page=6');
    
    if (!respuesta.ok) {
      throw new Error('Error en la respuesta del servidor');
    }

    const noticias = await respuesta.json();

    // Si aún no hay noticias publicadas en WordPress
    if (noticias.length === 0) {
      contenedor.innerHTML = '<p>Aún no hay noticias publicadas.</p>';
      return;
    }

    // Limpiamos el mensaje de carga
    contenedor.innerHTML = '';

    noticias.forEach(post => {
      // Formateamos la fecha al español
      const fecha = new Date(post.date).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });

      // Obtenemos la imagen destacada si la noticia tiene una en WordPress
      let imagenHTML = '';
      if (post._embedded && post._embedded['wp:featuredmedia'] && post._embedded['wp:featuredmedia'][0]) {
        const urlImagen = post._embedded['wp:featuredmedia'][0].source_url;
        imagenHTML = `<img src="${urlImagen}" alt="${post.title.rendered}" class="noticia-tarjeta__img">`;
      }

      // Creamos la tarjeta de la noticia
      const tarjeta = document.createElement('article');
      tarjeta.className = 'noticia-tarjeta';
      tarjeta.innerHTML = `
        ${imagenHTML}
        <div class="noticia-tarjeta__cuerpo">
          <span class="noticia-tarjeta__fecha">${fecha}</span>
          <h3 class="noticia-tarjeta__titulo">${post.title.rendered}</h3>
          <div class="noticia-tarjeta__resumen">${post.excerpt.rendered}</div>
          <a href="${post.link}" target="_blank" rel="noopener" class="noticia-tarjeta__boton">Leer nota completa</a>
        </div>
      `;
      contenedor.appendChild(tarjeta);
    });

  } catch (error) {
    console.error('Error cargando noticias desde WordPress:', error);
    contenedor.innerHTML = '<p>No se pudieron cargar las noticias en este momento.</p>';
  }
}

// Ejecutar automáticamente cuando termine de cargar el HTML
document.addEventListener('DOMContentLoaded', cargarNoticiasASIEGE);