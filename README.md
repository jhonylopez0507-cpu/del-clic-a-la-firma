# Del Clic a la Firma · Contratos, leyes explicadas y ebooks

## Descripción del proyecto

**Ver la tienda:** https://del-clic-a-la-firma.jhony-lopez0507.workers.dev

**Usar la calculadora:** https://del-clic-a-la-firma.jhony-lopez0507.workers.dev/calculadora-de-finiquito

Del Clic a la Firma es una tienda en línea de derecho, desarrollo web e inteligencia artificial, hecha en México. Vende contratos en Word listos para llenar, compendios de leyes y ebooks en PDF. También tiene una calculadora de finiquito gratis.

Su catálogo tiene 32 archivos: diecinueve contratos, convenios, cartas y avisos; tres compendios de leyes con su guía, y diez ebooks. De los contratos, nueve sirven en todo México y diez traen una versión para la Ciudad de México y otra para el Estado de México. Las cuatro cartas son gratis. El pase anual incluye todos los contratos y compendios, con sus versiones nuevas durante un año, en un solo pago. El cobro y la entrega se hacen en Payhip, con Mercado Pago.

## Qué encontrarás aquí

- Una portada con dos vistas: los ebooks en su librero y los contratos en su carpeta. Se cambia con un toque.
- Un librero giratorio con los diez ebooks. Al tocar un libro sale al frente, con su precio y su botón. También se mueve arrastrando y con el teclado.
- Una hoja que se llena y se firma sola según lo que vas a firmar: una renta, un empleo, una renuncia, un préstamo, la venta de un auto o una página web.
- Un índice por situación ("Voy a contratar a alguien", "Se terminó un trabajo") con el precio de cada archivo.
- Una página para cada producto, con su propia dirección, sus páginas por dentro, la ley en que se apoya, sus preguntas y lo que va bien junto. Los libros tienen una muestra gratis.
- Una tienda con buscador y filtros por tipo y por estado. El buscador no distingue acentos ni plurales y reconoce otras palabras, como "coche" o "despido".
- Un carrito que junta varios archivos en un solo pago y avisa cuando conviene más el pase anual.
- El pase anual, con la cuenta de lo que trae contra comprar uno por uno.
- La calculadora de finiquito y liquidación 2027: diez formas de terminar un trabajo, cada concepto con su operación y su artículo, el impuesto aproximado, las fechas límite para el calendario y una hoja lista para imprimir.
- Página del autor, con su foto y su cédula profesional, avisos legales y contacto por WhatsApp y correo.

```
├── index.html          Portada
├── tienda/             Todo el catálogo, con buscador y filtros
├── contratos/          Una página por contrato (se arman solas)
├── compendios/         Una página por compendio (se arman solas)
├── ebooks/             Una página por libro (se arman solas)
├── carrito/            Varios archivos en un solo pago
├── pase-anual/         El pase y lo que incluye
├── calculadora-de-finiquito.html
├── autor/  avisos/     Quién lo hace, privacidad, términos y reembolsos
├── 404.html            Aviso cuando una dirección no existe
├── css/styles.css      Estilos (primero celular, luego computadora)
├── css/calculadora.css Estilos de la calculadora y de su versión impresa
├── js/datos.js         Catálogo: aquí se agregan o cambian productos
├── js/comun.js         Carrito, buscador y avisos de todas las páginas
├── js/inicio.js        Las dos vistas de la portada y la hoja que se firma
├── js/librero.js       El librero giratorio
├── js/tienda.js        Buscador y filtros
├── js/carrito.js       Suma, consejo del pase y enlace de pago
├── js/ficha.js         Barra de compra y muestras de cada producto
├── js/finiquito.js     Las cuentas: salarios mínimos, UMA, impuesto y fórmulas
├── js/calculadora.js   Lo que se ve en la calculadora
├── js/utilidades.js    Pesos y cantidad en letra
├── herramientas/       El programa que arma las páginas y sus piezas
├── fonts/              Tipografías
├── images/             Portadas, páginas por dentro, el librero e imágenes para compartir
├── wrangler.jsonc      Configuración de Cloudflare
├── .assetsignore       Lo que Cloudflare no publica
├── _headers            Seguridad y tiempo que el navegador guarda cada archivo
└── sitemap.xml  robots.txt  Lo que lee Google
```

**Capturas**

![Portada con el librero de los ebooks](screenshots/inicio.jpg)

![Portada con los contratos](screenshots/hoja.jpg)

![Página de un contrato](screenshots/producto.jpg)

![Carrito](screenshots/carrito.jpg)

![Calculadora de finiquito](screenshots/calculadora.jpg)

![Portada, producto y calculadora en celular](screenshots/celular.jpg)

## Características técnicas

- HTML semántico y una dirección por producto, con su título, su descripción, sus datos para Google (`Product`, `BreadcrumbList`) y su propia imagen al compartirla.
- Un programa en Node, sin dependencias, arma 35 páginas con los datos de `js/datos.js`. Cambiar un precio en ese archivo lo cambia en todo el sitio.
- CSS con variables, Grid, Flexbox y consultas de contenedor (`@container` y `cqi`): el título de la portada siempre cabe en dos renglones, y las hojas de muestra se acomodan al espacio que tienen.
- JavaScript sin librerías. Sin JavaScript también se puede ver todo y comprar; solo faltan el librero, el carrito, los filtros y la calculadora.
- El librero gira con transformaciones 3D de CSS y JavaScript propio. El nicho de madera es una imagen 3D hecha para esta página, con la misma perspectiva que los libros. Se detiene con un botón, y no gira solo si el equipo pide "menos movimiento".
- El carrito se guarda en `localStorage` y arma un enlace de pago de Payhip con varios archivos.
- Tipografías propias en `woff2`, con letras de respaldo ajustadas para que la página no brinque al cargar.
- Portadas en dos tamaños con `srcset`, para gastar menos datos en el celular.
- Accesibilidad: contraste, foco visible, etiquetas, enlace para saltar al contenido y respeto a "menos movimiento". Sin avisos en axe.
- En Lighthouse, para celular: 98 a 100 en rendimiento y 100 en accesibilidad y SEO, medido en pruebas locales.
- Las cuentas de la calculadora están separadas de la pantalla (`finiquito.js` no toca el HTML). Lo que se escribe ahí no sale del dispositivo.
- Los enlaces de la versión anterior (`#producto-renta`, `#pase`) llevan solos a su página nueva.

## Cómo se hizo

La página toma el lenguaje de sus propios documentos: la carpeta de piel de las portadas, el amarillo de lo que falta por llenar y la tinta azul de lo ya escrito. Primero se diseñaron las pantallas para celular y después se programaron en HTML, CSS y JavaScript, sin plantillas de terceros. El diseño y el código se desarrollaron con apoyo de Claude (inteligencia artificial).

## Instalación y uso

1. Descarga y descomprime el proyecto. Conserva las carpetas como están.
2. Ábrelo en Visual Studio Code y usa la extensión Live Server para verlo.
3. Si cambias `js/datos.js`, arma las páginas con `node herramientas/generar.js` (pide tener Node). Si no lo tienes, no pasa nada: Cloudflare lo corre solo en cada `git push`.

**Agregar un producto**

1. Crea el producto en Payhip y copia su enlace.
2. En `js/datos.js`, copia un producto parecido y cambia sus datos. `pagina` es el nombre que lleva en la dirección, `seo` el título para Google (hasta 60 letras) y `resumen` la descripción (hasta 155).
3. En `enlacePago` pega el enlace de Payhip, y agrega su `id` en `GRUPOS`, en la sección que le toca.
4. Guarda su portada en `images/portadas/` y sus páginas por dentro en `images/dentro/`, con el `id` como nombre y en formato `.webp`.

5. Si es un ebook, agrégale `tomo`, con sus medidas, el color de su lomo y un texto corto. Sale solo en el librero de la portada. La imagen de su lomo es opcional: va en `images/estante/`, con el nombre `<id>-lomo.webp`.

**Cambiar un precio:** cámbialo en `js/datos.js` y en Payhip. Lo que suma el pase se calcula solo.

**Regalar un producto:** escribe `precio: 0,`. Sale como "Gratis" y su botón dice "Descargar gratis". En Payhip, el precio también va en 0.

**Usar un dominio propio:** cambia `SITIO` en `js/datos.js`. Se actualiza en todas las páginas, en el mapa del sitio y al compartir.

**Quitar WhatsApp:** deja vacío `WHATSAPP` en `js/datos.js`. Se quitan los botones y queda el teléfono.

**Cambiar o quitar la cédula:** está en `CEDULA`, en `js/datos.js`. Si la dejas vacía, se quita de todas las páginas. Tu foto está en `images/autor.webp` y, en chico, en `images/autor-chica.webp`.

**Actualizar la calculadora:** cada enero cambian los salarios mínimos y cada febrero la UMA. Los valores están al principio de `js/finiquito.js`: agrega un renglón a `SALARIO_MINIMO` o a `UMA`, y en enero mueve `SALIDA_MAXIMA` al año nuevo. Los renglones anteriores se quedan, para poder calcular salidas de antes.

**Importante:** los archivos que se venden (PDF, Word, Excel y ZIP) nunca van en este repositorio, porque es público y cualquiera podría descargarlos sin pagar. Payhip los entrega después del pago.

**Publicar:** la tienda se publica con Cloudflare Workers, conectado a este repositorio. Cada `git push` arma las páginas y actualiza la tienda.

## Tecnologías principales

HTML5 · CSS3 · JavaScript · Node.js para armar las páginas · Besley y Source Sans 3 (tipografías libres) · Payhip y Mercado Pago para el cobro · Cloudflare Workers para la publicación · Cloudflare Web Analytics para contar las visitas

## Por qué es diferente

Junta dos oficios que casi nunca vienen juntos: el derecho y el desarrollo web. No solo enlista archivos: enseña cada contrato por dentro, dice en qué ley se apoya y en qué estado sirve, y deja leer los libros antes de comprarlos. La calculadora no da solo un total: enseña cada operación para que cualquiera la pueda revisar.
