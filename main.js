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
// Función para abrir la ventana emergente con el contenido completo
function abrirModalNoticia(titulo, fecha, imagenHTML, contenidoHTML) {
  let modal = document.getElementById('modal-noticia-asiege');

  // Si el modal aún no existe en la página, lo creamos una sola vez
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modal-noticia-asiege';
    modal.className = 'modal-noticia';
    modal.innerHTML = `
      <div class="modal-noticia__fondo"></div>
      <div class="modal-noticia__caja" role="dialog" aria-modal="true">
        <button class="modal-noticia__cerrar" aria-label="Cerrar noticia">&times;</button>
        <div class="modal-noticia__contenido"></div>
      </div>
    `;
    document.body.appendChild(modal);

    // Eventos para cerrar al hacer clic en la X, en el fondo oscuro o con la tecla Esc
    modal.querySelector('.modal-noticia__cerrar').addEventListener('click', () => {
      modal.classList.remove('activo');
      document.body.style.overflow = '';
    });
    modal.querySelector('.modal-noticia__fondo').addEventListener('click', () => {
      modal.classList.remove('activo');
      document.body.style.overflow = '';
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('activo')) {
        modal.classList.remove('activo');
        document.body.style.overflow = '';
      }
    });
  }

  // Rellenamos el modal con los datos de la noticia seleccionada
  const cuerpoModal = modal.querySelector('.modal-noticia__contenido');
  cuerpoModal.innerHTML = `
    ${imagenHTML}
    <span class="modal-noticia__fecha">${fecha}</span>
    <h2 class="modal-noticia__titulo">${titulo}</h2>
    <div class="modal-noticia__texto">${contenidoHTML}</div>
  `;

  // Mostramos la ventana emergente y bloqueamos el scroll de fondo
  modal.classList.add('activo');
  document.body.style.overflow = 'hidden';
}

async function cargarNoticiasASIEGE() {
  const contenedor = document.getElementById('contenedor-noticias');
  if (!contenedor) return;

  try {
    const respuesta = await fetch('https://asiege.org/wp-json/wp/v2/posts?_embed&per_page=6');
    if (!respuesta.ok) throw new Error('Error en la respuesta del servidor');

    const noticias = await respuesta.json();

    if (noticias.length === 0) {
      contenedor.innerHTML = '<p>Aún no hay noticias publicadas.</p>';
      return;
    }

    contenedor.innerHTML = '';

    noticias.forEach(post => {
      const fecha = new Date(post.date).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });

      let imagenTarjetaHTML = '';
      let imagenModalHTML = '';
      if (post._embedded && post._embedded['wp:featuredmedia'] && post._embedded['wp:featuredmedia'][0]) {
        const urlImagen = post._embedded['wp:featuredmedia'][0].source_url;
        imagenTarjetaHTML = `<img src="${urlImagen}" alt="${post.title.rendered}" class="noticia-tarjeta__img">`;
        imagenModalHTML = `<img src="${urlImagen}" alt="${post.title.rendered}" class="modal-noticia__img">`;
      }

      const tarjeta = document.createElement('article');
      tarjeta.className = 'noticia-tarjeta';
      tarjeta.innerHTML = `
        ${imagenTarjetaHTML}
        <div class="noticia-tarjeta__cuerpo">
          <span class="noticia-tarjeta__fecha">${fecha}</span>
          <h3 class="noticia-tarjeta__titulo">${post.title.rendered}</h3>
          <div class="noticia-tarjeta__resumen">${post.excerpt.rendered}</div>
          <button type="button" class="noticia-tarjeta__boton">Leer nota completa</button>
        </div>
      `;

      // Al hacer clic en el botón, abrimos la ventana emergente con el artículo completo
      const botonLeer = tarjeta.querySelector('.noticia-tarjeta__boton');
      botonLeer.addEventListener('click', () => {
        abrirModalNoticia(post.title.rendered, fecha, imagenModalHTML, post.content.rendered);
      });

      contenedor.appendChild(tarjeta);
    });

  } catch (error) {
    console.error('Error cargando noticias desde WordPress:', error);
    contenedor.innerHTML = '<p>No se pudieron cargar las noticias en este momento.</p>';
  }
}

document.addEventListener('DOMContentLoaded', cargarNoticiasASIEGE);