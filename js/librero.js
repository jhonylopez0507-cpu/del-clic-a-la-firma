/* =========================================================
   El librero giratorio de la portada.

   Las fichas de los ebooks ya vienen escritas en la página: las
   arma herramientas/generar.js con js/datos.js. Aquí se ponen los
   tomos en el nicho, se giran y se enseña la ficha del que está
   de frente.

   Si el equipo pide "menos movimiento", solo gira cuando lo pides.
   ========================================================= */

'use strict';

(() => {
  const librero = $('#vista-libros');

  const ABIERTO = 17; // grados del tomo que está de frente (de lomo son 90)
  const ESPERA = 5200; // milisegundos que se queda cada libro
  const AIRE = 0.12; // espacio entre tomo y tomo
  const ALTO_NICHO = 28.4; // cuánto mide el nicho, en la misma escala que los tomos
  const ABRE = 1100; // milisegundos que tarda el primer libro en enseñar su portada

  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const conMouse = matchMedia('(hover: hover) and (pointer: fine)').matches;

  const limitar = (numero, minimo, maximo) => Math.min(maximo, Math.max(minimo, numero));
  const mezclar = (a, b, parte) => a + (b - a) * parte;
  const suavizar = (t) => t * t * (3 - 2 * t);

  const mueble = $('.librero__mueble', librero);
  const escena = $('.librero__escena', librero);
  const riel = $('.librero__riel', librero);
  const barra = $('.librero__avance', librero);
  const botonPausa = $('[data-pausa]', librero);
  const fichas = $$('.ficha-libro', librero);
  const total = fichas.length;
  const enVuelta = (numero) => ((numero % total) + total) % total;

  /* ---------- 1. Los tomos ----------
     Cada tomo tiene tres caras que giran por separado, con la misma perspectiva.
     No usa preserve-3d porque Safari deja caras sin pintar cuando son muchas */
  function crearTomo(ficha, lugar) {
    const { tomo: id, alto, grueso, color, lomo } = ficha.dataset;
    const elemento = crear('div', 'tomo');
    elemento.style.setProperty('--color', color);

    const cara = (nombre, imagen) => {
      const lado = crear('div', `tomo__cara tomo__${nombre}`);
      if (imagen) {
        const foto = crear('img');
        foto.alt = '';
        foto.draggable = false;
        foto.decoding = 'async';
        foto.dataset.src = imagen;
        lado.append(foto);
      }
      return lado;
    };
    const titulo = $('.ficha-libro__titulo a', ficha);
    const caras = {
      atras: cara('atras'),
      frente: cara('frente', `${RAIZ}images/portadas/${id}.webp`),
      lomo: cara('lomo', lomo),
    };
    if (!lomo) caras.lomo.append(crear('span', '', titulo.textContent));
    elemento.append(...Object.values(caras));
    riel.append(elemento);
    return { lugar, elemento, caras, titulo, alto: Number(alto), grueso: Number(grueso) };
  }

  const tomos = fichas.map(crearTomo);
  const sombraCentro = $('.librero__sombra--centro', librero);

  function cargarFoto(foto) {
    if (foto.dataset.src) {
      foto.src = foto.dataset.src;
      delete foto.dataset.src;
    }
    return foto.decode().catch(() => {});
  }

  /* ---------- 2. Dónde va cada tomo ---------- */
  let unidad = 14;
  let posicion = 0; // qué tomo está de frente; con decimales mientras gira
  let destino = 0;
  let giro = null; // el movimiento en curso
  let abre = 0; // 0: todos están de lomo. 1: el del centro enseña su portada
  let abreDesde = 0;
  let mirada = 0; // cuánto se inclina el libro hacia el mouse
  let miradaMeta = 0;

  const lejosDe = (tomo, centro) => {
    const lejos = tomo.lugar - centro;
    return lejos - total * Math.round(lejos / total);
  };

  function medir() {
    unidad = mueble.clientHeight / ALTO_NICHO;
    tomos.forEach((tomo) => {
      tomo.h = tomo.alto * unidad;
      tomo.w = tomo.h * 0.75; // la portada mide 3 de ancho por 4 de alto
      tomo.g = tomo.grueso * unidad;
      tomo.elemento.style.setProperty('--alto', `${tomo.h.toFixed(2)}px`);
      tomo.elemento.style.setProperty('--ancho', `${tomo.w.toFixed(2)}px`);
      tomo.elemento.style.setProperty('--grueso', `${tomo.g.toFixed(2)}px`);
    });
    acomodar();
  }

  function acomodar() {
    tomos.forEach((tomo) => {
      tomo.lejos = lejosDe(tomo, posicion);
      tomo.abierto = suavizar(Math.max(0, 1 - Math.abs(tomo.lejos))) * suavizar(abre);
      tomo.grados = 90 - tomo.abierto * (90 - ABIERTO) + tomo.abierto * mirada;
      const angulo = (tomo.grados * Math.PI) / 180;
      tomo.ocupa = tomo.w * Math.cos(angulo) + tomo.g * Math.sin(angulo);
      tomo.fondo = (tomo.w / 2) * Math.sin(angulo) + (tomo.g / 2) * Math.cos(angulo);
    });

    const fila = [...tomos].sort((a, b) => a.lejos - b.lejos);
    let x = 0;
    fila.forEach((tomo) => {
      const aire = tomo.abierto * unidad * 1.7;
      tomo.x = x + aire + tomo.ocupa / 2;
      x += tomo.ocupa + aire * 2 + unidad * AIRE;
    });

    // El centro va en el tomo de frente, o entre los dos que están girando
    const antes = fila.filter((tomo) => tomo.lejos <= 0.0001).pop();
    const sigue = fila[fila.indexOf(antes) + 1] || antes;
    const centro = mezclar(antes.x, sigue.x, limitar(-antes.lejos, 0, 1));

    // El tomo más cercano al centro tapa a los que siguen, de los dos lados
    const faltan = fila.map((tomo) => Math.abs(tomo.x - centro) - tomo.ocupa / 2);
    const frente = faltan.indexOf(Math.min(...faltan));
    fila.forEach((tomo, i) => { tomo.elemento.style.zIndex = total - Math.abs(i - frente); });

    tomos.forEach((tomo) => {
      const lugarX = tomo.x - centro;
      const lugarZ = tomo.abierto * unidad * 2 - tomo.fondo;
      const pone = (cara, grados, sale) => {
        cara.style.transform = `translate3d(${lugarX.toFixed(2)}px, 0, ${lugarZ.toFixed(2)}px) rotateY(${grados.toFixed(2)}deg) translateZ(${sale.toFixed(2)}px)`;
      };
      pone(tomo.caras.frente, tomo.grados, tomo.g / 2);
      pone(tomo.caras.atras, tomo.grados + 180, tomo.g / 2);
      pone(tomo.caras.lomo, tomo.grados - 90, tomo.w / 2);
    });
    sombraCentro.style.opacity = Math.max(...tomos.map((tomo) => tomo.abierto)).toFixed(2);
  }

  /* ---------- 3. La ficha del libro que está de frente ---------- */
  function ensenarFicha(lugar) {
    const actual = enVuelta(lugar);
    fichas.forEach((ficha, i) => ficha.classList.toggle('ficha-libro--actual', i === actual));
    $('.librero__cuenta', librero).textContent = `${actual + 1} de ${total}`;
  }

  // Solo se lee en voz alta cuando la persona lo mueve, no cuando gira solo
  function anunciar(lugar) {
    const actual = enVuelta(lugar);
    $('.librero__voz', librero).textContent = `${actual + 1} de ${total}: ${$('.ficha-libro__titulo', fichas[actual]).textContent}`;
  }

  /* ---------- 4. El giro ---------- */
  const portadasCerca = (centro) => Promise.all(tomos
    .filter((tomo) => Math.abs(lejosDe(tomo, centro)) <= 2)
    .map((tomo) => cargarFoto($('img', tomo.caras.frente))));

  function girarHasta(lugar, { dura = 0 } = {}) {
    clearTimeout(reloj);
    barra.classList.remove('librero__avance--corre');
    destino = lugar;
    portadasCerca(lugar);
    setTimeout(() => ensenarFicha(destino), quieto ? 0 : 260);
    if (quieto) {
      posicion = lugar;
      acomodar();
      return;
    }
    giro = {
      desde: posicion,
      hasta: lugar,
      inicio: performance.now(),
      dura: dura || 620 + 330 * Math.min(Math.abs(lugar - posicion), 4),
    };
    animar();
  }

  // Empieza despacio, se acelera y se detiene despacio
  const curva = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

  let cuadro = 0;
  function animar() {
    if (cuadro) return;
    const paso = (ahora) => {
      cuadro = 0;
      if (abreDesde) {
        abre = limitar((ahora - abreDesde) / ABRE, 0, 1);
        if (abre === 1) {
          abreDesde = 0;
          esperar();
        }
      }
      if (giro) {
        const parte = limitar((ahora - giro.inicio) / giro.dura, 0, 1);
        posicion = mezclar(giro.desde, giro.hasta, curva(parte));
        if (parte === 1) {
          giro = null;
          esperar();
        }
      }
      mirada = mezclar(mirada, miradaMeta, 0.14);
      acomodar();
      if (giro || abreDesde || Math.abs(mirada - miradaMeta) > 0.05) cuadro = requestAnimationFrame(paso);
    };
    cuadro = requestAnimationFrame(paso);
  }

  /* ---------- 5. Pasa solo al siguiente libro ---------- */
  let reloj = 0;
  let pausado = quieto;
  let encima = false; // con el mouse o el teclado dentro no se mueve
  let aLaVista = false;
  let listo = false;

  function esperar() {
    clearTimeout(reloj);
    barra.classList.remove('librero__avance--corre');
    if (abre < 1 || pausado || encima || !aLaVista || document.hidden || giro) return;
    void barra.offsetWidth; // reinicia la barrita
    barra.style.setProperty('--espera', `${ESPERA}ms`);
    barra.classList.add('librero__avance--corre');
    reloj = setTimeout(() => girarHasta(Math.round(posicion) + 1), ESPERA);
  }

  function pausar(valor) {
    pausado = valor;
    botonPausa.setAttribute('aria-label', pausado ? 'Seguir girando' : 'Detener el giro');
    $('use', botonPausa).setAttribute('href', pausado ? '#i-sigue' : '#i-pausa');
    esperar();
  }

  function moverA(lugar, opciones) {
    pausar(true);
    girarHasta(lugar, opciones);
    anunciar(lugar);
  }

  /* ---------- 6. Botones, teclado, dedo y mouse ---------- */
  librero.addEventListener('click', (evento) => {
    const mueve = evento.target.closest('[data-mueve]');
    if (mueve) {
      moverA(destino + Number(mueve.dataset.mueve));
    } else if (evento.target.closest('[data-pausa]')) {
      encima = false; // si lo pide, sigue aunque el botón esté seleccionado
      pausar(!pausado);
    }
  });
  $('.librero__controles', librero).addEventListener('keydown', (evento) => {
    const lado = { ArrowLeft: -1, ArrowRight: 1 }[evento.key];
    if (!lado) return;
    evento.preventDefault();
    moverA(destino + lado);
  });
  librero.addEventListener('focusin', () => { encima = true; esperar(); });
  librero.addEventListener('focusout', () => { encima = false; esperar(); });

  let toque = null;
  escena.addEventListener('pointerdown', (evento) => {
    if (evento.button !== 0) return;
    clearTimeout(reloj);
    giro = null;
    const tocado = evento.target.closest('.tomo');
    toque = {
      x: evento.clientX,
      desde: posicion,
      movio: false,
      ultimo: evento.clientX,
      cuando: performance.now(),
      impulso: 0,
      tomo: tomos.find((tomo) => tomo.elemento === tocado),
    };
    escena.setPointerCapture(evento.pointerId);
  });
  escena.addEventListener('pointermove', (evento) => {
    if (!toque) {
      if (!conMouse || quieto) return;
      const caja = escena.getBoundingClientRect();
      miradaMeta = limitar(((evento.clientX - caja.left) / caja.width - 0.5) * 30, -10, 10);
      animar();
      return;
    }
    const recorrido = evento.clientX - toque.x;
    if (!toque.movio && Math.abs(recorrido) < 7) return;
    toque.movio = true;
    escena.classList.add('librero__escena--arrastra');
    const ahora = performance.now();
    toque.impulso = (evento.clientX - toque.ultimo) / Math.max(1, ahora - toque.cuando);
    toque.ultimo = evento.clientX;
    toque.cuando = ahora;
    posicion = toque.desde - recorrido / (unidad * 9);
    portadasCerca(posicion);
    acomodar();
  });
  const soltar = (evento) => {
    if (!toque) return;
    const { movio, tomo, impulso } = toque;
    toque = null;
    escena.classList.remove('librero__escena--arrastra');
    if (movio) {
      moverA(Math.round(posicion - limitar(impulso * 1.6, -3, 3)), { dura: 620 });
    } else if (evento.type === 'pointerup' && tomo) {
      // El que está de frente abre su página; los demás salen al frente
      if (Math.abs(tomo.lejos) < 0.5) tomo.titulo.click();
      else moverA(Math.round(posicion + tomo.lejos));
    } else {
      girarHasta(Math.round(posicion), { dura: 400 });
    }
  };
  escena.addEventListener('pointerup', soltar);
  escena.addEventListener('pointercancel', soltar);
  if (conMouse) {
    librero.addEventListener('pointerenter', () => { encima = true; esperar(); });
    librero.addEventListener('pointerleave', () => { encima = false; miradaMeta = 0; animar(); esperar(); });
  }

  /* ---------- 7. Arranque ----------
     Primero se ven todos de lomo. En cuanto cargan, el primero sale y enseña su portada */
  function abrirPrimero() {
    if (!listo || !aLaVista || abre || abreDesde) return;
    if (quieto) {
      abre = 1;
      acomodar();
    } else {
      abreDesde = performance.now();
      animar();
    }
  }

  ensenarFicha(0);
  pausar(pausado);
  medir();
  new ResizeObserver(medir).observe(mueble);

  Promise.all([...$$('.tomo__lomo img', riel), $('img', tomos[0].caras.frente)].map(cargarFoto)).then(() => {
    listo = true;
    librero.classList.add('librero--listo');
    abrirPrimero();
    portadasCerca(0);
  });

  new IntersectionObserver(([entrada]) => {
    aLaVista = entrada.isIntersecting;
    abrirPrimero();
    esperar();
  }, { threshold: 0.4 }).observe(mueble);
  document.addEventListener('visibilitychange', esperar);
})();
