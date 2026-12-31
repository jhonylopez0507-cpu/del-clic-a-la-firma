/* =========================================================
   Solo para la portada.
   1. Direcciones viejas (#producto-renta) hacia las nuevas
   2. La hoja que se llena y se firma sola
   3. Las dos entradas: el librero o los contratos
   4. El índice en celular
   ========================================================= */

'use strict';

/* ---------- 1. Direcciones viejas ----------
   Antes toda la tienda vivía en esta página. Si alguien guardó un
   enlace como #producto-renta o #pase, aquí se le manda al nuevo */
(() => {
  const viejo = location.hash.slice(1);
  if (!viejo) return;
  const rutas = JSON.parse($('#rutas').textContent);
  const nuevo = rutas[viejo] || rutas[viejo.split('-')[0]];
  if (nuevo !== undefined) location.replace(nuevo);
})();

/* ---------- 2. La hoja ----------
   Los datos son los del ejemplo lleno de cada contrato: todos inventados.
   Cada renglón lleva: rótulo, lo que se ve en amarillo y lo que se escribe */
const CASOS = {
  renta: {
    titulo: 'Contrato de arrendamiento',
    lugar: 'Ciudad de México',
    renglones: [
      ['Arrendador', 'Nombre completo', 'Carmen Fernández Montes'],
      ['Arrendatario', 'Nombre completo', 'Alejandro Hernández Luna'],
      ['Renta mensual', '$00,000.00', '$14,500.00'],
      ['Empieza el', 'día, mes y año', '1 de febrero de 2027'],
    ],
    clausula: ['TERCERA. Aumento.', 'La renta solo puede aumentar una vez al año, al cumplirse cada doce meses de contrato.'],
    firma: ['C. Fernández', 'Firma de quien renta'],
    boton: 'Ver este contrato',
  },
  laboral: {
    titulo: 'Contrato individual de trabajo',
    lugar: 'Todo México',
    renglones: [
      ['El patrón', 'Nombre o razón social', 'Andrés Molina Soto'],
      ['Trabaja', 'Nombre completo', 'Lucía Ramos Ortiz, barista'],
      ['Jornada', '00 horas a la semana', '46 horas a la semana, en 2027'],
      ['Salario al mes', '$00,000.00', '$13,500.00'],
    ],
    clausula: ['CUARTA. Jornada.', 'En 2027 no puede pasar de 46 horas a la semana, ni de ocho horas al día si es diurna.'],
    firma: ['L. Ramos', 'Firma de quien trabaja'],
    boton: 'Ver este contrato',
  },
  cartas: {
    titulo: 'Carta de renuncia',
    lugar: 'Todo México',
    renglones: [
      ['Dirigida a', 'Nombre y puesto', 'Paula Arce, Recursos Humanos'],
      ['Puesto', 'nombre del puesto', 'auxiliar de ventas'],
      ['Desde el', 'día, mes y año', '3 de junio de 2024'],
      ['Último día', 'día, mes y año', '29 de enero de 2027'],
    ],
    clausula: ['Pido mi finiquito.', 'Esta carta solo comunica mi renuncia. No es un recibo de pago ni una renuncia a lo que me corresponde por ley.'],
    firma: ['D. Rojas', 'Firma de quien renuncia'],
    boton: 'Descargar las cartas',
  },
  prestamo: {
    titulo: 'Contrato de préstamo con pagaré',
    lugar: 'Ciudad de México',
    renglones: [
      ['Presta', 'Nombre completo', 'Teresa Salgado Mora'],
      ['Recibe', 'Nombre completo', 'Hugo Rivas Tovar'],
      ['Cantidad', '$00,000.00', '$24,000.00'],
      ['Se devuelve en', '0 pagos', '6 pagos, con un pagaré cada uno'],
    ],
    clausula: ['QUINTA. Pagarés.', 'Al recibir cada pago, el Acreedor devuelve el pagaré que le corresponde.'],
    firma: ['H. Rivas', 'Firma de quien recibe'],
    boton: 'Ver este contrato',
  },
  auto: {
    titulo: 'Compraventa de auto usado',
    lugar: 'Ciudad de México',
    renglones: [
      ['Vende', 'Nombre completo', 'Raúl Ortega Lima'],
      ['Compra', 'Nombre completo', 'Patricia Núñez Salas'],
      ['Vehículo', 'marca, línea y año', 'Nissan Versa Advance, 2019'],
      ['Precio', '$000,000.00', '$165,000.00'],
    ],
    clausula: ['TERCERA. Entrega.', 'A partir de ese momento, el Comprador responde por su uso: multas, daños y adeudos.'],
    firma: ['R. Ortega', 'Firma de quien vende'],
    boton: 'Ver este contrato',
  },
  web: {
    titulo: 'Contrato de desarrollo de página web',
    lugar: 'Ciudad de México',
    renglones: [
      ['Encarga', 'Nombre o razón social', 'Marisol Reyes, Taller Pabilo'],
      ['Desarrolla', 'Nombre completo', 'Diego Solís Pineda'],
      ['Precio', '$00,000.00', '$28,000.00, más IVA'],
      ['Cambios', '0 rondas', '2 rondas incluidas'],
    ],
    clausula: ['SEXTA. Dominio y hospedaje.', 'Se contratan a nombre del Cliente, quien paga las renovaciones.'],
    firma: ['D. Solís', 'Firma de quien desarrolla'],
    boton: 'Ver este contrato',
  },
};

const hoja = $('#hoja-viva');

// La pluma se detiene donde termina la firma
function medirFirma() {
  const trazo = $('.rubrica__trazo', hoja);
  hoja.style.setProperty('--fin', `${Math.round(trazo.offsetLeft + trazo.offsetWidth - 9)}px`);
}

function llenarHoja(id) {
  const caso = CASOS[id];
  $('.hoja__titulo', hoja).textContent = caso.titulo;
  $('.hoja__folio', hoja).textContent = caso.lugar;
  $('.llenado', hoja).replaceChildren(...caso.renglones.map(([rotulo, vacio, dato], i) => {
    const renglon = crear('div');
    const valor = crear('dd');
    const hueco = crear('span', 'llenado__vacio', vacio);
    hueco.setAttribute('aria-hidden', 'true');
    renglon.style.setProperty('--n', i);
    valor.append(hueco, crear('span', 'llenado__dato', dato));
    renglon.append(crear('dt', '', rotulo), valor);
    return renglon;
  }));
  $('.llenado__clausula', hoja).replaceChildren(crear('strong', '', caso.clausula[0]), ` ${caso.clausula[1]}`);
  $('.rubrica__trazo', hoja).textContent = caso.firma[0];
  $('.rubrica small', hoja).textContent = caso.firma[1];
  medirFirma();

  // Quitar y poner la clase vuelve a empezar la animación
  hoja.classList.remove('se-llena');
  void hoja.offsetWidth;
  hoja.classList.add('se-llena');

  const datos = JSON.parse($('#rutas').textContent)[`caso-${id}`];
  const enlace = $('#hoja-enlace');
  enlace.textContent = caso.boton;
  enlace.href = datos[0];
  $('#hoja-precio').textContent = datos[1];
}

$('#casos').addEventListener('change', (evento) => llenarHoja(evento.target.value));

/* ---------- 3. Las dos entradas ----------
   En la página son dos enlaces. Aquí se vuelven pestañas: una enseña el
   librero y la otra, los contratos */
const portada = $('.portada');
const entradas = $$('.ruta', portada);

function verVista(vista) {
  portada.dataset.vista = vista;
  entradas.forEach((entrada) => {
    const activa = entrada.dataset.vista === vista;
    entrada.classList.toggle('ruta--activa', activa);
    entrada.setAttribute('aria-selected', activa);
    entrada.tabIndex = activa ? 0 : -1;
  });
  // Al volver con "Atrás", el navegador recuerda qué caso estaba elegido
  if (vista === 'contratos') document.fonts.ready.then(() => llenarHoja($('#casos input:checked').value));
}

$('.rutas').setAttribute('role', 'tablist');
entradas.forEach((entrada, i) => {
  const panel = $(`#vista-${entrada.dataset.vista}`);
  entrada.id = `ver-${entrada.dataset.vista}`;
  entrada.setAttribute('role', 'tab');
  entrada.setAttribute('aria-controls', panel.id);
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', entrada.id);

  entrada.addEventListener('click', (evento) => {
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey) return; // así abre la página completa en otra pestaña
    evento.preventDefault();
    verVista(entrada.dataset.vista);
  });
  entrada.addEventListener('keydown', (evento) => {
    if (!['ArrowLeft', 'ArrowRight', ' '].includes(evento.key)) return;
    evento.preventDefault();
    const destino = evento.key === ' ' ? entrada : entradas[(i + 1) % entradas.length];
    destino.focus();
    verVista(destino.dataset.vista);
  });
});
verVista($('.ruta--activa', portada).dataset.vista);

/* ---------- 4. El índice ----------
   En celular solo queda abierto el primero, para ver las seis situaciones de una vez */
(() => {
  const ancho = matchMedia('(min-width: 700px)');
  const casos = $$('.indice__caso');
  const acomodar = () => casos.forEach((caso, i) => { caso.open = ancho.matches || i === 0; });
  ancho.addEventListener('change', acomodar);
  acomodar();
  // En computadora siempre están abiertos: el título no los cierra
  $('#indice').addEventListener('click', (evento) => {
    if (ancho.matches && evento.target.closest('summary')) evento.preventDefault();
  });
})();
