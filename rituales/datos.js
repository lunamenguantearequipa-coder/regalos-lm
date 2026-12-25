// Precios, stock y fechas de la landing. Editar solo aquí.
const AJUSTES = {
  whatsapp: '51956284456',
  cierreShalom: '2026-12-27T20:00:00-05:00',
  cierreArequipa: '2026-12-29T20:00:00-05:00',
  envio: { aqp: 8, shalom: 12 },
};
// RESERVA: unidades reales de lo que comparten los kits y las piezas sueltas. Si alguien pide de un lado, baja del otro.
const RESERVA = { romero: 5, eucalipto: 2, azul: 2, salvia: 2, lavanda: 1, cedro: 1, lavcedro: 2, artemisa: 3, sal: 2, cuarzo: 12, velaflor: 9, minivela: 4, trebol: 15, ojorojo: 2, soporte: 3 };
// usa = qué toma de la RESERVA cada kit o pieza
// i = intenciones: abu (abundancia), amor, sol (soltar), pro (protección), cla (claridad)
// foto: [imagen, izquierda %, arriba %, ancho %, giro]
const KITS = [
  { id: 'abu', usa: { romero: 1, cuarzo: 1, velaflor: 1, trebol: 1 }, n: 'Kit Abundancia', i: ['abu'], color: '#e2b04a', suelto: 49, p: 42, s: 4,
    d: 'Para pedir prosperidad y abrirle la puerta a lo que quieres que crezca en 2027.',
    trae: [
      ['Sahumerio de romero', 'Limpia y protege tu casa, para que lo bueno encuentre espacio.'],
      ['Cuarzo pequeño', 'Guarda tu intención: lo tocas y recuerdas lo que pediste.'],
      ['Vela flor aromática', 'El fuego que enciende tu pedido. La flor representa lo que se abre.'],
      ['Trébol natural de 4 hojas', 'Suerte. Cada hoja es un deseo: esperanza, fe, amor y fortuna.'],
    ],
    ritual: ['Enciende el romero y pásalo por tu entrada, tu cocina y tu billetera.', 'Escribe tres metas de dinero o trabajo, en presente y con fecha.', 'Prende la vela junto al cuarzo y lee tus metas en voz alta.', 'Guarda el trébol en tu billetera y el cuarzo donde trabajas.'],
    foto: [['sro', 10, 8, 27, -14], ['florr', 50, 9, 33, 0], ['g_jad', 56, 57, 21, 6], ['treb', 25, 51, 19, 12]] },
  { id: 'amor', usa: { azul: 1, velaflor: 2, cuarzo: 1 }, n: 'Kit Amor Propio', i: ['amor'], color: '#eab0a6', suelto: 53, p: 45, s: 2,
    d: 'Para cerrar el año contigo: agradecerte, cuidarte y elegirte primero.',
    trae: [
      ['Sahumerio de salvia azul', 'Limpieza suave y paz interior, para bajar el ruido.'],
      ['2 velas flor aromáticas', 'Una por quien fuiste y otra por quien vas a ser.'],
      ['Cuarzo pequeño', 'Tu recordatorio de elegirte, para llevarlo contigo.'],
      ['Sobre sorpresa con una carta de tarot', 'El mensaje que te acompaña en 2027.'],
    ],
    ritual: ['Limpia tu cuarto con la salvia azul, con una ventana abierta.', 'Prende las dos velas: una por quien fuiste este año, otra por quien vas a ser.', 'Escríbete una carta de agradecimiento con el cuarzo en la mano.', 'Abre tu sobre: esa carta es el mensaje que te acompaña en 2027.'],
    foto: [['ssa', 9, 8, 22, -10], ['florr', 40, 10, 30, 0], ['florb', 62, 33, 29, 0], ['g_bla', 40, 62, 21, -4]] },
  { id: 'sol', usa: { eucalipto: 1, artemisa: 1, sal: 1 }, n: 'Kit Soltar el 2026', i: ['sol'], color: '#b4c4a0', suelto: 0, p: 35, s: 2,
    d: 'Para limpiar tu casa y dejar ir lo que ya cumplió su ciclo.',
    trae: [
      ['Sahumerio de eucalipto', 'Renueva el aire de tu casa y se lleva lo pesado.'],
      ['Rollito de artemisa', 'La planta de la luna: cierra ciclos y despierta tu intuición.'],
      ['Pote de sal marina de limpieza', 'Absorbe lo denso y marca un límite en tu espacio.'],
    ],
    ritual: ['Pon un poco de sal en las esquinas de tu casa y déjala toda la noche.', 'Escribe lo que no quieres llevarte al 2027.', 'Pasa el humo del eucalipto desde el fondo de la casa hacia la puerta.', 'Rompe el papel, barre la sal hacia afuera y cierra con la artemisa.'],
    foto: [['seu', 17, 9, 33, -10], ['s112', 62, 10, 14, 14]] },
  { id: 'pro', usa: { ojorojo: 1, salvia: 1, cuarzo: 1, minivela: 1 }, n: 'Kit Protección', i: ['pro'], color: '#c9604f', suelto: 49, p: 42, s: 2,
    d: 'Para empezar el año con tu energía cuidada, en casa y fuera de ella.',
    trae: [
      ['Pulsera roja con ojo turco', 'El hilo rojo te cuida y el ojo devuelve la envidia y la mala energía.'],
      ['Sahumerio de salvia blanca', 'El clásico para limpiar tu casa y a ti antes de empezar.'],
      ['Cuarzo pequeño', 'Guardián de tu puerta o de tu bolso.'],
      ['Mini vela con flores secas', 'Rosa para el amor y caléndula para la luz: ilumina a quienes quieres proteger.'],
    ],
    ritual: ['Pasa la salvia blanca alrededor de tu cuerpo, de los pies a la cabeza.', 'Prende la mini vela y nombra a quién y qué quieres proteger.', 'Ponte la pulsera en la mano izquierda, o pide que te la aten.', 'Deja el cuarzo cerca de la puerta de tu casa.'],
    foto: [['ssb', 10, 8, 22, -12], ['p67', 40, 9, 49, 0], ['g_obs', 38, 62, 22, 0], ['v99', 65, 53, 28, 0]] },
  { id: 'altar', usa: { soporte: 1, lavcedro: 1, minivela: 1 }, n: 'Kit Altar 2027', i: ['cla', 'sol'], color: '#b9a3c4', suelto: 65, p: 60, s: 2,
    d: 'Para armar tu rincón de rituales y usarlo todo el año, no solo esta noche.',
    trae: [
      ['Soporte para sahumerio, dorado o negro', 'El centro de tu altar: sostiene tu ritual todo el año.'],
      ['Sahumerio de lavanda o de cedro', 'La lavanda trae calma y descanso. El cedro, fuerza y raíz.'],
      ['Mini vela con flores secas', 'La luz que prendes cada vez que vuelves a tu intención.'],
    ],
    ritual: ['Elige un lugar tranquilo y límpialo antes de armar tu altar.', 'Coloca el sahumerio en su soporte y la vela al frente.', 'Escribe la palabra que va a guiar tu 2027 y déjala ahí.', 'Vuelve a tu altar en cada luna nueva y revisa cómo vas.'],
    foto: [['sop', 8, 10, 64, 0], ['v99', 60, 54, 31, 0]] },
];
const CAJAS = [
  { id: 'ctar', n: 'Kit de Tarot', i: ['cla'], img: 'caja-tarot.jpg', p: 147, antes: 180, s: 1,
    d: 'Para empezar a escuchar tu intuición. El mazo te da las preguntas, el cuaderno guarda tus respuestas, la salvia limpia tu espacio y la vela abre la lectura. Incluye aromatizante y guía.' },
  { id: 'camor', n: 'Kit de Amor Propio completo', i: ['amor'], img: 'caja-amor.jpg', p: 150, antes: 180, s: 1,
    d: 'Una noche entera para volver a ti. Las rosas llaman al amor y la sal suelta lo que pesa; el gua sha, la crema y el exfoliante son tu forma de cuidarte. Incluye antifaz, tote bag y aromatizante.' },
];
// Pasos para armar un kit propio
const PASOS = [
  { id: 'limpia', n: 'Limpia tu espacio', d: 'Una hierba para soltar lo viejo antes de pedir.', piezas: [
    { id: 'sro', usa: { romero: 1 }, n: 'Sahumerio de romero', d: 'Limpia y protege tu hogar, y aclara la mente.', i: ['abu', 'pro'], img: 'sro', p: 25, s: 5 },
    { id: 'ssb', usa: { salvia: 1 }, n: 'Sahumerio de salvia blanca', d: 'El clásico para limpiar tu casa y a ti antes de empezar.', i: ['sol', 'pro'], img: 'ssb', p: 22, s: 2 },
    { id: 'ssa', usa: { azul: 1 }, n: 'Sahumerio de salvia azul', d: 'Limpieza suave y paz interior, para bajar el ruido.', i: ['amor', 'sol'], img: 'ssa', p: 25, s: 2 },
    { id: 'seu', usa: { eucalipto: 1 }, n: 'Sahumerio de eucalipto', d: 'Renueva el aire de tu casa y se lleva lo pesado.', i: ['sol'], img: 'seu', p: 25, s: 2 },
    { id: 'sla', usa: { lavanda: 1, lavcedro: 1 }, n: 'Sahumerio de lavanda', d: 'Calma, descanso y armonía en tu casa.', i: ['amor', 'cla'], img: 'sla', p: 25, s: 1 },
    { id: 'sce', usa: { cedro: 1, lavcedro: 1 }, n: 'Sahumerio de cedro', d: 'Fuerza, raíz y protección para tu hogar.', i: ['pro'], img: 'sce', p: 25, s: 1 },
    { id: 'art', usa: { artemisa: 1 }, n: 'Rollito de artemisa', d: 'La planta de la luna: cierra ciclos y despierta tu intuición.', i: ['sol', 'cla'], img: 's112', p: 10, s: 3 },
  ] },
  { id: 'piedra', n: 'Elige tu piedra', d: 'Guarda tu intención y la llevas contigo.', piezas: [
    { id: 'cp', usa: { cuarzo: 1 }, n: 'Cuarzo pequeño', d: 'Lo elegimos según tu intención, para llevarlo contigo. Foto referencial.', i: ['abu', 'amor', 'sol', 'pro', 'cla'], img: 'g_bla', p: 10, s: 12 },
    { id: 'jad', n: 'Aventurina verde en bruto', d: 'La piedra de la suerte y la prosperidad. Atrae oportunidades nuevas.', i: ['abu'], img: 'g_jad', p: 25, s: 1 },
    { id: 'amz', n: 'Amazonita en bruto', d: 'Armonía y verdad. Te ayuda a poner límites con calma.', i: ['abu', 'amor'], img: 'g_amz', p: 25, s: 1 },
    { id: 'tig', n: 'Ojo de tigre en bruto', d: 'Confianza y protección, para decidir con valentía.', i: ['pro', 'abu'], img: 'g_tig', p: 25, s: 1 },
    { id: 'lar', n: 'Larvikita en bruto', d: 'Protección e intuición. Para sentirte firme en los cambios.', i: ['pro'], img: 'g_obs', p: 25, s: 1 },
    { id: 'bla', n: 'Cuarzo blanco en bruto', d: 'La piedra maestra: amplifica tus intenciones y da claridad.', i: ['cla', 'sol'], img: 'g_bla', p: 25, s: 1 },
    { id: 'flm', n: 'Fluorita morada en bruto', d: 'Calma la mente y despierta tu intuición. Ideal para meditar.', i: ['cla'], img: 'g_ama2', p: 25, s: 1 },
    { id: 'flv', n: 'Fluorita verde en bruto', d: 'Ordena tus ideas. Para estudiar, enfocarte y decidir.', i: ['cla'], img: 'g_flv', p: 25, s: 2 },
  ] },
  { id: 'luz', n: 'Enciende tu intención', d: 'Una vela para el momento de pedir.', piezas: [
    { id: 'vf', usa: { velaflor: 1 }, n: 'Vela flor aromática', d: 'El fuego que enciende tu pedido. La flor representa lo que se abre.', i: ['abu', 'amor'], img: 'florr', p: 8, s: 9 },
    { id: 'mv', usa: { minivela: 1 }, n: 'Mini vela con flores secas', d: 'Rosa para el amor y caléndula para la luz.', i: ['amor', 'pro', 'cla'], img: 'v99', p: 5, s: 4 },
  ] },
  { id: 'amuleto', n: 'Suma un amuleto', d: 'Suerte y protección para todos los días.', piezas: [
    { id: 'treb', usa: { trebol: 1 }, n: 'Trébol natural de 4 hojas', d: 'Suerte: esperanza, fe, amor y fortuna. Llévalo en tu libro o billetera.', i: ['abu'], img: 'treb', p: 6, s: 15 },
    { id: 'lisa', n: 'Pulsera roja de hilo', d: 'El hilo rojo cuida tu energía. Pide un deseo al atarla.', i: ['pro'], img: 'lisa', p: 7, s: 9 },
    { id: 'p67', usa: { ojorojo: 1 }, n: 'Pulsera roja con ojo turco', d: 'El hilo rojo te cuida y el ojo devuelve la envidia.', i: ['pro'], img: 'p67', p: 12, s: 2 },
    { id: 'amul', n: 'Amuleto de la suerte', d: 'Rojo y con forma de bolsita: para llamar a la suerte y el dinero.', i: ['abu', 'pro'], img: 'amul', p: 15, s: 1 },
    { id: 'ojo', n: 'Ojo turco de vidrio', d: 'Devuelve la envidia y la mala energía. Va en tu puerta o tu auto.', i: ['pro'], img: 'c153', p: 20, s: 1 },
  ] },
  { id: 'altar', n: 'Dale un lugar', d: 'Para armar tu altar y volver a él.', piezas: [
    { id: 'sop', usa: { soporte: 1 }, n: 'Soporte para sahumerio', d: 'El centro de tu altar, para quemar tus hierbas con cuidado. No incluye sahumerio.', i: ['sol'], img: 'sop', p: 35, s: 3 },
    { id: 'pl', n: 'Portavelas luna', d: 'La luna son tus ciclos: soltar y volver a empezar. Material liviano, no es cerámica.', i: ['cla'], img: 'pl', p: 20, s: 1 },
    { id: 'bj', n: 'Bandeja Sol y Luna', d: 'Sol y luna en equilibrio: lo que muestras y lo que sientes. Material liviano, no es cerámica.', i: ['cla'], img: 'bj', p: 20, s: 1 },
  ] },
  { id: 'mensaje', n: 'Pide un mensaje', d: 'Un mazo para preguntarle al 2027.', piezas: [
    { id: 'o42', n: 'Oráculo Descubrimiento Propio', d: 'Preguntas para mirarte con honestidad y empezar el año conociéndote.', i: ['amor', 'cla'], img: 'o42', p: 40, s: 1 },
    { id: 't05', n: 'Lovely Ladies Tarot', d: 'Para lecturas sobre ti y tus vínculos. 78 cartas.', i: ['amor', 'cla'], img: 't05', p: 45, s: 1 },
    { id: 't52', n: 'Mystic Kitten Tarot', d: 'El gato, guardián del misterio. Para escuchar tu intuición. 78 cartas.', i: ['cla'], img: 't52', p: 65, s: 1 },
    { id: 't56', n: 'Adorable Cat Tarot', d: 'Mensajes profundos con ternura. Para leer sin miedo. 78 cartas.', i: ['cla'], img: 't56', p: 65, s: 1 },
    { id: 't35', n: 'Puppy Tarot', d: 'El perro es lealtad y compañía. Para lecturas cálidas. 78 cartas.', i: ['cla'], img: 't35', p: 55, s: 1 },
    { id: 't160', n: 'Coco Tarot', d: 'El gato negro, símbolo de magia y protección. 78 cartas, en inglés.', i: ['cla'], img: 't160', p: 55, s: 1 },
    { id: 't58', n: 'Lopsided Light Tarot', d: 'Para quienes ven distinto: ilustración única. Edición de coleccionista.', i: ['cla'], img: 't58', p: 75, s: 1 },
  ] },
];
const SUELTOS = PASOS.flatMap(p => p.piezas);
