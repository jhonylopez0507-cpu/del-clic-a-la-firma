/* =========================================================
   Va en todas las páginas.
   1. Ayudas
   2. El carrito (se guarda en el navegador de quien compra)
   3. Encabezado y buscador
   4. Botones de agregar y aviso
   5. Los rayitos del clic
   ========================================================= */

'use strict';

/* ---------- 1. Ayudas ---------- */
const $ = (selector, raiz = document) => raiz.querySelector(selector);
const $$ = (selector, raiz = document) => [...raiz.querySelectorAll(selector)];

// De la página actual a la carpeta principal: "", "../" o "../../"
const RAIZ = document.documentElement.dataset.raiz || '';

function crear(etiqueta, clase = '', texto = '') {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (texto) elemento.textContent = texto;
  return elemento;
}

// La tienda vive en Cloudflare: quien entra por la dirección vieja de GitHub pasa a la nueva
if (location.hostname.endsWith('.github.io')) {
  const nueva = $('link[rel="canonical"]');
  if (nueva) location.replace(nueva.href + location.hash);
}

/* ---------- 2. El carrito ----------
   Solo guarda los "id" de los productos. El cobro lo hace Payhip */
const carrito = {
  CLAVE: 'delclicalafirma.carrito',

  leer() {
    try {
      const guardado = JSON.parse(localStorage.getItem(this.CLAVE));
      return Array.isArray(guardado) ? [...new Set(guardado.filter((id) => typeof id === 'string'))] : [];
    } catch (error) {
      return []; // navegador sin almacenamiento: la compra directa sigue funcionando
    }
  },

  guardar(ids) {
    try {
      localStorage.setItem(this.CLAVE, JSON.stringify(ids));
    } catch (error) {
      return false;
    }
    document.dispatchEvent(new CustomEvent('carrito'));
    return true;
  },

  tiene(id) {
    return this.leer().includes(id);
  },

  agregar(...ids) {
    return this.guardar([...new Set([...this.leer(), ...ids])]);
  },

  quitar(id) {
    return this.guardar(this.leer().filter((otro) => otro !== id));
  },
};

/* ---------- 3. Encabezado y buscador ---------- */
function pintarCuenta() {
  const cuantos = carrito.leer().length;
  const cuenta = $('#cuenta-carrito');
  cuenta.textContent = cuantos;
  cuenta.hidden = cuantos === 0;
  $('.encabezado__carrito').setAttribute('aria-label', cuantos ? `Carrito ${cuantos} ${cuantos === 1 ? 'archivo' : 'archivos'}` : 'Carrito');
}

function prepararBuscador() {
  const abrir = $('#abrir-buscador');
  abrir.addEventListener('click', () => {
    const abierto = $('#buscador').classList.toggle('buscador--abierto');
    abrir.setAttribute('aria-expanded', abierto);
    if (abierto) $('#busqueda').focus();
  });
}

// En celular el menú se recorre de lado: la sección actual queda a la vista
function centrarMenu() {
  const actual = $('.menu__enlace[aria-current]');
  const lista = $('.menu__lista');
  if (actual) lista.scrollLeft = actual.offsetLeft - (lista.clientWidth - actual.offsetWidth) / 2;
}

/* ---------- 4. Botones de agregar y aviso ---------- */
let temporizador;
function avisar(texto, enlace) {
  const caja = $('#notificacion');
  caja.replaceChildren(texto);
  if (enlace) {
    const liga = crear('a', '', enlace[0]);
    liga.href = enlace[1];
    caja.append(liga);
  }
  caja.classList.add('notificacion--visible');
  clearTimeout(temporizador);
  temporizador = setTimeout(() => caja.classList.remove('notificacion--visible'), 4500);
}

// data-agregar lleva uno o varios id: "renta" o "renta rentas"
function pintarBotones() {
  $$('[data-agregar]').forEach((boton) => {
    const ids = boton.dataset.agregar.split(' ');
    const listo = ids.every((id) => carrito.tiene(id));
    boton.setAttribute('aria-pressed', listo);
    const simbolo = $('use', boton);
    if (simbolo) simbolo.setAttribute('href', listo ? '#i-ok' : boton.dataset.icono || '#i-mas');
    const letrero = $('[data-letrero]', boton);
    if (letrero) letrero.textContent = listo ? 'En tu carrito' : letrero.dataset.letrero;
  });
}

document.addEventListener('click', (evento) => {
  const boton = evento.target.closest('[data-agregar]');
  if (!boton) return;
  const ids = boton.dataset.agregar.split(' ');
  if (ids.every((id) => carrito.tiene(id))) {
    if (boton.matches('.agregar')) {
      carrito.quitar(ids[0]);
      avisar('Se quitó de tu carrito.');
    } else {
      location.href = `${RAIZ}carrito/`;
    }
    return;
  }
  const guardado = carrito.agregar(...ids);
  if (guardado) avisar(ids.length > 1 ? 'Se agregaron a tu carrito.' : 'Se agregó a tu carrito.', ['Ver carrito', `${RAIZ}carrito/`]);
  else avisar('Tu navegador no deja guardar el carrito. Usa "Comprar ahora".');
});

document.addEventListener('carrito', () => {
  pintarCuenta();
  pintarBotones();
});

// Al volver con el botón "Atrás" o desde otra pestaña, la cuenta se pone al día
window.addEventListener('pageshow', () => document.dispatchEvent(new CustomEvent('carrito')));
window.addEventListener('storage', (evento) => {
  if (evento.key === carrito.CLAVE) document.dispatchEvent(new CustomEvent('carrito'));
});

/* ---------- 5. Los rayitos del clic ----------
   "Del Clic a la Firma": los rayos del logo salen donde das clic */
function prepararClic() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const espacio = 'http://www.w3.org/2000/svg';
  document.addEventListener('click', (evento) => {
    if (!evento.clientX || !evento.target.closest('a, button, summary, label')) return;
    const rayos = document.createElementNS(espacio, 'svg');
    const trazo = document.createElementNS(espacio, 'path');
    rayos.setAttribute('class', 'clic');
    rayos.setAttribute('viewBox', '14 10 72 72');
    rayos.setAttribute('aria-hidden', 'true');
    trazo.setAttribute('d', 'M52 18V30M29 27L38 36M75 27L66 36M22 49H35');
    rayos.style.left = `${evento.clientX}px`;
    rayos.style.top = `${evento.clientY}px`;
    rayos.append(trazo);
    rayos.addEventListener('animationend', () => rayos.remove());
    document.body.append(rayos);
  }, true);
}

prepararBuscador();
centrarMenu();
prepararClic();
pintarCuenta();
pintarBotones();
