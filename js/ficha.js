/* =========================================================
   Página de cada producto.
   1. En celular, la barra de comprar aparece cuando el botón
      principal ya no se ve
   2. La muestra del contrato de arrendamiento
   3. La muestra del contrato de página web
   ========================================================= */

'use strict';

/* ---------- 1. Barra de comprar ---------- */
(() => {
  const barra = $('#barra-compra');
  if (!barra) return;
  const espacioDelPie = $('.pie__nota');
  new IntersectionObserver(([entrada]) => {
    const pasada = !entrada.isIntersecting && entrada.boundingClientRect.top < 0;
    barra.classList.toggle('barra-compra--visible', pasada);
    // Para que la barra no tape el final de la página
    espacioDelPie.style.paddingBottom = pasada ? '104px' : '';
  }).observe($('#compra'));
})();

/* ---------- 2. Renta: la cantidad en letra se escribe sola ---------- */
(() => {
  const monto = $('.hoja__monto');
  if (!monto) return;
  const numeroDe = () => Number(monto.value.replace(/\D/g, '').slice(0, 7));
  monto.addEventListener('input', () => {
    // El depósito es de un mes de renta, así que cambia con ella
    $('.hoja__cifra').textContent = `${formatoPeso(numeroDe())}.00`;
    $('.hoja__letra').textContent = `(${cantidadEnLetra(numeroDe())})`;
  });
  monto.addEventListener('change', () => { monto.value = numeroDe().toLocaleString('es-MX'); });
})();

/* ---------- 3. Página web: de quién es el código ---------- */
$$('input[name="codigo"]').forEach((opcion) => {
  opcion.addEventListener('change', () => {
    $$('[data-codigo]').forEach((parrafo) => { parrafo.hidden = parrafo.dataset.codigo !== opcion.value; });
  });
});
