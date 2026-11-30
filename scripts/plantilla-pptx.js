// Genera la plantilla de presentación (.pptx) con el estilo de plantilla-presentacion.md
// y un ejemplo completo con el caso de noviembre 2026.
//
// Uso:
//   NODE_PATH=~/.cache/casos-node/node_modules node scripts/plantilla-pptx.js
//   ~/.venvs/casos/bin/python scripts/plantilla-huecos.py plantilla/plantilla-caso-clinico.pptx
// (el segundo paso crea en cada diapositiva los huecos de imagen vacíos «haz clic para insertar»)
//
// Diseños: PORTADA, CONTENIDO, SOLO TÍTULO, HIPÓTESIS (con hueco de imagen), APARTADO,
// TRANSICIÓN (con hueco), MEME, MAPA, MI APUESTA (con hueco), BIBLIOGRAFÍA.
// Los diagramas son formas nativas (editables); solo el gráfico logarítmico va como imagen.

const path = require('path');
const fs = require('fs');
const pptxgen = require('pptxgenjs');
const React = require('react');
const ReactDOMServer = require('react-dom/server');
const sharp = require('sharp');
const FA = require('react-icons/fa');
const GI = require('react-icons/gi');
const TB = require('react-icons/tb');

const ROOT = path.resolve(__dirname, '..');
const CASO = path.join(ROOT, 'casos/2026-11-tep-nodulo-suprarrenal');
const IMG = path.join(CASO, 'imagenes');
const OUT_DIR = path.join(ROOT, 'plantilla');
const OUT = path.join(OUT_DIR, 'plantilla-caso-clinico.pptx');
const SKILL_THEME = process.env.APPLY_THEME;

const THEME = {
  name: 'Caso clínico', headFontFace: 'Gill Sans MT', bodyFontFace: 'Gill Sans MT',
  colors: { dk1: '000000', lt1: 'FFFFFF', dk2: '3D3D3D', lt2: 'EBEBEB', accent1: '4D1434', accent2: '903163', accent3: 'B2324B', accent4: '969FA7', accent5: '66B1CE', accent6: '40619D', hlink: '903163', folHlink: '969FA7' },
};
const HEX = { cir: '4D1434', mag: '903163', fra: 'B2324B', gri: '969FA7', cel: '66B1CE', azu: '40619D', txt: '3D3D3D', cla: 'EBEBEB', suave: 'F4F1F3', verde: '2E7D4F', tachon: 'C00000', hueco: 'F7F5F6' };
const W = 13.333, H = 7.5;

let pres, C;
function nuevaPresentacion(titulo) {
  pres = new pptxgen();
  pres.layout = 'LAYOUT_WIDE';
  pres.title = titulo;
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  C = pres.SchemeColor;
  definirDisenos();
}

// ---------------------------------------------------------------- iconos
const ICONOS = {};
async function precargarIconos() {
  const usar = {
    cerebro: FA.FaBrain, virus: FA.FaVirus, pastillas: FA.FaPills, adn: FA.FaDna, escudo: FA.FaShieldAlt,
    latido: FA.FaHeartbeat, pulmones: FA.FaLungs, tubo: FA.FaVial, microscopio: FA.FaMicroscope, gota: FA.FaTint,
    lazo: FA.FaRibbon, balanza: FA.FaBalanceScale, reloj: FA.FaClock, lupa: FA.FaSearch, jeringa: FA.FaSyringe,
    andar: FA.FaWalking, cama: FA.FaBed, alerta: FA.FaExclamationTriangle, medico: FA.FaUserMd, imagen: FA.FaImage,
    rinon: GI.GiKidneys, musculo: GI.GiMuscleUp, pastilla: GI.GiPill, bisturi: GI.GiScalpel, matraz: TB.TbTestPipe,
    estetoscopio: TB.TbStethoscope, escaner: TB.TbScan, risa: FA.FaLaughSquint, vasos: FA.FaHeartbeat,
  };
  for (const [k, Comp] of Object.entries(usar)) {
    for (const [col, hex] of [['blanco', '#FFFFFF'], ['gris', '#' + HEX.gri]]) {
      const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { color: hex, size: 256 }));
      const png = await sharp(Buffer.from(svg)).png().toBuffer();
      ICONOS[k + ':' + col] = 'image/png;base64,' + png.toString('base64');
    }
  }
}
function icono(s, nombre, x, y, d, color = 'blanco') {
  s.addImage({ data: ICONOS[nombre + ':' + color], x, y, w: d, h: d, objectName: 'icono-' + nombre });
}
function circuloIcono(s, nombre, cx, cy, d, fill) {
  s.addShape(pres.shapes.OVAL, { x: cx - d / 2, y: cy - d / 2, w: d, h: d, fill: { color: fill }, line: { type: 'none' }, objectName: 'circulo-' + nombre });
  icono(s, nombre, cx - d * 0.3, cy - d * 0.3, d * 0.6);
}

// ---------------------------------------------------------------- piezas de diseño
const tripleRaya = () => [0, 1, 2].map(i => ({ rect: { x: 0.5 + i * (W - 1.0) / 3, y: 0.32, w: (W - 1.0) / 3 - 0.1, h: 0.07, fill: { color: [C.accent1, C.accent2, C.accent4][i] }, line: { type: 'none' } } }));
const banda = () => [{ rect: { x: 0.5, y: 0.55, w: W - 1.0, h: 0.95, fill: { color: C.accent1 }, line: { type: 'none' } } }];
const tituloBanda = () => ({ placeholder: { options: { name: 'title', type: 'title', x: 0.75, y: 0.6, w: W - 1.5, h: 0.85, fontSize: 28, color: C.background1, valign: 'bottom', align: 'left' }, text: 'TÍTULO EN MAYÚSCULAS' } });
const numero = { x: W - 1.1, y: H - 0.45, w: 0.7, h: 0.3, color: HEX.gri, fontSize: 10, align: 'right' };
// Hueco de imagen: marco discontinuo + texto guía (en el diseño) + marcador de imagen encima.
function hueco(nombre, x, y, w, h, texto = 'Haz clic en el icono para insertar tu meme o imagen') {
  return [
    { rect: { x, y, w, h, fill: { color: HEX.hueco }, line: { color: HEX.gri, width: 1.25, dashType: 'dash' }, rectRadius: 0 } },
    { text: { text: texto, options: { x: x + 0.2, y: y + h - 0.75, w: w - 0.4, h: 0.55, fontSize: 12, color: HEX.gri, align: 'center', italic: true } } },
    { placeholder: { options: { name: nombre, type: 'pic', x, y, w, h }, text: '' } },
  ];
}

function definirDisenos() {
pres.defineSlideMaster({ title: 'PORTADA', background: { color: C.background1 }, objects: [
  { rect: { x: 6.55, y: 1.6, w: 0.07, h: 4.3, fill: { color: C.accent2 }, line: { type: 'none' } } },
  { placeholder: { options: { name: 'title', type: 'title', x: 0.8, y: 1.0, w: 5.5, h: 2.2, fontSize: 48, color: C.accent1, align: 'center', valign: 'middle' }, text: 'CASO CLÍNICO' } },
  ...hueco('foto', 2.05, 3.5, 3.0, 2.8, 'Foto (opcional)'),
  { placeholder: { options: { name: 'body', type: 'body', x: 7.0, y: 1.6, w: 5.6, h: 4.3, fontSize: 22, color: C.accent2, valign: 'middle' }, text: 'Nombre y apellidos' } },
] });
pres.defineSlideMaster({ title: 'CONTENIDO', background: { color: C.background1 }, objects: [...tripleRaya(), ...banda(), tituloBanda(),
  { placeholder: { options: { name: 'body', type: 'body', x: 0.75, y: 1.8, w: W - 1.5, h: 5.0, fontSize: 20, color: C.text2, valign: 'top' }, text: 'Texto' } }], slideNumber: numero });
pres.defineSlideMaster({ title: 'SOLO TÍTULO', background: { color: C.background1 }, objects: [...tripleRaya(), ...banda(), tituloBanda()], slideNumber: numero });
pres.defineSlideMaster({ title: 'HIPÓTESIS', background: { color: C.background1 }, objects: [...tripleRaya(), ...banda(), tituloBanda(),
  { placeholder: { options: { name: 'body', type: 'body', x: 0.75, y: 1.8, w: 7.7, h: 5.0, fontSize: 20, color: C.text2, valign: 'top' }, text: 'A favor / En contra' } },
  ...hueco('imagen', 8.85, 1.85, 3.95, 4.2)], slideNumber: numero });
pres.defineSlideMaster({ title: 'APARTADO', background: { color: C.background1 }, objects: [
  { rect: { x: 0.5, y: 0.5, w: 4.3, h: H - 1.0, fill: { color: C.accent1 }, line: { type: 'none' } } },
  { placeholder: { options: { name: 'title', type: 'title', x: 0.8, y: 2.2, w: 3.7, h: 3.1, fontSize: 32, color: C.background1, align: 'center', valign: 'middle' }, text: 'APARTADO' } },
  { placeholder: { options: { name: 'body', type: 'body', x: 5.4, y: 0.9, w: 7.4, h: 5.8, fontSize: 20, color: C.text2, valign: 'middle' }, text: 'Contenido' } }], slideNumber: numero });
pres.defineSlideMaster({ title: 'TRANSICIÓN', background: { color: 'F2F2F2' }, objects: [
  ...hueco('meme', 0.9, 1.3, 4.4, 4.9),
  { rect: { x: 5.75, y: 1.5, w: 0.08, h: 4.5, fill: { color: C.accent2 }, line: { type: 'none' } } },
  { placeholder: { options: { name: 'title', type: 'title', x: 6.15, y: 1.5, w: 6.7, h: 4.5, fontSize: 52, color: C.text2, valign: 'middle' }, text: 'SE RECIBEN PRUEBAS DIAGNÓSTICAS…' } }] });
pres.defineSlideMaster({ title: 'MEME', background: { color: C.background1 }, objects: [...tripleRaya(),
  { placeholder: { options: { name: 'title', type: 'title', x: 0.75, y: 0.55, w: W - 1.5, h: 0.9, fontSize: 30, color: C.accent1, align: 'center', valign: 'middle' }, text: 'Cuando…' } },
  ...hueco('meme', 3.15, 1.6, 7.0, 4.75),
  { placeholder: { options: { name: 'body', type: 'body', x: 1.5, y: 6.45, w: W - 3.0, h: 0.6, fontSize: 18, color: C.accent2, align: 'center', italic: true }, text: 'Pie del meme' } }] });
pres.defineSlideMaster({ title: 'MAPA', background: { color: C.background1 }, objects: [...tripleRaya(),
  { placeholder: { options: { name: 'title', type: 'title', x: 0.75, y: 0.55, w: W - 1.5, h: 0.8, fontSize: 30, color: C.text1, align: 'center', underline: { style: 'sng' } }, text: 'Causas …' } }], slideNumber: numero });
pres.defineSlideMaster({ title: 'MI APUESTA', background: { color: C.background1 }, objects: [
  { rect: { x: 0.5, y: 0.5, w: 4.8, h: H - 1.0, fill: { color: C.accent1 }, line: { type: 'none' } } },
  { rect: { x: 0.95, y: 1.0, w: 3.9, h: 0.08, fill: { color: C.background1 }, line: { type: 'none' } } },
  { rect: { x: 5.9, y: 1.0, w: 6.9, h: 0.08, fill: { color: C.accent2 }, line: { type: 'none' } } },
  { placeholder: { options: { name: 'title', type: 'title', x: 0.8, y: 1.3, w: 4.2, h: 1.3, fontSize: 40, color: C.background1, align: 'center', valign: 'middle' }, text: 'MI APUESTA' } },
  ...hueco('meme', 1.0, 2.9, 3.8, 3.6, 'Tu meme'),
  { placeholder: { options: { name: 'body', type: 'body', x: 5.9, y: 1.4, w: 6.9, h: 5.3, fontSize: 24, color: C.accent2, valign: 'middle' }, text: 'Diagnóstico' } }] });
pres.defineSlideMaster({ title: 'BIBLIOGRAFÍA', background: { color: C.background1 }, objects: [...tripleRaya(), ...banda(), tituloBanda(),
  { placeholder: { options: { name: 'body', type: 'body', x: 0.75, y: 1.75, w: W - 1.5, h: 5.2, fontSize: 12, color: C.text2, valign: 'top' }, text: 'Referencias' } }], slideNumber: numero });
}

// ---------------------------------------------------------------- utilidades
let sec = '';
function slide(master, title, notes) {
  const s = pres.addSlide({ masterName: master, sectionTitle: sec });
  if (title) s.addText(title, { placeholder: 'title' });
  if (notes) s.addNotes(notes);
  return s;
}
function texto(s, t, o) { s.addText(t, Object.assign({ isTextBox: true, margin: 3, color: HEX.txt, fontSize: 16 }, o)); }
function tarjeta(s, x, y, w, h, fill, t, o = {}) {
  s.addText(t, Object.assign({ shape: pres.shapes.ROUNDED_RECTANGLE, x, y, w, h, rectRadius: 0.12, fill: { color: fill }, line: { type: 'none' }, color: 'FFFFFF', fontSize: 16, align: 'center', valign: 'middle', margin: 6 }, o));
}
// Segmento de (x1,y1) a (x2,y2): pptxgenjs solo dibuja de arriba-izquierda a abajo-derecha, así que se voltea.
function seg(s, x1, y1, x2, y2, color, ancho, punta) {
  const dx = x2 - x1, dy = y2 - y1;
  const o = { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.max(Math.abs(dx), 0.001), h: Math.max(Math.abs(dy), 0.001), line: { color, width: ancho } };
  if (punta) o.line.endArrowType = 'triangle';
  if (dx < 0) o.flipH = true;
  if (dy < 0) o.flipV = true;
  s.addShape(pres.shapes.LINE, o);
}
function tarjetaIcono(s, x, y, w, h, fill, ic, t, o = {}) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.12, fill: { color: fill }, line: { type: 'none' } });
  const d = Math.min(h * 0.62, 0.6);
  icono(s, ic, x + 0.22, y + (h - d) / 2, d);
  texto(s, t, Object.assign({ x: x + d + 0.4, y, w: w - d - 0.55, h, color: 'FFFFFF', valign: 'middle' }, o));
}
function flecha(s, x, y, w, h, color = HEX.gri, ancho = 2) { seg(s, x, y, x + w, y + h, color, ancho, true); }
function linea(s, x, y, w, h, color = HEX.gri, ancho = 2) { seg(s, x, y, x + w, y + h, color, ancho, false); }
function fuente(s, t) { texto(s, t, { x: 0.75, y: H - 0.55, w: W - 2.2, h: 0.3, fontSize: 10, color: HEX.gri }); }
function imagen(s, file, box) {
  const p = path.join(IMG, file + '.png');
  let w = box.w, h = w * 9 / 16; if (h > box.h) { h = box.h; w = h * 16 / 9; }
  s.addImage({ path: p, x: box.x + (box.w - w) / 2, y: box.y + (box.h - h) / 2, w, h, altText: file, objectName: file });
}
function pegatina(s, tipo, x, y, w, h) { s.addImage({ path: path.join(IMG, 'pegatina-' + tipo + '.png'), x, y, w, h, objectName: 'pegatina-' + tipo }); }
function dobleMarco(s, x, y, w, h, t, fs_ = 18) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: w - 0.3, h: h - 0.22, fill: { color: HEX.cir }, line: { type: 'none' }, rectRadius: 0.18 });
  s.addText(t, { shape: pres.shapes.ROUNDED_RECTANGLE, x: x + 0.3, y: y + 0.22, w: w - 0.3, h: h - 0.22, rectRadius: 0.18, fill: { color: HEX.suave }, line: { color: HEX.mag, width: 1.5 }, color: HEX.cir, bold: true, fontSize: fs_, align: 'center', valign: 'middle', margin: 8 });
}
function favorContra(s, favor, contra, estado, colorEstado) {
  const r = (t, o) => ({ text: t, options: o });
  const items = [r('✓  A favor', { color: HEX.verde, bold: true, fontSize: 24, breakLine: true, paraSpaceAfter: 8 })];
  favor.forEach(t => items.push(r(t, { bullet: { code: '2013' }, fontSize: 20, breakLine: true, paraSpaceAfter: 6, indentLevel: 1 })));
  items.push(r(' ', { fontSize: 12, breakLine: true }));
  items.push(r('✗  En contra', { color: HEX.fra, bold: true, fontSize: 24, breakLine: true, paraSpaceAfter: 8 }));
  contra.forEach((t, i) => items.push(r(t, { bullet: { code: '2013' }, fontSize: 20, breakLine: i < contra.length - 1, paraSpaceAfter: 6, indentLevel: 1 })));
  s.addText(items, { placeholder: 'body' });
  tarjeta(s, 9.45, 6.25, 2.75, 0.62, colorEstado, estado, { rectRadius: 0.31, bold: true, fontSize: 16 });
}

// ================================================================ DIAPOSITIVAS
function construir(modo) {
  const CASO_ = modo === 'caso';
  sec = CASO_ ? 'Presentación' : 'Guía de la plantilla'; pres.addSection({ title: sec });
  slide('PORTADA', CASO_ ? 'CASO CLÍNICO NOVIEMBRE 2026' : 'CASO CLÍNICO', 'Portada: cambia el texto; la foto es opcional (haz clic en el icono del hueco).').addText('Nombre y apellidos\n\nR? · Servicio', { placeholder: 'body' });
  if (!CASO_) {
    const s = slide('SOLO TÍTULO', 'CÓMO USAR ESTA PLANTILLA', 'Guía: bórrala al preparar tu caso.');
    const pal = [[HEX.cir, 'Ciruela', 'dominante'], [HEX.mag, 'Magenta', 'secundario'], [HEX.fra, 'Frambuesa', 'en contra'], [HEX.gri, 'Gris', 'neutro'], [HEX.cel, 'Celeste', 'datos'], [HEX.azu, 'Azul', 'datos'], [HEX.tachon, 'Tachón', 'descartes']];
    pal.forEach(([c, n, u], i) => {
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.75 + i * 0.95, y: 1.9, w: 0.8, h: 1.0, rectRadius: 0.1, fill: { color: c }, line: { type: 'none' } });
      texto(s, [{ text: n, options: { bold: true, breakLine: true } }, { text: '#' + c, options: { color: HEX.gri, breakLine: true } }, { text: u, options: { color: HEX.gri, italic: true } }], { x: 0.7 + i * 0.95, y: 2.95, w: 0.9, h: 0.75, fontSize: 9, align: 'center' });
    });
    texto(s, [
      { text: 'Diseños (Inicio → Diseño)', options: { bold: true, color: HEX.cir, breakLine: true } },
      { text: 'PORTADA · CONTENIDO · SOLO TÍTULO · HIPÓTESIS · APARTADO · TRANSICIÓN · MEME · MAPA · MI APUESTA · BIBLIOGRAFÍA', options: { breakLine: true, paraSpaceAfter: 10 } },
      { text: 'Huecos de imagen', options: { bold: true, color: HEX.cir, breakLine: true } },
      { text: 'Los marcos discontinuos son huecos: haz clic en el icono y elige tu meme o imagen; se recorta sola al hueco.', options: { breakLine: true, paraSpaceAfter: 10 } },
      { text: 'Pegatinas', options: { bold: true, color: HEX.cir, breakLine: true } },
      { text: 'Copia el tachón rojo y el óvalo de las diapositivas de mapa y pégalos donde quieras (son PNG transparentes).', options: {} },
    ], { x: 7.3, y: 1.85, w: 5.3, h: 4.8, valign: 'top', fontSize: 15 });
    texto(s, [
      { text: 'Reglas', options: { bold: true, color: HEX.cir, breakLine: true } },
      { text: 'Gill Sans MT · títulos en mayúsculas', options: { bullet: true, breakLine: true } },
      { text: 'Una idea por diapositiva · cuerpo ≥ 18 pt', options: { bullet: true, breakLine: true } },
      { text: 'Hipótesis: ✓ a favor / ✗ en contra + imagen', options: { bullet: true, breakLine: true } },
      { text: 'Tachón sobre lo descartado, óvalo en lo que sobrevive', options: { bullet: true, breakLine: true } },
      { text: 'Cada cifra con su fuente', options: { bullet: true } },
    ], { x: 0.75, y: 4.0, w: 6.2, h: 2.8, valign: 'top', fontSize: 15 });
  }

  sec = CASO_ ? 'El caso' : 'Ejemplo · caso noviembre 2026'; pres.addSection({ title: sec });

  { // Antecedentes con iconos
    const s = slide('SOLO TÍTULO', 'ANTECEDENTES PERSONALES', 'Tarjetas de doble marco con icono.');
    const cards = [['medico', 'Varón de 87 años\nindependiente hasta\nabril de 2026'], ['latido', 'HTA · dislipemia'], ['lazo', 'Adenocarcinoma de\npróstata intervenido\nen 1997'], ['vasos', 'Prótesis aórtica\nbiológica desde 2022']];
    cards.forEach(([ic, t], i) => {
      const x = 0.75 + i * 3.05;
      dobleMarco(s, x, 2.75, 2.85, 2.3, t, 17);
      circuloIcono(s, ic, x + 1.4, 2.25, 0.9, [HEX.cir, HEX.mag, HEX.fra, HEX.azu][i]);
    });
    texto(s, [{ text: 'Tratamiento: ', options: { bold: true, color: HEX.cir } }, { text: 'enalapril · mirabegrón · AAS · atorvastatina/ezetimiba · clonazepam en descenso · quetiapina de rescate' }], { x: 0.75, y: 5.6, w: W - 1.5, h: 0.8, fontSize: 18 });
  }

  { // Cronología nativa
    const s = slide('SOLO TÍTULO', 'PRESENTACIÓN DEL CASO', '«Cinco diagnósticos en cuatro meses en un paciente que estaba bien».');
    texto(s, '4 meses: de independiente a dependiente total', { x: 0.75, y: 1.7, w: 9, h: 0.5, fontSize: 22, bold: true, color: HEX.cir });
    const hitos = [['2016', 'TC sin nódulo suprarrenal', HEX.gri, 'escaner'], ['2022', 'Prótesis aórtica biológica', HEX.gri, 'vasos'],
      ['Abril 2026', 'Conducta y debilidad · «ansiedad» · DM2 de novo', HEX.mag, 'cerebro'], ['Mayo 2026', '«Demencia rápidamente progresiva» · alcalosis hipoK · ITU', HEX.fra, 'alerta'],
      ['19/05/2026', 'Alta a residencia · dependencia total', HEX.fra, 'cama'], ['25–26/05/2026', 'Caída + TCE · TEP + TVP · nódulo suprarrenal 3,3 cm', HEX.cir, 'pulmones']];
    linea(s, 0.9, 3.05, W - 1.8, 0, HEX.gri, 3);
    hitos.forEach(([f, t, c, ic], i) => {
      const cx = 1.65 + i * 2.0;
      circuloIcono(s, ic, cx, 3.05, 0.85, c);
      texto(s, f, { x: cx - 1.0, y: 3.6, w: 2.0, h: 0.4, fontSize: 16, bold: true, color: c, align: 'center' });
      tarjeta(s, cx - 0.92, 4.1, 1.84, 2.2, c, t, { fontSize: 15 });
    });
  }

  { // Estudio hormonal nativo
    const s = slide('SOLO TÍTULO', 'ESTUDIO HORMONAL', 'Sin unidades en el original: confírmalas.');
    const datos = [['25,6', 'Cortisol', 'ACTH baja', HEX.cir], ['3,2', 'ACTH', '¿pg/mL?', HEX.mag], ['1', 'Aldosterona', 'baja', HEX.fra], ['3,1', 'Renina', 'baja pese a IECA', HEX.azu], ['3,2', 'Potasio', 'hipopotasemia', HEX.cel], ['normales', 'Metanefrinas', 'feocromocitoma improbable', HEX.gri]];
    datos.forEach(([v, l, n, c], i) => {
      const x = 0.95 + (i % 3) * 3.9, y = 1.85 + Math.floor(i / 3) * 2.55;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 3.6, h: 2.3, rectRadius: 0.15, fill: { color: c }, line: { type: 'none' } });
      texto(s, v, { x, y: y + 0.2, w: 3.6, h: 1.1, fontSize: v.length > 4 ? 36 : 48, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle' });
      texto(s, l, { x, y: y + 1.3, w: 3.6, h: 0.45, fontSize: 20, color: 'FFFFFF', align: 'center' });
      texto(s, n, { x, y: y + 1.75, w: 3.6, h: 0.4, fontSize: 13, color: 'FFFFFF', align: 'center', italic: true });
    });
    fuente(s, '[caso] · sin unidades en el original');
  }

  if (CASO_) {
    { // Exploración y pruebas
      const s = slide('SOLO TÍTULO', 'EXPLORACIÓN Y PRUEBAS DE IMAGEN', 'Urgencias y planta; pruebas del 25–26/05/2026.');
      const pr = [['estetoscopio', 'Exploración', 'TA 147/97 · FC 78 · SatO₂ 80 % basal · roncus · hematoma frontal · sin focalidad', HEX.cir],
        ['escaner', 'TC craneal', 'Sin lesiones agudas · fractura de huesos propios · retracción acorde con la edad', HEX.gri],
        ['pulmones', 'Angio-TC', 'TEP bilateral, VD/VI 1,18 · infartos · nódulo suprarrenal dcho. 3,3 cm, nuevo desde 2016', HEX.fra],
        ['latido', 'Eco-Doppler y ETT', 'TVP femoral derecha · FEVI 60–65 % · VD hipertrófico · PSAP 48 mmHg', HEX.azu]];
      pr.forEach(([ic, t, d, c], i) => {
        const x = 0.75 + (i % 2) * 6.0, y = 1.9 + Math.floor(i / 2) * 2.5;
        s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 5.75, h: 2.2, rectRadius: 0.15, fill: { color: 'FFFFFF' }, line: { color: c, width: 2 } });
        circuloIcono(s, ic, x + 0.85, y + 1.1, 1.1, c);
        texto(s, [{ text: t, options: { bold: true, color: c, fontSize: 21, breakLine: true, paraSpaceAfter: 6 } }, { text: d, options: { fontSize: 16 } }], { x: x + 1.6, y: y + 0.15, w: 4.0, h: 1.9, valign: 'middle' });
      });
      fuente(s, '[caso]');
    }
    { // Gravedad del TEP
      const s = slide('SOLO TÍTULO', 'UN TEP CON REPERCUSIÓN', 'TEP de riesgo intermedio-alto: síncope y sobrecarga derecha.');
      [['80 %', 'SatO₂ basal', HEX.fra], ['1348', 'Troponina I', HEX.cir], ['3752', 'NT-proBNP', HEX.mag], ['6721', 'Dímero D', HEX.azu], ['4,2', 'Lactato', HEX.cel], ['1,18', 'VD/VI', HEX.gri]].forEach(([v, l, c], i) => {
        const x = 0.95 + (i % 3) * 3.9, y = 1.85 + Math.floor(i / 3) * 2.55;
        s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 3.6, h: 2.3, rectRadius: 0.15, fill: { color: c }, line: { type: 'none' } });
        texto(s, v, { x, y: y + 0.25, w: 3.6, h: 1.1, fontSize: 48, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle' });
        texto(s, l, { x, y: y + 1.45, w: 3.6, h: 0.5, fontSize: 20, color: 'FFFFFF', align: 'center' });
      });
      fuente(s, '[caso] · sin unidades en el original');
    }
  }
  slide('TRANSICIÓN', 'SE RECIBEN PRUEBAS DIAGNÓSTICAS…', 'Transición con humor: haz clic en el hueco y pon tu meme.');

  { // Síntomas guía con iconos
    const s = slide('SOLO TÍTULO', 'SÍNTOMAS GUÍA', '¿Cinco problemas o uno?');
    const it = [['cerebro', 'Deterioro conductual y cognitivo en 4 meses', HEX.mag], ['gota', 'Alcalosis hipopotasémica con renina y aldosterona bajas', HEX.fra], ['tubo', 'Diabetes de novo', HEX.azu], ['pulmones', 'TEP bilateral + TVP', HEX.cir], ['rinon', 'Nódulo suprarrenal derecho de 3,3 cm, nuevo', HEX.mag]];
    const pos = [[0.75, 1.9], [4.75, 1.9], [8.75, 1.9], [2.75, 4.55], [6.75, 4.55]];
    it.forEach(([ic, t, c], i) => {
      const [x, y] = pos[i];
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 3.8, h: 1.75, rectRadius: 0.15, fill: { color: 'FFFFFF' }, line: { color: c, width: 2 } });
      circuloIcono(s, ic, x + 0.75, y + 0.875, 1.0, c);
      texto(s, t, { x: x + 1.4, y: y + 0.15, w: 2.3, h: 1.45, fontSize: 17, valign: 'middle' });
    });
    [[4.6, 2.5], [8.6, 2.5], [6.6, 5.15]].forEach(([x, y]) => texto(s, '+', { x: x - 0.1, y, w: 0.35, h: 0.6, fontSize: 32, bold: true, color: HEX.mag, align: 'center' }));
    texto(s, '¿cinco problemas o uno?', { x: 3.5, y: 3.75, w: 6.3, h: 0.6, fontSize: 22, italic: true, color: HEX.cir, align: 'center' });
  }

  { // Mecanismo nativo
    const s = slide('SOLO TÍTULO', 'LA PARADOJA DEL POTASIO', 'El cortisol satura la 11β-HSD2 del riñón y actúa sobre el receptor mineralocorticoide.');
    const pasos = [['tubo', 'Exceso de cortisol', HEX.cir], ['alerta', '11β-HSD2 saturada (riñón)', HEX.mag], ['rinon', 'Receptor mineralocorticoide', HEX.fra]];
    pasos.forEach(([ic, t, c], i) => {
      const x = 0.9 + i * 4.15;
      tarjetaIcono(s, x, 1.85, 3.45, 1.15, c, ic, t, { fontSize: 17, bold: true });
      if (i < 2) flecha(s, x + 3.5, 2.425, 0.6, 0, HEX.cir, 2.5);
    });
    // lo normal, tachado
    tarjeta(s, 4.95, 3.3, 3.6, 0.7, HEX.cla, 'cortisol → cortisona inactiva (lo normal)', { color: HEX.txt, fontSize: 14 });
    pegatina(s, 'tachon', 4.9, 3.25, 3.7, 0.74);
    // bus
    linea(s, 11.25, 3.0, 0, 1.15, HEX.gri, 2);
    linea(s, 2.35, 4.15, 8.9, 0, HEX.gri, 2);
    const ef = [['gota', 'Reabsorción de Na⁺', '→ HTA', HEX.azu], ['tubo', 'Pérdida de K⁺', '→ hipopotasemia', HEX.fra], ['matraz', 'Pérdida de H⁺', '→ alcalosis', HEX.mag], ['balanza', 'Renina ↓ · aldosterona ↓', 'pseudo-\nhiperaldosteronismo', HEX.cir]];
    ef.forEach(([ic, a, b, c], i) => {
      const x = 0.9 + i * 3.0;
      flecha(s, x + 1.45, 4.15, 0, 0.45, HEX.gri, 2);
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 4.65, w: 2.85, h: 2.05, rectRadius: 0.12, fill: { color: c }, line: { type: 'none' } });
      icono(s, ic, x + 1.12, 4.8, 0.6);
      texto(s, [{ text: a, options: { bold: true, breakLine: true } }, { text: b }], { x: x + 0.1, y: 5.45, w: 2.65, h: 1.15, fontSize: 16, color: 'FFFFFF', align: 'center', valign: 'middle' });
    });
    fuente(s, 'Mecanismo: REF-005, REF-042 · pseudohiperaldosteronismo: REF-039, REF-041');
  }

  { const s = slide('MEME', 'Cuando la renina está baja… pero toma un IECA', 'Diapositiva de humor: pon el meme en el hueco y cambia el pie.'); s.addText('¿Quién está actuando como aldosterona?', { placeholder: 'body' }); }

  { const s = slide('APARTADO', 'SÍNDROME DE CUSHING ACTH-INDEPENDIENTE', 'Diagnóstico sindrómico, confirmado por el equipo responsable.');
    s.addText([
      { text: 'Único mecanismo que integra los síntomas guía.', options: { breakLine: true, paraSpaceAfter: 14, fontSize: 22 } },
      { text: 'Cortisol 25,6 con ACTH 3,2 → origen suprarrenal', options: { bullet: true, breakLine: true } },
      { text: 'HipoK con renina y aldosterona bajas pese a IECA', options: { bullet: true, breakLine: true } },
      { text: 'DM de novo, debilidad, TEV, deterioro cognitivo', options: { bullet: true, breakLine: true, paraSpaceAfter: 14 } },
      { text: '¿Etiología?', options: { bold: true, color: HEX.mag, fontSize: 26 } }], { placeholder: 'body' }); }

  { // Fisiopatología radial nativa
    const s = slide('SOLO TÍTULO', 'UN SOLO MECANISMO', 'El exceso de cortisol y lo que explica en este paciente.');
    const cx = W / 2, cy = 4.35;
    s.addShape(pres.shapes.OVAL, { x: cx - 1.25, y: cy - 1.25, w: 2.5, h: 2.5, fill: { color: HEX.cir }, line: { type: 'none' } });
    texto(s, [{ text: 'Cortisol', options: { bold: true, fontSize: 26, breakLine: true } }, { text: 'autónomo', options: { fontSize: 16 } }], { x: cx - 1.25, y: cy - 0.7, w: 2.5, h: 1.4, color: 'FFFFFF', align: 'center', valign: 'middle' });
    const ef = [['lupa', 'ACTH suprimida', HEX.gri], ['gota', 'HipoK + alcalosis', HEX.fra], ['tubo', 'DM de novo', HEX.mag], ['musculo', 'Debilidad · caídas', HEX.azu], ['cerebro', 'Conducta · deterioro', HEX.mag], ['pulmones', 'TVP → TEP', HEX.fra], ['virus', 'Infecciones · linfopenia', HEX.cel], ['latido', 'HTA', HEX.azu]];
    ef.forEach(([ic, t, c], i) => {
      const a = Math.PI / 2 - i * 2 * Math.PI / ef.length;
      const x = cx + 4.3 * Math.cos(a), y = cy - 2.05 * Math.sin(a);
      seg(s, cx + 1.3 * Math.cos(a), cy - 1.3 * Math.sin(a), x - 1.5 * Math.cos(a), y + 0.42 * Math.sin(a), HEX.gri, 1.5, false);
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x - 1.45, y: y - 0.38, w: 2.9, h: 0.76, rectRadius: 0.38, fill: { color: c }, line: { type: 'none' } });
      icono(s, ic, x - 1.3, y - 0.26, 0.52);
      texto(s, t, { x: x - 0.75, y: y - 0.38, w: 2.15, h: 0.76, fontSize: 15, color: 'FFFFFF', valign: 'middle', bold: true });
    });
  }

  { // Signos de Cushing nativo
    const s = slide('SOLO TÍTULO', 'SIGNOS DE CUSHING EN EL CASO', 'En el anciano, el Cushing se presenta por sus complicaciones, no por su aspecto.');
    texto(s, 'Más discriminantes', { x: 0.75, y: 1.75, w: 5.6, h: 0.5, fontSize: 20, bold: true, color: HEX.cir });
    texto(s, 'Comorbilidades y complicaciones', { x: 6.9, y: 1.75, w: 5.7, h: 0.5, fontSize: 20, bold: true, color: HEX.cir });
    ['Plétora facial', 'Estrías rojo-vinosas', 'Hematomas fáciles', 'Miopatía proximal'].forEach((t, i) =>
      tarjeta(s, 0.75, 2.35 + i * 0.72, 5.6, 0.6, HEX.cla, '–  ' + t + '   (no consta)', { color: HEX.txt, align: 'left', fontSize: 17, rectRadius: 0.08 }));
    ['Diabetes de novo', 'HTA', 'Hipopotasemia', 'TEV (TEP + TVP)', 'Conducta y deterioro cognitivo', 'Infecciones (ITU)'].forEach((t, i) =>
      tarjeta(s, 6.9, 2.35 + i * 0.72, 5.7, 0.6, HEX.verde, '✓  ' + t, { align: 'left', fontSize: 17, rectRadius: 0.08 }));
    texto(s, '«En el anciano, el Cushing se presenta por sus complicaciones, no por su aspecto»', { x: 0.75, y: 5.45, w: 5.6, h: 1.1, fontSize: 18, italic: true, color: HEX.mag });
    fuente(s, 'Signos: REF-001, REF-159 · anciano: REF-011, REF-012 · [caso]');
  }

  // Mapas de categorías nativos
  const cats = [['virus', 'Causas\ninfecciosas'], ['escudo', 'Causas\nautoinmunes'], ['lazo', 'Causas\ntumorales'], ['tubo', 'Causas endocrino-\nmetabólicas'], ['vasos', 'Causas\nvasculares'], ['adn', 'Causas\ngenéticas'], ['pastillas', 'Causas\nfarmacológicas'], ['cerebro', 'Causas neurológicas\n/ funcionales']];
  const pos = [[2.2, 2.2], [6.67, 2.0], [10.75, 2.2], [2.6, 4.25], [10.5, 4.25], [2.2, 6.25], [6.67, 6.4], [10.75, 6.25]];
  function mapa(tachado) {
    const s = slide('MAPA', 'Causas del exceso de cortisol', tachado ? 'La firma: tachón en lo descartado, óvalo en lo que sobrevive. Copia las pegatinas para otros mapas.' : 'Mapa de categorías antes de descartar.');
    cats.forEach(([ic, t], i) => {
      const [x, y] = pos[i];
      circuloIcono(s, ic, x - 1.05, y, 0.75, tachado && !(i === 2 || i === 3) ? HEX.gri : HEX.cir);
      texto(s, t, { x: x - 0.6, y: y - 0.45, w: 2.4, h: 0.9, fontSize: 18, valign: 'middle' });
      if (tachado) {
        if (i === 2 || i === 3) pegatina(s, 'ovalo', x - 1.6, y - 0.85, 3.6, 1.7);
        else pegatina(s, 'tachon', x - 0.7, y - 0.35, 2.4, 0.5);
      }
    });
    s.addShape(pres.shapes.OVAL, { x: 4.9, y: 3.45, w: 3.55, h: 1.6, fill: { color: HEX.suave }, line: { color: HEX.mag, width: 1.5 } });
    texto(s, tachado ? '¿Qué produce el exceso de cortisol?' : 'Síndrome de Cushing ACTH-independiente', { x: 5.0, y: 3.5, w: 3.35, h: 1.5, fontSize: 17, italic: true, color: HEX.mag, align: 'center', valign: 'middle' });
  }
  mapa(false); mapa(true);

  sec = 'Ejemplo · hipótesis'; pres.addSection({ title: sec });
  favorContra(slide('HIPÓTESIS', 'ENDOCRINO-METABÓLICA: SÍNDROME DE CUSHING', 'Hipótesis: pon una imagen o meme en el hueco de la derecha.'),
    ['Cortisol 25,6 con ACTH 3,2', 'HipoK con renina y aldosterona bajas pese a IECA', 'DM de novo, debilidad, TEV, deterioro', 'Confirmado por el equipo responsable'],
    ['Sin plétora, estrías ni hematomas (habitual en el anciano)', 'Grado por documentar: K 3,2 y glucosa 91'], 'CONFIRMADO', HEX.verde);
  favorContra(slide('HIPÓTESIS', 'TUMORAL: ADENOMA PRODUCTOR DE CORTISOL'),
    ['3,3 cm: tamaño típico del Cushing por adenoma', 'Es lo más frecuente', 'Solo el 4,6 % de los carcinomas tiene ≥80 años'],
    ['Nódulo nuevo desde 2016: crecimiento atípico', 'HipoK en solo ~8 % de los Cushing por adenoma', 'Clínica en meses, no en años'], 'REFORZADA', HEX.verde);
  favorContra(slide('HIPÓTESIS', 'TUMORAL: CARCINOMA ADRENOCORTICAL'),
    ['Lesión nueva, crecimiento ≥2,3 mm/año', 'HipoK en ~81 % de los Cushing por carcinoma', 'Instauración en ~4 meses'],
    ['Solo ~4 % de los localizados mide <4 cm', 'Raro a los 87 años'], 'A EXCLUIR', HEX.azu);
  favorContra(slide('HIPÓTESIS', 'TUMORAL: CUSHING ECTÓPICO (ACTH)'),
    ['La hipoK es más frecuente en el ectópico', 'Antecedente de cáncer de próstata'],
    ['ACTH 3,2 suprimida (si son pg/mL)', 'Cáncer en remisión desde 1997'], 'DESCARTADA', HEX.fra);

  if (CASO_) { // Descartadas, con tachón
    const s = slide('SOLO TÍTULO', 'LO QUE NO ES', 'Descartadas o casi: el tachón es la firma de la presentación.');
    [['balanza', 'Hiperaldosteronismo primario', 'aldosterona 1: lo contrario'], ['pastillas', 'Hipopotasemia por fármacos', 'ninguno da renina baja'],
     ['lupa', 'Cushing ectópico', 'ACTH 3,2 suprimida'], ['lazo', 'Metástasis / feocromocitoma', 'no producen cortisol · metanefrinas normales']].forEach(([ic, t, d], i) => {
      const x = 0.75 + (i % 2) * 6.0, y = 1.95 + Math.floor(i / 2) * 2.45;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 5.75, h: 2.1, rectRadius: 0.15, fill: { color: HEX.suave }, line: { color: HEX.gri, width: 1.25 } });
      circuloIcono(s, ic, x + 0.85, y + 1.05, 1.0, HEX.gri);
      texto(s, [{ text: t, options: { bold: true, fontSize: 21, color: HEX.txt, breakLine: true, paraSpaceAfter: 6 } }, { text: d, options: { fontSize: 16, color: HEX.gri } }], { x: x + 1.55, y: y + 0.2, w: 4.0, h: 1.7, valign: 'middle' });
      pegatina(s, 'tachon', x + 1.45, y + 0.45, 4.1, 0.8);
    });
  }
  { // Gráfico nativo hipoK
    const s = slide('SOLO TÍTULO', 'HIPOPOTASEMIA: ADENOMA FRENTE A CARCINOMA', 'Gráfico nativo: doble clic para editar los datos.');
    s.addChart(pres.charts.BAR, [{ name: 'Hipopotasemia (%)', labels: ['Cushing suprarrenal benigno', 'Cushing por adenoma (n=346)', 'Cushing por carcinoma'], values: [8.3, 8.1, 81.3] }], {
      x: 0.9, y: 1.85, w: 7.6, h: 4.9, barDir: 'col', chartColors: [HEX.gri, HEX.gri, HEX.fra], invertedColors: [HEX.gri, HEX.gri, HEX.fra], barGapWidthPct: 60,
      showValue: true, dataLabelPosition: 'outEnd', dataLabelFormatCode: '0.0"%"', dataLabelFontSize: 20, dataLabelFontFace: '+mn-lt', dataLabelColor: HEX.txt, dataLabelFontBold: true,
      catAxisLabelFontFace: '+mn-lt', valAxisLabelFontFace: '+mn-lt', catAxisLabelColor: HEX.txt, valAxisLabelColor: HEX.gri, catAxisLabelFontSize: 14, valAxisLabelFontSize: 12,
      valAxisMaxVal: 100, valGridLine: { color: 'E6E2DA', size: 0.5 }, catGridLine: { style: 'none' }, showLegend: false,
      showTitle: true, title: 'Pacientes con hipopotasemia (%)', titleFontFace: '+mn-lt', titleColor: HEX.txt, titleFontSize: 16,
    });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 9.0, y: 2.2, w: 3.8, h: 3.6, rectRadius: 0.15, fill: { color: HEX.suave }, line: { color: HEX.mag, width: 1.5 } });
    circuloIcono(s, 'gota', 10.9, 2.2, 0.9, HEX.fra);
    texto(s, [{ text: 'Nuestro paciente', options: { bold: true, color: HEX.cir, fontSize: 22, breakLine: true, paraSpaceAfter: 8 } }, { text: 'alcalosis hipopotasémica repetida desde abril', options: { fontSize: 18, breakLine: true, paraSpaceAfter: 8 } }, { text: '→ hipercortisolismo intenso o carcinoma', options: { fontSize: 18, color: HEX.fra, bold: true } }], { x: 9.2, y: 2.8, w: 3.4, h: 2.9, valign: 'top' });
    fuente(s, 'REF-103 (benigno vs carcinoma; muestra pequeña) · REF-104 (346 adenomas)');
  }
  { const s = slide('SOLO TÍTULO', 'VELOCIDAD DE CRECIMIENTO', 'Gráfico logarítmico (imagen): el nódulo cae en la zona de solapamiento.'); imagen(s, '13-crecimiento-nodulo', { x: 0.9, y: 1.7, w: 11.5, h: 5.2 }); }
  { // proporción de carcinoma, nativo
    const s = slide('SOLO TÍTULO', 'CON UN CUSHING, ¿CUÁNTO PESA EL CARCINOMA?');
    s.addChart(pres.charts.BAR, [{ name: 'Carcinoma (%)', labels: ['China, un centro', 'Corea, nacional (operados)', 'Dinamarca, poblacional'], values: [4.4, 6.0, 25.0] }], {
      x: 0.9, y: 1.85, w: 7.6, h: 4.8, barDir: 'bar', chartColors: [HEX.gri, HEX.gri, HEX.fra], invertedColors: [HEX.gri, HEX.gri, HEX.fra], barGapWidthPct: 70,
      showValue: true, dataLabelPosition: 'outEnd', dataLabelFormatCode: '0.0"%"', dataLabelFontSize: 18, dataLabelFontFace: '+mn-lt', dataLabelColor: HEX.txt, dataLabelFontBold: true,
      catAxisLabelFontFace: '+mn-lt', valAxisLabelFontFace: '+mn-lt', catAxisLabelColor: HEX.txt, valAxisLabelColor: HEX.gri, catAxisLabelFontSize: 14,
      valAxisMaxVal: 35, valGridLine: { color: 'E6E2DA', size: 0.5 }, catGridLine: { style: 'none' }, showLegend: false,
      showTitle: true, title: 'Carcinomas entre los Cushing suprarrenales (%)', titleFontFace: '+mn-lt', titleColor: HEX.txt, titleFontSize: 15,
    });
    tarjeta(s, 9.0, 2.2, 3.8, 1.6, HEX.cir, 'Pero solo el 4,6 % de los carcinomas tiene ≥80 años', { fontSize: 19 });
    tarjeta(s, 9.0, 4.1, 3.8, 1.3, HEX.verde, '→ adenoma más probable', { fontSize: 20, bold: true });
    fuente(s, 'REF-104, REF-170, REF-169 (porcentajes: cálculo propio) · edad: REF-110');
  }
  { const s = slide('SOLO TÍTULO', 'SÍNDROME DE CUSHING… EL DEBATE ES EL SUSTRATO');
    [['Adenoma productor\nde cortisol', 'más probable', HEX.verde], ['Carcinoma\nadrenocortical', 'a excluir', HEX.azu], ['Colisión /\nmetástasis', 'muy improbable', HEX.gri]].forEach(([t, e, c], i) => {
      dobleMarco(s, 0.9 + i * 4.0, 2.2, 3.6, 2.6, t, 21);
      tarjeta(s, 1.85 + i * 4.0, 5.15, 2.3, 0.55, c, e, { rectRadius: 0.27, fontSize: 15, bold: true });
    }); }
  if (CASO_) { // Rivales
    const s = slide('SOLO TÍTULO', 'LO QUE EL TRIBUNAL NOS VA A PREGUNTAR', 'Las rivales que nombramos nosotros antes que el tribunal.');
    [['A · Hickam', 'Incidentaloma + estrés del TEP + demencia neurodegenerativa', 'cae (Hickam parcial)', HEX.gri, 'balanza'], ['B · MACS', 'Secreción leve que no explica la hipoK', 'debilitada', HEX.cel, 'tubo'],
     ['C · Exógeno', 'Corticoide no declarado o artefacto del inmunoensayo', 'viva: excluir por escrito', HEX.mag, 'pastillas'], ['D · Próstata', 'PSA 0,38 tras prostatectomía', 'problema paralelo', HEX.fra, 'lazo']].forEach(([t, d, e, c, ic], i) => {
      const x = 0.75 + (i % 2) * 6.0, y = 1.9 + Math.floor(i / 2) * 2.5;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 5.75, h: 2.2, rectRadius: 0.15, fill: { color: c }, line: { type: 'none' } });
      icono(s, ic, x + 0.3, y + 0.3, 0.7);
      texto(s, t, { x: x + 1.15, y: y + 0.25, w: 4.4, h: 0.6, fontSize: 22, bold: true, color: 'FFFFFF' });
      texto(s, d, { x: x + 0.3, y: y + 1.0, w: 5.2, h: 0.65, fontSize: 16, color: 'FFFFFF' });
      texto(s, '→ ' + e, { x: x + 0.3, y: y + 1.6, w: 5.2, h: 0.45, fontSize: 16, bold: true, color: 'FFFFFF' });
    });
  }
  { const s = slide('MI APUESTA', 'MI APUESTA', 'Cierre del razonamiento: pon tu meme en el hueco.');
    s.addText('Síndrome de Cushing ACTH-independiente por un tumor corticosuprarrenal derecho, probablemente un adenoma. Su comportamiento obliga a excluir un carcinoma adrenocortical.\n\nPrueba: supresión con 1 mg de dexametasona + TC suprarrenal sin contraste.', { placeholder: 'body' }); }

  if (CASO_) { // Respuesta
    const s = slide('APARTADO', 'PRUEBA DIAGNÓSTICA', 'La respuesta a la pregunta del caso.');
    s.addText([
      { text: 'Supresión con 1 mg de dexametasona', options: { bold: true, color: HEX.cir, fontSize: 28, breakLine: true } },
      { text: 'en situación estable, con dexametasona sérica', options: { color: HEX.gri, fontSize: 18, breakLine: true, paraSpaceAfter: 12 } },
      { text: '+', options: { color: HEX.mag, fontSize: 32, breakLine: true, paraSpaceAfter: 12 } },
      { text: 'TC suprarrenal sin contraste', options: { bold: true, color: HEX.cir, fontSize: 28, breakLine: true } },
      { text: 'con lavado si es indeterminado', options: { color: HEX.gri, fontSize: 18, breakLine: true, paraSpaceAfter: 16 } },
      { text: 'Misma extracción: ACTH con unidades, DHEA-S, 11-desoxicortisol y DOC', options: { fontSize: 18 } }], { placeholder: 'body' });
  }
  { // Árbol de decisión nativo
    const s = slide('SOLO TÍTULO', 'QUÉ HACER CON CADA RESULTADO', 'DST en situación estable; la TC se pide a la vez.');
    tarjeta(s, 5.0, 1.8, 3.33, 0.85, HEX.cir, 'DST 1 mg (estable)', { fontSize: 20, bold: true });
    const ramas = [['≤ 1,8 µg/dL', 'Sin exceso de cortisol\n→ rival A (Hickam)', HEX.gri], ['1,9 – 5 µg/dL', 'MACS → rival B\nla hipoK necesita otra causa', HEX.cel], ['> 5 µg/dL', 'Hipercortisolismo autónomo\n→ síndrome confirmado', HEX.mag]];
    ramas.forEach(([u, t, c], i) => {
      const x = 0.9 + i * 4.0;
      linea(s, 6.67, 2.65, 0, 0.35, HEX.gri, 2);
      texto(s, u, { x, y: 3.05, w: 3.6, h: 0.4, fontSize: 18, bold: true, color: c, align: 'center' });
      tarjeta(s, x, 3.5, 3.6, 1.2, c, t, { fontSize: 16 });
    });
    linea(s, 2.7, 3.0, 8.0, 0, HEX.gri, 2);
    [2.7, 6.7, 10.7].forEach(x => flecha(s, x, 3.0, 0, 0.05, HEX.gri, 2));
    texto(s, 'TC sin contraste + precursores', { x: 0.9, y: 5.35, w: 6.6, h: 0.5, fontSize: 18, bold: true, color: HEX.cir, align: 'right' });
    flecha(s, 10.7, 4.7, -1.2, 0.6, HEX.gri, 2); flecha(s, 10.7, 4.7, 1.0, 0.6, HEX.gri, 2);
    tarjeta(s, 7.75, 5.35, 2.6, 1.35, HEX.verde, '≤10 HU, homogéneo, precursores normales → adenoma', { fontSize: 14 });
    tarjeta(s, 10.45, 5.35, 2.4, 1.35, HEX.fra, '>10 HU o precursores altos → comité, sin biopsia', { fontSize: 14 });
    fuente(s, 'Umbrales: REF-020, REF-031');
  }
  { // Manejo nativo
    const s = slide('SOLO TÍTULO', '¿Y QUÉ HARÍA?', 'Se decide por la función, no por la edad.');
    const col = [['jeringa', 'Ya', HEX.cir, ['HBPM → apixabán hasta curar y 3 meses más', 'Cotrimoxazol antes de bajar el cortisol', 'K con antagonista mineralocorticoide']],
      ['pastilla', 'Cushing por adenoma', HEX.mag, ['Metirapona si hace falta', 'Adrenalectomía si la fragilidad y los objetivos lo permiten']],
      ['bisturi', 'Sospecha de carcinoma', HEX.fra, ['Comité experto', 'Cirugía en bloque', 'Sin biopsia']]];
    col.forEach(([ic, t, c, items], i) => {
      const x = 0.9 + i * 4.0;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.15, w: 3.6, h: 4.3, rectRadius: 0.15, fill: { color: HEX.suave }, line: { color: c, width: 2 } });
      circuloIcono(s, ic, x + 1.8, 2.15, 1.0, c);
      texto(s, t, { x, y: 2.8, w: 3.6, h: 0.55, fontSize: 21, bold: true, color: c, align: 'center' });
      texto(s, items.map((it, k) => ({ text: it, options: { bullet: true, breakLine: k < items.length - 1, paraSpaceAfter: 8 } })), { x: x + 0.2, y: 3.45, w: 3.2, h: 2.85, fontSize: 17, valign: 'top' });
    });
    texto(s, 'Se decide por la función, no por la edad', { x: 0.9, y: 6.55, w: 11.6, h: 0.45, fontSize: 18, italic: true, color: HEX.cir, align: 'center' });
  }
  { // Bibliografía desde el registro
    const s = slide('BIBLIOGRAFÍA', 'BIBLIOGRAFÍA', 'Bibliografía clave; la completa está en la web del caso.');
    const reg = fs.readFileSync(path.join(CASO, 'referencias/referencias.md'), 'utf8');
    const bloques = reg.split(/\n(?=### \[REF-)/);
    const items = ['001', '020', '021', '089', '022', '004', '103', '177'].map(n => {
      const b = bloques.find(x => x.startsWith('### [REF-' + n + ']'));
      if (!b) throw new Error('No encuentro REF-' + n);
      const titulo = b.split('\n')[0].replace(/^### \[REF-\d+\]\s*/, '').trim();
      const campo = re => ((b.match(re) || [])[1] || '').trim();
      const autores = campo(/\*\*Autores:\*\* ([^·\n]+)/).split(',').slice(0, 3).join(',');
      return `${autores}${autores ? ', et al. ' : ''}${titulo} ${campo(/\*\*Revista:\*\* ([^·\n]+)/)}. ${campo(/\*\*Año:\*\* (\d{4})/)}. PMID ${campo(/PMID: (\d+)/)}. [REF-${n}]`;
    });
    s.addText(items.map((t, i, a) => ({ text: t, options: { bullet: true, breakLine: i < a.length - 1, paraSpaceAfter: 6 } })), { placeholder: 'body' });
  }
  if (CASO_) { // Lo que no sabemos
    const s = slide('SOLO TÍTULO', 'LO QUE NO SABEMOS (Y CÓMO LO SABRÍAMOS)');
    [['Unidades y hora de las hormonas', 'informe original del laboratorio', 'tubo'], ['Grado del hipercortisolismo', 'DST 1 mg en situación estable', 'balanza'],
     ['Sustrato del nódulo', 'TC sin contraste + precursores', 'escaner'], ['Corticoides exógenos', 'historia y hoja de administración', 'pastillas'], ['Demencia', 'RM, LCR, EEG; reevaluar tras tratar', 'cerebro']].forEach(([a, b, ic], i) => {
      const y = 1.85 + i * 0.98;
      tarjetaIcono(s, 0.75, y, 5.6, 0.8, i % 2 ? HEX.fra : HEX.mag, ic, a, { fontSize: 19 });
      flecha(s, 6.5, y + 0.4, 0.6, 0, HEX.gri, 2);
      texto(s, b, { x: 7.3, y, w: 5.4, h: 0.8, fontSize: 19, valign: 'middle' });
    });
  }
  slide('TRANSICIÓN', '¡GRACIAS!', 'Cierre: foto de grupo en el hueco o a sangre.');
}

// Presentación de trabajo del caso: vive FUERA del repositorio y NUNCA se sobrescribe
// (salvo FORZAR=1), para poder editarla en PowerPoint mientras se regenera la plantilla.
const TRABAJO = process.env.TRABAJO || path.join(process.env.HOME, 'Library/Mobile Documents/com~apple~CloudDocs/Documents/Caso Clínico/Caso Clinico Noviembre 2026/Caso clinico noviembre 2026.pptx');

async function escribir(modo, destino, titulo) {
  nuevaPresentacion(titulo);
  construir(modo);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  await pres.writeFile({ fileName: destino });
  if (SKILL_THEME) await require(SKILL_THEME).applyTheme(destino, THEME);
  console.log('✓', destino);
}

(async () => {
  await precargarIconos();
  await escribir('plantilla', OUT, 'Plantilla caso clínico');
  if (fs.existsSync(TRABAJO) && process.env.FORZAR !== '1') {
    console.log('· La presentación de trabajo ya existe y no se toca:', TRABAJO);
  } else {
    await escribir('caso', TRABAJO, 'Caso clínico noviembre 2026');
  }
})();
