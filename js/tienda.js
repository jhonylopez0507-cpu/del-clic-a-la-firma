/* =========================================================
   La tienda completa: buscador y filtros.
   Las tarjetas ya vienen escritas en la página; aquí solo se
   muestran, se esconden y se ordenan.
   ========================================================= */

'use strict';

const lista = $('#lista');
const tarjetas = [...lista.children].map((elemento) => ({
  elemento,
  orden: Number(elemento.dataset.orden),
  secciones: elemento.dataset.seccion.split(' '),
  lugar: elemento.dataset.lugar,
  palabras: elemento.dataset.palabras.split(' '),
  titulo: sinAcentos($('.tarjeta__titulo', elemento).textContent),
}));

// Qué sirve en cada estado. Lo que no depende del lugar sirve en todos
const SIRVE = {
  cdmx: ['', 'mexico', 'dos', 'cdmx'],
  edomex: ['', 'mexico', 'dos'],
  otro: ['', 'mexico'],
};

const SIN_PESO = 'a al como con de del el en la las lo los mi o para por que se su tu un una y'.split(' ');

// "Rentas" encuentra "rentar" y "arrendamiento" se busca por su principio
const palabrasDe = (texto) => sinAcentos(texto).split(/[^a-z0-9]+/)
  .filter((palabra) => palabra && !SIN_PESO.includes(palabra))
  .map((palabra) => (palabra.length > 4 ? palabra.replace(/e?s$/, '') : palabra));

// A quien busca esto le sirve primero la calculadora, que es gratis
const HABLA_DE_FINIQUITO = /finiq|liquida|despid|indemni|aguinald|renunci/;

const filtros = { texto: '', seccion: 'todo', lugar: '' };

function pintar() {
  const buscadas = palabrasDe(filtros.texto);
  const visibles = tarjetas.filter((tarjeta) => (
    (filtros.seccion === 'todo' || tarjeta.secciones.includes(filtros.seccion))
    && (!filtros.lugar || SIRVE[filtros.lugar].includes(tarjeta.lugar))
    && buscadas.every((buscada) => tarjeta.palabras.some((palabra) => palabra.startsWith(buscada)))
  ));

  // Primero lo que lo dice en el título
  const puntos = (tarjeta) => buscadas.filter((buscada) => tarjeta.titulo.split(/[^a-z0-9]+/).some((palabra) => palabra.startsWith(buscada))).length;
  visibles.sort((a, b) => puntos(b) - puntos(a) || a.orden - b.orden);

  tarjetas.forEach(({ elemento }) => { elemento.hidden = true; });
  visibles.forEach(({ elemento }) => {
    elemento.hidden = false;
    lista.append(elemento);
  });

  const cuantos = visibles.length === 1 ? '1 archivo' : `${visibles.length} archivos`;
  $('#resultados').textContent = filtros.texto.trim() ? `${cuantos} para “${filtros.texto.trim()}”` : cuantos;
  $('#sin-resultados').hidden = visibles.length > 0;
  $('#aviso-calculadora').hidden = !HABLA_DE_FINIQUITO.test(sinAcentos(filtros.texto));
}

$('#filtros').addEventListener('change', (evento) => {
  filtros[evento.target.name] = evento.target.value;
  pintar();
});

// En esta página el buscador filtra mientras escribes
$('#busqueda').addEventListener('input', (evento) => {
  filtros.texto = evento.target.value;
  pintar();
});
$('#buscador').addEventListener('submit', (evento) => {
  evento.preventDefault();
  $('#busqueda').blur();
  lista.scrollIntoView({ block: 'nearest' });
});

$('#quitar-filtros').addEventListener('click', () => {
  $('#filtros').reset();
  $('#busqueda').value = '';
  Object.assign(filtros, { texto: '', seccion: 'todo', lugar: '' });
  pintar();
});

// Lo que se buscó desde otra página llega en la dirección: tienda/?buscar=renta
const formulario = $('#filtros');
filtros.texto = new URLSearchParams(location.search).get('buscar') || '';
filtros.seccion = formulario.elements.seccion.value;
filtros.lugar = formulario.elements.lugar.value;
$('#busqueda').value = filtros.texto;
if (filtros.texto) $('#buscador').classList.add('buscador--abierto');
pintar();
