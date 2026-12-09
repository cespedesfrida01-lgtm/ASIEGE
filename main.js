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
// ========== MAPA INTERACTIVO OPENFREEMAP POSITRON ==========
function iniciarMapaASIEGE() {
  const contenedorMapa = document.getElementById('mapa-asiege');
  if (!contenedorMapa || typeof maplibregl === 'undefined') return;

  const mapa = new maplibregl.Map({
    container: 'mapa-asiege',
    style: 'https://tiles.openfreemap.org/styles/positron',
    center: [-48.0, -5.0],
    zoom: 2.2,
    minZoom: 1.5,
    maxZoom: 8
    // El zoom con la rueda del mouse queda activo por defecto
  });

  // Botones + / - en la esquina superior izquierda
  mapa.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-left');

  // Los 11 países con presencia documentada en ASIEGE [Longitud, Latitud]
  const paisesASIEGE = [
    { nombre: 'Argentina', coords: [-58.3816, -34.6037], hito: 'Presidencia ASIEGE 2020 (XI Congreso Virtual)' },
    { nombre: 'Brasil', coords: [-46.6333, -23.5505], hito: 'Reunión Junta Directiva SPED São Paulo (2018)' },
    { nombre: 'Chile', coords: [-70.6693, -33.4489], hito: 'IV Congreso Panamericano (2008) y sede estatutaria' },
    { nombre: 'Colombia', coords: [-75.4794, 10.3910], hito: 'Reunión de Cartagena (2012) y VIII Congreso (2016)' },
    { nombre: 'Costa Rica', coords: [-84.0907, 9.9281], hito: 'Incorporación y participación regional activa' },
    { nombre: 'Ecuador', coords: [-79.8891, -2.1894], hito: 'V Congreso Panamericano y primera Acta de Asamblea (2010)' },
    { nombre: 'España', coords: [-3.7038, 40.4168], hito: 'Integración iberoamericana y sede Congreso 2027' },
    { nombre: 'México', coords: [-99.1332, 19.4326], hito: 'Congresos 2006, 2019, 2023 y Presidencia 2026–2028' },
    { nombre: 'Paraguay', coords: [-57.5759, -25.2637], hito: 'Representación nacional activa en Juntas Directivas' },
    { nombre: 'Perú', coords: [-77.0428, -12.0464], hito: 'I Congreso Panamericano (2001) y Presidencia 2022' },
    { nombre: 'Uruguay', coords: [-56.1645, -34.9011], hito: 'II Congreso Panamericano en Punta del Este (2003)' }
  ];

  paisesASIEGE.forEach(pais => {
    const pin = document.createElement('div');
    pin.className = 'pin-asiege';
    pin.title = pais.nombre;

    const popup = new maplibregl.Popup({ offset: 14 }).setHTML(`
      <div style="font-family: inherit; min-width: 180px;">
        <strong style="color: #0f2747; font-size: 0.98rem;">${pais.nombre}</strong>
        <p style="margin: 4px 0 0 0; font-size: 0.84rem; color: #334155; line-height: 1.4;">${pais.hito}</p>
      </div>
    `);

    new maplibregl.Marker({ element: pin, anchor: 'center' })
      .setLngLat(pais.coords)
      .setPopup(popup)
      .addTo(mapa);
  });
}

document.addEventListener('DOMContentLoaded', iniciarMapaASIEGE);
// ========== CAMBIO DE IDIOMA (ESPAÑOL / INGLÉS / PORTUGUÉS) ==========
function googleTranslateElementInit() {
  new google.translate.TranslateElement({
    pageLanguage: 'es',
    includedLanguages: 'es,en,pt',
    autoDisplay: false
  }, 'google_translate_element');
}

function cambiarIdioma(idioma) {
  // Actualizar estado visual de los botones ES | EN | PT
  document.querySelectorAll('.btn-idioma').forEach(btn => {
    btn.classList.toggle('activo', btn.dataset.lang === idioma);
  });

  // Guardar preferencia del visitante
  localStorage.setItem('asiege_idioma', idioma);

  if (idioma === 'es') {
    // Restaurar idioma original eliminando la cookie de traducción
    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=' + window.location.hostname;
    window.location.reload();
    return;
  }

  // Activar traducción a inglés ('en') o portugués ('pt')
  const selectGoogle = document.querySelector('.goog-te-combo');
  if (selectGoogle) {
    selectGoogle.value = idioma;
    selectGoogle.dispatchEvent(new Event('change'));
  } else {
    document.cookie = `googtrans=/es/${idioma}; path=/`;
    window.location.reload();
  }
}

// Mantener resaltado el idioma activo si el usuario recarga la página
document.addEventListener('DOMContentLoaded', () => {
  const guardado = localStorage.getItem('asiege_idioma') || 'es';
  document.querySelectorAll('.btn-idioma').forEach(btn => {
    btn.classList.toggle('activo', btn.dataset.lang === guardado);
  });
});
// ========== PROTEGER SIGLAS "ASIEGE" CONTRA TRADUCCIÓN AUTOMÁTICA ==========
function protegerSiglasASIEGE() {
  // 1. Proteger el logo, el menú y el selector de idiomas
  document.querySelectorAll('.marca, .selector-idioma').forEach(el => {
    el.classList.add('notranslate');
    el.setAttribute('translate', 'no');
  });

  // 2. Recorrer todos los textos de la página y envolver "ASIEGE" en <span class="notranslate">
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
  const nodos = [];
  let nodo;
  while ((nodo = walker.nextNode())) {
    if (nodo.nodeValue && nodo.nodeValue.includes('ASIEGE')) {
      const padre = nodo.parentElement;
      if (padre && !padre.closest('.notranslate') && padre.tagName !== 'SCRIPT' && padre.tagName !== 'STYLE') {
        nodos.push(nodo);
      }
    }
  }

  nodos.forEach(textoNodo => {
    const span = document.createElement('span');
    span.innerHTML = textoNodo.nodeValue.replace(/ASIEGE/g, '<span class="notranslate" translate="no">ASIEGE</span>');
    textoNodo.parentNode.replaceChild(span, textoNodo);
  });
}

// Ejecutar la protección antes de que cargue el traductor
protegerSiglasASIEGE();
// ========== MENÚ RESPONSIVO PARA CELULAR ==========
document.addEventListener('DOMContentLoaded', () => {
  const btnMenu = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');

  if (btnMenu && nav && !btnMenu.dataset.listo) {
    btnMenu.dataset.listo = 'true';
    btnMenu.addEventListener('click', () => {
      nav.classList.toggle('abierto');
    });

    // Cerrar el menú automáticamente al tocar cualquier enlace en celular
    nav.querySelectorAll('a').forEach(enlace => {
      enlace.addEventListener('click', () => {
        nav.classList.remove('abierto');
      });
    });
  }
});