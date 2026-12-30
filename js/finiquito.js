/* =========================================================
   Las cuentas de la calculadora de finiquito.
   1. Valores oficiales (es lo único que cambia cada año)
   2. Fechas
   3. Cuentas de apoyo: vacaciones, salario e impuesto
   4. calcular(): recibe los datos y devuelve el desglose
   5. plazos(): las fechas que siguen a la salida

   No toca la página: recibe datos y devuelve resultados.
   Los artículos son de la Ley Federal del Trabajo (LFT), la
   Ley del Impuesto sobre la Renta (LISR) y la Ley del Seguro
   Social (LSS), revisadas el 29 de diciembre de 2026.
   ========================================================= */

'use strict';

/* ---------- 1. Valores oficiales ---------- */
const FECHA_REVISION = '2026-12-29';
const SALIDA_MINIMA = '2026-01-01';
const SALIDA_MAXIMA = '2027-12-31';

// Salario mínimo diario. Fuente: resoluciones de la CONASAMI en el DOF
const SALARIO_MINIMO = {
  2026: { general: 315.04, frontera: 440.87 },
  2027: { general: 348.12, frontera: 462.91 },
};

// UMA diaria: cada valor rige desde el 1 de febrero. Al salir la de 2027, se agrega un renglón
const UMA = [
  { desde: '2025-02-01', valor: 113.14 },
  { desde: '2026-02-01', valor: 117.31 },
];

// Tarifa mensual del ISR: [límite inferior, cuota fija, porcentaje]. Anexo 8 de la RMF 2026
const TARIFA_ISR = [
  [0.01, 0, 1.92],
  [844.6, 16.22, 6.4],
  [7168.52, 420.95, 10.88],
  [12598.03, 1011.68, 16],
  [14644.65, 1339.14, 17.92],
  [17533.65, 1856.84, 21.36],
  [35362.84, 5665.16, 23.52],
  [55736.69, 10457.09, 30],
  [106410.51, 25659.23, 32],
  [141880.67, 37009.69, 34],
  [425642, 133488.54, 35],
];

// Días de descanso obligatorio, para contar días hábiles (LFT 74)
const FESTIVOS = [
  '2026-01-01', '2026-02-02', '2026-03-16', '2026-05-01', '2026-09-16', '2026-11-16', '2026-12-25',
  '2027-01-01', '2027-02-01', '2027-03-15', '2027-05-01', '2027-09-16', '2027-11-15', '2027-12-25',
  '2028-01-01',
];

const DIAS_POR_PERIODO = { mes: 30, quincena: 15, semana: 7, dia: 1 };

// Cómo puede terminar un trabajo y qué toca en cada caso
const SALIDAS = {
  renuncia: { nombre: 'Renuncia', prima: 'desde15', voluntaria: true },
  sincausa: { nombre: 'Despido sin causa', prima: 'siempre', meses: 3, veinte: 'opcional', juicio: true },
  concausa: { nombre: 'Despido con causa', prima: 'siempre' },
  acuerdo: { nombre: 'Mutuo acuerdo', prima: 'desde15', voluntaria: true, compensacion: true },
  contrato: { nombre: 'Fin de contrato', prima: 'desde15' },
  culpa: { nombre: 'Salida por culpa del patrón', prima: 'siempre', meses: 3, veinte: 'siempre', juicio: true },
  cierre: { nombre: 'Cierre del negocio', prima: 'siempre', meses: 3 },
  maquina: { nombre: 'Reemplazo por una máquina o un sistema', prima: 'siempre', meses: 4, veinte: 'siempre' },
  enfermedad: { nombre: 'Enfermedad que ya no deja trabajar', prima: 'siempre', meses: 1 },
  muerte: { nombre: 'Fallecimiento', prima: 'siempre' },
};

/* ---------- 2. Fechas ----------
   Se manejan en UTC para que el horario de verano no mueva los días */
const UN_DIA = 86400000;

function leerFecha(texto) {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texto || '');
  if (!partes) return null;
  const fecha = new Date(Date.UTC(+partes[1], +partes[2] - 1, +partes[3]));
  return fecha.getUTCDate() === +partes[3] ? fecha : null; // descarta el 31 de febrero
}

const escribirFecha = (fecha) => fecha.toISOString().slice(0, 10);
const masDias = (fecha, dias) => new Date(fecha.getTime() + dias * UN_DIA);
const diasEntre = (inicio, fin) => Math.round((fin - inicio) / UN_DIA);

// Suma meses sin brincarse al siguiente: 31 de diciembre + 2 = 28 de febrero
function masMeses(fecha, meses) {
  const primero = new Date(Date.UTC(fecha.getUTCFullYear(), fecha.getUTCMonth() + meses, 1));
  const ultimo = new Date(Date.UTC(primero.getUTCFullYear(), primero.getUTCMonth() + 1, 0)).getUTCDate();
  primero.setUTCDate(Math.min(fecha.getUTCDate(), ultimo));
  return primero;
}

const esHabil = (fecha) => ![0, 6].includes(fecha.getUTCDay()) && !FESTIVOS.includes(escribirFecha(fecha));

function masDiasHabiles(fecha, dias) {
  let resultado = fecha;
  for (let faltan = dias; faltan > 0; ) {
    resultado = masDias(resultado, 1);
    if (esHabil(resultado)) faltan -= 1;
  }
  return resultado;
}

// Años cumplidos y días desde el último aniversario. El último día trabajado también cuenta
function antiguedadEntre(entrada, salida) {
  let anios = 0;
  while (masMeses(entrada, (anios + 1) * 12) <= salida) anios += 1;
  const aniversario = masMeses(entrada, anios * 12);
  const dias = diasEntre(aniversario, salida) + 1;
  return { anios, dias, conFraccion: anios + dias / 365, aniversario };
}

/* ---------- 3. Cuentas de apoyo ---------- */
const redondear = (numero) => Math.round(Number((numero * 100).toFixed(6))) / 100;

// Días de vacaciones del año que se cursa (LFT 76)
function diasDeVacaciones(anio) {
  return anio <= 5 ? 12 + 2 * (anio - 1) : 22 + 2 * Math.floor((anio - 6) / 5);
}

function umaDe(salida) {
  return UMA.filter((renglon) => leerFecha(renglon.desde) <= salida).pop().valor;
}

// La UMA nueva sale en enero. Mientras no esté en la lista, se usa la última y se avisa
function faltaUmaDe(salida) {
  const vigencia = Date.UTC(salida.getUTCFullYear(), 1, 1);
  return salida >= vigencia && !UMA.some((renglon) => leerFecha(renglon.desde).getTime() === vigencia);
}

function impuestoDelMes(ingreso) {
  if (ingreso <= 0) return 0;
  const [limite, cuota, porcentaje] = TARIFA_ISR.filter((renglon) => ingreso >= renglon[0]).pop() || TARIFA_ISR[0];
  const excedente = cuota ? ingreso - limite : ingreso;
  return redondear(cuota + (excedente * porcentaje) / 100);
}

/* ---------- 4. El desglose ---------- */
/* datos = {
     salida: 'sincausa', fechaEntrada, fechaSalida ('2027-06-30'),
     sueldo, periodo ('mes'), comisiones y extras (al mes), frontera, hogar,
     diasAguinaldo, diasVacaciones (0 = los de ley), primaVacacional (25),
     diasSinPagar, vacacionesPendientes, vacacionesTomadas, aguinaldoPagado, otros,
     veinteDias, porTiempo (contrato con fecha de término), mesesJuicio, compensacion, oferta
   } */
function calcular(datos) {
  const caso = SALIDAS[datos.salida];
  const entrada = leerFecha(datos.fechaEntrada);
  const salida = leerFecha(datos.fechaSalida);
  const anioSalida = salida.getUTCFullYear();

  // El salario
  const base = datos.sueldo / DIAS_POR_PERIODO[datos.periodo] + (datos.comisiones || 0) / 30;
  const mensual = base * 30;
  const tiempo = antiguedadEntre(entrada, salida);
  const vacacionesLey = diasDeVacaciones(tiempo.anios + 1);
  const vacacionesAnio = datos.diasVacaciones || vacacionesLey;
  const prima = datos.primaVacacional / 100;
  const factor = 1 + (datos.diasAguinaldo + vacacionesAnio * prima) / 365;
  const integrado = redondear(base * factor + (datos.extras || 0) / 30);
  const minimo = SALARIO_MINIMO[anioSalida][datos.frontera ? 'frontera' : 'general'];
  const tope = minimo * 2;
  const uma = umaDe(salida);

  const grupos = [];
  const grupo = (id, titulo) => {
    const nuevo = { id, titulo, renglones: [], total: 0 };
    grupos.push(nuevo);
    return nuevo;
  };
  const anotar = (destino, renglon) => {
    const monto = redondear(renglon.monto);
    if (!monto) return 0;
    destino.renglones.push({ ...renglon, monto });
    destino.total = redondear(destino.total + monto);
    return monto;
  };

  // Lo que ya se ganó
  const primerDia = new Date(Math.max(Date.UTC(anioSalida, 0, 1), entrada.getTime()));
  const diasDelAnio = diasEntre(primerDia, salida) + 1;
  const diasAguinaldo = datos.aguinaldoPagado ? 0 : (datos.diasAguinaldo * diasDelAnio) / 365;
  const vacacionesCorridas = (vacacionesAnio * tiempo.dias) / 365;
  const vacacionesDebidas = Math.max(0, vacacionesCorridas - (datos.vacacionesTomadas || 0));

  const finiquito = grupo('finiquito', 'Finiquito');
  anotar(finiquito, { id: 'dias', concepto: 'Días trabajados sin pagar', dias: datos.diasSinPagar, tarifa: base, monto: (datos.diasSinPagar || 0) * base, ley: 'LFT 82 y 88' });
  const aguinaldo = anotar(finiquito, { id: 'aguinaldo', concepto: 'Aguinaldo proporcional', dias: diasAguinaldo, tarifa: base, monto: diasAguinaldo * base, ley: 'LFT 87', deDias: datos.diasAguinaldo, porDias: diasDelAnio });
  const vacaciones = anotar(finiquito, { id: 'vacaciones', concepto: 'Vacaciones de este año', dias: vacacionesDebidas, tarifa: base, monto: vacacionesDebidas * base, ley: 'LFT 76 y 79', deDias: vacacionesAnio, porDias: tiempo.dias, tomadas: datos.vacacionesTomadas || 0 });
  const atrasadas = anotar(finiquito, { id: 'atrasadas', concepto: 'Vacaciones de años anteriores', dias: datos.vacacionesPendientes, tarifa: base, monto: (datos.vacacionesPendientes || 0) * base, ley: 'LFT 76 y 516' });
  const diasConPrima = vacacionesDebidas + (datos.vacacionesPendientes || 0);
  const primaVacacional = anotar(finiquito, { id: 'prima', concepto: 'Prima vacacional', monto: diasConPrima * base * prima, ley: 'LFT 80', dias: diasConPrima, tarifa: base, porcentaje: datos.primaVacacional });
  const otros = anotar(finiquito, { id: 'otros', concepto: 'Otros pagos pendientes', monto: datos.otros || 0, ley: 'LFT 84 y 99' });

  // Lo que se suma por la forma en que terminó
  const separacion = grupo('separacion', caso.meses || caso.compensacion ? 'Indemnización' : 'Antigüedad');
  if (caso.meses) {
    const articulo = { sincausa: 'LFT 48', culpa: 'LFT 50 y 52', cierre: 'LFT 436', maquina: 'LFT 439', enfermedad: 'LFT 54' }[datos.salida];
    const nombre = { 1: 'Un mes de salario', 3: 'Tres meses de salario', 4: 'Cuatro meses de salario' }[caso.meses];
    anotar(separacion, { id: 'meses', concepto: nombre, dias: caso.meses * 30, tarifa: integrado, monto: caso.meses * 30 * integrado, ley: articulo });
  }
  const llevaVeinte = caso.veinte === 'siempre' || (caso.veinte === 'opcional' && (datos.veinteDias || datos.hogar));
  if (llevaVeinte && datos.porTiempo && datos.salida !== 'maquina') {
    const menosDeUnAnio = tiempo.anios === 0;
    const trabajados = diasEntre(entrada, salida) + 1;
    const dias = menosDeUnAnio ? trabajados / 2 : 180 + 20 * (tiempo.conFraccion - 1);
    anotar(separacion, { id: 'plazo', concepto: menosDeUnAnio ? 'Mitad del tiempo trabajado' : 'Seis meses y veinte días por año', dias, tarifa: integrado, monto: dias * integrado, ley: 'LFT 50, fracción I', trabajados });
  } else if (llevaVeinte) {
    const dias = 20 * tiempo.conFraccion;
    anotar(separacion, { id: 'veinte', concepto: 'Veinte días por año', dias, tarifa: integrado, monto: dias * integrado, ley: datos.hogar && datos.salida === 'sincausa' ? 'LFT 343 y 50' : { sincausa: 'LFT 49 y 50', culpa: 'LFT 50 y 52', maquina: 'LFT 439' }[datos.salida] });
  }
  const llevaPrima = caso.prima === 'siempre' || tiempo.anios >= 15;
  const basePrima = Math.min(base, tope);
  if (llevaPrima) anotar(separacion, { id: 'antiguedad', concepto: 'Prima de antigüedad', dias: 12 * tiempo.conFraccion, tarifa: basePrima, monto: 12 * tiempo.conFraccion * basePrima, ley: datos.salida === 'muerte' ? 'LFT 162, fracción V' : 'LFT 162', topada: base > tope });
  if (caso.compensacion) anotar(separacion, { id: 'compensacion', concepto: 'Compensación acordada', monto: datos.compensacion || 0, ley: 'LFT 33' });

  const total = redondear(finiquito.total + separacion.total);

  // Lo que se agrega si el asunto llega a juicio
  let juicio = null;
  if (caso.juicio && datos.mesesJuicio > 0) {
    const meses = datos.mesesJuicio;
    juicio = grupo('juicio', 'Si el juicio dura ' + (meses === 1 ? 'un mes' : `${meses} meses`));
    const vencidos = Math.min(meses, 12);
    anotar(juicio, { id: 'vencidos', concepto: 'Salarios vencidos', dias: (vencidos * 365) / 12, tarifa: integrado, monto: ((vencidos * 365) / 12) * integrado, ley: 'LFT 48' });
    if (meses > 12) anotar(juicio, { id: 'intereses', concepto: 'Intereses, 2\u00a0% mensual', monto: integrado * 30 * 15 * 0.02 * (meses - 12), ley: 'LFT 48', meses: meses - 12 });
  }

  // El impuesto
  const aniosFiscales = tiempo.anios + (tiempo.dias > 182 ? 1 : 0);
  const exentoSeparacion = redondear(90 * uma * aniosFiscales);
  const gravadoSeparacion = redondear(Math.max(0, separacion.total - exentoSeparacion));
  const impuestoMes = impuestoDelMes(mensual);
  const tasa = mensual ? impuestoMes / mensual : 0;
  const impuestoSeparacion = redondear(separacion.total < mensual ? impuestoDelMes(gravadoSeparacion) : gravadoSeparacion * tasa);
  const aguinaldoGravado = Math.max(0, aguinaldo - 30 * uma);
  const primaGravada = Math.max(0, primaVacacional - 15 * uma);
  const gravadoFiniquito = redondear(vacaciones + atrasadas + aguinaldoGravado + primaGravada + otros);
  const impuestoFiniquito = redondear(impuestoDelMes(mensual + gravadoFiniquito) - impuestoMes);
  // Los días sin pagar son parte del sueldo normal del mes: pagan su parte del impuesto de siempre
  const impuestoDias = redondear((finiquito.renglones.find((r) => r.id === 'dias') || { monto: 0 }).monto * tasa);
  const impuesto = redondear(impuestoFiniquito + impuestoSeparacion + impuestoDias);

  const avisos = [];
  if (base < minimo) avisos.push({ id: 'minimo', minimo });
  if (faltaUmaDe(salida)) avisos.push({ id: 'uma', uma });
  if (caso.prima === 'desde15' && tiempo.anios === 14) avisos.push({ id: 'quince', fecha: escribirFecha(masMeses(entrada, 180)) });
  if (caso.veinte === 'opcional' && !llevaVeinte && tiempo.anios === 0) avisos.push({ id: 'menosDeUnAnio' });

  return {
    caso: { id: datos.salida, ...caso },
    tiempo: { anios: tiempo.anios, dias: tiempo.dias, conFraccion: tiempo.conFraccion, diasDelAnio },
    salario: { diario: redondear(base), mensual: redondear(mensual), integrado, factor, minimo, tope: redondear(tope), uma },
    vacacionesLey,
    grupos: grupos.filter((g) => g.renglones.length),
    finiquito: finiquito.total,
    separacion: separacion.total,
    total,
    juicio: juicio ? juicio.total : 0,
    impuesto: {
      total: impuesto, finiquito: redondear(impuestoFiniquito + impuestoDias), separacion: impuestoSeparacion, tasa, mes: impuestoMes,
      gravadoFiniquito, exentoSeparacion, gravadoSeparacion, aniosFiscales,
    },
    neto: redondear(total - impuesto),
    llevaVeinte,
    avisos,
  };
}

/* ---------- 5. Las fechas que siguen ---------- */
function plazos(datos) {
  const salida = leerFecha(datos.fechaSalida);
  const siguiente = masDias(salida, 1); // los plazos corren desde el día siguiente (LFT 516, 518 y 522)
  const anio = salida.getUTCFullYear();
  const f = (fecha) => escribirFecha(fecha);
  const meses = (n) => f(masDias(masMeses(siguiente, n), -1));
  const mesSiguiente = new Date(Date.UTC(anio, salida.getUTCMonth() + 1, 17));

  return {
    despido: meses(2),
    prestaciones: meses(12),
    medico: f(masDias(salida, 56)),
    afore: f(masDias(salida, 46)),
    declaracion: `${anio + 1}-04-30`,
    utilidadesEmpresa: `${anio + 1}-05-30`,
    utilidadesPersona: `${anio + 1}-06-29`,
    baja: f(masDiasHabiles(salida, 5)),
    impuesto: f(mesSiguiente),
  };
}

if (typeof module !== 'undefined') {
  module.exports = { SALARIO_MINIMO, UMA, TARIFA_ISR, SALIDAS, leerFecha, escribirFecha, masDias, masMeses, masDiasHabiles, antiguedadEntre, diasDeVacaciones, impuestoDelMes, redondear, calcular, plazos };
}
