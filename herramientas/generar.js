/* =========================================================
   Arma las páginas de la tienda a partir de js/datos.js.

       node herramientas/generar.js

   Cloudflare lo corre solo en cada "git push" (está en
   wrangler.jsonc), así que basta con cambiar js/datos.js y subir.

   Qué hace:
   1. Crea la página de cada producto y de cada sección:
      contratos/, compendios/ y ebooks/. Esas no se editan a mano.
   2. En las páginas escritas a mano (inicio, tienda, carrito,
      pase, autor, avisos y calculadora) solo cambia:
      - lo que está entre <!-- zona:x --> y <!-- /zona:x -->
      - el texto de data-precio y data-pase
      - la dirección de data-enlace, data-whats y data-pagar
      - la dirección del sitio (SITIO)
   3. Actualiza sitemap.xml y robots.txt.
   ========================================================= */

'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const CARPETA = path.join(__dirname, '..');
const leer = (archivo) => fs.readFileSync(path.join(CARPETA, archivo), 'utf8');
const existe = (archivo) => fs.existsSync(path.join(CARPETA, archivo));
const pieza = (nombre) => leer(`herramientas/piezas/${nombre}.html`);

// Solo escribe si algo cambió
function escribir(archivo, texto) {
  const destino = path.join(CARPETA, archivo);
  if (fs.existsSync(destino) && fs.readFileSync(destino, 'utf8') === texto) return;
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, texto);
}

/* ---------- Datos ---------- */
const caja = {};
vm.runInNewContext(`${leer('js/datos.js')}
this.datos = { SITIO, CEDULA, LIBRERO, CORREO, TELEFONO, WHATSAPP, PASE, DOS_ENTIDADES, SOLO_CDMX, ARCHIVOS_CONTRATO, SECCIONES, GRUPOS, PRODUCTOS };`, caja);
const { SITIO, CEDULA, LIBRERO, CORREO, TELEFONO, WHATSAPP, PASE, DOS_ENTIDADES, SOLO_CDMX, ARCHIVOS_CONTRATO, SECCIONES, GRUPOS, PRODUCTOS } = caja.datos;

const porId = new Map(PRODUCTOS.map((producto) => [producto.id, producto]));
const enOrden = Object.keys(SECCIONES).flatMap((seccion) => GRUPOS[seccion].flatMap(([, ids]) => ids)).map((id) => porId.get(id));

// Con esta clave el navegador sabe cuándo cambió un archivo y baja el nuevo
const VERSION = [...['css/styles.css', 'css/calculadora.css', 'js/comun.js', 'js/inicio.js', 'js/tienda.js', 'js/carrito.js', 'js/ficha.js', 'js/finiquito.js', 'js/calculadora.js', 'js/utilidades.js']
  .filter(existe).map(leer).join('')].reduce((suma, letra) => (suma * 31 + letra.charCodeAt(0)) >>> 0, 7).toString(36);

/* ---------- Ayudas ---------- */
const limpio = (texto) => String(texto).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const enJson = (datos) => JSON.stringify(datos).replace(/</g, '\\u003c');
const peso = (numero) => `$${numero.toLocaleString('es-MX')}`;
const esGratis = (producto) => producto.precio === 0;
const seVende = (producto) => Boolean(producto.enlacePago) && !producto.enPreparacion;
const precioDe = (producto) => (producto.enPreparacion ? 'Próximamente' : esGratis(producto) ? 'Gratis' : peso(producto.precio));
const nombreDe = (producto) => producto.nombre || producto.titulo;
const codigoDe = (enlace) => enlace.split('/').pop();
const rutaDe = (producto) => `${producto.seccion}/${producto.pagina}/`;
const suma = (productos) => productos.reduce((total, producto) => total + producto.precio, 0);
const cuantos = (numero, uno, varios) => `${numero} ${numero === 1 ? uno : varios}`;

// Va directo al pago, sin pasar otra vez por la página del producto en Payhip
const pagoDe = (enlace) => `https://payhip.com/buy?link=${codigoDe(enlace)}`;

// El pase trae los contratos y los compendios a la venta
const enPase = PRODUCTOS.filter((producto) => producto.seccion !== 'ebooks' && seVende(producto));
const contratosDelPase = enPase.filter((producto) => producto.seccion === 'contratos');
const compendiosDelPase = enPase.filter((producto) => producto.seccion === 'compendios');
const sueltos = suma(enPase);
const TEXTOS_PASE = {
  precio: peso(PASE.precio),
  suma: peso(sueltos),
  ahorro: peso(sueltos - PASE.precio),
  contratos: String(contratosDelPase.length),
  compendios: String(compendiosDelPase.length),
};

// "Contrato, CDMX y Edomex", "Ebook en PDF"
const LUGAR_CORTO = { [DOS_ENTIDADES]: 'CDMX y Edomex', [SOLO_CDMX]: 'solo CDMX' };
const tipoDe = (producto) => (producto.aplica
  ? `${producto.tipo}, ${LUGAR_CORTO[producto.aplica] || 'todo México'}`
  : `${producto.tipo} en ${producto.formato}`);

const enlaceWhats = (mensaje) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

/* ---------- Piezas que se repiten ---------- */
const ICONO_WHATS = '<svg class="icono" aria-hidden="true"><use href="#i-whats"/></svg>';

function encabezado(raiz, actual) {
  return poner(pieza('encabezado'), raiz)
    .replace(new RegExp(`(<a class="menu__enlace" href="${raiz}${actual}")`), '$1 aria-current="page"');
}

function poner(texto, raiz) {
  return texto
    .replace(/\{\{inicio\}\}/g, raiz || './')
    .replace(/\{\{raiz\}\}/g, raiz)
    .replace(/\{\{version\}\}/g, VERSION)
    .replace(/\{\{correo\}\}/g, CORREO)
    .replace(/\{\{telefono\}\}/g, TELEFONO)
    .replace(/\{\{cedula\}\}/g, CEDULA ? `, cédula profesional ${CEDULA}` : '')
    .replace(/\{\{whatsapp-tel\}\}/g, `52${TELEFONO.replace(/\D/g, '')}`)
    .replace(/\{\{enlace-whats\}\}/g, WHATSAPP ? `<a href="${enlaceWhats('Hola, vi la tienda Del Clic a la Firma y tengo una duda.')}">WhatsApp</a>\n        ` : '');
}

// Cuenta las visitas de cada página
const VISITAS = '<!-- Cloudflare Web Analytics --><script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token": "54f48605f6f748f58bffc34a0dd0687d"}\'></script><!-- End Cloudflare Web Analytics -->';

const botonAgregar = (producto) => `<button class="agregar" type="button" data-agregar="${producto.id}" aria-pressed="false" aria-label="Agregar al carrito: ${limpio(producto.titulo)}"><svg class="icono" aria-hidden="true"><use href="#i-mas"/></svg></button>`;

// En las tarjetas la portada se ve chica: si hay una versión ligera, se usa esa
function portadaChica(producto, raiz) {
  const ligera = `images/portadas/chicas/${producto.id}.webp`;
  const varias = existe(ligera) ? ` srcset="${raiz}${ligera} 330w, ${raiz}images/portadas/${producto.id}.webp 600w" sizes="165px"` : '';
  return `<img src="${raiz}images/portadas/${producto.id}.webp"${varias} alt="" width="600" height="800" loading="lazy">`;
}

function tarjeta(producto, raiz, { nivel = 3, datos = '' } = {}) {
  const enlace = `${raiz}${rutaDe(producto)}`;
  return `<li${datos}><article class="tarjeta">
          <a class="tarjeta__portada" href="${enlace}" tabindex="-1" aria-hidden="true">${portadaChica(producto, raiz)}</a>
          <p class="tarjeta__tipo">${limpio(tipoDe(producto))}</p>
          <h${nivel} class="tarjeta__titulo"><a href="${enlace}">${limpio(producto.titulo)}</a></h${nivel}>
          <p class="tarjeta__pie"><span class="tarjeta__precio">${precioDe(producto)}</span>${seVende(producto) && !esGratis(producto) ? botonAgregar(producto) : ''}</p>
        </article></li>`;
}

const listaTarjetas = (productos, raiz, { clase = 'rejilla', ...opciones } = {}) => `<ul class="${clase}">
        ${productos.map((producto) => tarjeta(producto, raiz, opciones)).join('\n        ')}
      </ul>`;

// La cuenta del pase: todo sale de los precios de verdad
const cuentaPase = () => `<table class="cuenta-pase">
          <thead><tr><th scope="col">Qué trae</th><th scope="col">Por separado</th></tr></thead>
          <tbody>
            <tr><th scope="row">${contratosDelPase.length} contratos y cartas, en Word y PDF</th><td>${peso(suma(contratosDelPase))}</td></tr>
            <tr><th scope="row">${compendiosDelPase.length} compendios de leyes, con su guía</th><td>${peso(suma(compendiosDelPase))}</td></tr>
            <tr><th scope="row">Las versiones nuevas de tu año</th><td>No se venden</td></tr>
            <tr><th scope="row">Permiso para usarlos con tus clientes</th><td>No se vende</td></tr>
          </tbody>
          <tfoot>
            <tr><th scope="row">Comprando uno por uno</th><td>${peso(sueltos)}</td></tr>
            <tr><th scope="row">Con el pase anual</th><td>${peso(PASE.precio)}</td></tr>
          </tfoot>
        </table>`;

// Las fichas del librero de la portada. js/librero.js lee de aquí las medidas de cada tomo
function fichasDelLibrero(raiz) {
  const ebooks = [...LIBRERO, ...GRUPOS.ebooks.flatMap(([, ids]) => ids)]
    .filter((id, i, lista) => lista.indexOf(id) === i)
    .map((id) => porId.get(id));
  return `<ul class="librero__fichas">
${ebooks.map((producto) => {
    const { alto, grueso, color, titulo = producto.titulo, texto = producto.resumen } = producto.tomo || { alto: 21, grueso: 2.1, color: '#14213d' };
    const lomo = `images/estante/${producto.id}-lomo.webp`;
    return `          <li class="ficha-libro" data-tomo="${producto.id}" data-alto="${alto}" data-grueso="${grueso}" data-color="${color}"${existe(lomo) ? ` data-lomo="${raiz}${lomo}"` : ''}>
            <p class="ficha-libro__tipo">Ebook en ${limpio(producto.formato)}</p>
            <p class="ficha-libro__titulo"><a href="${raiz}${rutaDe(producto)}">${limpio(titulo)}</a></p>
            <p class="ficha-libro__texto">${limpio(texto)}</p>
            <div class="ficha-libro__compra">
              <p class="ficha-libro__precio">${precioDe(producto)}</p>
              <a class="boton boton--blanco" href="${raiz}${rutaDe(producto)}">Ver el libro</a>
              ${producto.enlacePago && producto.precio ? botonAgregar(producto) : ''}
            </div>
          </li>`;
  }).join('\n')}
        </ul>`;
}

// Donde cualquiera puede comprobar una cédula, gratis y sin registrarse
const REGISTRO = 'https://cedulaprofesional.sep.gob.mx/';
const TITULO_AUTOR = 'Licenciado en Derecho y desarrollador web';

// La foto con la tarjeta de presentación encima. En la página del autor la foto se carga de inmediato
const tarjetaAutor = (raiz, pagina) => `<div class="retrato">
        <img class="retrato__foto" src="${raiz}images/autor.webp" alt="Jonathan Lopez" width="880" height="1100"${pagina === 'autor/' ? '' : ' loading="lazy"'}>
        <address class="presentacion">
          <p class="presentacion__nombre">Jonathan Lopez</p>
          <p>${TITULO_AUTOR}</p>
          ${CEDULA ? `<p>Cédula profesional ${CEDULA}</p>\n          ` : ''}<ul>
            ${WHATSAPP ? `<li>WhatsApp: <a href="${enlaceWhats('Hola, vi la tienda Del Clic a la Firma y tengo una duda.')}">${TELEFONO}</a></li>` : `<li>Teléfono: <a href="tel:+52${TELEFONO.replace(/\D/g, '')}">${TELEFONO}</a></li>`}
            <li>Correo: <a href="mailto:${CORREO}">${CORREO}</a></li>
            <li>La Paz, Estado de México</li>
          </ul>
        </address>
      </div>`;

// En la página de cada producto, como la foto infantil que piden en los trámites
const autorDelProducto = (raiz) => `<a class="autor-producto" href="${raiz}autor/">
          <img src="${raiz}images/autor-chica.webp" alt="" width="200" height="240" loading="lazy">
          <span><strong>Jonathan Lopez</strong> <span>${TITULO_AUTOR}</span>${CEDULA ? ` <span>Cédula profesional ${CEDULA}</span>` : ''}</span>
        </a>`;

// Lo que lee Google sobre el autor
const datosDelAutor = () => `<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: {
    '@type': 'Person',
    name: 'Jonathan Lopez',
    jobTitle: TITULO_AUTOR,
    url: `${SITIO}/autor/`,
    image: `${SITIO}/images/autor.webp`,
    address: { '@type': 'PostalAddress', addressLocality: 'La Paz', addressRegion: 'Estado de México', addressCountry: 'MX' },
    ...(CEDULA ? { hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'Cédula profesional',
      identifier: CEDULA,
      recognizedBy: { '@type': 'GovernmentOrganization', name: 'Secretaría de Educación Pública' },
    } } : {}),
  },
})}</script>`;

/* ---------- Páginas completas ---------- */
function marco({ titulo, descripcion, ruta, imagen, tipo = 'website', actual = '', datos = [], scripts = [], cuerpo }) {
  const raiz = '../'.repeat(ruta.split('/').length - 1);
  return `<!DOCTYPE html>
<!-- Página armada por herramientas/generar.js con los datos de js/datos.js: no la edites a mano -->
<html lang="es-MX" data-raiz="${raiz}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${limpio(titulo)}</title>
  <meta name="description" content="${limpio(descripcion)}">
  <link rel="canonical" href="${SITIO}/${ruta}">
  <meta property="og:type" content="${tipo}">
  <meta property="og:locale" content="es_MX">
  <meta property="og:site_name" content="Del Clic a la Firma">
  <meta property="og:title" content="${limpio(titulo)}">
  <meta property="og:description" content="${limpio(descripcion)}">
  <meta property="og:url" content="${SITIO}/${ruta}">
  <meta property="og:image" content="${SITIO}/${imagen}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
${poner(pieza('cabeza'), raiz)}${datos.length ? `  <script type="application/ld+json">${enJson({ '@context': 'https://schema.org', '@graph': datos })}</script>\n` : ''}</head>
<body>
${encabezado(raiz, actual)}
  <main id="contenido" tabindex="-1">
${cuerpo(raiz)}
  </main>

${poner(pieza('pie'), raiz)}
${['comun', ...scripts].map((nombre) => `  <script src="${raiz}js/${nombre}.js?v=${VERSION}" defer></script>`).join('\n')}
  ${VISITAS}
</body>
</html>
`;
}

const migas = (pasos) => ({
  '@type': 'BreadcrumbList',
  itemListElement: pasos.map(([name, ruta], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITIO}/${ruta}` })),
});

const imagenPara = (nombre) => (existe(`images/compartir/${nombre}.jpg`) ? `images/compartir/${nombre}.jpg` : 'images/compartir/inicio.jpg');

/* ---------- 1. Página de cada producto ---------- */
const DONDE = {
  'Todo México': 'En todo México',
  [DOS_ENTIDADES]: 'En la Ciudad de México y el Estado de México. Trae una versión para cada uno',
  [SOLO_CDMX]: 'Solo en la Ciudad de México',
};
const UNIDAD = { Ebook: 'capítulos', Compendio: 'leyes' };

const PREGUNTAS_FIJAS = {
  word: ['¿Necesito tener Word?', 'No. Se llena gratis en Word en línea, con una cuenta de Microsoft. En la carpeta vienen los pasos.'],
  abogado: ['¿Sustituye a un abogado?', 'No. Es un modelo para casos comunes. Si ya hay un conflicto o hay mucho dinero de por medio, consulta a un abogado antes de firmar.'],
  recibo: ['¿Cómo lo recibo?', 'En cuanto se aprueba el pago, Payhip te da la descarga y te manda una copia por correo. Es un PDF para leer en celular, tableta o computadora.'],
};

function clausulaDe(producto, raiz) {
  if (producto.id === 'renta' || producto.id === 'web') return poner(pieza(`muestra-${producto.id}`), raiz);
  if (!producto.muestra) return '';
  return `        <div class="mesa">
          <article class="hoja" aria-label="Una cláusula de muestra">
            <header class="hoja__cabeza">
              <h3 class="hoja__titulo">${limpio(producto.titulo)}</h3>
              <p class="hoja__folio">${limpio(producto.aplica)}</p>
            </header>
            <p><strong>${limpio(producto.muestra[0])}</strong> ${limpio(producto.muestra[1])}</p>
            <p class="hoja__aviso">Así está escrito. El resto viene en tu archivo.</p>
          </article>
        </div>
`;
}

function paginaProducto(producto) {
  const esContrato = producto.seccion === 'contratos';
  const seccion = SECCIONES[producto.seccion];
  const nombre = nombreDe(producto);
  const ruta = rutaDe(producto);
  const gratis = esGratis(producto);
  const venta = seVende(producto);
  const pago = venta ? pagoDe(producto.enlacePago) : '';
  const muestraGratis = venta && !esContrato ? producto.enlacePago.replace('/b/', '/preview/') : '';
  const duda = `Hola, tengo una duda sobre "${nombre}".${producto.aplica === DOS_ENTIDADES ? ' Mi estado es: ' : ''}`;
  const juntos = (producto.juntos || []).map((id) => porId.get(id)).filter((otro) => venta && !gratis && seVende(otro) && !esGratis(otro));
  const parecidos = [...new Set([...(producto.relacionados || []).map((id) => porId.get(id)), ...enOrden.filter((otro) => otro.seccion === producto.seccion)])]
    .filter((otro) => otro && otro !== producto && !juntos.includes(otro)).slice(0, 4);

  const renglones = [
    ['Dónde sirve', limpio(DONDE[producto.aplica] || '')],
    ['Qué recibes', limpio(producto.contiene || (UNIDAD[producto.tipo] ? cuantos(producto.partes.length, '', UNIDAD[producto.tipo]) : ''))],
    ['Formato', limpio(`${producto.formato}${producto.paginas ? `, ${producto.paginas} páginas` : ''}`)],
    ['Base legal', limpio(producto.ley || '')],
    ['Edición', limpio(producto.enPreparacion ? '' : producto.edicion || '')],
  ].filter(([, valor]) => valor);

  const preguntas = [
    ...(producto.preguntas || []),
    ...(esContrato ? [...(producto.formato.includes('Word') ? [PREGUNTAS_FIJAS.word] : []), PREGUNTAS_FIJAS.abogado] : [PREGUNTAS_FIJAS.recibo]),
  ];

  const interior = (raiz) => (existe(`images/dentro/${producto.id}.webp`)
    ? `<img class="dentro__paginas" src="${raiz}images/dentro/${producto.id}.webp" alt="Cuatro páginas de ${limpio(producto.titulo)}${esContrato ? ', llenas con datos inventados' : ', de muestra'}" width="1200" height="1600" loading="lazy">`
    : '');

  // Un contrato enseña una cláusula, sus páginas, lo que se descarga, lo que dice y la ley
  const detalleContrato = (raiz) => {
    const parte = (titulo, contenido) => `          <h2 class="titulo-2">${titulo}</h2>
${contenido.trimEnd()}
`;
    const descargas = parte('Lo que descargas', listaClausulas(producto.archivos || ARCHIVOS_CONTRATO));
    const laLey = parte('La ley en la que se apoya', listaClausulas(producto.articulos || []));
    const dudas = parte('Preguntas', listaPreguntas(preguntas));

    // Las muestras de renta y de página web son más grandes. Aquí se reparte
    // lo demás para que las dos columnas midan casi lo mismo
    const [bajoLaMuestra, junto, alFinal] = {
      renta: [descargas + laLey, dudas, ''],
      web: ['', laLey + descargas, dudas],
    }[producto.id] || [descargas, laLey + dudas, ''];

    return `
      <section class="ficha dentro${producto.id === 'renta' ? ' dentro--ancha' : ''}">
        <div class="dentro__muestra">
${parte('Míralo por dentro', clausulaDe(producto, raiz))}        </div>
        ${interior(raiz)}
${bajoLaMuestra ? `        <div class="dentro__lista">
${bajoLaMuestra}        </div>
` : ''}      </section>

      <section class="ficha ficha__rejilla">
        <div>
${parte(producto.partes[0][0].includes('.') ? 'Lo que dice el contrato' : 'Lo que trae', listaClausulas(producto.partes))}        </div>
        <div>
${junto}        </div>
      </section>
${alFinal ? `
      <section class="ficha">
${alFinal}      </section>
` : ''}`;
  };

  // Un libro enseña sus páginas y, al lado, su índice
  const detalleLibro = (raiz) => `
      <section class="ficha ficha__rejilla">
        <div>
          <h2 class="titulo-2">Míralo por dentro</h2>
          ${muestraGratis ? `<p>Son páginas de verdad, con marca de agua. La muestra trae más y se abre sin pedirte nada.</p>
          <p class="botones ficha__muestra"><a class="boton boton--borde" href="${muestraGratis}">Leer una muestra gratis</a></p>
          ` : ''}${interior(raiz)}
        </div>
        <div>
          <h2 class="titulo-2">${producto.guia ? 'La guía, capítulo por capítulo' : 'Qué vas a leer'}</h2>
          <ol class="capitulos">
${(producto.guia || producto.partes.map(([, largo]) => largo)).map((texto) => `            <li>${limpio(texto)}</li>`).join('\n')}
          </ol>
          ${producto.guia ? `<h2 class="titulo-2">Las leyes que incluye</h2>
${listaClausulas(producto.partes)}` : `<h2 class="titulo-2">Preguntas</h2>
${listaPreguntas(preguntas)}`}
        </div>
      </section>
${producto.guia ? `
      <section class="ficha">
        <h2 class="titulo-2">Preguntas sobre este compendio</h2>
${listaPreguntas(preguntas)}
      </section>
` : ''}`;

  const cuerpo = (raiz) => `    <div class="contenedor">
      <nav class="miga" aria-label="Estás en"><a href="${raiz}">Inicio</a><a href="${raiz}${producto.seccion}/">${limpio(seccion.titulo)}</a><span aria-current="page">${limpio(producto.titulo)}</span></nav>

      <div class="producto">
        <div class="producto__portada"><img src="${raiz}images/portadas/${producto.id}.webp" alt="Portada de ${limpio(producto.titulo)}" width="600" height="800" fetchpriority="high"></div>
        <div class="producto__info">
          <h1 class="titulo-1">${limpio(nombre)}</h1>
          ${producto.subtitulo ? `<p class="producto__subtitulo">${limpio(producto.subtitulo)}</p>\n          ` : ''}<p class="producto__precio">${precioDe(producto)}</p>
          <div class="producto__compra" id="compra">
            ${venta
    ? gratis
      ? `<a class="boton" href="${pago}"><svg class="icono" aria-hidden="true"><use href="#i-baja"/></svg>Descargar gratis</a>`
      : `<a class="boton" href="${pago}">Comprar ahora</a>
            <button class="boton boton--borde" type="button" data-agregar="${producto.id}" data-icono="#i-carrito" aria-pressed="false"><svg class="icono" aria-hidden="true"><use href="#i-carrito"/></svg><span data-letrero="Agregar al carrito">Agregar al carrito</span></button>`
    : `<a class="boton" href="mailto:${CORREO}?subject=${encodeURIComponent(`Avísame cuando salga: ${nombre}`)}">Avísame cuando salga</a>`}
          </div>
          <p class="letra-chica">${gratis
    ? 'Es gratis. Payhip te pide solo tu correo para entregarte el archivo.'
    : `Pagas en Payhip con Mercado Pago y descargas en cuanto se aprueba. <a href="${raiz}avisos/#reembolsos">Factura y reembolsos</a>.`}</p>
          <p class="producto__descripcion">${limpio(producto.descripcion)}</p>
          <dl class="producto__datos">
${renglones.map(([rotulo, valor]) => `            <div><dt>${rotulo}</dt><dd>${valor}</dd></div>`).join('\n')}
          </dl>
          <p class="producto__dudas">${WHATSAPP ? `<a class="boton-whats" href="${enlaceWhats(duda)}">${ICONO_WHATS}Preguntar por WhatsApp</a>` : ''}${muestraGratis ? `<a class="boton-texto" href="${muestraGratis}">Leer una muestra gratis</a>` : ''}</p>
          ${enPase.includes(producto) && !gratis ? `<p class="nota con-pase">También viene en el <a class="enlace-fuerte" href="${raiz}pase-anual/">pase anual</a>: ${contratosDelPase.length} contratos y cartas y ${compendiosDelPase.length} compendios por ${peso(PASE.precio)}.</p>` : ''}${producto.calculadora ? `
          <p class="nota con-pase">¿Quieres saber cuánto te toca? Haz la cuenta en la <a class="enlace-fuerte" href="${raiz}calculadora-de-finiquito">calculadora de finiquito 2027</a>, gratis.</p>` : ''}
        </div>
        ${autorDelProducto(raiz)}
      </div>
${esContrato ? detalleContrato(raiz) : detalleLibro(raiz)}${juntos.length ? `
      <section class="ficha">
        <h2 class="titulo-2">Van bien juntos</h2>
        <div class="juntos">
          <ul class="juntos__lista">
${[producto, ...juntos].map((otro) => `            <li>${portadaChica(otro, raiz)}<span><strong>${otro === producto ? limpio(otro.titulo) : `<a href="${raiz}${rutaDe(otro)}">${limpio(otro.titulo)}</a>`}</strong>${precioDe(otro)}</span></li>`).join('\n')}
          </ul>
          <button class="boton boton--borde" type="button" data-agregar="${[producto, ...juntos].map((otro) => otro.id).join(' ')}" aria-pressed="false"><span data-letrero="Agregar los ${juntos.length === 1 ? 'dos' : 'tres'} por ${peso(suma([producto, ...juntos]))}">Agregar los ${juntos.length === 1 ? 'dos' : 'tres'} por ${peso(suma([producto, ...juntos]))}</span></button>
        </div>
      </section>
` : ''}
      <section class="ficha">
        <h2 class="titulo-2">También te puede servir</h2>
        ${listaTarjetas(parecidos, raiz)}
      </section>
    </div>
${venta ? `
    <div class="barra-compra" id="barra-compra">
      <strong>${precioDe(producto)}</strong>
      <a class="boton" href="${pago}">${gratis ? 'Descargar gratis' : 'Comprar ahora'}</a>
    </div>
` : ''}`;

  const precioEnGoogle = gratis || !venta ? '' : ` ${peso(producto.precio)}.`;
  const descripcion = producto.resumen.length + precioEnGoogle.length <= 160 ? `${producto.resumen}${precioEnGoogle}` : producto.resumen;

  escribir(`${ruta}index.html`, marco({
    titulo: producto.seo,
    descripcion,
    ruta,
    tipo: 'product',
    imagen: imagenPara(producto.id),
    actual: `${producto.seccion}/`,
    scripts: [...(producto.id === 'renta' ? ['utilidades'] : []), 'ficha'],
    datos: [
      {
        '@type': 'Product',
        name: nombre,
        description: producto.descripcion,
        image: [`${SITIO}/${imagenPara(producto.id)}`],
        sku: producto.id,
        category: seccion.titulo,
        brand: { '@type': 'Brand', name: 'Del Clic a la Firma' },
        ...(venta ? { offers: { '@type': 'Offer', price: producto.precio, priceCurrency: 'MXN', availability: 'https://schema.org/InStock', url: `${SITIO}/${ruta}`, seller: { '@type': 'Person', name: 'Jonathan Lopez' } } } : {}),
      },
      migas([['Inicio', ''], [seccion.titulo, `${producto.seccion}/`], [producto.titulo, ruta]]),
    ],
    cuerpo,
  }));
}

const listaClausulas = (renglones) => `          <ul class="clausulas">
${renglones.map(([corto, largo]) => `            <li><strong>${limpio(corto)}</strong> ${limpio(largo)}</li>`).join('\n')}
          </ul>`;

function listaPreguntas(preguntas) {
  return `          <div class="preguntas">
${preguntas.map(([pregunta, respuesta], i) => `            <details class="preguntas__item"${i === 0 ? ' open' : ''}><summary>${limpio(pregunta)}</summary><p>${limpio(respuesta)}</p></details>`).join('\n')}
          </div>`;
}

/* ---------- 2. Página de cada sección ---------- */
const enlaceDeGrupo = (titulo) => titulo.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');

function paginaSeccion(clave) {
  const seccion = SECCIONES[clave];
  const productos = GRUPOS[clave].flatMap(([, ids]) => ids).map((id) => porId.get(id));
  const cuerpo = (raiz) => `    <div class="contenedor">
      <nav class="miga" aria-label="Estás en"><a href="${raiz}">Inicio</a><span aria-current="page">${limpio(seccion.titulo)}</span></nav>
      <header class="cabecera">
        <h1 class="titulo-1">${limpio(seccion.encabezado)}</h1>
        <p class="entrada">${limpio(seccion.intro)}</p>
      </header>
${GRUPOS[clave].map(([titulo, ids]) => (titulo ? `
      <section class="grupo-tienda" id="${enlaceDeGrupo(titulo)}">
        <h2 class="titulo-2">${limpio(titulo)}</h2>
        ${listaTarjetas(ids.map((id) => porId.get(id)), raiz)}
      </section>` : `
      <div class="grupo-tienda">
        ${listaTarjetas(ids.map((id) => porId.get(id)), raiz, { nivel: 2 })}
      </div>`)).join('\n')}
${clave !== 'ebooks' ? `
      <p class="nota" style="margin-top:44px">¿Vas a necesitar varios? El <a class="enlace-fuerte" href="${raiz}pase-anual/">pase anual</a> trae los ${contratosDelPase.length} contratos y cartas y los ${compendiosDelPase.length} compendios por ${peso(PASE.precio)}. Uno por uno cuestan ${peso(sueltos)}.</p>` : ''}
      <div style="height:var(--espacio)"></div>
    </div>`;

  escribir(`${clave}/index.html`, marco({
    titulo: seccion.seo,
    descripcion: seccion.resumen,
    ruta: `${clave}/`,
    imagen: imagenPara(clave),
    actual: `${clave}/`,
    datos: [
      migas([['Inicio', ''], [seccion.titulo, `${clave}/`]]),
      { '@type': 'ItemList', itemListElement: productos.map((producto, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITIO}/${rutaDe(producto)}`, name: nombreDe(producto) })) },
    ],
    cuerpo,
  }));
}

/* ---------- 3. Páginas escritas a mano ---------- */
const sinAcentos = (texto) => texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const SIN_PESO = new Set('a al como con cual cuando de del el en es la las lo los mas mi no o para por que se si sin su sus tu un una y ya'.split(' '));
const palabrasDe = (producto) => [...new Set(sinAcentos([
  nombreDe(producto), producto.titulo, producto.tipo, producto.subtitulo, producto.descripcion, producto.contiene, producto.ley, producto.busca, ...producto.partes.flat(), ...(producto.guia || []),
].filter(Boolean).join(' ')).split(/[^a-z0-9]+/).filter((palabra) => palabra.length > 1 && !SIN_PESO.has(palabra)))].join(' ');

const LUGAR = { 'Todo México': 'mexico', [DOS_ENTIDADES]: 'dos', [SOLO_CDMX]: 'cdmx' };

function rutasViejas() {
  const rutas = { tienda: 'tienda/', pase: 'pase-anual/', suscripcion: 'pase-anual/', nosotros: 'autor/', autor: 'autor/', favoritos: 'carrito/', carrito: 'carrito/', legal: 'avisos/', producto: 'tienda/', categoria: 'tienda/' };
  ['privacidad', 'terminos', 'reembolsos'].forEach((parte) => { rutas[`legal-${parte}`] = `avisos/#${parte}`; });
  Object.keys(SECCIONES).forEach((clave) => { rutas[`categoria-${clave}`] = `${clave}/`; });
  ['ia', 'desarrollo', 'iacodigo'].forEach((clave) => { rutas[`categoria-${clave}`] = 'ebooks/#ia-y-codigo'; });
  PRODUCTOS.forEach((producto) => { rutas[`producto-${producto.id}`] = rutaDe(producto); });
  ['renta', 'laboral', 'cartas', 'prestamo', 'auto', 'web'].forEach((id) => { rutas[`caso-${id}`] = [rutaDe(porId.get(id)), precioDe(porId.get(id))]; });
  return `<script type="application/json" id="rutas">${enJson(rutas)}</script>`;
}

const catalogoParaCarrito = () => `<script type="application/json" id="catalogo">${enJson({
  pase: { precio: PASE.precio, contratos: contratosDelPase.length, compendios: compendiosDelPase.length },
  productos: Object.fromEntries(PRODUCTOS.filter((producto) => seVende(producto) && !esGratis(producto)).map((producto) => [producto.id, {
    titulo: producto.titulo, tipo: tipoDe(producto), precio: producto.precio, codigo: codigoDe(producto.enlacePago), ruta: rutaDe(producto), pase: enPase.includes(producto),
  }])),
})}</script>`;

const ZONAS = {
  visitas: () => VISITAS,
  cabeza: (raiz) => poner(pieza('cabeza'), raiz).trim(),
  encabezado: (raiz, actual) => encabezado(raiz, actual).trim(),
  pie: (raiz) => poner(pieza('pie'), raiz).trim(),
  librero: fichasDelLibrero,
  libros: (raiz) => listaTarjetas(GRUPOS.ebooks[1][1].map((id) => porId.get(id)), raiz, { clase: 'aparador' }),
  'cuenta-pase': cuentaPase,
  tarjeta: tarjetaAutor,
  'autor-datos': datosDelAutor,
  cedula: () => (CEDULA ? `<p class="cedula">Mi cédula profesional es la <strong>${CEDULA}</strong>. La puedes comprobar gratis en el <a href="${REGISTRO}">Registro Nacional de Profesionistas</a> de la SEP.</p>` : ''),
  'garantia-autor': (raiz) => (CEDULA
    ? `<li><svg class="icono" aria-hidden="true"><use href="#i-firma"/></svg><span><strong>Autor con cédula</strong> <a href="${raiz}autor/">Licenciado en Derecho, ${CEDULA}</a></span></li>`
    : '<li><svg class="icono" aria-hidden="true"><use href="#i-ley"/></svg><span><strong>La ley, a la vista</strong> Cada contrato cita su artículo.</span></li>'),
  rutas: rutasViejas,
  catalogo: catalogoParaCarrito,
  tienda: (raiz) => `<ul class="rejilla" id="lista">
        ${enOrden.map((producto, i) => tarjeta(producto, raiz, { nivel: 2, datos: ` data-orden="${i}" data-seccion="${producto.seccion}${GRUPOS.ebooks[1][1].includes(producto.id) ? ' iacodigo' : ''}" data-lugar="${LUGAR[producto.aplica] || ''}" data-precio-num="${producto.precio}" data-palabras="${palabrasDe(producto)}"` })).join('\n        ')}
      </ul>`,
  'lista-pase': (raiz) => {
    const grupo = (titulo, productos) => `<div>
          <h3>${titulo}</h3>
          <ul>
${productos.map((producto) => `            <li><a href="${raiz}${rutaDe(producto)}">${limpio(producto.titulo)}</a><span>${precioDe(producto)}</span></li>`).join('\n')}
          </ul>
        </div>`;
    return `<div class="columnas-pase">
        ${grupo('Sirven en todo México', contratosDelPase.filter((p) => p.aplica !== DOS_ENTIDADES))}
        ${grupo('Versión para CDMX y Edomex', contratosDelPase.filter((p) => p.aplica === DOS_ENTIDADES))}
        ${grupo('Compendios de leyes', compendiosDelPase)}
      </div>`;
  },
};

function actualizarPagina(archivo, actual = '') {
  if (!existe(archivo)) return;
  const raiz = archivo === '404.html' ? '/' : '../'.repeat(archivo.split('/').length - 1);
  let html = leer(archivo);
  html = html.replace(/<html lang="es-MX"[^>]*>/, `<html lang="es-MX" data-raiz="${raiz}">`);
  html = html.replace(/(<!-- zona:([\w-]+) -->)[\s\S]*?(<!-- \/zona:\2 -->)/g, (todo, inicio, nombre, fin) => {
    if (!ZONAS[nombre]) throw new Error(`En ${archivo} hay una zona que no existe: ${nombre}`);
    return `${inicio}\n  ${ZONAS[nombre](raiz, actual)}\n  ${fin}`;
  });
  // Si cambia SITIO (por un dominio propio), cambia también en estas páginas
  const [, sitioAnterior] = html.match(/<link rel="canonical" href="https:\/\/([^/"]+)/) || [];
  if (sitioAnterior) html = html.split(sitioAnterior).join(SITIO.replace('https://', ''));

  const conocido = (id) => {
    if (!porId.has(id)) throw new Error(`En ${archivo} se menciona un producto que no está en js/datos.js: ${id}`);
    return porId.get(id);
  };
  html = html.replace(/(<(\w+)[^>]*\sdata-precio="(\w+)"[^>]*>)[^<]*(<\/\2>)/g, (todo, abre, etiqueta, id, cierra) => abre + precioDe(conocido(id)) + cierra);
  html = html.replace(/(<(\w+)[^>]*\sdata-pase="(\w+)"[^>]*>)[^<]*(<\/\2>)/g, (todo, abre, etiqueta, clave, cierra) => abre + TEXTOS_PASE[clave] + cierra);
  html = html.replace(/(\sdata-enlace="(\w+)" href=")[^"]*(")/g, (todo, abre, id, cierra) => abre + raiz + rutaDe(conocido(id)) + cierra);
  html = html.replace(/(\sdata-whats="([^"]*)" href=")[^"]*(")/g, (todo, abre, mensaje, cierra) => abre + enlaceWhats(mensaje.replace(/&quot;/g, '"')) + cierra);
  html = html.replace(/(\sdata-pagar="pase" href=")[^"]*(")/g, `$1${pagoDe(PASE.enlacePago)}$2`);
  html = html.replace(/((?:src|href)="[^"]*\.(?:js|css))(?:\?v=\w+)?"/g, (todo, inicio) => (inicio.includes('http') ? todo : `${inicio}?v=${VERSION}"`));
  escribir(archivo, html);
}

/* ---------- Todo junto ---------- */
const mal = PRODUCTOS.filter((producto) => !enOrden.includes(producto)).map((producto) => producto.id);
if (mal.length) throw new Error(`Faltan en GRUPOS, en js/datos.js: ${mal.join(', ')}`);

// Se borran las carpetas armadas, para que no queden páginas de productos que ya no existen
Object.keys(SECCIONES).forEach((clave) => {
  const vigentes = new Set(PRODUCTOS.filter((producto) => producto.seccion === clave).map((producto) => producto.pagina));
  const carpeta = path.join(CARPETA, clave);
  if (fs.existsSync(carpeta)) {
    fs.readdirSync(carpeta).filter((nombre) => nombre !== 'index.html' && !vigentes.has(nombre))
      .forEach((nombre) => fs.rmSync(path.join(carpeta, nombre), { recursive: true, force: true }));
  }
  paginaSeccion(clave);
});
PRODUCTOS.forEach(paginaProducto);

[['index.html', ''], ['tienda/index.html', 'tienda/'], ['carrito/index.html', 'carrito/'], ['pase-anual/index.html', 'pase-anual/'], ['autor/index.html', 'autor/'], ['avisos/index.html', 'avisos/'], ['calculadora-de-finiquito.html', 'calculadora-de-finiquito'], ['404.html', 'ninguna']]
  .forEach(([archivo, actual]) => actualizarPagina(archivo, actual || 'ninguna'));

const direcciones = ['', 'tienda/', 'calculadora-de-finiquito', 'pase-anual/', ...Object.keys(SECCIONES).map((clave) => `${clave}/`), ...enOrden.map(rutaDe), 'autor/', 'avisos/'];
escribir('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${direcciones.map((ruta) => `  <url><loc>${SITIO}/${ruta}</loc></url>`).join('\n')}
</urlset>
`);
escribir('robots.txt', `User-agent: *\nAllow: /\nDisallow: /carrito/\n\nSitemap: ${SITIO}/sitemap.xml\n`);

console.log(`Listo: ${PRODUCTOS.length} productos, ${direcciones.length} páginas en el sitemap.`);
