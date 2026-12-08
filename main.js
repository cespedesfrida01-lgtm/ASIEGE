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
// ========== MAPA INTERACTIVO PRESENCIA IBEROAMERICANA ASIEGE ==========
function iniciarMapaASIEGE() {
  const contenedorMapa = document.getElementById('mapa-asiege');
  if (!contenedorMapa || typeof L === 'undefined') return;

  // Vista inicial centrada entre América Latina y España
  const mapa = L.map('mapa-asiege', {
    center: [-6.0, -48.0],
    zoom: 3,
    minZoom: 2,
    maxZoom: 8,
    scrollWheelZoom: false // Evita atrapar el scroll al bajar por la página; se hace zoom con botones + / -
  });

  // Capa visual limpia y moderna (CartoDB Positron sin saturación de etiquetas)
  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap &copy; CARTO',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(mapa);

  // Los 11 países con presencia documentada en ASIEGE
  const paisesASIEGE = [
    { nombre: 'Argentina', coords: [-34.6037, -58.3816], hito: 'Presidencia ASIEGE 2020 (XI Congreso Virtual)' },
    { nombre: 'Brasil', coords: [-23.5505, -46.6333], hito: 'Reunión Junta Directiva SPED São Paulo (2018)' },
    { nombre: 'Chile', coords: [-33.4489, -70.6693], hito: 'IV Congreso Panamericano (2008) y sede estatutaria' },
    { nombre: 'Colombia', coords: [10.3910, -75.4794], hito: 'Reunión de Cartagena (2012) y VIII Congreso (2016)' },
    { nombre: 'Costa Rica', coords: [9.9281, -84.0907], hito: 'Incorporación y participación regional activa' },
    { nombre: 'Ecuador', coords: [-2.1894, -79.8891], hito: 'V Congreso Panamericano y primera Acta de Asamblea (2010)' },
    { nombre: 'España', coords: [40.4168, -3.7038], hito: 'Integración iberoamericana y sede Congreso 2027' },
    { nombre: 'México', coords: [19.4326, -99.1332], hito: 'Congresos 2006, 2019, 2023 y Presidencia 2026–2028' },
    { nombre: 'Paraguay', coords: [-25.2637, -57.5759], hito: 'Representación nacional activa en Juntas Directivas' },
    { nombre: 'Perú', coords: [-12.0464, -77.0428], hito: 'I Congreso Panamericano (2001) y Presidencia 2022' },
    { nombre: 'Uruguay', coords: [-34.9011, -56.1645], hito: 'II Congreso Panamericano en Punta del Este (2003)' }
  ];

  const iconoPin = L.divIcon({
    className: '',
    html: '<div class="pin-asiege"></div>',
    iconSize: [16, 16],
    iconAnchor: [8, 8]
  });

  paisesASIEGE.forEach(pais => {
    const marcador = L.marker(pais.coords, { icon: iconoPin }).addTo(mapa);

    // Etiqueta con el nombre del país
    marcador.bindTooltip(pais.nombre, {
      permanent: true,
      direction: 'top',
      offset: [0, -10],
      className: 'etiqueta-pais-mapa'
    });

    // Tarjeta emergente al hacer clic sobre el punto
    marcador.bindPopup(`
      <div style="font-family: inherit; min-width: 180px;">
        <strong style="color: #0f2747; font-size: 1rem;">${pais.nombre}</strong>
        <p style="margin: 4px 0 0 0; font-size: 0.85rem; color: #334155;">${pais.hito}</p>
      </div>
    `);
  });

  // Controla la visibilidad de los nombres según el nivel de zoom
  function actualizarEtiquetasPorZoom() {
    if (mapa.getZoom() >= 4) {
      contenedorMapa.classList.remove('mapa-alejado');
      contenedorMapa.classList.add('mapa-acercado');
    } else {
      contenedorMapa.classList.remove('mapa-acercado');
      contenedorMapa.classList.add('mapa-alejado');
    }
  }

  actualizarEtiquetasPorZoom();
  mapa.on('zoomend', actualizarEtiquetasPorZoom);
}

document.addEventListener('DOMContentLoaded', iniciarMapaASIEGE);