/* =========================================================
   Catálogo de la tienda.
   Para agregar un producto: copia un bloque, cambia sus datos
   y guarda su portada en images/portadas/<id>.webp
   El "id" va sin espacios, sin acentos y sin guiones.

   Cada producto está en uno de estos dos estados:
   - Próximamente: lleva la línea  enPreparacion: true,
   - A la venta:   borra esa línea y pon su enlace de Payhip:
                   enlacePago: 'https://payhip.com/b/XXXXX',

   En "busca" van otras palabras con que la gente lo puede buscar.
   En "relacionados", los id que salen al final de su página, en
   "También te puede servir".
   Con  precio: 0,  sale como "Gratis" y su botón dice "Descargar gratis".
   Con  calculadora: true,  su página invita a usar la calculadora
   de finiquito.
   ========================================================= */

const CORREO = "jonathan.lopez05@icloud.com";

// Pase anual: todos los contratos y compendios, con sus versiones nuevas
// durante un año. Su enlace de Payhip va entre las comillas.
// Si se queda vacío, el botón de su página dice "Avísame".
const PASE = {
  precio: 599,
  enlacePago: "https://payhip.com/b/RFkAB",
};

// El carrito, el pago y la biblioteca son de prueba, no cobran.
// Con "false" quedan ocultos; con "true" vuelven a aparecer.
const CARRITO_ACTIVO = false;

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

const CATEGORIAS = {
  todo: { titulo: "Toda la tienda", intro: "" },
  ebooks: {
    titulo: "Ebooks",
    intro:
      "De derecho, de inteligencia artificial y de desarrollo web. Los compras una vez y son tuyos.",
  },
  contratos: {
    titulo: "Contratos",
    intro:
      "Contratos, convenios, cartas y avisos en Word, con un ejemplo lleno, una guía y la ley en que se basan. Los que se firman en papel también traen un PDF para imprimir.",
  },
  compendios: {
    titulo: "Compendios de leyes",
    intro:
      "El texto de la ley es público. Aquí lo encuentras junto, con una guía que lo explica, notas, índice por tema y la fecha de su última reforma.",
  },
  desarrollo: {
    titulo: "Desarrollo web",
    intro: "Para aprender, cobrar y proteger lo que programas.",
  },
  ia: {
    titulo: "Inteligencia artificial",
    intro:
      "Paso a paso, para tu trabajo diario, para tu negocio y para el despacho.",
  },
};

const PRODUCTOS = [
  {
    id: "claude",
    tipo: "Ebook",
    categorias: ["ebooks", "ia"],
    titulo: "Imagínalo. Dilo. Y se hace.",
    precio: 149,
    enlacePago: "https://payhip.com/b/bPW9K", // venta real en Payhip
    formato: "PDF",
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
  },
  {
    id: "abogados",
    tipo: "Ebook",
    categorias: ["ebooks", "ia"],
    titulo: "Pídelo. Compruébalo. Fírmalo.",
    precio: 199,
    enlacePago: "https://payhip.com/b/RcB8k", // venta real en Payhip
    formato: "PDF",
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
  },
  {
    id: "ianegocio",
    tipo: "Ebook",
    categorias: ["ebooks", "ia"],
    titulo: "IA para tu negocio",
    precio: 149,
    enlacePago: "https://payhip.com/b/4xHoh", // venta real en Payhip
    formato: "PDF",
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
  },
  {
    id: "rentas",
    tipo: "Ebook",
    categorias: ["ebooks"],
    titulo: "Ley de Rentas explicada",
    precio: 129,
    enlacePago: "https://payhip.com/b/514Qx", // venta real en Payhip
    aplica: SOLO_CDMX,
    formato: "PDF",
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
  },
  {
    id: "finiquito",
    tipo: "Ebook",
    categorias: ["ebooks"],
    titulo: "Finiquito y liquidación",
    precio: 99,
    enlacePago: "https://payhip.com/b/gG4uB", // venta real en Payhip
    calculadora: true,
    aplica: "Todo México",
    formato: "PDF",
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
  },
  {
    id: "pension",
    tipo: "Ebook",
    categorias: ["ebooks"],
    titulo: "Tu pensión del IMSS",
    precio: 129,
    enlacePago: "https://payhip.com/b/1gTq5", // venta real en Payhip
    aplica: "Todo México",
    formato: "PDF",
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
  },
  {
    id: "conductores",
    tipo: "Ebook",
    categorias: ["ebooks"],
    titulo: "Conductores y repartidores de plataformas",
    precio: 99,
    enlacePago: "https://payhip.com/b/LwQOn", // venta real en Payhip
    aplica: "Todo México",
    formato: "PDF",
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
  },
  {
    id: "primera",
    tipo: "Ebook",
    categorias: ["ebooks", "desarrollo"],
    titulo: "Tu primera página web",
    precio: 149,
    enlacePago: "https://payhip.com/b/gfxB6", // venta real en Payhip
    formato: "PDF y ZIP",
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
  },
  {
    id: "segunda",
    tipo: "Ebook",
    categorias: ["ebooks", "desarrollo"],
    titulo: "JavaScript para tu segunda página web",
    precio: 149,
    enlacePago: "https://payhip.com/b/x8CGT", // venta real en Payhip
    formato: "PDF y ZIP",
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
  },
  {
    id: "freelance",
    tipo: "Ebook",
    categorias: ["ebooks", "desarrollo"],
    titulo: "Lo legal del freelance web",
    precio: 199,
    enlacePago: "https://payhip.com/b/iedq0", // venta real en Payhip
    formato: "PDF",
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
  },
  {
    id: "renta",
    tipo: "Contrato",
    categorias: ["contratos"],
    titulo: "Arrendamiento de casa habitación",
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
  },
  {
    id: "laboral",
    tipo: "Contrato",
    categorias: ["contratos"],
    titulo: "Contrato individual de trabajo",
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
  },
  {
    id: "kit",
    tipo: "Kit",
    categorias: ["contratos"],
    titulo: "Kit 46 horas",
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
  },
  {
    id: "prestamo",
    tipo: "Contrato",
    categorias: ["contratos"],
    titulo: "Préstamo con pagaré",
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
  },
  {
    id: "cartas",
    tipo: "Cartas",
    categorias: ["contratos"],
    titulo: "Cuatro cartas listas para llenar",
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
  },
  {
    id: "auto",
    tipo: "Contrato",
    categorias: ["contratos"],
    titulo: "Compraventa de auto usado",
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
  },
  {
    id: "servicios",
    tipo: "Contrato",
    categorias: ["contratos"],
    titulo: "Prestación de servicios profesionales",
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
  },
  {
    id: "rentaauto",
    tipo: "Contrato",
    categorias: ["contratos"],
    titulo: "Renta de auto para plataformas",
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
  },
  {
    id: "local",
    tipo: "Contrato",
    categorias: ["contratos"],
    titulo: "Renta de local comercial",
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
  },
  {
    id: "obra",
    tipo: "Contrato",
    categorias: ["contratos"],
    titulo: "Obra o remodelación a precio fijo",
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
  },
  {
    id: "promesa",
    tipo: "Contrato",
    categorias: ["contratos"],
    titulo: "Promesa de compraventa de inmueble",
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
  },
  {
    id: "exclusiva",
    tipo: "Contrato",
    categorias: ["contratos"],
    titulo: "Exclusividad inmobiliaria",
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
  },
  {
    id: "hogar",
    tipo: "Contrato",
    categorias: ["contratos"],
    titulo: "Contrato de trabajo del hogar",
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
  },
  {
    id: "socios",
    tipo: "Contrato",
    categorias: ["contratos"],
    titulo: "Convenio entre socios",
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
  },
  {
    id: "nda",
    tipo: "Contrato",
    categorias: ["contratos"],
    titulo: "Convenio de confidencialidad",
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
  },
  {
    id: "web",
    tipo: "Contrato",
    categorias: ["contratos", "desarrollo"],
    titulo: "Desarrollo de página web",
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
  },
  {
    id: "terminos",
    tipo: "Documento",
    categorias: ["contratos", "desarrollo"],
    titulo: "Términos y condiciones para tienda en línea",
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
  },
  {
    id: "cesion",
    tipo: "Contrato",
    categorias: ["contratos", "desarrollo"],
    titulo: "Cesión de derechos de autor y licencia de uso",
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
  },
  {
    id: "privacidad",
    tipo: "Aviso",
    categorias: ["contratos", "desarrollo"],
    titulo: "Aviso de privacidad",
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
  },
  {
    id: "digital",
    tipo: "Compendio",
    categorias: ["compendios", "desarrollo"],
    titulo: "Negocio digital",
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
  },
  {
    id: "trabajo",
    tipo: "Compendio",
    categorias: ["compendios"],
    titulo: "Trabajo y seguridad social",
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
  },
  {
    id: "civil",
    tipo: "Compendio",
    categorias: ["compendios"],
    titulo: "Civil y familiar CDMX",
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
  },
];
