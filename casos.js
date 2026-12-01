// Lista de casos que muestra la web (selector, portada y cabecera de cada caso).
// Al dar de alta un caso nuevo, añádelo ARRIBA (el más reciente primero).
//   estado: 'en investigación' | 'cerrado'
//   tabs:   pestañas extra del caso, además de las comunes (ruta relativa al caso, sin .md)
window.CASOS = [
  {
    slug: '2026-11-tep-nodulo-suprarrenal',
    n: 2,
    fecha: 'Noviembre 2026',
    titulo: 'TEP bilateral y nódulo suprarrenal',
    resumen: 'Varón de 87 años con deterioro cognitivo rápido, alcalosis hipopotasémica, diabetes de novo, TEP + TVP y nódulo suprarrenal derecho de 3,3 cm: síndrome de Cushing ACTH-independiente.',
    estado: 'listo para defender',
    acento: '#7C3AED',
    tabs: [
      { ruta: 'revision-presentacion', titulo: 'Revisar PPT', icono: '✅' },
      { ruta: 'prueba-diagnostica', titulo: 'Prueba diagnóstica', icono: '🧪' },
      { ruta: 'manejo', titulo: 'Manejo', icono: '💊' },
      { ruta: 'revision-adversarial', titulo: 'Abogado del diablo', icono: '⚔️' },
      { ruta: 'guion-presentacion', titulo: 'Guion', icono: '🎤' },
      { ruta: 'recursos', titulo: 'Recursos', icono: '🖼️' }
    ]
  },
  {
    slug: '2026-06-hiponatremia-suprarrenal',
    n: 1,
    fecha: 'Junio 2026',
    titulo: 'Hiponatremia grave e insuficiencia suprarrenal',
    resumen: 'Varón de 32 años de Paraguay con vómitos crónicos, Na 114, K alto-normal con acidosis y Quantiferon positivo.',
    estado: 'cerrado',
    acento: '#0F766E',
    tabs: []
  }
];
