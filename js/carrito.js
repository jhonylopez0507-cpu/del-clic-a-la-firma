/* =========================================================
   La página del carrito.
   Suma lo que elegiste, avisa cuando conviene el pase anual y
   arma un solo enlace de pago con todos los archivos.
   ========================================================= */

'use strict';

const { productos: PRODUCTOS, pase: PASE } = JSON.parse($('#catalogo').textContent);

// Un producto que ya no está a la venta se quita solo
const elegidos = () => carrito.leer().filter((id) => PRODUCTOS[id]);
const sumaDe = (ids) => ids.reduce((suma, id) => suma + PRODUCTOS[id].precio, 0);

// Payhip recibe varios archivos en el mismo pago, con el código de cada uno
function enlaceDePago(ids) {
  const codigos = ids.map((id) => PRODUCTOS[id].codigo);
  if (codigos.length === 1) return `https://payhip.com/buy?link=${codigos[0]}`;
  return `https://payhip.com/buy?${codigos.map((codigo) => `cart_links[]=${codigo}`).join('&')}`;
}

function crearRenglon(id) {
  const producto = PRODUCTOS[id];
  const renglon = crear('li', 'renglon');
  const foto = crear('img');
  Object.assign(foto, { src: `${RAIZ}images/portadas/${id}.webp`, alt: '', width: 600, height: 800 });

  const texto = crear('div');
  const titulo = crear('p', 'renglon__titulo');
  const enlace = crear('a', '', producto.titulo);
  enlace.href = `${RAIZ}${producto.ruta}`;
  titulo.append(enlace);
  const quitar = crear('button', 'renglon__quitar', 'Quitar');
  quitar.type = 'button';
  quitar.dataset.quitar = id;
  quitar.setAttribute('aria-label', `Quitar del carrito: ${producto.titulo}`);
  texto.append(titulo, crear('p', 'renglon__detalle', producto.tipo), quitar);

  renglon.append(foto, texto, crear('p', 'renglon__precio', formatoPeso(producto.precio)));
  return renglon;
}

// El pase solo se ofrece si de verdad sale mejor o casi igual
function pintarConsejo(ids) {
  const delPase = ids.filter((id) => PRODUCTOS[id].pase);
  const suman = sumaDe(delPase);
  const falta = PASE.precio - suman;
  const caja = $('#conviene');
  caja.hidden = delPase.length < 2 || suman < PASE.precio * 0.45;
  if (caja.hidden) return;
  $('#conviene-titulo').textContent = falta > 0 ? `Por ${formatoPeso(falta)} más, te llevas todos los contratos` : 'El pase anual te sale mejor';
  $('#conviene-texto').textContent = `${delPase.length} de tus archivos suman ${formatoPeso(suman)}. El pase anual cuesta ${formatoPeso(PASE.precio)} y trae los ${PASE.contratos} contratos y cartas y los ${PASE.compendios} compendios, con sus versiones nuevas durante un año.`;
}

function pintarCarrito() {
  const ids = elegidos();
  $('#carrito-vacio').hidden = ids.length > 0;
  $('#carrito-lleno').hidden = ids.length === 0;
  if (!ids.length) return;
  $('#carrito-lista').replaceChildren(...ids.map(crearRenglon));
  $('#carrito-cuantos').textContent = ids.length === 1 ? '1 archivo' : `${ids.length} archivos`;
  $('#carrito-total').textContent = formatoPeso(sumaDe(ids));
  $('#pagar').href = enlaceDePago(ids);
  pintarConsejo(ids);
}

document.addEventListener('click', (evento) => {
  const boton = evento.target.closest('[data-quitar]');
  if (boton) carrito.quitar(boton.dataset.quitar);
  if (evento.target.closest('#vaciar')) carrito.guardar([]);
});
document.addEventListener('carrito', pintarCarrito);
pintarCarrito();
