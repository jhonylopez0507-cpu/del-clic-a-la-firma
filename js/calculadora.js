/* =========================================================
   La página de la calculadora de finiquito.
   1. Textos que cambian según el caso y quién hace la cuenta
   2. Ayudas
   3. Leer el formulario
   4. Pintar la hoja
   5. Lo que sigue: fechas, mensaje y libro
   6. Acciones y arranque

   Las cuentas están en js/finiquito.js. Nada de lo que se
   escribe sale del dispositivo.
   ========================================================= */

'use strict';

/* ---------- 1. Textos ---------- */
const EXPLICA = {
  renuncia: 'Toca el finiquito completo. La prima de antigüedad, solo desde los 15 años de trabajo.',
  sincausa: 'No hubo un motivo de ley o no se entregó por escrito. Al finiquito se suman tres meses de salario y la prima de antigüedad.',
  concausa: 'Hubo una causa del artículo 47 y un aviso por escrito. Toca el finiquito y también la prima de antigüedad.',
  acuerdo: 'Toca el finiquito y lo que las dos partes pacten. Conviene firmarlo en el Centro de Conciliación.',
  contrato: 'Se acabó la obra o el plazo pactado. Si el trabajo sigue, el contrato también sigue.',
  culpa: 'El patrón bajó el sueldo, no pagó, maltrató o puso en riesgo a la persona. Se cobra como un despido si la salida fue dentro de los 30 días siguientes.',
  cierre: 'Tocan tres meses de salario y la prima de antigüedad. El cierre debe ser real y pasar por el Tribunal.',
  maquina: 'Tocan cuatro meses de salario, veinte días por año y la prima de antigüedad.',
  enfermedad: 'La enfermedad o el accidente no fue por el trabajo. Toca un mes de salario y doce días por año.',
  muerte: 'Lo cobra la familia: lo pendiente, el finiquito y la prima de antigüedad, sin importar cuántos años llevaba.',
};

const AVISOS = {
  minimo: (aviso) => `El sueldo queda por debajo del mínimo, que es de ${pesos(aviso.minimo)} al día. Nadie puede pagar menos por una jornada completa: también se puede reclamar la diferencia.`,
  uma: (aviso) => `La UMA cambia el 1 de febrero de 2027 y todavía no se publica. El impuesto está calculado con la anterior, ${pesos(aviso.uma)}. Las demás cantidades no cambian.`,
  quince: (aviso) => `Falta poco para los 15 años. Al cumplirlos, el ${fechaEnLetra(aviso.fecha)}, la prima de antigüedad también toca al renunciar.`,
  menosDeUnAnio: () => 'La persona lleva menos de un año. Si el patrón se niega a que regrese, también tocan los veinte días por año (artículo 49).',
  muerte: () => 'El impuesto depende de quién reciba el dinero, por eso no se calcula aquí.',
};

// Caso que se muestra mientras no hay datos
const EJEMPLO = { fechaEntrada: '2021-01-15', fechaSalida: '2027-06-30', sueldo: '18,000', periodo: 'mes' };
const LLAVE = 'delclicalafirma.calculadora';

/* ---------- 2. Ayudas ---------- */
const $ = (selector, raiz = document) => raiz.querySelector(selector);
const $$ = (selector, raiz = document) => [...raiz.querySelectorAll(selector)];
const formulario = $('#formulario');
const campo = (nombre) => formulario.elements[nombre];
const quieto = matchMedia('(prefers-reduced-motion: reduce)');

function crear(etiqueta, clase = '', texto = '') {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (texto) elemento.textContent = texto;
  return elemento;
}

const pesos = (numero) => '$' + numero.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const cifra = (numero, decimales = 2) => numero.toLocaleString('es-MX', { maximumFractionDigits: decimales });
const plural = (cantidad, uno, varios) => `${cifra(cantidad)} ${cantidad === 1 ? uno : varios}`;
const enUtc = (texto, opciones) => leerFecha(texto).toLocaleDateString('es-MX', { timeZone: 'UTC', ...opciones });
const fechaEnLetra = (texto) => enUtc(texto, { day: 'numeric', month: 'long', year: 'numeric' });

// "18,000.50" -> 18000.5
function numeroDe(nombre) {
  const numero = parseFloat(String(campo(nombre).value).replace(/[^\d.]/g, ''));
  return Number.isFinite(numero) ? numero : 0;
}

let temporizador;
function avisar(mensaje) {
  const caja = $('#notificacion');
  caja.textContent = mensaje;
  caja.classList.add('notificacion--visible');
  clearTimeout(temporizador);
  temporizador = setTimeout(() => caja.classList.remove('notificacion--visible'), 3500);
}

/* ---------- 3. Leer el formulario ---------- */
const salidaElegida = () => (campo('salida').value === 'otro' ? campo('otro').value : campo('salida').value);

function leerDatos() {
  return {
    quien: campo('quien').value,
    salida: salidaElegida(),
    fechaEntrada: campo('fechaEntrada').value,
    fechaSalida: campo('fechaSalida').value,
    sueldo: numeroDe('sueldo'),
    periodo: campo('periodo').value,
    frontera: campo('frontera').checked,
    hogar: campo('hogar').checked,
    veinteDias: campo('veinteDias').checked,
    porTiempo: campo('porTiempo').checked,
    mesesJuicio: Number(campo('mesesJuicio').value),
    compensacion: numeroDe('compensacion'),
    diasSinPagar: numeroDe('diasSinPagar'),
    vacacionesPendientes: numeroDe('vacacionesPendientes'),
    vacacionesTomadas: numeroDe('vacacionesTomadas'),
    diasAguinaldo: numeroDe('diasAguinaldo') || 15,
    diasVacaciones: numeroDe('diasVacaciones'),
    primaVacacional: numeroDe('primaVacacional') || 25,
    comisiones: numeroDe('comisiones'),
    extras: numeroDe('extras'),
    otros: numeroDe('otros'),
    aguinaldoPagado: campo('aguinaldoPagado').checked,
    oferta: numeroDe('oferta'),
  };
}

// Devuelve el error de las fechas, o un texto vacío si están bien
function errorDeFechas({ fechaEntrada, fechaSalida }) {
  const salida = leerFecha(fechaSalida);
  const entrada = leerFecha(fechaEntrada);
  if (salida && fechaSalida < SALIDA_MINIMA) return 'La calculadora trabaja con salidas desde el 1 de enero de 2026. Revisa el último día de trabajo.';
  if (salida && fechaSalida > SALIDA_MAXIMA) return 'La calculadora llega hasta el 31 de diciembre de 2027. Revisa el último día de trabajo.';
  if (salida && entrada && entrada > salida) return 'El último día de trabajo no puede ser anterior al primero.';
  return '';
}

function guardar() {
  try {
    const valores = Object.fromEntries($$('input, select', formulario).filter((c) => c.type !== 'radio' || c.checked).map((c) => [c.name, c.type === 'checkbox' ? c.checked : c.value]));
    sessionStorage.setItem(LLAVE, JSON.stringify(valores)); // se borra al cerrar la pestaña
  } catch (error) {
    // Si el navegador no deja guardar, la calculadora funciona igual
  }
}

function ponerValores(valores) {
  Object.entries(valores).forEach(([nombre, valor]) => {
    const control = campo(nombre);
    if (!control) return;
    if (control.type === 'checkbox') control.checked = Boolean(valor);
    else control.value = valor;
  });
}

function recuperar() {
  try {
    const valores = JSON.parse(sessionStorage.getItem(LLAVE));
    if (valores) ponerValores(valores);
  } catch (error) {
    // Sin datos guardados se empieza en blanco
  }
}

/* ---------- 4. Pintar la hoja ---------- */
const textoDeTiempo = ({ anios, dias }) => {
  if (dias >= 365) return plural(anios + 1, 'año justo', 'años justos');
  return [anios ? plural(anios, 'año', 'años') : '', plural(dias, 'día', 'días')].filter(Boolean).join(' y ');
};

// La operación de cada renglón, con sus números
function operacionDe(r, tiempo) {
  const anios = `${cifra(tiempo.conFraccion, 4)} años`;
  const dias = `${cifra(r.dias || 0)} días`;
  switch (r.id) {
    case 'dias':
    case 'atrasadas':
      return `${plural(r.dias, 'día', 'días')} × ${pesos(r.tarifa)}`;
    case 'aguinaldo':
      return `${cifra(r.deDias)} días × ${r.porDias} ÷ 365 = ${dias}, a ${pesos(r.tarifa)}`;
    case 'vacaciones':
      return `${cifra(r.deDias)} días × ${r.porDias} ÷ 365${r.tomadas ? `, menos ${cifra(r.tomadas)} ya tomados,` : ''} = ${dias}, a ${pesos(r.tarifa)}`;
    case 'prima':
      return `${cifra(r.porcentaje)} % del pago de las vacaciones`;
    case 'meses':
      return `${cifra(r.dias)} días × ${pesos(r.tarifa)}, el salario integrado`;
    case 'veinte':
      return `20 días × ${anios} × ${pesos(r.tarifa)}`;
    case 'plazo':
      return r.concepto.startsWith('Mitad') ? `${r.trabajados} días ÷ 2 × ${pesos(r.tarifa)}` : `${dias} × ${pesos(r.tarifa)}`;
    case 'antiguedad':
      return `12 días × ${anios} × ${pesos(r.tarifa)}${r.topada ? ', el tope de ley' : ''}`;
    case 'vencidos':
      return `${dias} × ${pesos(r.tarifa)}. La ley paga hasta doce meses`;
    case 'intereses':
      return `Sobre quince meses de salario, ${plural(r.meses, 'mes', 'meses')}`;
    default:
      return '';
  }
}

function crearRenglon({ concepto, monto, operacion = '', ley = '', clase = '' }) {
  const renglon = crear('li', `partida ${clase}`.trim());
  const linea = crear('p', 'partida__linea');
  linea.append(crear('span', 'partida__concepto', concepto), crear('span', 'partida__puntos'), crear('span', 'partida__monto', monto));
  renglon.append(linea);
  if (operacion || ley) {
    const detalle = crear('p', 'partida__detalle', operacion);
    if (ley) detalle.append(operacion ? '. ' : '', crear('span', 'partida__ley', ley));
    renglon.append(detalle);
  }
  return renglon;
}

let anteriores = new Map(); // montos de la última vez, para marcar lo que cambió
let cuentaAnimada;

function animarTotal(hasta) {
  const caja = $('#total');
  const desde = Number(caja.dataset.monto || 0);
  caja.dataset.monto = hasta;
  $('#barra-monto').textContent = pesos(hasta);
  cancelAnimationFrame(cuentaAnimada);
  if (quieto.matches || desde === hasta) {
    caja.textContent = pesos(hasta);
    return;
  }
  const inicio = performance.now();
  const paso = (ahora) => {
    const avance = Math.min(1, (ahora - inicio) / 380);
    caja.textContent = pesos(desde + (hasta - desde) * (1 - (1 - avance) ** 3));
    if (avance < 1) cuentaAnimada = requestAnimationFrame(paso);
  };
  cuentaAnimada = requestAnimationFrame(paso);
}

function pintarHoja(resultado, datos, esEjemplo) {
  const { tiempo, salario, caso } = resultado;
  const hoja = $('#calculo');
  hoja.classList.toggle('calculo--ejemplo', esEjemplo);
  $('#titulo-calculo').textContent = caso.meses || resultado.separacion > 0 ? 'Cálculo de liquidación' : 'Cálculo de finiquito';
  $('#calculo-caso').textContent = caso.nombre;

  const lista = $('#calculo-datos');
  lista.replaceChildren(...[
    ['Entrada', enUtc(datos.fechaEntrada, { day: 'numeric', month: 'short', year: 'numeric' })],
    ['Salida', enUtc(datos.fechaSalida, { day: 'numeric', month: 'short', year: 'numeric' })],
    ['Tiempo', textoDeTiempo(tiempo)],
    ['Salario diario', pesos(salario.diario)],
    ...(caso.meses ? [['Salario integrado', pesos(salario.integrado)]] : []),
  ].map(([rotulo, valor]) => {
    const par = crear('div');
    par.append(crear('dt', '', rotulo), crear('dd', '', valor));
    return par;
  }));

  const nuevos = new Map();
  $('#calculo-grupos').replaceChildren(...resultado.grupos.map((grupo) => {
    const seccion = crear('section', `grupo grupo--${grupo.id}`);
    const cabeza = crear('h3', 'grupo__cabeza');
    cabeza.append(crear('span', '', grupo.titulo), crear('span', 'grupo__total', (grupo.id === 'juicio' ? '+ ' : '') + pesos(grupo.total)));
    const renglones = crear('ul', 'grupo__lista');
    grupo.renglones.forEach((r) => {
      nuevos.set(r.id, r.monto);
      const cambio = anteriores.size && anteriores.get(r.id) !== r.monto;
      renglones.append(crearRenglon({ concepto: r.concepto, monto: pesos(r.monto), operacion: operacionDe(r, tiempo), ley: r.ley, clase: cambio ? 'partida--cambio' : '' }));
    });
    seccion.append(cabeza, renglones);
    return seccion;
  }));
  anteriores = nuevos;
  animarTotal(resultado.total);

  // El impuesto y lo que queda en la mano
  const impuesto = $('#calculo-impuesto');
  if (caso.id === 'muerte') {
    impuesto.replaceChildren();
  } else {
    const partes = [];
    if (resultado.impuesto.exentoSeparacion && resultado.separacion) {
      partes.push(resultado.impuesto.gravadoSeparacion
        ? `De la indemnización no pagan ${pesos(resultado.impuesto.exentoSeparacion)}, y el resto paga ${cifra(resultado.impuesto.tasa * 100)} %`
        : 'La indemnización no paga impuesto: cabe completa en lo exento');
    }
    partes.push('Se estima con la tarifa mensual del ISR');
    const renglones = crear('ul', 'grupo__lista');
    renglones.append(crearRenglon({ concepto: 'Impuesto aproximado', monto: `−${pesos(resultado.impuesto.total)}`, operacion: partes.join('. '), ley: 'LISR 93, 95 y 96' }));
    const neto = crear('p', 'calculo__neto');
    neto.append(crear('span', '', 'En la mano, aproximado'), crear('strong', '', pesos(resultado.neto)));
    impuesto.replaceChildren(renglones, neto);
  }

  const sinImpuesto = caso.id === 'muerte';
  const avisos = resultado.avisos.filter(({ id }) => !(sinImpuesto && id === 'uma')).map((aviso) => AVISOS[aviso.id](aviso));
  if (sinImpuesto) avisos.push(AVISOS.muerte());
  $('#calculo-avisos').replaceChildren(...(esEjemplo ? [] : avisos).map((texto) => crear('p', 'nota calculo__nota', texto)));

  pintarOferta(resultado, datos);
}

function pintarOferta(resultado, datos) {
  const caja = $('#calculo-oferta');
  caja.hidden = !datos.oferta;
  if (!datos.oferta) return;
  const falta = redondear(resultado.total - datos.oferta);
  const parte = Math.min(1, datos.oferta / resultado.total);
  const barra = crear('div', 'oferta__barra');
  const relleno = crear('span');
  relleno.style.width = `${parte * 100}%`;
  barra.append(relleno);

  const frase = crear('p', 'oferta__frase');
  if (falta > 0) frase.append('Faltan ', crear('strong', '', pesos(falta)), ` para llegar a la cuenta de ley. La oferta cubre ${Math.floor(parte * 100)} %.`);
  else frase.append('La oferta cubre la cuenta de ley', falta < 0 ? ` y la pasa por ${pesos(-falta)}.` : '.');

  const consejo = resultado.separacion && falta > 0
    ? `El finiquito, ${pesos(resultado.finiquito)}, ya se ganó y no se negocia. Lo que se platica es lo demás.`
    : 'Compárala renglón por renglón antes de firmar.';
  caja.classList.toggle('oferta--corta', falta > 0);
  caja.replaceChildren(crear('h3', '', `Oferta: ${pesos(datos.oferta)}`), barra, frase, crear('p', 'ayuda', consejo));
}

/* ---------- 5. Lo que sigue ---------- */
// Cada fecha: [día, título, explicación]. Un día vacío es un consejo sin fecha fija
function fechasDe(datos) {
  const p = plazos(datos);
  const anio = Number(datos.fechaSalida.slice(0, 4));
  const conHogar = datos.hogar;
  if (datos.quien === 'paga') {
    return [
      [p.baja, 'Dar la baja en el IMSS', 'Cinco días hábiles desde la salida (Ley del Seguro Social, artículo 15).'],
      [p.impuesto, 'Pagar al SAT el impuesto retenido', 'A más tardar el día 17 del mes siguiente (LISR 96).'],
      ...(conHogar ? [] : [[p.utilidadesEmpresa, `Pagar las utilidades de ${anio}`, 'Es la fecha límite de las empresas. Para una persona física es el 29 de junio (LFT 122).']]),
      [p.prestaciones, 'Guardar los papeles hasta aquí', 'Contrato, recibos y asistencia, por lo menos un año después de la salida (LFT 804).'],
    ].sort((a, b) => a[0].localeCompare(b[0]));
  }
  const lista = [
    [p.afore, 'Se puede pedir el retiro por desempleo de la Afore', 'Desde este día. Descuenta semanas cotizadas, así que conviene dejarlo al final (Ley del Seguro Social, 191 y 198).'],
    [p.medico, 'Termina el servicio médico del IMSS', 'Dura ocho semanas si había ocho semanas seguidas cotizadas antes de la baja (Ley del Seguro Social, 109).'],
    [p.declaracion, 'Declaración anual', 'Muchas veces sale saldo a favor cuando se dejó un trabajo a mitad del año (LISR 98).'],
    ...(conHogar ? [] : [[p.utilidadesEmpresa, `Llegan las utilidades de ${anio}`, 'Es la fecha límite de las empresas. Una persona física tiene hasta el 29 de junio (LFT 122 y 127).']]),
    [p.prestaciones, 'Último día para reclamar aguinaldo, vacaciones y primas', 'Un año desde la salida (LFT 516).'],
  ];
  if (['sincausa', 'concausa'].includes(datos.salida)) {
    lista.push([p.despido, 'Último día para reclamar el despido', 'Son dos meses. Pedir la conciliación es gratis y detiene el plazo (LFT 518 y 521). No esperes al final.']);
  }
  const corta = datos.salida === 'muerte' ? lista.filter(([, titulo]) => /utilidades|reclamar/.test(titulo)) : lista;
  return corta.sort((a, b) => a[0].localeCompare(b[0]));
}

function pintarFechas(datos) {
  const lista = $('#fechas');
  lista.replaceChildren(...fechasDe(datos).map(([dia, titulo, texto]) => {
    const item = crear('li', `fechas__item${titulo.startsWith('Último día') ? ' fechas__item--limite' : ''}`);
    const fecha = crear('time', 'fechas__dia');
    fecha.dateTime = dia;
    fecha.append(crear('strong', '', enUtc(dia, { day: 'numeric' })), crear('span', '', `${enUtc(dia, { month: 'short' }).replace('.', '')} ${dia.slice(0, 4)}`));
    const cuerpo = crear('div');
    cuerpo.append(crear('p', 'fechas__titulo', titulo), crear('p', 'fechas__texto', texto));
    item.append(fecha, cuerpo);
    return item;
  }));
  if (datos.quien === 'trabaja' && datos.salida === 'culpa') {
    const item = crear('li', 'fechas__item');
    const fecha = crear('p', 'fechas__dia');
    fecha.append(crear('strong', '', '30'), crear('span', '', 'días'));
    const cuerpo = crear('div');
    cuerpo.append(crear('p', 'fechas__titulo', 'Para irse y reclamar'), crear('p', 'fechas__texto', 'Se cuentan desde lo que hizo el patrón, no desde la salida (LFT 52 y 517).'));
    item.append(fecha, cuerpo);
    lista.prepend(item);
  }
}

function mensajeDe(resultado, datos) {
  const renglones = resultado.grupos.filter((g) => g.id !== 'juicio').flatMap((g) => g.renglones).map((r) => `${r.concepto}: ${pesos(r.monto)}`);
  const cuenta = [...renglones, `Total antes de impuestos: ${pesos(resultado.total)}`];
  if (datos.quien === 'paga') {
    return ['Tu finiquito está listo. Te mando el desglose para que lo revises con calma:', '', `Entrada: ${fechaEnLetra(datos.fechaEntrada)}. Salida: ${fechaEnLetra(datos.fechaSalida)}. Salario diario: ${pesos(resultado.salario.diario)}.`, ...cuenta, '', 'Si algo no te cuadra, dímelo y lo vemos antes de firmar. También tengo lista tu constancia de trabajo.'].join('\n');
  }
  return ['Antes de firmar necesito el desglose de mi finiquito por escrito.', '', `Entré el ${fechaEnLetra(datos.fechaEntrada)} y mi último día fue el ${fechaEnLetra(datos.fechaSalida)}. Mi salario diario es de ${pesos(resultado.salario.diario)}. Mis cuentas dan:`, ...cuenta, '', 'Si su cuenta es distinta, revisemos juntos la diferencia, por favor.'].join('\n');
}

function pintarLibro(quien) {
  const paga = quien === 'paga';
  $('#libro-portada').src = `images/portadas/${paga ? 'laboral' : 'finiquito'}.webp`;
  $('#libro-titulo').textContent = paga ? 'El próximo contrato, bien desde el primer día' : 'La cuenta ya está. Falta la plática';
  $('#libro-parrafo').textContent = paga
    ? 'El contrato individual de trabajo trae la jornada de 46 horas, el registro de entrada y salida, y una guía con lo que cuesta un empleo además del sueldo. En Word, para todo México, $149.'
    : 'El libro dice qué revisar antes de firmar, qué contestar si ofrecen menos, qué llevar a la conciliación y qué hacer si no pagan. Trae 13 textos listos para copiar. 156 páginas, $99.';
  const enlace = $('#libro-enlace');
  enlace.textContent = paga ? 'Ver el contrato' : 'Ver el libro';
  enlace.href = `./#producto-${paga ? 'laboral' : 'finiquito'}`;
}

/* ---------- 6. Acciones y arranque ---------- */
let ultimo = null; // { resultado, datos, esEjemplo }

function actualizar() {
  const datos = leerDatos();
  const caso = SALIDAS[datos.salida];

  // Lo que se ve según el caso
  $('#campo-otro').hidden = campo('salida').value !== 'otro';
  $('#explica-salida').textContent = EXPLICA[datos.salida];
  $('#opcion-veinte').hidden = caso.veinte !== 'opcional' || datos.hogar;
  $('#opcion-plazo').hidden = !(caso.veinte === 'siempre' && caso.juicio) && !(caso.veinte === 'opcional' && (datos.veinteDias || datos.hogar));
  $('#opcion-juicio').hidden = !caso.juicio;
  $('#opcion-compensacion').hidden = !caso.compensacion;
  $('#bloque-indemnizacion').hidden = !(caso.juicio || caso.compensacion);
  $('#meses-texto').textContent = datos.mesesJuicio ? plural(datos.mesesJuicio, 'mes', 'meses') : 'Sin juicio';
  $('#titulo-oferta').textContent = datos.quien === 'paga' ? '¿Ya hiciste una oferta?' : '¿Ya te ofrecieron algo?';
  $('#carta-renuncia').hidden = !(datos.quien === 'trabaja' && datos.salida === 'renuncia');

  const error = errorDeFechas(datos);
  const cajaError = $('#error-fechas');
  cajaError.hidden = !error;
  cajaError.textContent = error;
  campo('fechaSalida').setAttribute('aria-invalid', String(Boolean(error)));

  const completo = !error && leerFecha(datos.fechaEntrada) && leerFecha(datos.fechaSalida) && datos.sueldo > 0;
  const usados = completo ? datos : { ...datos, ...EJEMPLO, sueldo: 18000 };
  const resultado = calcular(usados);

  // Lo que se va sabiendo mientras se escribe
  const tiempo = $('#antiguedad');
  const hayFechas = !error && leerFecha(datos.fechaEntrada) && leerFecha(datos.fechaSalida);
  tiempo.hidden = !hayFechas;
  if (hayFechas) tiempo.textContent = `${textoDeTiempo(antiguedadEntre(leerFecha(datos.fechaEntrada), leerFecha(datos.fechaSalida)))} de trabajo`;
  const diario = $('#diario');
  diario.hidden = !datos.sueldo;
  if (datos.sueldo) diario.textContent = `${pesos(redondear(datos.sueldo / DIAS_POR_PERIODO[datos.periodo] + datos.comisiones / 30))} al día`;
  campo('diasVacaciones').placeholder = completo ? `Las de ley: ${resultado.vacacionesLey}` : 'Las de ley';

  ultimo = { resultado, datos: usados, esEjemplo: !completo };
  pintarHoja(resultado, usados, !completo);
  pintarFechas(usados);
  $('#titulo-mensaje').textContent = datos.quien === 'paga' ? 'Avisa que ya está listo' : 'Pide el desglose por escrito';
  $('#mensaje').textContent = mensajeDe(resultado, usados);
  pintarLibro(datos.quien);
  $('#barra-total').hidden = !completo;
  $('#barra-rotulo').textContent = caso.meses ? 'Liquidación' : 'Total';
  medirHoja();
}

// La hoja se queda a la vista aunque sea más alta que la pantalla
function medirHoja() {
  const resultado = $('#resultado');
  resultado.style.setProperty('--alto', `${resultado.offsetHeight}px`);
}

async function copiar(texto, aviso) {
  try {
    await navigator.clipboard.writeText(texto);
  } catch (error) {
    const area = crear('textarea');
    area.value = texto;
    document.body.append(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  avisar(aviso);
}

function resumen() {
  const { resultado, datos } = ultimo;
  const renglones = resultado.grupos.filter((g) => g.id !== 'juicio').flatMap((g) => g.renglones).map((r) => `${r.concepto}: ${pesos(r.monto)}`);
  return [
    `${resultado.caso.nombre}. Del ${fechaEnLetra(datos.fechaEntrada)} al ${fechaEnLetra(datos.fechaSalida)}, con ${pesos(resultado.salario.diario)} diarios.`,
    ...renglones,
    `Total antes de impuestos: ${pesos(resultado.total)}`,
    ...(resultado.caso.id === 'muerte' ? [] : [`En la mano, aproximado: ${pesos(resultado.neto)}`]),
    '',
    'Hecho con la calculadora de finiquito de Del Clic a la Firma:',
    'https://del-clic-a-la-firma.jhony-lopez0507.workers.dev/calculadora-de-finiquito',
  ].join('\n');
}

async function compartir() {
  const texto = resumen();
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Cálculo de finiquito', text: texto });
    } catch (error) {
      // Quien comparte cerró la ventana: no hay nada que hacer
    }
    return;
  }
  copiar(texto, 'Resumen copiado. Pégalo en un mensaje.');
}

// Archivo de calendario (.ics) con aviso siete días antes
function guardarCalendario() {
  const limpio = (texto) => texto.replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n');
  const eventos = fechasDe(ultimo.datos).map(([dia, titulo, texto], i) => [
    'BEGIN:VEVENT', `UID:finiquito-${dia}-${i}@delclicalafirma`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`,
    `DTSTART;VALUE=DATE:${dia.replace(/-/g, '')}`, `DTEND;VALUE=DATE:${escribirFecha(masDias(leerFecha(dia), 1)).replace(/-/g, '')}`,
    `SUMMARY:${limpio(titulo)}`, `DESCRIPTION:${limpio(texto)}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${limpio(titulo)}`, 'TRIGGER:-P7D', 'END:VALARM', 'END:VEVENT',
  ].join('\r\n'));
  const archivo = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Del Clic a la Firma//Calculadora//ES', 'CALSCALE:GREGORIAN', ...eventos, 'END:VCALENDAR'].join('\r\n');
  const enlace = crear('a');
  enlace.href = URL.createObjectURL(new Blob([archivo], { type: 'text/calendar;charset=utf-8' }));
  enlace.download = 'Fechas de mi finiquito.ics';
  document.body.append(enlace);
  enlace.click();
  enlace.remove();
  setTimeout(() => URL.revokeObjectURL(enlace.href), 4000);
  avisar('Abre el archivo para agregar las fechas a tu calendario.');
}

const ACCIONES = {
  ejemplo() {
    formulario.reset();
    ponerValores(EJEMPLO);
    actualizar();
    guardar();
  },
  borrar() {
    formulario.reset();
    actualizar();
    guardar();
    campo('fechaEntrada').focus();
  },
  imprimir: () => window.print(),
  compartir,
  calendario: guardarCalendario,
  copiar: () => copiar($('#mensaje').textContent, 'Mensaje copiado.'),
};

document.addEventListener('click', (evento) => {
  const boton = evento.target.closest('[data-accion]');
  if (boton) ACCIONES[boton.dataset.accion]();
});

formulario.addEventListener('input', () => {
  actualizar();
  guardar();
});

// Al salir de un campo de dinero, se le ponen las comas
formulario.addEventListener('focusout', (evento) => {
  const control = evento.target;
  if (!control.matches('.medida [inputmode="decimal"]') || !control.value) return;
  const numero = numeroDe(control.name);
  control.value = numero ? numero.toLocaleString('es-MX', { maximumFractionDigits: 2 }) : '';
});

formulario.addEventListener('submit', (evento) => evento.preventDefault());

// La barra del total se esconde cuando la hoja ya está en la pantalla
new IntersectionObserver(([entrada]) => {
  $('#barra-total').classList.toggle('barra-total--fuera', entrada.isIntersecting);
}, { rootMargin: '0px 0px -45% 0px' }).observe($('#resultado'));

addEventListener('resize', medirHoja);
document.fonts?.ready.then(medirHoja);

// En el celular el menú se recorre de lado: se acomoda para que se vea en qué página estás
const actual = $('.menu__enlace[aria-current]');
actual.parentElement.scrollLeft = actual.offsetLeft - 90;

$('#fecha-hoy').textContent = new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });
recuperar();
actualizar();
