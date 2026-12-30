# Del Clic a la Firma · Ebooks de derecho, web e inteligencia artificial

## Descripción del proyecto

**Ver la tienda:** https://del-clic-a-la-firma.jhony-lopez0507.workers.dev

**Usar la calculadora:** https://del-clic-a-la-firma.jhony-lopez0507.workers.dev/calculadora-de-finiquito

Del Clic a la Firma es una librería en línea de derecho, desarrollo web e inteligencia artificial, hecha en México. Vende ebooks y compendios de leyes en PDF, y contratos en Word listos para llenar. También tiene una calculadora de finiquito gratis.

Su catálogo tiene 32 archivos: diez ebooks, tres compendios de leyes con su guía, y diecinueve contratos, convenios, cartas y avisos. De estos últimos, nueve sirven en todo México y diez traen una versión para la Ciudad de México y otra para el Estado de México. Las cuatro cartas son gratis. El pase anual incluye todos los contratos y compendios, con sus versiones nuevas durante un año, en un solo pago. El cobro y la entrega se hacen en Payhip, con Mercado Pago. Lo que todavía no tiene enlace de Payhip aparece como "Próximamente".

## Qué encontrarás aquí

- Inicio con un librero en 3D de 32 tomos: los lomos van en fila y el libro de enfrente voltea para enseñar su portada. Se mueve solo, con flechas, con el teclado o con el dedo.
- Títulos que suben, portadas que se inclinan y un panel de contratos que avanza a distinta velocidad.
- Calculadora de finiquito y liquidación 2027: diez formas de terminar un trabajo, cada concepto con su operación y su artículo, el impuesto aproximado, las fechas límite para el calendario y una hoja lista para imprimir.
- Categorías, productos destacados y una muestra del contrato de arrendamiento: al cambiar la renta se escriben la cantidad en letra y el depósito, y la firma se dibuja sola.
- Pase anual: sus condiciones en una hoja, el precio de cada archivo contra el del pase, un ejemplo de hoja de cambios y preguntas.
- Tienda con filtros por precio, lugar y tipo de archivo, y cuatro formas de ordenar.
- Buscador que no distingue acentos ni plurales, reconoce otras palabras ("alquiler", "coche", "despido") y pone primero lo que lleva la palabra en el título.
- Página de cada producto, con su índice o sus cláusulas de muestra y otros archivos relacionados. Los libros tienen un botón para leer una muestra gratis. Los contratos enseñan cuatro páginas por dentro, la ley en que se basan y lo que se descarga.
- Botón "Comprar ahora" que lleva al pago seguro con tarjeta en Payhip.
- Botón "Avísame" en lo que todavía no sale: abre un correo ya escrito.
- Favoritos, página del autor, nosotros y avisos legales.

```
├── index.html          Todas las pantallas y las plantillas
├── 404.html            Aviso cuando una dirección no existe
├── calculadora-de-finiquito.html   La calculadora, en su propia página
├── css/styles.css      Estilos (primero celular, luego computadora)
├── css/efectos.css     Estilos del librero, los paneles y el pie
├── css/calculadora.css Estilos de la calculadora y de su versión impresa
├── js/datos.js         Catálogo: aquí se agregan o cambian productos
├── js/utilidades.js    Pesos, cantidad en letra y validaciones
├── js/app.js           Estado, pantallas, acciones y eventos
├── js/efectos.js       Librero giratorio y movimiento
├── js/finiquito.js     Las cuentas: salarios mínimos, UMA, impuesto y fórmulas
├── js/calculadora.js   Lo que se ve en la calculadora
├── images/             Fotos y portadas
├── images/dentro/      Páginas de muestra de cada contrato
├── images/librero/     Portadas y lomos para el librero
├── screenshots/        Capturas para este documento
├── wrangler.jsonc      Configuración de Cloudflare
├── .assetsignore       Lo que Cloudflare no publica
├── sitemap.xml         Las páginas que Google debe conocer
├── robots.txt          Permiso para los buscadores
└── _headers            Encabezados de seguridad
```

**Capturas**

![Inicio en computadora](screenshots/inicio.png)

![Tienda](screenshots/tienda.png)

![Pase anual](screenshots/pase.png)

![Calculadora de finiquito](screenshots/calculadora.png)

![Inicio en celular](screenshots/celular.png)

## Características técnicas

- HTML semántico, con etiquetas `<template>` para las piezas que se repiten.
- CSS con variables, Grid, Flexbox y media queries. Nombres de clase estilo BEM.
- La hoja de muestra usa `@container`: cambia según el espacio que tiene, no según la pantalla, y sus cuatro esquineros salen de una sola imagen con `border-image`.
- JavaScript sin librerías ni compilación.
- Librero en 3D hecho con `perspective` y `rotateY` de CSS. JavaScript calcula el lugar y el giro de cada tomo, y acomoda sus tres caras por separado para que también se vea completo en Safari.
- Las portadas del librero se cargan conforme se acercan, para no gastar datos de más.
- Las animaciones usan `transform` y `opacity`, y se detienen cuando no se ven. Si el equipo pide "menos movimiento", la página se queda quieta.
- Navegación por la dirección (`#tienda`, `#producto-claude`), así funciona el botón "Atrás".
- Los favoritos se guardan con `localStorage`. Si el navegador lo bloquea, la tienda sigue funcionando.
- Accesibilidad: etiquetas en los campos, manejo del foco y enlace para saltar al contenido.
- Las cuentas de la calculadora están separadas de la pantalla (`finiquito.js` no toca el HTML), así se pueden probar solas.
- Lo que se escribe en la calculadora no sale del dispositivo: no hay servidor ni formularios.
- El texto que escribe el visitante se muestra con `textContent`, no con `innerHTML`.
- El carrito, el pago y la biblioteca de prueba siguen en el código, ocultos con `CARRITO_ACTIVO` en `js/datos.js`.

## Cómo se hizo

Primero se diseñaron las pantallas y después se programaron en HTML, CSS y JavaScript, sin plantillas de terceros. El diseño y el código se desarrollaron con apoyo de Claude (inteligencia artificial). La estructura está separada en datos, utilidades y lógica para que sea fácil de mantener.

## Instalación y uso

1. Descarga y descomprime el proyecto. Conserva las carpetas como están.
2. Abre `index.html` en tu navegador. No hay nada que instalar.
3. Para editar, usa Visual Studio Code. La extensión Live Server recarga la página al guardar.

**Poner un producto a la venta**

1. Crea el producto en Payhip y copia su enlace.
2. En `js/datos.js`, busca el producto y borra la línea `enPreparacion: true,`.
3. En su lugar escribe `enlacePago: 'https://payhip.com/b/XXXXX',` con tu enlace.
4. En `busca` pon otras palabras con que la gente lo puede buscar, y en `relacionados`, los `id` de cinco productos parecidos.

**Poner a la venta el pase anual:** crea el pase en Payhip como "Bundle", con un solo pago. Copia su enlace y pégalo en `js/datos.js`, en `PASE`, entre las comillas de `enlacePago`. Ahí mismo está su precio, que debe ser igual al de Payhip. Lo que incluye y la suma por separado se calculan solos.

**Regalar un producto:** en `js/datos.js` escribe `precio: 0,`. Sale como "Gratis" y su botón dice "Descargar gratis". En Payhip, el precio también va en 0.

**Actualizar la calculadora:** cada enero cambian los salarios mínimos y cada febrero la UMA. Todos los valores están al principio de `js/finiquito.js`: agrega un renglón a `SALARIO_MINIMO` o a `UMA`, y en enero mueve `SALIDA_MAXIMA` al año nuevo. Los renglones anteriores se quedan, para poder calcular salidas de antes.

**Cambiar una portada:** guárdala en `images/portadas/` con el mismo nombre que el `id` del producto, en formato `.webp`. Para el librero hacen falta dos imágenes más en `images/librero/`: la portada (`id.webp`) y el lomo (`id-lomo.webp`). Los contratos llevan una más, con sus páginas por dentro, en `images/dentro/`. Para que un producto nuevo salga en el librero, agrega su `id` en `ORDEN` y, si es un libro, sus medidas en `TOMOS`, en `js/efectos.js`.

**Publicar cambios en CSS o JavaScript:** en `index.html` y en `calculadora-de-finiquito.html`, cambia el número que va después de `?v=` en las líneas que cargan esos archivos. Así el navegador de quien ya visitó la tienda baja la versión nueva y no mezcla archivos viejos.

**Quitar el movimiento:** borra en `index.html` la línea de `js/efectos.js`. La tienda funciona igual.

**Importante:** los archivos que se venden (PDF, Word, Excel y ZIP) nunca van en este repositorio, porque es público y cualquiera podría descargarlos sin pagar. Payhip los entrega después del pago.

**Publicar:** la tienda se publica con Cloudflare Workers, conectado a este repositorio. Cada `git push` actualiza la página. En `wrangler.jsonc` está el nombre del proyecto y en `.assetsignore`, lo que no se publica. GitHub Pages no sirve para la tienda, porque sus reglas no permiten el comercio electrónico.

## Tecnologías principales

HTML5 · CSS3 · JavaScript (ES2020) · Google Fonts (Besley, Nunito Sans y Courier Prime) · Payhip y Mercado Pago para el cobro · Cloudflare Workers para la publicación · Cloudflare Web Analytics para contar las visitas

## Por qué es diferente

Junta dos oficios que casi nunca vienen juntos: el derecho y el desarrollo web. No solo enlista archivos: deja ver por dentro cada libro antes de comprarlo, escribe la cantidad en letra mientras cambias la renta y dice en qué ley se basa cada documento. La calculadora no da solo un total: enseña cada operación para que cualquiera la pueda revisar.
