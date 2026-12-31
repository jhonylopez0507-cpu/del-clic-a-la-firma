/* =========================================================
   Catálogo de la tienda.

   Para cambiar un precio o un texto, cámbialo aquí. Al subir los
   cambios, Cloudflare vuelve a armar las páginas de cada producto.
   Para verlas antes en tu computadora:
       node herramientas/generar.js

   Para agregar un producto: copia un bloque, cambia sus datos,
   guarda su portada en images/portadas/<id>.webp y ponlo en su
   grupo, en GRUPOS. El "id" va sin espacios, acentos ni guiones.

   Campos que conviene explicar:
   - pagina:     cómo termina su dirección. No la cambies después
                 de publicarla, porque se rompen los enlaces.
   - titulo:     el nombre corto, para las tarjetas.
   - nombre:     el nombre completo, si es distinto.
   - seo:        el título que se ve en Google (60 letras o menos).
   - resumen:    el texto debajo de ese título (155 o menos).
   - enlacePago: su enlace de Payhip.
   - busca:      otras palabras con que la gente lo puede buscar.
   - juntos:     con qué otro archivo conviene llevarlo.
   - tomo:       solo en ebooks, para el librero de la portada: cuánto
                 mide (alto y grueso), el color de su lomo y el texto de
                 su ficha (95 letras o menos). Si el título es muy largo,
                 aquí puede llevar uno más corto.
   - precio: 0   sale como "Gratis" y su botón dice "Descargar gratis".
   - enPreparacion: true   sale como "Próximamente", sin botón de compra.
   ========================================================= */

// Dirección de la página. Cuando compres tu dominio, cámbiala solo aquí.
const SITIO = "https://del-clic-a-la-firma.jhony-lopez0507.workers.dev";

// Tu número de cédula. Vacío (""), se quita de todas las páginas
const CEDULA = "12040015";

const CORREO = "jonathan.lopez05@icloud.com";
const TELEFONO = "56 4385 2908";
const WHATSAPP = "525643852908"; // con el 52 de México. Vacío (""), quita los botones de WhatsApp

// Pase anual: todos los contratos y compendios, con sus versiones nuevas
// durante un año. Su precio debe ser igual al de Payhip.
const PASE = {
  precio: 599,
  enlacePago: "https://payhip.com/b/RFkAB",
};

// El orden de los ebooks en el librero giratorio de la portada. Un ebook nuevo que
// no esté aquí se pone solo al final. Su lomo va en images/estante/<id>-lomo.webp
// (90 por 900); si no lo tiene, se escribe solo con su título y su color.
const LIBRERO = [
  "claude",
  "rentas",
  "primera",
  "abogados",
  "finiquito",
  "pension",
  "ianegocio",
  "conductores",
  "freelance",
  "segunda",
];

// Lugar donde aplican los archivos que cambian según la entidad
const DOS_ENTIDADES = "CDMX y Estado de México";
const SOLO_CDMX = "Ciudad de México";

// Lo que descarga quien compra un contrato
const ARCHIVOS_CONTRATO = [
  [
    "Word.",
    "El documento, con lo que tú llenas marcado en amarillo. Si no tienes Word, se llena gratis en Word en línea.",
  ],
  [
    "PDF para imprimir.",
    "El mismo documento con renglones en blanco, para llenarlo a mano.",
  ],
  ["Ejemplo lleno.", "Con datos inventados, para que veas cómo queda."],
  ["Guía.", "Qué poner en cada campo, qué revisar antes de firmar y la ley."],
];

// Las tres secciones de la tienda
const SECCIONES = {
  contratos: {
    titulo: "Contratos",
    encabezado: "Contratos y cartas en Word, para México",
    intro:
      "Cada uno trae el Word para llenar, un ejemplo lleno, una guía y la ley en que se apoya. Los que se firman en papel también traen un PDF para imprimir.",
    seo: "Contratos en Word para México, con guía y la ley (2027)",
    resumen:
      "Contratos de renta, trabajo, préstamo, compraventa y servicios en Word y PDF, con ejemplo lleno y guía. Para todo México, CDMX y Edomex.",
  },
  compendios: {
    titulo: "Compendios de leyes",
    encabezado: "Leyes explicadas",
    intro:
      "El texto de la ley es público. Aquí lo encuentras junto, con una guía que lo explica, notas, índice por tema y la fecha de su última reforma.",
    seo: "Leyes mexicanas explicadas en PDF: trabajo, civil, digital",
    resumen:
      "Compendios de leyes mexicanas con guía, notas, tablas de plazos y textos para copiar: trabajo y seguro social, negocio digital y civil CDMX.",
  },
  ebooks: {
    titulo: "Ebooks",
    encabezado: "Ebooks de derecho, IA y código",
    intro:
      "Los compras una vez y son tuyos. Todos tienen una muestra gratis para que leas antes de decidir.",
    seo: "Ebooks de derecho, inteligencia artificial y código",
    resumen:
      "Guías en PDF sobre finiquito, pensión, rentas y plataformas, y libros para usar inteligencia artificial y hacer tu página web. En español.",
  },
};

// En qué orden salen dentro de cada sección
const GRUPOS = {
  contratos: [
    ["Casa y local", ["renta", "local", "promesa", "exclusiva"]],
    ["Trabajo y cartas", ["laboral", "hogar", "kit", "cartas"]],
    ["Dinero y autos", ["prestamo", "auto", "rentaauto"]],
    [
      "Negocios y proyectos",
      ["servicios", "obra", "socios", "nda", "web", "cesion", "terminos", "privacidad"],
    ],
  ],
  compendios: [["", ["trabajo", "digital", "civil"]]],
  ebooks: [
    ["Derecho de todos los días", ["finiquito", "pension", "rentas", "conductores"]],
    [
      "IA y código",
      ["claude", "abogados", "ianegocio", "primera", "segunda", "freelance"],
    ],
  ],
};

const PRODUCTOS = [
  {
    id: "claude",
    tipo: "Ebook",
    seccion: "ebooks",
    titulo: "Imagínalo. Dilo. Y se hace.",
    pagina: "curso-de-claude",
    subtitulo: "Curso de Claude, de principiante a avanzado",
    seo: "Curso de Claude en español: de principiante a avanzado",
    resumen:
      "Curso práctico con Claude: 60 lecciones cortas, 66 prompts para copiar y un proyecto real en cada módulo. Guía independiente, en PDF.",
    precio: 149,
    enlacePago: "https://payhip.com/b/bPW9K", // venta real en Payhip
    formato: "PDF",
    tomo: {
      alto: 21,
      grueso: 2.1,
      color: "#1c1512",
      texto: "Guía independiente para usar Claude: 60 lecciones cortas, 66 prompts y proyectos reales.",
    },
    paginas: "264",
    edicion: "Diciembre de 2026",
    contiene: "8 módulos, 60 lecciones, 66 prompts",
    descripcion:
      "Curso práctico con Claude, de principiante a avanzado: lecciones cortas, prompts para copiar y un proyecto real en cada módulo. Guía independiente, no afiliada a Anthropic.",
    partes: [
      ["1", "Claude básico"],
      ["2", "Diseño de prompts"],
      ["3", "Generación de contenido"],
      ["4", "Habilidades de Claude"],
      ["5", "Flujo de trabajo"],
      ["6", "Conectores"],
      ["7", "Automatización"],
      ["8", "Código con Claude"],
    ],
    busca: "ia chatgpt curso aprender herramienta",
    relacionados: ["ianegocio", "abogados", "primera", "segunda", "freelance"],
    juntos: ["ianegocio"],
    preguntas: [
      [
        "¿Necesito saber programar?",
        "No. Empieza desde cero, y el código llega hasta el último módulo.",
      ],
      [
        "¿Es un libro oficial de Anthropic?",
        "No. Es una guía independiente, no afiliada a Anthropic.",
      ],
    ],
  },
  {
    id: "abogados",
    tipo: "Ebook",
    seccion: "ebooks",
    titulo: "Pídelo. Compruébalo. Fírmalo.",
    pagina: "inteligencia-artificial-para-abogados",
    subtitulo: "Inteligencia artificial para abogados en México",
    seo: "Inteligencia artificial para abogados en México (ebook)",
    resumen:
      "Pide un borrador, comprueba cada cita en su fuente oficial y cuida el secreto de tu cliente. 51 lecciones y 54 prompts para litigio y contratos.",
    precio: 199,
    enlacePago: "https://payhip.com/b/RcB8k", // venta real en Payhip
    formato: "PDF",
    tomo: {
      alto: 21,
      grueso: 2.5,
      color: "#1a2c52",
      texto: "Cómo pedir un borrador a la IA, comprobar cada cita y cuidar el secreto de tu cliente.",
    },
    paginas: "251",
    edicion: "Diciembre de 2026",
    contiene: "8 módulos, 51 lecciones, 54 prompts",
    descripcion:
      "Inteligencia artificial para abogados en México: pide un borrador como se escribe una demanda, comprueba cada cita en su fuente oficial y cuida el secreto de tu cliente. Guía práctica con Claude, independiente y no afiliada a Anthropic.",
    partes: [
      ["1", "Antes de abrir el expediente"],
      ["2", "El secreto profesional"],
      ["3", "Pídelo: el encargo"],
      ["4", "Compruébalo: las fuentes"],
      ["5", "Contratos"],
      ["6", "Litigio"],
      ["7", "El despacho"],
      ["8", "Herramientas propias"],
    ],
    busca: "ia chatgpt despacho litigio tesis jurisprudencia",
    relacionados: ["claude", "civil", "trabajo", "digital", "freelance"],
    juntos: ["claude"],
    preguntas: [
      [
        "¿Habla del secreto profesional?",
        "Sí. Tiene un módulo completo sobre qué puedes compartir con la herramienta y qué no.",
      ],
      [
        "¿Es un libro oficial de Anthropic?",
        "No. Es una guía práctica con Claude, independiente y no afiliada a Anthropic.",
      ],
    ],
  },
  {
    id: "ianegocio",
    tipo: "Ebook",
    seccion: "ebooks",
    titulo: "IA para tu negocio",
    pagina: "ia-para-tu-negocio",
    subtitulo: "Contesta, vende y haz cuentas desde el celular",
    seo: "IA para tu negocio: ventas, costos y mensajes (ebook)",
    resumen:
      "Contesta mensajes, vende con hechos, saca tus costos y ordena tus papeles desde el celular. 45 lecciones, 37 prompts y 8 plantillas.",
    precio: 149,
    enlacePago: "https://payhip.com/b/4xHoh", // venta real en Payhip
    formato: "PDF",
    tomo: {
      alto: 21,
      grueso: 2.1,
      color: "#0b6e72",
      texto: "Contesta mensajes, vende, saca tus costos y ordena tus papeles desde el celular.",
    },
    paginas: "204",
    edicion: "Diciembre de 2026",
    contiene: "8 módulos, 45 lecciones, 37 prompts y 8 plantillas",
    descripcion:
      "Para quien atiende un negocio pequeño y no tiene tiempo de leer sobre tecnología. Contesta mensajes, vende con hechos, saca el costo de lo que haces y ordena tus papeles desde el celular. Funciona con Claude, ChatGPT, Gemini o la herramienta que uses. Libro independiente: ninguna de esas empresas lo patrocina.",
    partes: [
      ["1", "Empieza bien"],
      ["2", "Contesta"],
      ["3", "Vende"],
      ["4", "Enséñalo"],
      ["5", "Haz cuentas"],
      ["6", "Ordena"],
      ["7", "Automatiza"],
      ["8", "Cuida lo tuyo"],
    ],
    busca: "tienda local cotización publicidad redes sociales costos",
    relacionados: ["claude", "digital", "terminos", "privacidad", "socios"],
    juntos: ["claude"],
    preguntas: [
      [
        "¿Con qué herramienta funciona?",
        "Con Claude, ChatGPT, Gemini o la que uses. Ninguna de esas empresas patrocina el libro.",
      ],
      [
        "¿Lo puedo hacer desde el celular?",
        "Sí. Está pensado para contestar, vender y ordenar tus papeles desde el celular.",
      ],
    ],
  },
  {
    id: "rentas",
    tipo: "Ebook",
    seccion: "ebooks",
    titulo: "Ley de Rentas explicada",
    pagina: "ley-de-rentas-cdmx",
    subtitulo: "Para inquilinos y dueños en la Ciudad de México",
    seo: "Ley de Rentas CDMX 2027 explicada: aumentos y depósito",
    resumen:
      "Cuánto puede subir la renta, qué te pueden pedir y cómo recuperar tu depósito en la Ciudad de México. Con 23 textos para copiar y la ley con notas.",
    precio: 129,
    enlacePago: "https://payhip.com/b/514Qx", // venta real en Payhip
    aplica: SOLO_CDMX,
    formato: "PDF",
    tomo: {
      alto: 20.8,
      grueso: 1.8,
      color: "#43297a",
      texto: "Cuánto puede subir la renta en la CDMX, qué te pueden pedir y cómo recuperar tu depósito.",
    },
    paginas: "149",
    edicion: "Diciembre de 2026",
    contiene: "12 capítulos, 23 textos para copiar y la ley completa con notas",
    descripcion:
      "Cuánto puede subir la renta, qué te pueden pedir y cómo recuperar tu depósito. Explica para inquilinos y dueños la Ley de Rentas de la Ciudad de México, que empieza el 19 de junio de 2027, con un caso completo y las cuentas en pesos. No sustituye la asesoría de un abogado.",
    partes: [
      ["1", "La ley en una hoja"],
      ["2", "¿Te toca esta ley?"],
      ["3", "Cuánto puede subir la renta"],
      ["4", "Obras que permiten subir más"],
      ["5", "Qué te pueden pedir para rentar"],
      ["6", "El contrato"],
      ["7", "El Registro y la constancia"],
      ["8", "El depósito, de ida y vuelta"],
      ["9", "Vivir ahí: arreglos, cambios y visitas"],
      ["10", "Renovar, salir antes o vender"],
      ["11", "Cuando hay pleito"],
      ["12", "Tu plan, con fechas"],
    ],
    busca:
      "alquiler arrendamiento casa departamento vivienda casero desalojo fiador aval",
    relacionados: ["renta", "civil", "local", "promesa", "obra"],
    juntos: ["renta"],
    preguntas: [
      [
        "¿Desde cuándo aplica la Ley de Rentas?",
        "Desde el 19 de junio de 2027, en la Ciudad de México. El libro explica qué regla toca antes y después de esa fecha.",
      ],
      [
        "¿Es para inquilinos o para dueños?",
        "Para los dos. Trae un caso completo, las cuentas en pesos y 23 textos para copiar.",
      ],
    ],
  },
  {
    id: "finiquito",
    tipo: "Ebook",
    seccion: "ebooks",
    titulo: "Finiquito y liquidación",
    pagina: "finiquito-y-liquidacion",
    subtitulo: "Qué te toca y qué revisar antes de firmar",
    seo: "Finiquito y liquidación 2027: qué te toca y qué firmar",
    resumen:
      "Qué te toca si renuncias o te despiden, qué revisar antes de firmar y qué hacer si no te pagan. 12 capítulos con cuentas hechas y 13 textos.",
    precio: 99,
    enlacePago: "https://payhip.com/b/gG4uB", // venta real en Payhip
    calculadora: true,
    aplica: "Todo México",
    formato: "PDF",
    tomo: {
      alto: 21.2,
      grueso: 1.9,
      color: "#c01d49",
      texto: "Qué te toca si renuncias o te despiden, y qué revisar antes de firmar. Con cuentas hechas.",
    },
    paginas: "156",
    edicion: "Diciembre de 2026",
    contiene:
      "12 capítulos, 13 textos y formatos, y una hoja para hacer tu cuenta",
    descripcion:
      "Para leerlo antes de firmar. Explica con cuentas hechas qué te toca si renuncias, si te despiden o si te retiras: finiquito, tres meses, prima de antigüedad e impuestos. Y qué hacer si no te pagan. También sirve a quien paga y quiere hacerlo bien. No sustituye la asesoría de un abogado.",
    partes: [
      ["1", "Dos palabras, dos cuentas"],
      ["2", "Tu salario diario, el integrado y el tope"],
      ["3", "El finiquito, renglón por renglón"],
      ["4", "Renunciar"],
      ["5", "Te despidieron sin causa"],
      ["6", "Despido con causa"],
      ["7", "Otros finales"],
      ["8", "Lo que se queda el SAT"],
      ["9", "El papel que vas a firmar"],
      ["10", "Si no te pagan"],
      ["11", "Los días después"],
      ["12", "Si eres quien paga"],
    ],
    busca:
      "despedido empleo empleado empleada trabajador patrón jubilación pensión indemnización aguinaldo vacaciones sueldo",
    relacionados: ["trabajo", "laboral", "conductores", "hogar", "pension"],
    juntos: ["trabajo"],
    preguntas: [
      [
        "¿Me sirve si todavía no firmo?",
        "Para eso es. Explica qué te toca si renuncias o te despiden, qué papel vas a firmar y qué hacer si no te pagan.",
      ],
      [
        "¿También le sirve a quien paga?",
        "Sí. El último capítulo es para el patrón que quiere hacer bien la cuenta.",
      ],
    ],
  },
  {
    id: "pension",
    tipo: "Ebook",
    seccion: "ebooks",
    titulo: "Tu pensión del IMSS",
    pagina: "pension-del-imss",
    subtitulo: "Semanas, cuentas y trámite, paso a paso",
    seo: "Pensión del IMSS 2027: semanas, Ley 73, Ley 97 y Mod. 40",
    resumen:
      "Qué ley te toca, cuántas semanas necesitas en 2027 y cuánto cobrarías a los 60 y a los 65. Con casos resueltos y textos para copiar.",
    precio: 129,
    enlacePago: "https://payhip.com/b/1gTq5", // venta real en Payhip
    aplica: "Todo México",
    formato: "PDF",
    tomo: {
      alto: 20.9,
      grueso: 1.9,
      color: "#dff1f9",
      texto: "Qué ley te toca, cuántas semanas necesitas y cuánto cobrarías a los 60 y a los 65.",
    },
    paginas: "148",
    edicion: "Diciembre de 2026",
    contiene:
      "13 capítulos, 12 textos para copiar, una hoja para hacer tu cuenta y las tablas de 2027",
    descripcion:
      "Qué ley te toca, cuántas semanas necesitas en 2027, cuánto cobrarías a los 60 y a los 65, y qué hacer si te faltan semanas o te la niegan. Con tres casos resueltos de principio a fin y las reglas nuevas de la Modalidad 40. Libro independiente: no lo edita ni lo respalda el IMSS. No sustituye la asesoría de un abogado.",
    partes: [
      ["1", "¿Con qué ley te pensionas?"],
      ["2", "Las semanas que necesitas"],
      ["3", "Tu constancia: pídela y revísala"],
      ["4", "Ley de 1973: la cuenta, paso a paso"],
      ["5", "¿A los 60 o a los 65?"],
      ["6", "Ley de 1997: tu ahorro y el piso del gobierno"],
      ["7", "El complemento: cobrar tu último salario"],
      ["8", "Si te faltan semanas o se te pasó el tiempo"],
      ["9", "Modalidad 40: qué cambió y cuándo conviene"],
      ["10", "Tu Afore: qué te devuelven y qué no tocar"],
      ["11", "El trámite, de la cita al primer pago"],
      ["12", "Si te la niegan o sale mal"],
      ["13", "Ya con tu pensión"],
    ],
    busca:
      "jubilación jubilado jubilarse retiro afore cotizar cotizadas seguro social cesantía vejez viudez adulto mayor bienestar profedet",
    relacionados: ["finiquito", "trabajo", "laboral", "conductores", "civil"],
    preguntas: [
      [
        "¿Con qué ley me toca pensionarme?",
        "El primer capítulo te ayuda a saberlo. El libro explica las dos, la de 1973 y la de 1997, con casos resueltos de principio a fin.",
      ],
      [
        "¿Explica la Modalidad 40?",
        "Sí: qué cambió y cuándo conviene, con las tablas de 2027.",
      ],
    ],
  },
  {
    id: "conductores",
    tipo: "Ebook",
    seccion: "ebooks",
    titulo: "Conductores y repartidores de plataformas",
    pagina: "conductores-y-repartidores-de-plataformas",
    subtitulo: "IMSS, impuestos, choques y bloqueos, con cuentas sencillas",
    seo: "Uber, DiDi y Rappi en México: IMSS, SAT y bloqueos",
    resumen:
      "Cuándo te toca el IMSS, cuánto te retiene el SAT, qué hacer en un choque y cómo reclamar un bloqueo. Con cuentas y 14 textos y formatos.",
    precio: 99,
    enlacePago: "https://payhip.com/b/LwQOn", // venta real en Payhip
    aplica: "Todo México",
    formato: "PDF",
    tomo: {
      titulo: "Conductores y repartidores",
      alto: 20.4,
      grueso: 1.8,
      color: "#f06a1d",
      texto: "Cuándo te toca el IMSS, cuánto te retiene el SAT y qué hacer si te bloquean la cuenta.",
    },
    paginas: "144",
    edicion: "Diciembre de 2026",
    contiene: "12 capítulos, 14 textos y formatos, y las reglas con notas",
    descripcion:
      "Para quien maneja o reparte con Uber, DiDi, Rappi u otra aplicación en México. Explica con cuentas sencillas cuándo te toca el seguro completo del IMSS, cuánto te retiene el SAT, qué hacer en un choque y cómo reclamar un bloqueo. Libro independiente: ninguna aplicación lo patrocina.",
    partes: [
      ["1", "La app también es patrón"],
      ["2", "¿Trabajador o independiente? La cuenta del mes"],
      ["3", "Lo que te toca en cada caso"],
      ["4", "El IMSS, mes a mes"],
      ["5", "Si chocas o te lastimas"],
      ["6", "Cuánto ganas de verdad"],
      ["7", "Auto propio, rentado o de una flotilla"],
      ["8", "Impuestos sin dolor"],
      ["9", "El algoritmo y tu contrato"],
      ["10", "Te bloquearon"],
      ["11", "La calle: papeles, clientes y peligro"],
      ["12", "Tu plan de 30 días"],
    ],
    busca: "taxi chofer coche carro moto bicicleta indrive uber eats",
    relacionados: ["rentaauto", "auto", "finiquito", "trabajo", "pension"],
    juntos: ["rentaauto"],
    preguntas: [
      [
        "¿Me sirve si solo manejo unas horas?",
        "Sí. El libro explica cuándo la ley te ve como trabajador y cuándo como independiente, con la cuenta del mes.",
      ],
      [
        "¿Qué hago si me bloquean?",
        "Hay un capítulo para eso, con los pasos para reclamar y textos para copiar.",
      ],
    ],
  },
  {
    id: "primera",
    tipo: "Ebook",
    seccion: "ebooks",
    titulo: "Tu primera página web",
    pagina: "aprende-html-css-y-javascript",
    subtitulo: "HTML, CSS y JavaScript desde cero",
    seo: "Aprende HTML, CSS y JavaScript desde cero (ebook)",
    resumen:
      "Construye la tienda completa de un taller de velas y publícala en internet. 49 lecciones en PDF y todo el código en un ZIP.",
    precio: 149,
    enlacePago: "https://payhip.com/b/gfxB6", // venta real en Payhip
    formato: "PDF y ZIP",
    tomo: {
      alto: 21.6,
      grueso: 2.5,
      color: "#f6be2c",
      texto: "Construye la tienda de un taller de velas y publícala en internet. Incluye todo el código.",
    },
    paginas: "270",
    edicion: "Diciembre de 2026",
    contiene: "8 módulos, 49 lecciones y todo el código",
    descripcion:
      "HTML, CSS y JavaScript desde cero. Construyes la tienda completa de un taller de velas, con catálogo y pedidos por WhatsApp, la revisas en el celular y la publicas en internet.",
    partes: [
      ["1", "Cómo funciona una página"],
      ["2", "Escríbela: HTML"],
      ["3", "Dale forma: CSS"],
      ["4", "Mírala en todos lados"],
      ["5", "Dale vida: JavaScript"],
      ["6", "Publícala"],
      ["7", "Programa con inteligencia artificial"],
      ["8", "De tu página a la de alguien más"],
    ],
    busca: "programar programación sitio curso aprender",
    relacionados: ["segunda", "freelance", "web", "claude", "privacidad"],
    juntos: ["segunda"],
    preguntas: [
      [
        "¿Necesito saber algo antes?",
        "No. Empieza desde cero con HTML, CSS y JavaScript.",
      ],
      [
        "¿Qué voy a construir?",
        "La tienda completa de un taller de velas, con catálogo y pedidos por WhatsApp, publicada en internet. El código viene en un ZIP.",
      ],
    ],
  },
  {
    id: "segunda",
    tipo: "Ebook",
    seccion: "ebooks",
    titulo: "JavaScript para tu segunda página web",
    pagina: "javascript-para-tu-segunda-pagina-web",
    subtitulo: "Construye una página de citas, sin librerías",
    seo: "JavaScript práctico: haz una página de citas (ebook)",
    resumen:
      "Construye una página donde la gente escoge servicio, día y hora, y manda su cita por WhatsApp. 43 lecciones en PDF y todo el código.",
    precio: 149,
    enlacePago: "https://payhip.com/b/x8CGT", // venta real en Payhip
    formato: "PDF y ZIP",
    tomo: {
      alto: 21.6,
      grueso: 2.1,
      color: "#1f36c7",
      texto: "Haz una página donde la gente escoge servicio, día y hora, y manda su cita por WhatsApp.",
    },
    paginas: "196",
    edicion: "Diciembre de 2026",
    contiene: "8 módulos, 43 lecciones y todo el código",
    descripcion:
      "Para quien ya hizo una página con HTML y CSS y sabe lo básico de JavaScript. Construyes una página de citas: la gente escoge servicio, día y hora, llena sus datos y manda el mensaje por WhatsApp. Sin librerías y entendiendo cada renglón.",
    partes: [
      ["1", "Arranca"],
      ["2", "Píntalo"],
      ["3", "Escucha"],
      ["4", "Calcula"],
      ["5", "Pide datos"],
      ["6", "Recuerda y pregunta"],
      ["7", "Compruébalo"],
      ["8", "Publícalo y cóbralo"],
    ],
    busca: "js programar programación agenda reservaciones barbería",
    relacionados: ["primera", "freelance", "web", "claude", "cesion"],
    juntos: ["primera"],
    preguntas: [
      [
        "¿Qué debo saber antes?",
        "Haber hecho una página con HTML y CSS y conocer lo básico de JavaScript.",
      ],
      [
        "¿Qué voy a construir?",
        "Una página de citas: la gente escoge servicio, día y hora, llena sus datos y manda el mensaje por WhatsApp. Sin librerías.",
      ],
    ],
  },
  {
    id: "freelance",
    tipo: "Ebook",
    seccion: "ebooks",
    titulo: "Lo legal del freelance web",
    pagina: "lo-legal-del-freelance-web",
    subtitulo: "Pactar, entregar, facturar y cobrar en México",
    seo: "Contratos, cobros y derechos del freelance web en México",
    resumen:
      "Qué escribir antes de empezar, de quién es el código, cómo facturar y qué hacer si no te pagan. 51 lecciones, 21 cláusulas y 6 formatos.",
    precio: 199,
    enlacePago: "https://payhip.com/b/iedq0", // venta real en Payhip
    formato: "PDF",
    tomo: {
      alto: 20.5,
      grueso: 2,
      color: "#0e3b33",
      texto: "Qué escribir antes de empezar, de quién es el código y qué hacer si no te pagan.",
    },
    paginas: "272",
    edicion: "Diciembre de 2026",
    contiene: "8 módulos, 51 lecciones, 21 cláusulas, 6 formatos",
    descripcion:
      "Qué escribir antes de empezar, de quién es el código, cómo facturar y qué hacer si no te pagan. Leyes mexicanas consultadas en diciembre de 2026, con los códigos civiles de la Ciudad de México y el Estado de México. No sustituye la asesoría de un abogado.",
    partes: [
      ["1", "Trabajar por tu cuenta"],
      ["2", "Páctalo"],
      ["3", "De quién es lo que haces"],
      ["4", "Los datos de otros"],
      ["5", "Entrégalo"],
      ["6", "Cóbralo"],
      ["7", "Cuando no te pagan"],
      ["8", "Tu despacho web"],
    ],
    busca: "programador diseñador independiente honorarios cobrar",
    relacionados: ["web", "cesion", "servicios", "digital", "nda"],
    juntos: ["web"],
    preguntas: [
      [
        "¿Trae el contrato completo?",
        "Trae 21 cláusulas y 6 formatos explicados. El contrato listo para llenar en Word se vende aparte: Desarrollo de página web.",
      ],
      [
        "¿Aplica fuera de la Ciudad de México?",
        "Las leyes federales, sí. Los códigos civiles que cita son los de la Ciudad de México y el Estado de México.",
      ],
    ],
  },
  {
    id: "renta",
    tipo: "Contrato",
    seccion: "contratos",
    titulo: "Arrendamiento de casa habitación",
    pagina: "contrato-de-arrendamiento",
    nombre: "Contrato de arrendamiento de casa habitación",
    seo: "Contrato de arrendamiento 2027 en Word: CDMX y Edomex",
    resumen:
      "Contrato para rentar casa o departamento en la CDMX y el Estado de México. Word para llenar, PDF para imprimir, ejemplo lleno y guía con la ley.",
    precio: 149,
    enlacePago: "https://payhip.com/b/FtkIP", // venta real en Payhip
    aplica: DOS_ENTIDADES,
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene:
      "Contrato para cada entidad, inventario, acta de entrega, recibos, ejemplo lleno y guía",
    ley: "Código civil de cada entidad y Ley de Rentas de la CDMX",
    descripcion:
      "Para rentar una casa o un departamento con reglas claras sobre la renta, el aumento, el depósito y las reparaciones. La versión de la Ciudad de México ya sigue la nueva Ley de Rentas, publicada el 21 de diciembre de 2026.",
    partes: [
      [
        "PRIMERA. Inmueble y uso",
        "Qué se renta, en qué estado se entrega y con qué inventario.",
      ],
      ["SEGUNDA. Renta", "Cuánto se paga, qué día y a qué cuenta."],
      [
        "TERCERA. Aumento",
        "Una vez al año: sin rebasar la inflación en la CDMX y hasta 10 % en el Estado de México.",
      ],
      [
        "CUARTA. Depósito y garantía",
        "Cuánto se deja, qué cubre y cuándo se devuelve.",
      ],
      [
        "QUINTA. Plazo",
        "Un año como mínimo en la CDMX y tres como máximo en el Estado de México.",
      ],
      [
        "SEXTA. Servicios y reparaciones",
        "Quién paga luz, agua, mantenimiento y descomposturas.",
      ],
      [
        "SÉPTIMA. Registro",
        "En la CDMX lo hace el arrendador. En el Estado de México no hace falta.",
      ],
      [
        "Y nueve cláusulas más",
        "Obligado solidario, venta del inmueble, salida antes de tiempo, entrega final y las demás.",
      ],
    ],
    articulos: [
      [
        "Art. 2448 D, CDMX",
        "El aumento anual no puede rebasar la inflación del año anterior.",
      ],
      [
        "Art. 2448 F, CDMX",
        "El arrendador registra el contrato en el registro digital de la ciudad.",
      ],
      [
        "Art. 7.672, Estado de México",
        "La renta de una vivienda se pacta por tres años como máximo.",
      ],
      [
        "Art. 7.698, Estado de México",
        "Al renovar, la renta no puede subir más de diez por ciento.",
      ],
    ],
    busca: "alquiler casero inquilino vivienda fiador aval desalojo",
    relacionados: ["rentas", "local", "civil", "exclusiva", "promesa"],
    juntos: ["rentas"],
    preguntas: [
      [
        "¿Cuánto puede subir la renta?",
        "Una vez al año. En la Ciudad de México no puede rebasar la inflación del año anterior (artículo 2448 D). En el Estado de México, al renovar no puede subir más de diez por ciento (artículo 7.698).",
      ],
      [
        "¿Quién registra el contrato?",
        "En la Ciudad de México lo registra el arrendador, en el registro digital de la ciudad (artículo 2448 F). En el Estado de México no hace falta.",
      ],
    ],
  },
  {
    id: "laboral",
    tipo: "Contrato",
    seccion: "contratos",
    titulo: "Contrato individual de trabajo",
    pagina: "contrato-individual-de-trabajo",
    seo: "Contrato individual de trabajo 2027 en Word: 46 horas",
    resumen:
      "Contrato de trabajo para todo México con las reglas de 2027: 46 horas a la semana, registro de jornada y salarios mínimos. En Word, con guía.",
    precio: 149,
    enlacePago: "https://payhip.com/b/JC7Nd", // venta real en Payhip
    calculadora: true,
    aplica: "Todo México",
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene: "Contrato, cuatro anexos, ejemplo lleno y guía",
    ley: "Ley Federal del Trabajo",
    descripcion:
      "Para negocios que contratan a una persona con horario y sueldo. Ya trae las reglas de 2027: 46 horas a la semana, el calendario para llegar a 40 en 2030, el registro de entrada y salida, y los salarios mínimos nuevos.",
    muestra: [
      "CUARTA. Jornada.",
      "La jornada y el horario son los de la carátula. En 2027 no puede pasar de 46 horas a la semana, ni de ocho horas al día si es diurna, siete horas y media si es mixta o siete si es nocturna.",
    ],
    partes: [
      [
        "SEGUNDA. Duración y periodo de prueba",
        "Cuánto dura el empleo y cómo funciona la prueba, con sueldo completo.",
      ],
      [
        "CUARTA. Jornada",
        "46 horas a la semana en 2027 y cuánto baja cada año.",
      ],
      [
        "QUINTA. Registro de la jornada",
        "Cómo se anota la entrada y la salida de cada día.",
      ],
      ["SEXTA. Horas extra", "Cuándo se valen, cuántas y cómo se pagan."],
      [
        "OCTAVA. Salario",
        "Cuánto es, qué día se paga y qué descuentos se permiten.",
      ],
      [
        "NOVENA. Vacaciones, prima vacacional y aguinaldo",
        "Los días que tocan y cuándo se pagan.",
      ],
      ["DÉCIMA QUINTA. Terminación", "Cómo termina la relación y qué se paga."],
      [
        "Y nueve cláusulas más",
        "Puesto, lugar de trabajo, descansos, Seguro Social, capacitación, confidencialidad, beneficiarios y las demás.",
      ],
    ],
    articulos: [
      [
        "Arts. 24 a 26",
        "Las condiciones se escriben en dos ejemplares. Si falta el escrito, la ley culpa al patrón.",
      ],
      ["Arts. 59 a 61", "Fijan las horas máximas por semana y por día."],
      [
        "Art. 132, fracción XXXIV",
        "Pide el registro electrónico de la jornada, con fechas según cuántas personas trabajan contigo.",
      ],
    ],
    busca: "empleo empleado empleada trabajador patrón nómina despido",
    relacionados: ["trabajo", "finiquito", "hogar", "kit", "nda"],
    juntos: ["trabajo"],
    preguntas: [
      [
        "¿Ya trae la jornada de 46 horas?",
        "Sí. En 2027 la semana no puede pasar de 46 horas, y el contrato trae el calendario para llegar a 40 en 2030.",
      ],
      [
        "¿Es obligatorio hacerlo por escrito?",
        "La ley pide las condiciones por escrito, en dos ejemplares. Si falta el escrito, la ley culpa al patrón (artículos 24 a 26 de la Ley Federal del Trabajo).",
      ],
    ],
  },
  {
    id: "kit",
    tipo: "Kit",
    seccion: "contratos",
    titulo: "Kit 46 horas",
    pagina: "kit-46-horas",
    nombre: "Kit 46 horas, para ajustar la jornada en 2027",
    seo: "Jornada de 46 horas 2027: convenio y control en Excel",
    resumen:
      "Para el negocio que ya tiene gente contratada: convenio en Word, control de horas en Excel, formatos de asistencia y guía con la ley. Todo México.",
    precio: 149,
    enlacePago: "https://payhip.com/b/0fW8N", // venta real en Payhip
    aplica: "Todo México",
    formato: "Word, Excel y PDF",
    edicion: "Diciembre de 2026",
    contiene:
      "Convenio, control en Excel, formatos de asistencia, cambios al reglamento, ejemplo lleno y guía",
    ley: "Ley Federal del Trabajo, decreto del 1 de mayo de 2026 y reglas del registro electrónico de la jornada",
    descripcion:
      "Desde el 1 de enero de 2027 la semana de trabajo baja a 46 horas, sin bajar el sueldo. Para el negocio que ya tiene gente contratada y quiere dejar el cambio firmado, con las entradas, las salidas y las horas extra en orden.",
    muestra: [
      "CUARTA. El salario no baja.",
      "La Persona Trabajadora recibe el mismo salario por menos horas. Conserva su antigüedad, su puesto, sus prestaciones y sus demás condiciones de trabajo. El Patrón no puede compensar la reducción quitando bonos, vales, descansos u otros beneficios.",
    ],
    partes: [
      [
        "SEGUNDA. Jornada y horario",
        "El horario nuevo, acordado por las dos partes.",
      ],
      [
        "TERCERA. Reducción año por año",
        "44 horas en 2028, 42 en 2029 y 40 en 2030.",
      ],
      [
        "CUARTA. El salario no baja",
        "Se conservan el sueldo, las prestaciones y la antigüedad.",
      ],
      ["QUINTA. Horas extra", "Cuántas se valen y cómo se pagan desde 2027."],
      [
        "SÉPTIMA. Registro de la jornada",
        "Quién anota, cómo se corrige y cuándo se firma.",
      ],
      [
        "OCTAVA. Datos personales",
        "Qué pasa si usas huella o rostro para registrar.",
      ],
      [
        "Y cuatro cláusulas más",
        "Para qué se firma, descansos, lo que sigue igual y controversias.",
      ],
    ],
    articulos: [
      [
        "Arts. 59 a 61",
        "Fijan las horas máximas por semana y por día.",
      ],
      [
        "Arts. 66 a 68",
        "Dicen cuántas horas extra se permiten y cuánto cuestan.",
      ],
      [
        "Art. 132, fracción XXXIV",
        "Pide el registro electrónico, con fechas según cuántas personas trabajan contigo.",
      ],
    ],
    archivos: [
      [
        "Convenio en Word.",
        "Se firma uno con cada persona. Lo que tú llenas va marcado en amarillo.",
      ],
      [
        "Control de jornada en Excel.",
        "Suma las horas, separa las extra y calcula su pago. Es para tu control: no sustituye al sistema electrónico de quien está obligado.",
      ],
      [
        "Formatos y reglamento, en Word.",
        "Aviso al equipo, hoja de entrada y salida, autorización de horas extra, correcciones y cambios al reglamento interior.",
      ],
      ["PDF para imprimir y ejemplo lleno.", "Con datos inventados."],
      [
        "Guía.",
        "Tres horarios que cumplen, el costo de las horas extra y la ley.",
      ],
    ],
    busca:
      "jornada laboral reforma reducción 40 cuarenta checador asistencia empleo empleado patrón nómina reglamento registro",
    relacionados: ["laboral", "trabajo", "hogar", "finiquito", "privacidad"],
    juntos: ["laboral"],
    preguntas: [
      [
        "¿Necesito el kit o el contrato?",
        "El kit es para quien ya tiene gente contratada y quiere dejar firmado el cambio de jornada. Si vas a contratar a alguien nuevo, el contrato individual de trabajo ya trae las 46 horas.",
      ],
      [
        "¿Baja el sueldo al bajar las horas?",
        "No. Se conservan el sueldo, las prestaciones y la antigüedad (cláusula CUARTA).",
      ],
      [
        "¿El Excel sustituye al registro electrónico?",
        "No. Es para tu control: no sustituye al sistema electrónico de quien está obligado a llevarlo.",
      ],
    ],
  },
  {
    id: "prestamo",
    tipo: "Contrato",
    seccion: "contratos",
    titulo: "Préstamo con pagaré",
    pagina: "contrato-de-prestamo-con-pagare",
    nombre: "Contrato de préstamo con pagaré",
    seo: "Contrato de préstamo con pagaré en Word (CDMX y Edomex)",
    resumen:
      "Para prestar dinero entre familiares, amigos o socios: contrato, calendario de pagos, seis pagarés, recibos y carta de liberación. En Word y PDF.",
    precio: 99,
    enlacePago: "https://payhip.com/b/4FeA3", // venta real en Payhip
    aplica: DOS_ENTIDADES,
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene:
      "Contrato para cada entidad, calendario de pagos, seis pagarés, recibos, carta de liberación, ejemplo lleno y guía",
    ley: "Código civil de cada entidad y Ley General de Títulos y Operaciones de Crédito",
    descripcion:
      "Para prestar o pedir dinero entre familiares, amigos o socios sin perder la confianza. Incluye el calendario de pagos, un pagaré por cada uno y la carta que comprueba que ya no se debe nada.",
    muestra: [
      "QUINTA. Pagarés.",
      "El Deudor firma un pagaré por cada pago del Anexo A. Los pagarés documentan esta misma deuda, no una distinta: no se puede cobrar dos veces. Al recibir cada pago, el Acreedor devuelve el pagaré que le corresponde o, si es un pago parcial, lo anota en él.",
    ],
    partes: [
      ["PRIMERA. Préstamo", "Cuánto se entrega, cuándo y cómo se comprueba."],
      [
        "SEGUNDA. Pagos",
        "Las fechas y las cantidades, con un recibo por cada pago.",
      ],
      ["TERCERA. Intereses", "Cuánto se cobra, sin intereses sobre intereses."],
      ["CUARTA. Pago anticipado", "Se puede pagar antes, sin penalización."],
      ["QUINTA. Pagarés", "Uno por cada pago, que se devuelve al recibirlo."],
      [
        "SEXTA. Atraso y vencimiento anticipado",
        "Qué pasa si se dejan de cubrir dos pagos.",
      ],
      [
        "OCTAVA. Trato en la cobranza",
        "Sin amenazas y sin exhibir a quien debe.",
      ],
      ["Y cuatro cláusulas más", "Aval, fallecimiento, avisos y tribunales."],
    ],
    articulos: [
      [
        "Arts. 2384, CDMX, y 7.655, Estado de México",
        "Quien recibe el dinero devuelve otro tanto.",
      ],
      [
        "Arts. 2395, CDMX, y 7.667, Estado de México",
        "Si el interés es tan alto que se nota el abuso, el juez lo reduce.",
      ],
      [
        "Art. 17, Ley General de Títulos y Operaciones de Crédito",
        "Quien cobra devuelve el pagaré o anota en él el pago parcial.",
      ],
    ],
    busca: "deuda dinero cobrar mutuo",
    relacionados: ["civil", "auto", "promesa", "socios", "cartas"],
    juntos: ["civil"],
    preguntas: [
      [
        "Si firmo contrato y pagarés, ¿me pueden cobrar dos veces?",
        "No. Los pagarés documentan la misma deuda. Al recibir cada pago, quien prestó devuelve el pagaré que le corresponde (cláusula QUINTA).",
      ],
      [
        "¿Cuánto interés se puede cobrar?",
        "El que acuerden. Si es tan alto que se nota el abuso, el juez lo reduce (artículos 2395 en la CDMX y 7.667 en el Estado de México).",
      ],
    ],
  },
  {
    id: "cartas",
    tipo: "Cartas",
    seccion: "contratos",
    titulo: "Cuatro cartas listas para llenar",
    pagina: "carta-poder-y-carta-de-renuncia",
    nombre: "Carta poder, de renuncia, de recomendación y responsiva",
    seo: "Carta poder, renuncia y recomendación en Word, gratis",
    resumen:
      "Cuatro cartas de una hoja en Word y PDF: poder, renuncia, recomendación y responsiva. Con ejemplos llenos y una guía. Gratis, para todo México.",
    precio: 0,
    enlacePago: "https://payhip.com/b/kwh8G", // venta real en Payhip
    calculadora: true,
    aplica: "Todo México",
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene: "Carta poder, responsiva, de recomendación y de renuncia, con ejemplos llenos y guía",
    ley: "Códigos civiles de la Ciudad de México y del Estado de México, y Ley Federal del Trabajo",
    descripcion:
      "Cuatro cartas de una hoja: para que alguien haga un trámite por ti, dejar por escrito lo que prestas, recomendar a una persona o avisar que dejas tu trabajo. La guía dice para qué sirve cada una y para qué no.",
    muestra: [
      "Carta poder.",
      "No autoriza vender ni hipotecar bienes, pedir créditos, abrir cuentas ni representarme en un juicio. Puedo revocarlo en cualquier momento, con un aviso escrito.",
    ],
    partes: [
      [
        "Carta poder",
        "Para que otra persona haga un solo trámite por ti, con fecha de término.",
      ],
      [
        "Carta responsiva",
        "Para dejar por escrito qué recibió alguien, en qué estado y de qué responde.",
      ],
      [
        "Carta de recomendación",
        "Para respaldar a quien busca trabajo, casa en renta o escuela.",
      ],
      [
        "Carta de renuncia",
        "Para avisar que dejas tu trabajo y pedir tu finiquito.",
      ],
    ],
    articulos: [
      [
        "Art. 2556, Código Civil (CDMX), y 7.773, Código Civil (Edomex)",
        "Hasta qué cantidad basta una carta poder con dos testigos.",
      ],
      [
        "Art. 33, Ley Federal del Trabajo",
        "Renunciar no borra lo que ya ganaste.",
      ],
    ],
    archivos: [
      ["Cuatro cartas en Word.", "Lo que tú llenas va marcado en amarillo."],
      ["PDF para imprimir.", "Las cuatro, con renglones en blanco."],
      ["Ejemplos llenos.", "Con datos inventados, para que veas cómo quedan."],
      ["Guía.", "Dos páginas con lo que hay que revisar antes de firmar."],
    ],
    busca:
      "gratis gratuita poder responsiva recomendación renuncia renunciar formato plantilla trámite testigos préstamo",
    relacionados: ["finiquito", "auto", "prestamo", "laboral", "servicios"],
    juntos: ["finiquito"],
    preguntas: [
      [
        "¿La carta de renuncia me quita el finiquito?",
        "No. Renunciar no borra lo que ya ganaste (artículo 33 de la Ley Federal del Trabajo). La carta pide tu finiquito en el mismo texto.",
      ],
      [
        "¿Qué puede hacer alguien con mi carta poder?",
        "Un solo trámite, con fecha de término. No autoriza vender ni hipotecar bienes, pedir créditos, abrir cuentas ni representarte en un juicio.",
      ],
    ],
  },
  {
    id: "auto",
    tipo: "Contrato",
    seccion: "contratos",
    titulo: "Compraventa de auto usado",
    pagina: "contrato-de-compraventa-de-auto-usado",
    nombre: "Contrato de compraventa de auto usado",
    seo: "Contrato de compraventa de auto usado en Word y PDF",
    resumen:
      "Para vender o comprar un auto entre particulares en la CDMX y el Estado de México. Con carta responsiva, recibos y lista de documentos.",
    precio: 99,
    enlacePago: "https://payhip.com/b/HioA0", // venta real en Payhip
    aplica: DOS_ENTIDADES,
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene:
      "Contrato para cada entidad, carta responsiva, lista de documentos, recibos, ejemplo lleno y guía",
    ley: "Código civil de cada entidad",
    descripcion:
      "Para vender o comprar un auto entre particulares. Deja claros el precio, los adeudos, los documentos y la hora exacta en que el auto cambia de manos.",
    muestra: [
      "TERCERA. Entrega.",
      "El Vendedor entrega el vehículo al Comprador el día y la hora que aparecen en la carta responsiva. A partir de ese momento, el Comprador responde por su uso: multas, daños, adeudos y cualquier hecho en que intervenga el vehículo.",
    ],
    partes: [
      ["PRIMERA. Vehículo", "Marca, modelo, serie, motor y placas."],
      ["SEGUNDA. Precio", "Cuánto es y cómo se paga."],
      ["TERCERA. Entrega", "Fecha y hora en que cambia de manos."],
      [
        "CUARTA. Documentos",
        "Factura, tenencias, verificación y tarjeta de circulación.",
      ],
      [
        "QUINTA. Adeudos",
        "Quién paga multas y tenencias anteriores a la venta.",
      ],
      [
        "SEXTA. Vicios ocultos",
        "Qué pasa si el auto tenía una falla que no se dijo.",
      ],
      [
        "Y cuatro cláusulas más",
        "Reclamos de otras personas, incumplimiento, avisos y tribunales.",
      ],
    ],
    articulos: [
      [
        "Arts. 2269, CDMX, y 7.552, Estado de México",
        "Vender algo ajeno es nulo.",
      ],
      [
        "Arts. 2142, CDMX, y 7.388, Estado de México",
        "Si el auto tenía un defecto oculto grave, quien compró puede devolverlo o pedir una rebaja.",
      ],
      [
        "Arts. 2312, CDMX, y 7.594, Estado de México",
        "Quien vende puede conservar la propiedad hasta recibir todo el pago.",
      ],
    ],
    busca: "coche carro moto vehículo carta responsiva factura",
    relacionados: [
      "rentaauto",
      "prestamo",
      "conductores",
      "promesa",
      "cartas",
    ],
    preguntas: [
      [
        "¿Quién paga las multas después de la venta?",
        "Quien compró, a partir del día y la hora que aparecen en la carta responsiva. Quién paga las anteriores se anota en la cláusula QUINTA.",
      ],
      [
        "¿Y si el auto tenía una falla que no me dijeron?",
        "Si era un defecto oculto grave, quien compró puede devolverlo o pedir una rebaja (artículos 2142 en la CDMX y 7.388 en el Estado de México).",
      ],
    ],
  },
  {
    id: "servicios",
    tipo: "Contrato",
    seccion: "contratos",
    titulo: "Prestación de servicios profesionales",
    pagina: "contrato-de-prestacion-de-servicios-profesionales",
    nombre: "Contrato de prestación de servicios profesionales",
    seo: "Contrato de servicios profesionales en Word (honorarios)",
    resumen:
      "Para quien trabaja por honorarios: qué incluye el servicio, cuándo se cobra y cómo se termina. Versiones para la CDMX y el Estado de México.",
    precio: 99,
    enlacePago: "https://payhip.com/b/SO5rN", // venta real en Payhip
    aplica: DOS_ENTIDADES,
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene: "Contrato para cada entidad, dos anexos, ejemplo lleno y guía",
    ley: "Código civil de cada entidad",
    descripcion:
      "Para contadores, abogadas, arquitectos, diseñadoras, consultores y cualquier persona que trabaje por honorarios. Define qué incluye el servicio, cuándo se cobra y cómo se termina antes de tiempo.",
    muestra: [
      "CUARTA. Independencia.",
      "El Prestador realiza el servicio con sus propios medios y horario. Las partes reconocen que entre ellas no existe relación laboral.",
    ],
    partes: [
      ["PRIMERA. Servicio", "Qué harás y qué no está incluido."],
      ["SEGUNDA. Honorarios", "Cuánto, cuándo y contra qué entregas."],
      ["TERCERA. Plazo", "Fechas de inicio, avances y entrega final."],
      ["CUARTA. Independencia", "Cada quien trabaja por su cuenta."],
      ["QUINTA. Terminación", "Cómo se cierra antes de tiempo y qué se paga."],
      [
        "Y siete cláusulas más",
        "Derechos sobre lo entregado, confidencialidad, datos personales, responsabilidad y las demás.",
      ],
    ],
    articulos: [
      [
        "Arts. 2606, CDMX, y 7.825, Estado de México",
        "Los honorarios se pactan libremente entre las partes.",
      ],
      [
        "Arts. 2614, CDMX, y 7.833, Estado de México",
        "Quien no pueda seguir con el servicio avisa a tiempo o responde de los daños.",
      ],
      [
        "Arts. 2615, CDMX, y 7.834, Estado de México",
        "Quien presta el servicio responde por negligencia, impericia o dolo.",
      ],
    ],
    busca: "freelance independiente trabajo por proyecto cobrar",
    relacionados: ["freelance", "nda", "cesion", "laboral", "web"],
    juntos: ["nda"],
    preguntas: [
      [
        "¿Con este contrato no hay relación laboral?",
        "El contrato deja escrito que cada quien trabaja por su cuenta, con sus medios y su horario. Pero cuentan los hechos: si hay órdenes y horario fijo, un juez puede ver una relación laboral aunque el papel diga otra cosa.",
      ],
      [
        "¿Quién lo puede usar?",
        "Contadores, abogadas, arquitectos, diseñadoras, consultores y cualquier persona que cobre honorarios.",
      ],
    ],
  },
  {
    id: "rentaauto",
    tipo: "Contrato",
    seccion: "contratos",
    titulo: "Renta de auto para plataformas",
    pagina: "contrato-de-renta-de-auto-para-plataformas",
    nombre: "Contrato de renta de auto para plataformas",
    seo: "Contrato de renta de auto para Uber y DiDi en Word",
    resumen:
      "Para quien renta su auto a un conductor de plataforma: seguro, deducible, multas, reparaciones y accidentes. Versiones para CDMX y Edomex.",
    precio: 149,
    enlacePago: "https://payhip.com/b/1o7Xc", // venta real en Payhip
    aplica: DOS_ENTIDADES,
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene:
      "Contrato para cada entidad, revisión del auto, control de pagos, reporte de accidente, ejemplo lleno y guía",
    ley: "Código civil de cada entidad",
    descripcion:
      "Para quien renta su auto a un conductor de Uber, DiDi o inDrive y para quien lo maneja. Deja claro quién paga el seguro, el deducible, las multas y las reparaciones, y qué pasa si hay un accidente.",
    muestra: [
      "SEXTA. Seguro.",
      "El Arrendador contrata y paga la póliza de la carátula, que debe amparar los daños a terceros y el uso del vehículo en plataformas, y entrega al Conductor una copia. Mientras no haya un seguro vigente con esa cobertura, el vehículo no circula y no se cobra renta.",
    ],
    partes: [
      [
        "TERCERA. Renta",
        "Cuánto, qué día y cuándo no se cobra porque el auto no puede usarse.",
      ],
      ["CUARTA. Depósito", "Qué cubre y cuándo se devuelve."],
      [
        "QUINTA. Entrega y devolución",
        "Revisión del auto con fotos, al entregarlo y al devolverlo.",
      ],
      ["SEXTA. Seguro", "Quién paga la póliza y el deducible."],
      [
        "SÉPTIMA. Accidentes, robo y daños a terceros",
        "A quién avisar y quién responde.",
      ],
      ["OCTAVA. Mantenimiento y reparaciones", "Qué paga cada quien."],
      [
        "NOVENA. Multas y trámites",
        "Quién paga multas, tenencia y verificación.",
      ],
      [
        "Y siete cláusulas más",
        "Uso del auto, plazo, plataformas, localizador, terminación y las demás.",
      ],
    ],
    articulos: [
      [
        "Arts. 2398, CDMX, y 7.670, Estado de México",
        "Rentar es dar el uso temporal de una cosa por un precio cierto.",
      ],
      [
        "Arts. 2468, CDMX, y 7.708, Estado de México",
        "Se presume que el daño es a cargo de quien renta, si no prueba lo contrario.",
      ],
      [
        "Arts. 2480, CDMX, y 7.714, Estado de México",
        "No se puede subarrendar sin permiso.",
      ],
    ],
    busca: "coche carro vehículo taxi chofer alquiler flotilla",
    relacionados: ["conductores", "auto", "prestamo", "renta", "servicios"],
    juntos: ["conductores"],
    preguntas: [
      [
        "¿Quién paga el seguro?",
        "El dueño contrata y paga una póliza que cubra daños a terceros y el uso en plataformas. Sin ese seguro vigente, el auto no circula y no se cobra renta (cláusula SEXTA). El deducible se anota en la carátula.",
      ],
      [
        "¿Sirve para Uber, DiDi e inDrive?",
        "Sí. Es para quien renta su auto a un conductor de esas aplicaciones, y para quien lo maneja. Ninguna de esas empresas lo patrocina.",
      ],
    ],
  },
  {
    id: "local",
    tipo: "Contrato",
    seccion: "contratos",
    titulo: "Renta de local comercial",
    pagina: "contrato-de-renta-de-local-comercial",
    nombre: "Contrato de renta de local comercial",
    seo: "Contrato de renta de local comercial en Word (CDMX y Edomex)",
    resumen:
      "Para rentar local, oficina, consultorio o bodega en la CDMX y el Estado de México: uso de suelo, obras, depósito y salida. En Word, con guía.",
    precio: 149,
    enlacePago: "https://payhip.com/b/QHf7E", // venta real en Payhip
    aplica: DOS_ENTIDADES,
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene:
      "Contrato para cada entidad, acta de entrega, permiso para obras, recibos, cuenta del depósito, ejemplo lleno y guía",
    ley: "Código civil de cada entidad",
    descripcion:
      "Para rentar un local, una oficina, un consultorio o una bodega. Resuelve lo que más problemas causa: el uso de suelo, las obras, el aumento de la renta, el depósito y la salida antes de tiempo.",
    muestra: [
      "SEXTA. Uso de suelo, licencias y protección civil.",
      "Si el uso de suelo no permite el giro o la autoridad niega el permiso por una causa propia del local, el Arrendatario puede terminar el contrato sin pena. En ese caso recupera el depósito y no debe las rentas posteriores a la devolución.",
    ],
    partes: [
      ["PRIMERA. Local y giro", "Qué se renta y para qué negocio."],
      ["TERCERA. Aumento", "Una vez al año, en la proporción que acuerden."],
      ["CUARTA. Depósito", "Qué cubre y cuándo se devuelve."],
      [
        "SEXTA. Uso de suelo, licencias y protección civil",
        "Quién tramita cada papel y qué pasa si niegan el permiso.",
      ],
      [
        "SÉPTIMA. Obras y anuncios",
        "Qué necesita permiso por escrito y quién lo paga.",
      ],
      ["OCTAVA. Servicios y reparaciones", "Qué paga cada parte."],
      [
        "DÉCIMA QUINTA. Terminación",
        "Cómo salir antes y en qué casos se rescinde.",
      ],
      [
        "Y once cláusulas más",
        "Renta, plazo, seguro, traspaso, preferencia, obligado solidario, devolución del local y las demás.",
      ],
    ],
    articulos: [
      [
        "Arts. 2406, CDMX, y 7.671, Estado de México",
        "El contrato va por escrito. Si falta, se culpa al arrendador.",
      ],
      [
        "Arts. 2412, CDMX, y 7.686, Estado de México",
        "El arrendador entrega el local en estado de servir y lo conserva.",
      ],
      [
        "Arts. 2441, CDMX, y 7.683, Estado de México",
        "No se puede cambiar la forma del local sin permiso.",
      ],
      [
        "Arts. 2409, CDMX, y 7.682, Estado de México",
        "Si el local se vende, el contrato sigue.",
      ],
    ],
    busca: "alquiler arrendamiento negocio tienda inquilino",
    relacionados: ["socios", "renta", "obra", "terminos", "exclusiva"],
    juntos: ["obra"],
    preguntas: [
      [
        "¿Sirve para oficinas, consultorios y bodegas?",
        "Sí. Es para rentar un local, una oficina, un consultorio o una bodega. Para vivienda hay otro contrato, porque sigue otras reglas.",
      ],
      [
        "¿Qué pasa si niegan el permiso del giro?",
        "Si el uso de suelo no permite el giro, o la autoridad lo niega por una causa propia del local, quien renta puede terminar el contrato sin pena y recuperar el depósito (cláusula SEXTA).",
      ],
    ],
  },
  {
    id: "obra",
    tipo: "Contrato",
    seccion: "contratos",
    titulo: "Obra o remodelación a precio fijo",
    pagina: "contrato-de-obra-y-remodelacion",
    nombre: "Contrato de obra o remodelación a precio fijo",
    seo: "Contrato de obra y remodelación a precio fijo en Word",
    resumen:
      "Para construir, ampliar o remodelar con un precio que no sube solo: pagos por avance, órdenes de cambio, bitácora y garantía. CDMX y Edomex.",
    precio: 149,
    enlacePago: "https://payhip.com/b/B8Iez", // venta real en Payhip
    aplica: DOS_ENTIDADES,
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene:
      "Contrato para cada entidad, presupuesto, órdenes de cambio, bitácora, acta de entrega, ejemplo lleno y guía",
    ley: "Código civil de cada entidad",
    descripcion:
      "Para construir, ampliar o remodelar con un precio que no sube solo. Los pagos van por avances terminados, los cambios se firman antes de hacerse y la garantía queda por escrito.",
    muestra: [
      "CUARTA. Cambios.",
      "Ningún cambio se hace ni se cobra sin una orden del Anexo B firmada por las dos partes, con su precio y los días que agrega o quita. Así lo pide el artículo 2627 del Código Civil para el Distrito Federal. Lo que se haga sin orden no aumenta el precio.",
    ],
    partes: [
      [
        "SEGUNDA. Precio fijo",
        "No sube aunque suban los materiales o los salarios.",
      ],
      [
        "TERCERA. Pagos",
        "Anticipo, pagos por avances terminados y fondo de garantía.",
      ],
      ["CUARTA. Cambios", "Solo con una orden firmada, con precio y días."],
      [
        "SEXTA. Plazo y atrasos",
        "Cuándo empieza, cuándo se amplía y la pena por atraso.",
      ],
      [
        "SÉPTIMA. Permisos y seguridad",
        "Reglas de construcción y daños a vecinos.",
      ],
      [
        "DÉCIMA SEGUNDA. Revisión y entrega",
        "Visita, lista de detalles y acta firmada.",
      ],
      [
        "DÉCIMA TERCERA. Garantía",
        "Qué defectos se corrigen sin costo y en cuánto tiempo.",
      ],
      [
        "Y nueve cláusulas más",
        "Materiales, trabajadores, subcontratistas, riesgo, terminación y las demás.",
      ],
    ],
    articulos: [
      [
        "Arts. 2618, CDMX, y 7.838, Estado de México",
        "La obra a precio fijo en un inmueble va por escrito, con descripción detallada.",
      ],
      [
        "Arts. 2626, CDMX, y 7.846, Estado de México",
        "El precio fijo no aumenta.",
      ],
      [
        "Arts. 2634, CDMX, y 7.854, Estado de México",
        "Quien construye responde de los defectos aunque la obra ya se haya recibido.",
      ],
    ],
    busca:
      "albañil construcción casa reparación plomero electricista arquitecto",
    relacionados: ["local", "promesa", "servicios", "renta", "prestamo"],
    preguntas: [
      [
        "¿El precio puede subir a media obra?",
        "No, aunque suban los materiales o los salarios. Solo cambia con una orden firmada por los dos, con su precio y sus días (cláusulas SEGUNDA y CUARTA).",
      ],
      [
        "¿Quién responde si aparece un defecto después?",
        "Quien construyó, aunque la obra ya se haya recibido (artículos 2634 en la CDMX y 7.854 en el Estado de México). La cláusula DÉCIMA TERCERA dice qué se corrige sin costo y en cuánto tiempo.",
      ],
    ],
  },
  {
    id: "promesa",
    tipo: "Contrato",
    seccion: "contratos",
    titulo: "Promesa de compraventa de inmueble",
    pagina: "contrato-de-promesa-de-compraventa",
    nombre: "Contrato de promesa de compraventa de inmueble",
    seo: "Promesa de compraventa de casa o terreno en Word",
    resumen:
      "Para apartar casa, departamento o terreno mientras llega la escritura: anticipo, fecha límite y qué pasa si niegan el crédito. CDMX y Edomex.",
    precio: 149,
    enlacePago: "https://payhip.com/b/LMgY6", // venta real en Payhip
    aplica: DOS_ENTIDADES,
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene:
      "Contrato para cada entidad, lista de documentos, recibos, ampliación del plazo, terminación, ejemplo lleno y guía",
    ley: "Código civil de cada entidad",
    descripcion:
      "Para apartar una casa, un departamento o un terreno mientras llega la escritura. Protege el anticipo, fija la fecha límite y dice qué pasa si alguien se arrepiente, si niegan el crédito o si aparece un problema en los papeles.",
    muestra: [
      "SEXTA. Si se paga con crédito.",
      "Si la carátula indica que el resto se paga con un crédito, el Comprador lo solicita dentro de los diez días hábiles siguientes y entrega al Vendedor la respuesta por escrito. Si se lo niegan por una causa que no sea su culpa, cualquiera de las partes puede terminar el contrato sin pena y el Vendedor devuelve lo pagado dentro de los diez días hábiles siguientes.",
    ],
    partes: [
      [
        "PRIMERA. Promesa",
        "Uno promete vender y otro comprar, en un precio y un plazo.",
      ],
      [
        "TERCERA. Precio y pagos",
        "Precio fijo, anticipo y un recibo por cada pago.",
      ],
      [
        "CUARTA. Revisión de documentos",
        "Qué se entrega y qué pasa si aparece un problema.",
      ],
      ["QUINTA. Escritura", "Ante qué notario y a más tardar cuándo."],
      [
        "SEXTA. Si se paga con crédito",
        "Qué pasa con el anticipo si el banco dice que no.",
      ],
      [
        "NOVENA. Mientras llega la escritura",
        "No se puede vender, hipotecar ni rentar a alguien más.",
      ],
      [
        "DÉCIMA PRIMERA. Incumplimiento",
        "La pena, la devolución y cómo exigir la firma.",
      ],
      [
        "Y nueve cláusulas más",
        "Inmueble, gastos e impuestos, entrega, cónyuge y copropietarios, cesión, firmas y las demás.",
      ],
    ],
    articulos: [
      [
        "Art. 2246, CDMX",
        "La promesa va por escrito, con los elementos de la compraventa y un tiempo límite.",
      ],
      [
        "Arts. 7.526 a 7.528, Estado de México",
        "Además, las firmas se ratifican ante notario y la promesa se anota en el Registro Público.",
      ],
      [
        "Arts. 2247, CDMX, y 7.529, Estado de México",
        "Si alguien se niega a firmar la escritura, la puede firmar el juez, con los requisitos de cada entidad.",
      ],
    ],
    busca: "comprar vender enganche apartado hipoteca bienes raíces",
    relacionados: ["civil", "prestamo", "obra", "exclusiva", "local"],
    juntos: ["civil"],
    preguntas: [
      [
        "¿Qué pasa con mi anticipo si el banco no me presta?",
        "Si lo niegan por una causa que no sea tu culpa, puedes terminar el contrato sin pena y te devuelven lo pagado dentro de los diez días hábiles siguientes (cláusula SEXTA).",
      ],
      [
        "¿Basta con firmarla entre nosotros?",
        "En la Ciudad de México va por escrito, con los elementos de la compraventa y un tiempo límite. En el Estado de México, además, las firmas se ratifican ante notario y la promesa se anota en el Registro Público.",
      ],
    ],
  },
  {
    id: "exclusiva",
    tipo: "Contrato",
    seccion: "contratos",
    titulo: "Exclusividad inmobiliaria",
    pagina: "contrato-de-exclusividad-inmobiliaria",
    nombre: "Contrato de exclusividad inmobiliaria",
    seo: "Contrato de exclusividad inmobiliaria en Word",
    resumen:
      "Para encargar a un asesor la venta o renta de un inmueble. Protege la comisión y al dueño, con plan de promoción y registro de visitas.",
    precio: 149,
    enlacePago: "https://payhip.com/b/Y0G8a", // venta real en Payhip
    aplica: DOS_ENTIDADES,
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene:
      "Contrato para cada entidad, plan de promoción, formato de ofertas, registro de visitas, renovación, ejemplo lleno y guía",
    ley: "Código civil y ley inmobiliaria de cada entidad, Ley Federal de Protección al Consumidor y NOM-247-SE-2021",
    descripcion:
      "Para encargar a un asesor la venta o la renta de una casa, un departamento, un terreno o un local. Cuida a los dos: el asesor asegura la comisión de su trabajo, y el dueño sabe qué recibe, cuánto paga y cómo salir.",
    muestra: [
      "QUINTA. Comisión.",
      "El Asesor gana la comisión cuando se firma la operación con una persona que él presentó, o en los casos de las cláusulas SEGUNDA y SEXTA. Sin operación firmada no hay comisión.",
    ],
    partes: [
      [
        "SEGUNDA. Exclusividad",
        "Qué no puede hacer el dueño en el plazo, y a quién puede venderle sin pagar comisión.",
      ],
      [
        "TERCERA. Plan de promoción",
        "Acciones con fecha. Si no se cumplen, el dueño sale sin costo.",
      ],
      [
        "CUARTA. Precio y ofertas",
        "Toda oferta se entrega a más tardar el día hábil siguiente.",
      ],
      ["QUINTA. Comisión", "Cuándo se gana, cuándo se paga y qué no incluye."],
      [
        "SEXTA. Personas que presentó el Asesor",
        "La lista que evita el pleito de quién llevó al comprador.",
      ],
      [
        "NOVENA. Lo que el Asesor no puede hacer",
        "No firma por el dueño, no promete créditos y no discrimina.",
      ],
      [
        "DÉCIMA SEXTA. Cancelación y terminación",
        "Cinco días hábiles para cancelar sin dar motivo y sin costo.",
      ],
      [
        "Y trece cláusulas más",
        "Otros asesores, dinero de los interesados, visitas, certificación, datos personales, plazo, penas y las demás.",
      ],
    ],
    articulos: [
      [
        "Arts. 73 y 87, Ley Federal de Protección al Consumidor",
        "Quien promueve la venta de vivienda registra su contrato en Profeco. La guía dice cómo.",
      ],
      [
        "Arts. 6 y 8, Ley de Prestación de Servicios Inmobiliarios (CDMX)",
        "El asesor necesita certificación y registro.",
      ],
      [
        "Libro Décimo Noveno, Código Administrativo (Edomex)",
        "Certificación, registro y obligaciones del asesor.",
      ],
    ],
    busca:
      "inmobiliaria corredor agente bienes raíces broker comisión vender rentar casa departamento terreno profeco",
    relacionados: ["promesa", "renta", "local", "civil", "privacidad"],
    juntos: ["promesa"],
    preguntas: [
      [
        "¿El dueño puede cancelar?",
        "Sí. Tiene cinco días hábiles para cancelar sin dar motivo y sin costo. También sale sin costo si el asesor no cumple el plan de promoción.",
      ],
      [
        "¿Cuándo se gana la comisión?",
        "Cuando se firma la operación con una persona que presentó el asesor, o en los casos de las cláusulas SEGUNDA y SEXTA. Sin operación firmada no hay comisión.",
      ],
    ],
  },
  {
    id: "hogar",
    tipo: "Contrato",
    seccion: "contratos",
    titulo: "Contrato de trabajo del hogar",
    pagina: "contrato-de-trabajo-del-hogar",
    seo: "Contrato para trabajadora del hogar 2027 en Word y PDF",
    resumen:
      "Contrato para limpieza, cocina o cuidados, de planta o de entrada por salida. Con el salario mínimo de 2027 y los pasos para el alta en el IMSS.",
    precio: 99,
    enlacePago: "https://payhip.com/b/sm6p5", // venta real en Payhip
    calculadora: true,
    aplica: "Todo México",
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene: "Contrato, tres anexos, ejemplo lleno y guía",
    ley: "Ley Federal del Trabajo, artículos 331 a 343, y Ley del Seguro Social",
    descripcion:
      "Para la familia que contrata a una persona de limpieza, cocina o cuidados, de planta o de entrada por salida. La ley pide que se acuerde por escrito. Incluye el salario mínimo de 2027 y los pasos para darla de alta en el Seguro Social.",
    muestra: [
      "QUINTA. Descansos.",
      "La Persona Trabajadora descansa día y medio seguido cada semana, de preferencia sábado y domingo. Las partes pueden acumular los medios días cada dos semanas, pero siempre hay un día completo de descanso por semana.",
    ],
    partes: [
      [
        "PRIMERA. Trabajo del hogar",
        "Qué tareas incluye y qué no se puede pedir.",
      ],
      [
        "TERCERA. Jornada",
        "El horario de cada día y el descanso de quien vive en la casa.",
      ],
      [
        "SEXTA. Salario",
        "Cuánto se paga en dinero y cuál es el mínimo en 2027.",
      ],
      [
        "SÉPTIMA. Alimentos y alojamiento",
        "Comida como la de la familia y una habitación privada para quien vive ahí.",
      ],
      ["NOVENA. Seguridad social", "El alta en el IMSS desde el primer día."],
      [
        "DÉCIMA PRIMERA. Trato digno y privacidad",
        "Respeto de los dos lados y reglas sobre las cámaras.",
      ],
      [
        "DÉCIMA SEGUNDA. Terminación",
        "Con cuánto aviso termina y qué se paga.",
      ],
      [
        "Y siete cláusulas más",
        "Duración, horas extra, descansos, vacaciones, herramientas, beneficiarios y las demás.",
      ],
    ],
    articulos: [
      [
        "Arts. 331 y 331 Ter, Ley Federal del Trabajo",
        "Quién es persona trabajadora del hogar y qué debe decir el contrato.",
      ],
      [
        "Art. 337, Ley Federal del Trabajo",
        "Pide trato digno, habitación higiénica e inscripción en el IMSS.",
      ],
      [
        "Arts. 239-A a 239-C, Ley del Seguro Social",
        "La inscripción es desde el primer día y por los días trabajados.",
      ],
    ],
    busca: "empleada doméstica niñera cuidadora cocinera aseo empleo",
    relacionados: ["trabajo", "laboral", "finiquito", "kit", "servicios"],
    juntos: ["trabajo"],
    preguntas: [
      [
        "¿Sirve si trabaja de entrada por salida?",
        "Sí. Sirve para quien vive en la casa y para quien va por día.",
      ],
      [
        "¿Hay que darla de alta en el Seguro Social?",
        "Sí, desde el primer día y por los días trabajados (artículos 239-A a 239-C de la Ley del Seguro Social). La guía trae los pasos.",
      ],
    ],
  },
  {
    id: "socios",
    tipo: "Contrato",
    seccion: "contratos",
    titulo: "Convenio entre socios",
    pagina: "convenio-entre-socios",
    seo: "Convenio entre socios de un negocio en Word y PDF",
    resumen:
      "Para dos, tres o cuatro personas que inician un negocio: qué pone cada quien, cómo se reparte y qué pasa si alguien se va. Todo México.",
    precio: 149,
    enlacePago: "https://payhip.com/b/4sKNX", // venta real en Payhip
    aplica: "Todo México",
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene:
      "Convenio, aportaciones, reporte mensual, acta de acuerdos, salida de un socio, ejemplo lleno y guía",
    ley: "Ley General de Sociedades Mercantiles, asociación en participación",
    descripcion:
      "Para dos, tres o cuatro personas que inician un negocio y todavía no forman una empresa. Define qué pone cada quien, cómo se reparten las ganancias, quién decide y qué pasa si alguien se va.",
    muestra: [
      "QUINTA. Utilidades.",
      "La utilidad es lo cobrado menos los costos, los gastos, los impuestos y la reserva. Se reparte en la proporción y el periodo de la carátula, siempre que haya dinero para pagar las deudas del negocio. Ningún socio puede quedar excluido de las utilidades, conforme al artículo 17.",
    ],
    partes: [
      ["SEGUNDA. Aportaciones", "Qué pone cada quien y cuándo."],
      [
        "CUARTA. Cuentas claras",
        "Un reporte con los movimientos y el derecho a revisarlos.",
      ],
      ["QUINTA. Utilidades", "Cómo y cuándo se reparten."],
      ["SEXTA. Pérdidas", "Quien aporta no pierde más de lo que puso."],
      [
        "SÉPTIMA. Decisiones que toman todos",
        "Préstamos, gastos grandes, vender o cerrar.",
      ],
      [
        "DÉCIMA. Marca, redes y clientes",
        "De quién son el nombre, la página y las contraseñas.",
      ],
      [
        "DÉCIMA SEGUNDA. Salida de un socio",
        "Con cuánto aviso y cómo se calcula su parte.",
      ],
      [
        "Y diez cláusulas más",
        "Socio operador, impuestos, trabajo, confidencialidad, cierre del negocio y las demás.",
      ],
    ],
    articulos: [
      [
        "Art. 252",
        "Una persona da a otras, que aportan bienes o servicios, una participación en las ganancias y en las pérdidas.",
      ],
      [
        "Arts. 253 y 254",
        "No crea una empresa con personalidad propia. Va por escrito y no se registra.",
      ],
      ["Art. 258", "Un aportante no pierde más de lo que aportó."],
      ["Art. 17", "No vale dejar a un socio sin ganancias."],
    ],
    busca: "sociedad empresa inversión inversionista emprender",
    relacionados: ["digital", "nda", "local", "ianegocio", "prestamo"],
    juntos: ["nda"],
    preguntas: [
      [
        "¿Con esto ya tenemos una empresa?",
        "No. Es para quienes empiezan un negocio y todavía no forman una. No crea una empresa con personalidad propia y no se registra (artículos 253 y 254 de la Ley General de Sociedades Mercantiles).",
      ],
      [
        "¿Cuánto puede perder quien pone dinero?",
        "No más de lo que aportó (artículo 258).",
      ],
    ],
  },
  {
    id: "nda",
    tipo: "Contrato",
    seccion: "contratos",
    titulo: "Convenio de confidencialidad",
    pagina: "convenio-de-confidencialidad",
    seo: "Convenio de confidencialidad (NDA) en Word para México",
    resumen:
      "Para enseñar una idea, una receta, tus clientes o tu código antes de cerrar un trato. En Word y PDF, con ejemplo lleno y guía. Todo México.",
    precio: 99,
    enlacePago: "https://payhip.com/b/omxFO", // venta real en Payhip
    aplica: "Todo México",
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene: "Convenio, tres anexos, ejemplo lleno y guía",
    ley: "Ley Federal de Protección a la Propiedad Industrial",
    descripcion:
      "Para enseñar una idea, una receta, una lista de clientes o tu código antes de cerrar un trato. Dice qué es confidencial, para qué puede usarse, cuánto dura el secreto y qué pasa si alguien lo rompe.",
    muestra: [
      "SEGUNDA. Uso permitido.",
      "Quien recibe la información solo podrá usarla para evaluar el proyecto descrito en este convenio y la guardará en secreto durante el plazo de la carátula.",
    ],
    partes: [
      [
        "PRIMERA. Qué es confidencial",
        "Ideas, clientes, precios, código o lo que definan.",
      ],
      ["SEGUNDA. Uso permitido", "Para qué puede usarse y quién puede verla."],
      ["TERCERA. Excepciones", "Lo que ya era público o pide una autoridad."],
      ["CUARTA. Duración", "Cuánto tiempo hay que guardar el secreto."],
      ["QUINTA. Incumplimiento", "Qué pasa si alguien la comparte."],
      [
        "Y cuatro cláusulas más",
        "De quién es la información, datos personales, avisos y tribunales.",
      ],
    ],
    articulos: [
      [
        "Art. 163",
        "Es secreto industrial la información con valor por ser confidencial y que su dueño cuida con medidas para mantenerla así.",
      ],
      [
        "Art. 165",
        "Las cláusulas de confidencialidad deben precisar qué comprenden.",
      ],
      [
        "Art. 402",
        "Divulgar o usar un secreto sin permiso, para obtener un beneficio o causar un daño, puede ser delito.",
      ],
    ],
    busca: "nda secreto acuerdo idea",
    relacionados: ["socios", "servicios", "web", "cesion", "laboral"],
    preguntas: [
      [
        "¿Cuándo conviene firmarlo?",
        "Antes de enseñar la idea, la receta, la lista de clientes o el código. Dice qué es confidencial y para qué se puede usar.",
      ],
      [
        "¿Qué pasa si alguien rompe el secreto?",
        "El convenio dice la consecuencia. Además, divulgar o usar un secreto industrial sin permiso, para sacar un beneficio o causar un daño, puede ser delito (artículo 402 de la Ley Federal de Protección a la Propiedad Industrial).",
      ],
    ],
  },
  {
    id: "web",
    tipo: "Contrato",
    seccion: "contratos",
    titulo: "Desarrollo de página web",
    pagina: "contrato-de-desarrollo-de-pagina-web",
    nombre: "Contrato de desarrollo de página web",
    seo: "Contrato de desarrollo de página web en Word (México)",
    resumen:
      "Para quien hace páginas y para quien las encarga: entregas, pagos, cambios incluidos y de quién es el código. Versiones para CDMX y Edomex.",
    precio: 199,
    enlacePago: "https://payhip.com/b/LHtEe", // venta real en Payhip
    aplica: DOS_ENTIDADES,
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene: "Contrato para cada entidad, dos anexos, ejemplo lleno y guía",
    ley: "Ley Federal del Derecho de Autor y el código civil de cada entidad",
    descripcion:
      "Para quien hace páginas web y para quien las encarga. Deja por escrito qué se entrega, cuánto se paga, cuántos cambios incluye el precio y de quién es el código.",
    partes: [
      [
        "PRIMERA. Entregables y plazo",
        "Páginas, secciones y funciones, en una lista que firman los dos.",
      ],
      [
        "SEGUNDA. Precio y pago",
        "Anticipo al firmar, saldo al aceptar la página y qué pasa si un pago se atrasa.",
      ],
      [
        "TERCERA. Cambios y aceptación",
        "Cuántas rondas entran en el precio y cómo se cobra lo demás.",
      ],
      [
        "CUARTA. Contenido del Cliente",
        "El cliente entrega textos, fotos y logotipo, y responde por tener permiso de usarlos.",
      ],
      [
        "QUINTA. Derechos de autor",
        "Quién se queda con el código y desde cuándo. Eligen una de dos opciones.",
      ],
      [
        "SEXTA. Dominio y hospedaje",
        "Quedan a nombre del cliente, que paga las renovaciones.",
      ],
      [
        "SÉPTIMA. Terminación",
        "Qué se paga y qué se entrega si el proyecto se cancela.",
      ],
      [
        "Y ocho cláusulas más",
        "Garantía, confidencialidad, datos personales, responsabilidad y las demás.",
      ],
    ],
    articulos: [
      [
        "Art. 30",
        "Ceder los derechos exige un contrato por escrito. De palabra, la cesión es nula.",
      ],
      [
        "Art. 83",
        "Lo hecho por encargo es de quien lo encarga, salvo que pacten otra cosa.",
      ],
      [
        "Art. 103",
        "Los derechos sobre un programa se pueden ceder sin límite de tiempo.",
      ],
    ],
    busca: "sitio programador diseñador cliente",
    relacionados: ["freelance", "privacidad", "terminos", "cesion", "nda"],
    juntos: ["cesion"],
    preguntas: [
      [
        "¿De quién es el código?",
        "De quien elijan en la cláusula QUINTA: del cliente, desde que paga el total, o del desarrollador, que le da una licencia de uso.",
      ],
      [
        "¿Cuántos cambios incluye el precio?",
        "Los que anoten en la carátula. Lo que pase de ese número se cotiza aparte y se hace solo cuando el cliente lo aprueba por escrito.",
      ],
    ],
  },
  {
    id: "terminos",
    tipo: "Documento",
    seccion: "contratos",
    titulo: "Términos y condiciones para tienda en línea",
    pagina: "terminos-y-condiciones-para-tienda-en-linea",
    seo: "Términos y condiciones para tienda en línea en México",
    resumen:
      "Tres textos en Word para tu tienda: términos, devoluciones y diez avisos para pegar. Con las reglas de cobros recurrentes que rigen desde 2026.",
    precio: 149,
    enlacePago: "https://payhip.com/b/9XKAJ", // venta real en Payhip
    aplica: "Todo México",
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene:
      "Términos, política de devoluciones, diez textos para tu página, ejemplos llenos y guía",
    ley: "Ley Federal de Protección al Consumidor",
    descripcion:
      "Para quien vende por internet productos, archivos digitales, cursos o suscripciones. Tres textos listos para tu página, con las reglas de cobros recurrentes y cancelación que rigen desde 2026.",
    muestra: [
      "Si te arrepientes.",
      "Tienes cinco días hábiles desde la entrega para devolver tu compra sin dar explicaciones. Avísanos por correo o WhatsApp. Te devolvemos el precio completo con la misma forma de pago, a más tardar cinco días hábiles después de recibir el producto.",
    ],
    archivos: [
      [
        "Word.",
        "Términos y condiciones, cambios y devoluciones, y los diez textos para tu página, con lo que tú llenas marcado en amarillo. Si no tienes Word, se llenan gratis en Word en línea.",
      ],
      [
        "Ejemplos llenos.",
        "Uno de cada documento, en PDF, con datos inventados.",
      ],
      [
        "Guía.",
        "Dónde va cada texto, qué revisar antes de publicarlo y la ley.",
      ],
    ],
    partes: [
      [
        "Precios y pagos",
        "El total con impuestos, las formas de pago y la factura.",
      ],
      [
        "Entrega",
        "Productos físicos y digitales, y qué pasa si no llegan a tiempo.",
      ],
      [
        "Suscripciones",
        "Cobro automático solo con permiso, aviso cinco días antes y cancelación en cualquier momento.",
      ],
      [
        "Si te arrepientes",
        "Cómo se devuelve una compra y en cuánto tiempo regresa el dinero.",
      ],
      ["Garantía", "Noventa días y qué puede elegir quien compró."],
      [
        "Cambios y devoluciones",
        "Una página aparte, con los pasos y los plazos.",
      ],
      [
        "Diez textos para pegar",
        "Casillas, correos, avisos de renovación, bajas y promociones.",
      ],
    ],
    articulos: [
      [
        "Art. 76 Bis",
        "Reglas de las ventas por internet. Lo de cobros recurrentes y cancelación rige desde el 1 de enero de 2026.",
      ],
      [
        "Art. 56",
        "Da cinco días hábiles para arrepentirse en ventas a distancia.",
      ],
      [
        "Arts. 79, 92 y 92 Ter",
        "Garantías, reposición, devolución y bonificación.",
      ],
    ],
    busca: "ecommerce política reembolso devolución aviso legal",
    relacionados: ["privacidad", "digital", "web", "ianegocio", "cesion"],
    juntos: ["privacidad"],
    preguntas: [
      [
        "¿Sirve si vendo archivos digitales o suscripciones?",
        "Sí. Cubre productos físicos, archivos, cursos y suscripciones, con las reglas de cobros recurrentes que rigen desde el 1 de enero de 2026.",
      ],
      [
        "¿Cuántos días tiene el cliente para arrepentirse?",
        "Cinco días hábiles en las ventas a distancia (artículo 56 de la Ley Federal de Protección al Consumidor). El texto ya lo explica.",
      ],
    ],
  },
  {
    id: "cesion",
    tipo: "Contrato",
    seccion: "contratos",
    titulo: "Cesión de derechos de autor y licencia de uso",
    pagina: "contrato-de-cesion-de-derechos-de-autor",
    nombre: "Contrato de cesión de derechos de autor y licencia de uso",
    seo: "Cesión de derechos de autor: contrato en Word (México)",
    resumen:
      "Para diseño, fotografía o código: quién puede usar la obra, para qué y por cuánto tiempo. Cesión o licencia, en Word. Todo México.",
    precio: 99,
    enlacePago: "https://payhip.com/b/Cs3rX", // venta real en Payhip
    aplica: "Todo México",
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene:
      "Contrato, lista de obras, acta de entrega de archivos, autorización de imagen, recibo, ejemplo lleno y guía",
    ley: "Ley Federal del Derecho de Autor",
    descripcion:
      "Para quien diseña, fotografía o programa, y para quien le paga. Deja escrito quién puede usar el logo, las fotos o el código, para qué, por cuánto tiempo y si se puede registrar como marca.",
    muestra: [
      "SEGUNDA. Obras incluidas.",
      "Solo se incluyen las obras del Anexo A. Una obra futura se agrega con un documento firmado que describa sus características. No existe una cesión general de todo lo que el autor haga después, porque el artículo 34 de la ley la declara nula.",
    ],
    partes: [
      [
        "PRIMERA. Lo que se otorga",
        "Cesión, licencia exclusiva o licencia no exclusiva. Eligen una.",
      ],
      [
        "TERCERA. Usos, vigencia y territorio",
        "Para qué, por cuánto tiempo y dónde.",
      ],
      [
        "CUARTA. Derechos del autor",
        "El autor siempre es el autor y puede pedir que se le reconozca.",
      ],
      ["SEXTA. Pago", "Cuánto se paga y desde cuándo valen los derechos."],
      [
        "OCTAVA. Originalidad",
        "Qué es propio, qué es de otros y qué se hizo con inteligencia artificial.",
      ],
      [
        "NOVENA. Personas que aparecen",
        "La autorización de quien se reconozca en una foto o un video.",
      ],
      [
        "DÉCIMA. Registro como marca",
        "Si quien compra puede registrar el logotipo.",
      ],
      [
        "Y diez cláusulas más",
        "Obras incluidas, modificaciones, entrega de archivos, registro del contrato, incumplimiento y las demás.",
      ],
    ],
    articulos: [
      [
        "Art. 30",
        "La cesión y las licencias van por escrito; si no, son nulas.",
      ],
      [
        "Art. 31",
        "El autor tiene derecho a que le paguen y no puede renunciar a ello.",
      ],
      [
        "Art. 32",
        "Para que valga frente a otras personas, la cesión se inscribe en el Registro Público del Derecho de Autor.",
      ],
      ["Art. 33", "Si no se escribe el plazo, son cinco años."],
    ],
    busca: "logotipo diseño ilustración video música licencia programador",
    relacionados: ["freelance", "web", "servicios", "nda", "digital"],
    juntos: ["web"],
    preguntas: [
      [
        "¿Se pueden ceder los derechos de palabra?",
        "No. La cesión y las licencias van por escrito; si no, son nulas (artículo 30 de la Ley Federal del Derecho de Autor).",
      ],
      [
        "¿Por cuánto tiempo se ceden?",
        "Por el que escriban. Si no ponen plazo, la ley dice cinco años (artículo 33).",
      ],
    ],
  },
  {
    id: "privacidad",
    tipo: "Aviso",
    seccion: "contratos",
    titulo: "Aviso de privacidad",
    pagina: "aviso-de-privacidad",
    nombre: "Aviso de privacidad para tu negocio",
    seo: "Aviso de privacidad en Word: página, tienda y consultorio",
    resumen:
      "Tres avisos de privacidad completos, con su versión corta para formularios y WhatsApp. Siguen la ley mexicana y su reforma de noviembre de 2025.",
    precio: 99,
    enlacePago: "https://payhip.com/b/ST0ks", // venta real en Payhip
    aplica: "Todo México",
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene:
      "Tres avisos, hoja de consentimiento, solicitud ARCO, ejemplos llenos y guía",
    ley: "Ley Federal de Protección de Datos Personales en Posesión de los Particulares",
    descripcion:
      "Tres avisos completos, para página web, tienda en línea y consultorio, cada uno con su versión corta para el formulario y para WhatsApp. Siguen la ley federal de datos personales, con su reforma de noviembre de 2025.",
    muestra: [
      "Para qué usamos tus datos.",
      "Al comprar después de conocer este aviso, usamos tus datos para entregarte tu compra, mandarte tu comprobante y responder tus dudas. Solo si marcas la casilla, también los usamos para avisarte de novedades y promociones.",
    ],
    archivos: [
      [
        "Word.",
        "Los tres avisos y la solicitud ARCO, con lo que tú llenas marcado en amarillo. Si no tienes Word, se llenan gratis en Word en línea.",
      ],
      [
        "PDF para imprimir.",
        "El aviso para consultorio, con la hoja que firma el paciente, y la solicitud ARCO.",
      ],
      ["Ejemplos llenos.", "Uno de cada documento, con datos inventados."],
      [
        "Guía.",
        "Qué contestar antes de escribir, dónde va cada texto y la ley.",
      ],
    ],
    partes: [
      ["Quién eres", "Tu identidad y tu domicilio."],
      ["Qué datos pides", "Y cuáles son sensibles."],
      ["Para qué los usas", "Separa lo necesario de lo que requiere permiso."],
      [
        "Derechos ARCO",
        "Cómo piden acceso, rectificación, cancelación u oposición.",
      ],
      ["Cambios", "Cómo avisas si el texto cambia."],
      [
        "Textos cortos",
        "Para el formulario, la casilla de permiso y el primer mensaje de WhatsApp.",
      ],
    ],
    articulos: [
      [
        "Arts. 14 a 16",
        "Ordenan el aviso, lo que debe decir y cuándo basta mostrar primero el corto.",
      ],
      [
        "Art. 8",
        "Los datos de salud piden consentimiento expreso, por escrito y con firma.",
      ],
      [
        "Arts. 21 a 34",
        "Regulan los derechos ARCO: requisitos, plazos y costos.",
      ],
    ],
    busca: "datos personales arco formulario",
    relacionados: ["terminos", "digital", "web", "ianegocio", "servicios"],
    juntos: ["terminos"],
    preguntas: [
      [
        "¿Cuál de los tres avisos me toca?",
        "Hay uno para página web, uno para tienda en línea y uno para consultorio. Cada uno trae su versión corta para el formulario y para WhatsApp.",
      ],
      [
        "¿Y si pido datos de salud?",
        "Usa el de consultorio. Los datos de salud piden consentimiento expreso, por escrito y con firma (artículo 8), y aquí viene la hoja para pedirlo.",
      ],
    ],
  },
  {
    id: "digital",
    tipo: "Compendio",
    seccion: "compendios",
    titulo: "Negocio digital",
    pagina: "leyes-para-vender-por-internet",
    subtitulo:
      "Las cuatro leyes de quien vende por internet, con una guía que las explica",
    seo: "Leyes para vender por internet en México, explicadas",
    resumen:
      "Consumidor, datos personales, derecho de autor y comercio electrónico en un PDF de 391 páginas, con guía, 153 notas y 19 textos para copiar.",
    precio: 179,
    enlacePago: "https://payhip.com/b/nt4mM", // venta real en Payhip
    aplica: "Todo México",
    formato: "PDF",
    paginas: "391",
    edicion: "Diciembre de 2026",
    contiene:
      "Guía de 11 capítulos, 19 textos para copiar, 4 leyes y 153 notas",
    descripcion:
      "Qué debe decir tu página, cómo se cobra una suscripción, qué contestar cuando te piden el dinero de regreso y a dónde ir si te copian. Primero te lo explica con el ejemplo de una tienda y después te da las leyes, con notas. No trata impuestos ni registro de marca. No sustituye la asesoría de un abogado.",
    partes: [
      ["LFPC", "Ley Federal de Protección al Consumidor"],
      [
        "LFPDPPP",
        "Ley Federal de Protección de Datos Personales en Posesión de los Particulares",
      ],
      ["LFDA", "Ley Federal del Derecho de Autor"],
      [
        "CCom",
        "Código de Comercio: 94 artículos sobre comercio electrónico, ventas y plazos",
      ],
    ],
    guia: [
      "¿La ley te ve como negocio?",
      "Tu página en regla",
      "El precio completo",
      "El clic que obliga",
      "Promociones, anuncios y reseñas",
      "Suscripciones y cobros automáticos",
      "Devoluciones, garantías y quejas",
      "Los datos de tus clientes",
      "Fotos, textos, logo y código",
      "Si te copian o te acusan",
      "Si llega una queja o la Profeco",
    ],
    busca: "ecommerce tienda en línea reembolso devolución demanda",
    relacionados: [
      "terminos",
      "privacidad",
      "freelance",
      "ianegocio",
      "cesion",
    ],
    juntos: ["terminos"],
    preguntas: [
      [
        "¿Qué trae que no encuentre gratis?",
        "El texto de la ley es público. Aquí viene junto, con una guía de 11 capítulos, 153 notas en palabras de todos los días y 19 textos para copiar.",
      ],
      [
        "¿Habla de impuestos o de registrar una marca?",
        "No. Esos dos temas no están en este compendio.",
      ],
    ],
  },
  {
    id: "trabajo",
    tipo: "Compendio",
    seccion: "compendios",
    titulo: "Trabajo y seguridad social",
    pagina: "ley-federal-del-trabajo-y-seguro-social",
    subtitulo:
      "Ley Federal del Trabajo, del Seguro Social y del Infonavit, con una guía que las explica",
    seo: "Ley Federal del Trabajo y del Seguro Social, explicadas",
    resumen:
      "Las tres leyes de quien trabaja y de quien paga, con guía de 12 capítulos, cuentas hechas y 209 notas. PDF de 899 páginas, al día para 2027.",
    precio: 179,
    enlacePago: "https://payhip.com/b/kMRpO", // venta real en Payhip
    calculadora: true,
    aplica: "Todo México",
    formato: "PDF",
    paginas: "899",
    edicion: "Diciembre de 2026",
    contiene:
      "Guía de 12 capítulos, 11 textos para copiar, 3 leyes y 209 notas",
    descripcion:
      "Cuánto cuesta de verdad un sueldo, qué toca en un finiquito, qué hacer cuando alguien se accidenta y a dónde ir si no hay acuerdo. Primero te lo explica con el caso de una cafetería, con todas las cuentas, y después te da las leyes con notas. Incluye lo que cambia en 2027. No trata el impuesto sobre la renta ni a trabajadores del gobierno. No sustituye la asesoría de un abogado.",
    partes: [
      [
        "LFT",
        "Ley Federal del Trabajo, sin las tablas de enfermedades del artículo 513",
      ],
      ["LSS", "Ley del Seguro Social"],
      ["Infonavit", "Ley del Infonavit"],
    ],
    guia: [
      "¿Hay relación de trabajo?",
      "Contratar bien en cinco días",
      "Las horas",
      "El sueldo y el recibo",
      "Aguinaldo, vacaciones y utilidades",
      "El IMSS en números",
      "Enfermedad, accidente y embarazo",
      "Trabajos con reglas propias",
      "Un lugar donde se pueda trabajar",
      "Terminar bien",
      "Cuando ya hay conflicto",
      "Tu retiro, un mal momento y tu casa",
    ],
    busca:
      "empleo empleado empleada patrón despido renuncia indemnización jubilación pensión incapacidad maternidad",
    relacionados: ["finiquito", "laboral", "pension", "kit", "civil"],
    juntos: ["finiquito"],
    preguntas: [
      [
        "¿Qué trae que no encuentre gratis?",
        "El texto de la ley es público. Aquí viene con una guía de 12 capítulos y sus cuentas hechas, 209 notas y 11 textos para copiar.",
      ],
      [
        "¿Trae lo que cambia en 2027?",
        "Sí. No trata el impuesto sobre la renta ni a trabajadores del gobierno.",
      ],
    ],
  },
  {
    id: "civil",
    tipo: "Compendio",
    seccion: "compendios",
    titulo: "Civil y familiar CDMX",
    pagina: "codigo-civil-y-familiar-cdmx",
    subtitulo:
      "Los dos códigos de los juicios civiles y familiares, con una guía que los explica",
    seo: "Código Civil CDMX y Código Nacional, explicados en PDF",
    resumen:
      "Contratos, herencias, divorcios y juicios civiles en la capital: los dos códigos completos, con guía de 12 capítulos y 325 notas.",
    precio: 179,
    enlacePago: "https://payhip.com/b/Uwexd", // venta real en Payhip
    aplica: SOLO_CDMX,
    formato: "PDF",
    paginas: "1,351",
    edicion: "Diciembre de 2026",
    contiene:
      "Guía de 12 capítulos, 11 textos para copiar, 4,085 artículos y 325 notas",
    descripcion:
      "Para contratos, herencias, divorcios y juicios civiles en la capital. Los dos códigos, completos y con la fecha de su última reforma, y una guía que explica con una sola familia de ejemplo qué hacer con ellos. También trae la reforma de rentas que empieza el 19 de junio de 2027. No sustituye la asesoría de un abogado.",
    partes: [
      [
        "CC",
        "Código Civil para el Distrito Federal, vigente en la Ciudad de México",
      ],
      ["CNPCF", "Código Nacional de Procedimientos Civiles y Familiares"],
    ],
    guia: [
      "Qué código toca, y desde cuándo",
      "Un contrato que se sostiene",
      "Comprar una casa",
      "Rentar, hoy y desde junio de 2027",
      "Prestar, garantizar y responder por un daño",
      "Vivir en pareja",
      "El divorcio",
      "Alimentos: la pensión, con números",
      "Hijas e hijos",
      "Tu nombre, tus decisiones y tu seguridad",
      "Testamento y herencia",
      "Un juicio, paso a paso",
    ],
    busca:
      "matrimonio concubinato custodia hijos demanda juicio notaría desalojo",
    relacionados: ["rentas", "promesa", "prestamo", "renta", "abogados"],
    juntos: ["abogados"],
    preguntas: [
      [
        "¿Sirve fuera de la Ciudad de México?",
        "Está hecho para la capital: el Código Civil es el de la Ciudad de México, y la guía explica los asuntos de ahí.",
      ],
      [
        "¿Cómo encuentro un artículo entre 1,351 páginas?",
        "Trae un índice por tema. También puedes buscar una palabra o un número de artículo dentro del PDF.",
      ],
    ],
  },
];
