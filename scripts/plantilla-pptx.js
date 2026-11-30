// Genera la plantilla de presentación (.pptx) con el estilo de plantilla-presentacion.md
// y un ejemplo completo con el caso de noviembre 2026.
//
// Uso:
//   NODE_PATH=~/.cache/casos-node/node_modules node scripts/plantilla-pptx.js
// Salida: plantilla/plantilla-caso-clinico.pptx
//
// Diseños (Inicio → Diseño en PowerPoint): PORTADA, CONTENIDO, SOLO TÍTULO, APARTADO,
// TRANSICIÓN, MAPA, MI APUESTA, BIBLIOGRAFÍA. Paleta y fuentes en el tema.

const path = require('path');
const fs = require('fs');
const pptxgen = require('pptxgenjs');

const ROOT = path.resolve(__dirname, '..');
const IMG = path.join(ROOT, 'casos/2026-11-tep-nodulo-suprarrenal/imagenes');
const OUT_DIR = path.join(ROOT, 'plantilla');
const OUT = path.join(OUT_DIR, 'plantilla-caso-clinico.pptx');
const SKILL_THEME = process.env.APPLY_THEME;   // ruta a apply_theme.js (opcional)

const THEME = {
  name: 'Caso clínico',
  headFontFace: 'Gill Sans MT',
  bodyFontFace: 'Gill Sans MT',
  colors: {
    dk1: '000000', lt1: 'FFFFFF', dk2: '3D3D3D', lt2: 'EBEBEB',
    accent1: '4D1434', accent2: '903163', accent3: 'B2324B',
    accent4: '969FA7', accent5: '66B1CE', accent6: '40619D',
    hlink: '903163', folHlink: '969FA7',
  },
};
const HEX = { cir: '4D1434', mag: '903163', fra: 'B2324B', gri: '969FA7', cel: '66B1CE', azu: '40619D', txt: '3D3D3D', cla: 'EBEBEB', verde: '2E7D4F', tachon: 'C00000' };

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE';            // 13,33 × 7,5 in
pres.title = 'Plantilla caso clínico';
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;
const W = 13.333, H = 7.5;

// ---------------------------------------------------------------- piezas de diseño
function tripleRaya() {
  const seg = (W - 1.0) / 3;
  return [0, 1, 2].map(i => ({
    rect: { x: 0.5 + i * seg, y: 0.32, w: seg - 0.1, h: 0.07, fill: { color: [C.accent1, C.accent2, C.accent4][i] }, line: { type: 'none' } },
  }));
}
function banda() {
  return [{ rect: { x: 0.5, y: 0.55, w: W - 1.0, h: 0.95, fill: { color: C.accent1 }, line: { type: 'none' } } }];
}
const numero = { x: W - 1.1, y: H - 0.45, w: 0.7, h: 0.3, color: C.accent4, fontSize: 10, align: 'right' };

pres.defineSlideMaster({
  title: 'PORTADA',
  background: { color: C.background1 },
  objects: [
    { rect: { x: 6.55, y: 1.6, w: 0.07, h: 4.3, fill: { color: C.accent2 }, line: { type: 'none' } } },
    { placeholder: { options: { name: 'title', type: 'title', x: 0.8, y: 1.6, w: 5.5, h: 2.4, fontSize: 48, color: C.accent1, align: 'center', valign: 'middle' }, text: 'CASO CLÍNICO' } },
    { placeholder: { options: { name: 'body', type: 'body', x: 7.0, y: 1.6, w: 5.6, h: 4.3, fontSize: 22, color: C.accent2, valign: 'middle' }, text: 'Nombre y apellidos\n\nR? · Servicio' } },
  ],
});

pres.defineSlideMaster({
  title: 'CONTENIDO',
  background: { color: C.background1 },
  objects: [...tripleRaya(), ...banda(),
    { placeholder: { options: { name: 'title', type: 'title', x: 0.75, y: 0.6, w: W - 1.5, h: 0.85, fontSize: 28, color: C.background1, valign: 'bottom', align: 'left' }, text: 'TÍTULO EN MAYÚSCULAS' } },
    { placeholder: { options: { name: 'body', type: 'body', x: 0.75, y: 1.8, w: W - 1.5, h: 5.0, fontSize: 20, color: C.text2, valign: 'top' }, text: 'Texto' } },
  ],
  slideNumber: numero,
});

pres.defineSlideMaster({
  title: 'SOLO TÍTULO',
  background: { color: C.background1 },
  objects: [...tripleRaya(), ...banda(),
    { placeholder: { options: { name: 'title', type: 'title', x: 0.75, y: 0.6, w: W - 1.5, h: 0.85, fontSize: 28, color: C.background1, valign: 'bottom', align: 'left' }, text: 'TÍTULO EN MAYÚSCULAS' } },
  ],
  slideNumber: numero,
});

pres.defineSlideMaster({
  title: 'APARTADO',
  background: { color: C.background1 },
  objects: [
    { rect: { x: 0.5, y: 0.5, w: 4.3, h: H - 1.0, fill: { color: C.accent1 }, line: { type: 'none' } } },
    { placeholder: { options: { name: 'title', type: 'title', x: 0.8, y: 2.2, w: 3.7, h: 3.1, fontSize: 32, color: C.background1, align: 'center', valign: 'middle' }, text: 'APARTADO' } },
    { placeholder: { options: { name: 'body', type: 'body', x: 5.4, y: 0.9, w: 7.4, h: 5.8, fontSize: 20, color: C.text2, valign: 'middle' }, text: 'Contenido' } },
  ],
  slideNumber: numero,
});

pres.defineSlideMaster({
  title: 'TRANSICIÓN',
  background: { color: 'F2F2F2' },
  objects: [
    { rect: { x: 5.6, y: 1.5, w: 0.08, h: 4.5, fill: { color: C.accent2 }, line: { type: 'none' } } },
    { placeholder: { options: { name: 'title', type: 'title', x: 6.0, y: 1.5, w: 6.8, h: 4.5, fontSize: 54, color: C.text2, valign: 'middle' }, text: 'SE RECIBEN PRUEBAS DIAGNÓSTICAS…' } },
  ],
});

pres.defineSlideMaster({
  title: 'MAPA',
  background: { color: C.background1 },
  objects: [...tripleRaya(),
    { placeholder: { options: { name: 'title', type: 'title', x: 0.75, y: 0.6, w: W - 1.5, h: 0.8, fontSize: 30, color: C.text1, align: 'center', underline: { style: 'sng' } }, text: 'Causas …' } },
  ],
  slideNumber: numero,
});

pres.defineSlideMaster({
  title: 'MI APUESTA',
  background: { color: C.background1 },
  objects: [
    { rect: { x: 0.5, y: 0.5, w: 4.8, h: H - 1.0, fill: { color: C.accent1 }, line: { type: 'none' } } },
    { rect: { x: 0.95, y: 1.15, w: 3.9, h: 0.08, fill: { color: C.background1 }, line: { type: 'none' } } },
    { rect: { x: 5.9, y: 1.15, w: 6.9, h: 0.08, fill: { color: C.accent2 }, line: { type: 'none' } } },
    { placeholder: { options: { name: 'title', type: 'title', x: 0.8, y: 2.0, w: 4.2, h: 1.6, fontSize: 40, color: C.background1, align: 'center', valign: 'middle' }, text: 'MI APUESTA' } },
    { placeholder: { options: { name: 'body', type: 'body', x: 5.9, y: 1.6, w: 6.9, h: 5.0, fontSize: 22, color: C.accent2, valign: 'middle' }, text: 'Diagnóstico' } },
  ],
});

pres.defineSlideMaster({
  title: 'BIBLIOGRAFÍA',
  background: { color: C.background1 },
  objects: [...tripleRaya(), ...banda(),
    { placeholder: { options: { name: 'title', type: 'title', x: 0.75, y: 0.6, w: W - 1.5, h: 0.85, fontSize: 28, color: C.background1, valign: 'bottom', align: 'left' }, text: 'BIBLIOGRAFÍA' } },
    { placeholder: { options: { name: 'body', type: 'body', x: 0.75, y: 1.75, w: W - 1.5, h: 5.2, fontSize: 12, color: C.text2, valign: 'top' }, text: 'Referencias' } },
  ],
  slideNumber: numero,
});

// ---------------------------------------------------------------- utilidades de diapositiva
let sec = '';
function slide(master, title, notes) {
  const s = pres.addSlide({ masterName: master, sectionTitle: sec });
  if (title) s.addText(title, { placeholder: 'title' });
  if (notes) s.addNotes(notes);
  return s;
}
function imagen(s, file, opts = {}) {
  const p = path.join(IMG, file + '.png');
  if (!fs.existsSync(p)) throw new Error('Falta ' + p);
  const box = { x: opts.x ?? 1.3, y: opts.y ?? 1.75, w: opts.w ?? 10.7, h: opts.h ?? 5.35 };
  // imágenes 16:9: ajustar al hueco manteniendo proporción
  let w = box.w, h = w * 9 / 16;
  if (h > box.h) { h = box.h; w = h * 16 / 9; }
  s.addImage({ path: p, x: box.x + (box.w - w) / 2, y: box.y + (box.h - h) / 2, w, h, altText: opts.alt || file, objectName: file });
}
function dobleMarco(s, x, y, w, h, texto, fs_ = 18) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: w - 0.3, h: h - 0.22, fill: { color: C.accent1 }, line: { type: 'none' }, rectRadius: 0.18, objectName: 'marco-fondo' });
  s.addText(texto, {
    shape: pres.shapes.ROUNDED_RECTANGLE, x: x + 0.3, y: y + 0.22, w: w - 0.3, h: h - 0.22, rectRadius: 0.18,
    fill: { color: 'F4F1F3' }, line: { color: C.accent2, width: 1.5 }, color: C.accent1, bold: true, fontSize: fs_,
    align: 'center', valign: 'middle', margin: 0.15, objectName: 'marco-tarjeta',
  });
}
function favorContra(s, favor, contra, estado, colorEstado) {
  const run = (t, o) => ({ text: t, options: o });
  const items = [run('✓  A favor', { color: HEX.verde, bold: true, fontSize: 24, breakLine: true, paraSpaceAfter: 10 })];
  favor.forEach(t => items.push(run(t, { bullet: { code: '2013' }, fontSize: 21, color: C.text2, breakLine: true, paraSpaceAfter: 8, indentLevel: 1 })));
  items.push(run(' ', { fontSize: 14, breakLine: true }));
  items.push(run('✗  En contra', { color: HEX.fra, bold: true, fontSize: 24, breakLine: true, paraSpaceAfter: 10 }));
  contra.forEach((t, i) => items.push(run(t, { bullet: { code: '2013' }, fontSize: 21, color: C.text2, breakLine: i < contra.length - 1, paraSpaceAfter: 8, indentLevel: 1 })));
  s.addText(items, { x: 0.75, y: 1.8, w: 8.6, h: 5.1, valign: 'top', isTextBox: true, margin: 0.05, objectName: 'favor-contra' });
  s.addText(estado, {
    shape: pres.shapes.ROUNDED_RECTANGLE, x: 9.9, y: 1.9, w: 2.7, h: 0.7, rectRadius: 0.35,
    fill: { color: colorEstado }, line: { type: 'none' }, color: C.background1, bold: true, fontSize: 16, align: 'center', valign: 'middle', objectName: 'estado',
  });
}
function tachonForma(s, x, y, w, h) {
  s.addShape(pres.shapes.LINE, { x, y, w, h, line: { color: HEX.tachon, width: 3.5 }, flipV: true, objectName: 'tachon' });
}

// ================================================================ GUÍA DE LA PLANTILLA
sec = 'Guía de la plantilla';
pres.addSection({ title: sec });
slide('PORTADA', 'CASO CLÍNICO', 'Portada. Cambia el título y el texto de la derecha; si quieres una foto, colócala bajo el título.')
  .addText('Nombre y apellidos\n\nR? · Servicio', { placeholder: 'body' });

{
  const s = slide('SOLO TÍTULO', 'CÓMO USAR ESTA PLANTILLA', 'Diapositiva de guía: bórrala al preparar tu caso.');
  imagen(s, '00-paleta', { x: 0.75, y: 1.75, w: 6.2, h: 2.0 });
  s.addText([
    { text: 'Diseños disponibles (Inicio → Diseño):', options: { bold: true, breakLine: true, color: C.accent1 } },
    { text: 'PORTADA · CONTENIDO · SOLO TÍTULO · APARTADO · TRANSICIÓN · MAPA · MI APUESTA · BIBLIOGRAFÍA', options: { breakLine: true, paraSpaceAfter: 10 } },
    { text: 'Reglas:', options: { bold: true, breakLine: true, color: C.accent1 } },
    { text: 'Gill Sans MT en todo · títulos en mayúsculas', options: { bullet: true, breakLine: true } },
    { text: 'Una idea por diapositiva · cuerpo ≥16 pt', options: { bullet: true, breakLine: true } },
    { text: 'A favor ✓ / en contra ✗ en cada hipótesis', options: { bullet: true, breakLine: true } },
    { text: 'Tachón rojo sobre lo descartado; óvalo en lo que sobrevive', options: { bullet: true, breakLine: true } },
    { text: 'Cada cifra con su fuente (autor/año o REF)', options: { bullet: true } },
  ], { x: 7.2, y: 1.8, w: 5.4, h: 5.0, fontSize: 16, color: C.text2, valign: 'top', isTextBox: true });
  s.addText('Recursos del caso: pestaña «Recursos» de la web (PNG y SVG con esta paleta).', { x: 0.75, y: 4.2, w: 6.2, h: 0.8, fontSize: 14, italic: true, color: C.accent2, isTextBox: true });
}

// ================================================================ EJEMPLO: CASO 2
sec = 'Ejemplo · caso noviembre 2026';
pres.addSection({ title: sec });

{
  const s = slide('SOLO TÍTULO', 'ANTECEDENTES PERSONALES', 'Tarjetas de doble marco, como en el caso 1.');
  const cards = ['Varón de 87 años\nindependiente hasta\nabril de 2026', 'HTA · dislipemia', 'Adenocarcinoma de\npróstata intervenido\nen 1997', 'Prótesis aórtica\nbiológica desde 2022'];
  cards.forEach((t, i) => dobleMarco(s, 0.75 + i * 3.0, 2.5, 2.8, 2.4, t, 17));
  s.addText('Tratamiento: enalapril · mirabegrón · AAS · atorvastatina/ezetimiba · clonazepam en descenso · quetiapina de rescate', { x: 0.75, y: 5.6, w: W - 1.5, h: 0.8, fontSize: 18, color: C.text2, isTextBox: true });
}
{
  const s = slide('SOLO TÍTULO', 'PRESENTACIÓN DEL CASO', '«Cinco diagnósticos en cuatro meses en un paciente que estaba bien».');
  imagen(s, '02-cronologia', { alt: 'Cronología del caso' });
}
{
  const s = slide('SOLO TÍTULO', 'ESTUDIO HORMONAL');
  imagen(s, '04-analitica-hormonal', { alt: 'Tarjetas con los valores hormonales' });
}
{
  const s = slide('TRANSICIÓN', 'SE RECIBEN PRUEBAS DIAGNÓSTICAS…', 'Transición con humor: pon aquí tu foto o meme.');
  s.addText('[tu foto o meme]', { shape: pres.shapes.ROUNDED_RECTANGLE, x: 1.2, y: 2.0, w: 3.8, h: 3.5, rectRadius: 0.15, fill: { color: C.background1 }, line: { color: C.background2, width: 1 }, color: C.accent4, fontSize: 18, align: 'center', valign: 'middle', objectName: 'hueco-foto' });
}
{
  const s = slide('SOLO TÍTULO', 'SÍNTOMAS GUÍA', '¿Cinco problemas o uno?');
  imagen(s, '03-sintomas-guia');
}
{
  const s = slide('SOLO TÍTULO', 'LA PARADOJA DEL POTASIO', 'Mecanismo: el cortisol satura la 11β-HSD2 y actúa como mineralocorticoide.');
  imagen(s, '06-mecanismo-11bhsd2');
}
{
  const s = slide('APARTADO', 'SÍNDROME DE CUSHING ACTH-INDEPENDIENTE', 'Diagnóstico sindrómico: confirmado por el equipo responsable.');
  s.addText([
    { text: 'Único mecanismo que integra los síntomas guía.', options: { breakLine: true, paraSpaceAfter: 14 } },
    { text: 'Cortisol 25,6 con ACTH 3,2 → origen suprarrenal', options: { bullet: true, breakLine: true } },
    { text: 'HipoK con renina y aldosterona bajas pese a IECA', options: { bullet: true, breakLine: true } },
    { text: 'DM de novo, debilidad, TEV, deterioro cognitivo', options: { bullet: true, breakLine: true, paraSpaceAfter: 14 } },
    { text: '¿Etiología?', options: { bold: true, color: C.accent2 } },
  ], { placeholder: 'body' });
}
{
  const s = slide('MAPA', 'Causas del exceso de cortisol', 'Mapa de categorías antes de descartar.');
  imagen(s, '08-mapa-categorias', { y: 1.5, h: 5.6 });
}
{
  const s = slide('MAPA', 'Causas del exceso de cortisol', 'La firma: tachones rojos y óvalos en lo que sobrevive.');
  imagen(s, '09-mapa-categorias-tachado', { y: 1.5, h: 5.6 });
}
{
  const s = slide('SOLO TÍTULO', 'ENDOCRINO-METABÓLICA: SÍNDROME DE CUSHING', 'Diapositiva de hipótesis nativa: edita el texto directamente.');
  favorContra(s,
    ['Cortisol 25,6 con ACTH 3,2', 'HipoK con renina y aldosterona bajas pese a IECA', 'DM de novo, debilidad, TEV, deterioro', 'Confirmado por el equipo responsable'],
    ['Sin plétora, estrías ni hematomas (habitual en el anciano)', 'Grado por documentar: K 3,2 y glucosa 91 en este ingreso'],
    'CONFIRMADO', HEX.verde);
}
{
  const s = slide('SOLO TÍTULO', 'TUMORAL: ADENOMA PRODUCTOR DE CORTISOL');
  favorContra(s,
    ['3,3 cm: tamaño típico del Cushing por adenoma', 'Es lo más frecuente', 'Solo el 4,6 % de los carcinomas tiene ≥80 años'],
    ['Nódulo nuevo desde 2016: crecimiento atípico', 'HipoK en solo ~8 % de los Cushing por adenoma', 'Clínica instaurada en meses, no en años'],
    'REFORZADA', HEX.verde);
}
{
  const s = slide('SOLO TÍTULO', 'TUMORAL: CARCINOMA ADRENOCORTICAL');
  favorContra(s,
    ['Lesión nueva y crecimiento ≥2,3 mm/año', 'HipoK en ~81 % de los Cushing por carcinoma', 'Instauración en ~4 meses'],
    ['Solo ~4 % de los carcinomas localizados mide <4 cm', 'Raro a los 87 años'],
    'A EXCLUIR', HEX.azu);
}
{
  const s = slide('SOLO TÍTULO', 'HIPOPOTASEMIA: ADENOMA FRENTE A CARCINOMA', 'Gráfico nativo: haz doble clic para editar los datos.');
  s.addChart(pres.charts.BAR, [{ name: 'Hipopotasemia (%)', labels: ['Cushing suprarrenal benigno', 'Cushing por adenoma (n=346)', 'Cushing por carcinoma'], values: [8.3, 8.1, 81.3] }], {
    x: 0.9, y: 1.85, w: 7.6, h: 5.0, barDir: 'col', chartColors: [HEX.gri, HEX.gri, HEX.fra], invertedColors: [HEX.gri, HEX.gri, HEX.fra],
    showValue: true, dataLabelPosition: 'outEnd', dataLabelFormatCode: '0.0"%"', dataLabelFontSize: 16, dataLabelFontFace: '+mn-lt', dataLabelColor: HEX.txt,
    catAxisLabelFontFace: '+mn-lt', valAxisLabelFontFace: '+mn-lt', catAxisLabelColor: HEX.txt, valAxisLabelColor: HEX.txt, catAxisLabelFontSize: 13,
    valAxisMaxVal: 100, valGridLine: { color: 'E6E2DA', size: 0.5 }, catGridLine: { style: 'none' }, showLegend: false,
    showTitle: true, title: 'Pacientes con hipopotasemia (%)', titleFontFace: '+mn-lt', titleColor: HEX.txt, titleFontSize: 14, objectName: 'grafico-hipok',
  });
  s.addText([
    { text: 'Nuestro paciente', options: { bold: true, color: C.accent1, fontSize: 20, breakLine: true, paraSpaceAfter: 8 } },
    { text: 'alcalosis hipopotasémica repetida desde abril', options: { fontSize: 17, breakLine: true, paraSpaceAfter: 8 } },
    { text: '→ empuja hacia un hipercortisolismo intenso o un carcinoma', options: { fontSize: 17, color: C.accent3 } },
  ], { x: 9.0, y: 2.4, w: 3.8, h: 3.0, color: C.text2, valign: 'top', isTextBox: true });
  s.addText('Fuente: REF-103 (benigno vs carcinoma; muestra pequeña) · REF-104 (346 adenomas)', { x: 0.9, y: 6.85, w: 11, h: 0.3, fontSize: 10, color: C.accent4, isTextBox: true });
}
{
  const s = slide('SOLO TÍTULO', 'VELOCIDAD DE CRECIMIENTO');
  imagen(s, '13-crecimiento-nodulo');
}
{
  const s = slide('SOLO TÍTULO', 'SÍNDROME DE CUSHING… EL DEBATE ES EL SUSTRATO');
  ['Adenoma productor\nde cortisol\n(más probable)', 'Carcinoma\nadrenocortical\n(a excluir)', 'Colisión /\nmetástasis\n(muy improbable)']
    .forEach((t, i) => dobleMarco(s, 0.9 + i * 4.0, 2.4, 3.6, 2.6, t, 19));
}
{
  const s = slide('MI APUESTA', 'MI APUESTA', 'Cierre del razonamiento.');
  s.addText('Síndrome de Cushing ACTH-independiente por un tumor corticosuprarrenal derecho, probablemente un adenoma. Su comportamiento obliga a excluir un carcinoma adrenocortical.\n\nPrueba: supresión con 1 mg de dexametasona + TC suprarrenal sin contraste.', { placeholder: 'body' });
}
{
  const s = slide('SOLO TÍTULO', 'QUÉ HACER CON CADA RESULTADO');
  imagen(s, '16-arbol-dst');
}
{
  const s = slide('SOLO TÍTULO', '¿Y QUÉ HARÍA?');
  imagen(s, '29-manejo');
}
{
  const s = slide('BIBLIOGRAFÍA', 'BIBLIOGRAFÍA', 'Bibliografía clave; la completa (198 referencias) está en la web del caso.');
  // Sacada del registro del caso (nunca de memoria): autores, título, revista, año y PMID.
  const reg = fs.readFileSync(path.join(ROOT, 'casos/2026-11-tep-nodulo-suprarrenal/referencias/referencias.md'), 'utf8');
  const bloques = reg.split(/\n(?=### \[REF-)/);
  const clave = ['001', '020', '021', '089', '022', '004', '103', '177'];
  const items = clave.map(n => {
    const b = bloques.find(x => x.startsWith('### [REF-' + n + ']'));
    if (!b) throw new Error('No encuentro REF-' + n);
    const titulo = b.split('\n')[0].replace(/^### \[REF-\d+\]\s*/, '').trim();
    const campo = re => ((b.match(re) || [])[1] || '').trim();
    const autores = campo(/\*\*Autores:\*\* ([^·\n]+)/).split(',').slice(0, 3).join(',');
    const revista = campo(/\*\*Revista:\*\* ([^·\n]+)/);
    const anio = campo(/\*\*Año:\*\* (\d{4})/);
    const pmid = campo(/PMID: (\d+)/);
    return `${autores}${autores ? ', et al. ' : ''}${titulo} ${revista}. ${anio}.${pmid ? ' PMID ' + pmid + '.' : ''} [REF-${n}]`;
  });
  s.addText(items.map((t, i, a) => ({ text: t, options: { bullet: true, breakLine: i < a.length - 1, paraSpaceAfter: 6 } })), { placeholder: 'body' });
}
slide('TRANSICIÓN', '¡GRACIAS!', 'Cierre: foto de grupo a sangre, como en el caso 1.');

// ---------------------------------------------------------------- escribir
(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  await pres.writeFile({ fileName: OUT });
  if (SKILL_THEME) {
    const { applyTheme } = require(SKILL_THEME);
    await applyTheme(OUT, THEME);
  }
  console.log('✓', OUT);
})();
