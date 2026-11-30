# Plantilla de presentación — requisitos

> Extraídos de la presentación con la que se defendió el **caso 1** (63 diapositivas). Son la referencia para las presentaciones de los casos siguientes y para los recursos gráficos que se generan en cada caso (`casos/<caso>/imagenes/`).

## 0. Descargar la plantilla

**[⬇ plantilla-caso-clinico.pptx](plantilla/plantilla-caso-clinico.pptx ':ignore')** — tema con esta paleta y Gill Sans MT, 10 diseños y 27 diapositivas (guía + ejemplo del caso de noviembre 2026).

| Diseño | Para qué |
|---|---|
| PORTADA | Título, autoría y hueco de foto opcional |
| CONTENIDO / SOLO TÍTULO | Banda ciruela con el título; contenido libre |
| **HIPÓTESIS** | ✓ A favor / ✗ En contra a la izquierda y **hueco de imagen o meme** a la derecha |
| APARTADO | Columna ciruela con el título |
| **TRANSICIÓN** | Frase grande + **hueco para meme** («Se reciben pruebas…», «¡Gracias!») |
| **MEME** | Título arriba, **meme grande** y pie de foto |
| MAPA | Mapa de categorías; con las **pegatinas** de tachón y óvalo |
| **MI APUESTA** | Columna ciruela con **hueco para meme** y el diagnóstico en magenta |
| BIBLIOGRAFÍA | Lista a 12 pt |

- **Huecos de imagen:** los marcos discontinuos son marcadores de imagen de PowerPoint: haz clic en el icono, elige el meme y se recorta solo al hueco.
- **Diagramas nativos con iconos** (cronología, síntomas guía, mecanismo, mapa radial, mapas de categorías, árbol de decisión, manejo, tarjetas de datos): son formas de PowerPoint, nítidas y editables. Los gráficos de barras son gráficos nativos (doble clic para editar los datos).
- **Pegatinas** (tachón y óvalo a mano alzada, PNG transparentes): cópialas de las diapositivas de mapa o descárgalas en la [hoja de recursos del caso](casos/2026-11-tep-nodulo-suprarrenal/recursos.md).

**Presentación de trabajo del caso de noviembre** (32 diapositivas): se genera en `Documents/Caso Clínico/Caso Clinico Noviembre 2026/Caso clinico noviembre 2026.pptx`, fuera del repositorio, y **el script nunca la sobrescribe** (solo con `FORZAR=1`).

Regenerar:

```bash
NODE_PATH=~/.cache/casos-node/node_modules node scripts/plantilla-pptx.js
```

```bash
~/.venvs/casos/bin/python scripts/plantilla-huecos.py plantilla/plantilla-caso-clinico.pptx
```

## 1. Formato y tema

| Aspecto | Valor |
|---|---|
| Proporción | **16:9**, 13,33 × 7,5 in (PowerPoint «panorámica») |
| Tema de Office | **Dividend** |
| Tipografía del tema | **Gill Sans MT** (títulos y cuerpo). En el cuerpo se coló Aptos en varias diapositivas: unificar en Gill Sans |
| Diseños usados | «Title and Content» (46), «Blank» (16), «Title Slide» (1) |

## 2. Paleta

| Uso | Color | Hex |
|---|---|---|
| **Dominante**: banda de título, columnas laterales, tarjetas fuertes | Ciruela | `#4D1434` |
| Secundario: tarjetas, marcos, texto destacado | Magenta | `#903163` |
| Alerta / «en contra» / tachados | Rojo frambuesa | `#B2324B` |
| Neutro: cajas de flujo, tercera raya | Gris azulado | `#969FA7` |
| Acento frío: tarjetas de laboratorio | Celeste | `#66B1CE` |
| Acento frío fuerte | Azul | `#40619D` |
| Texto | Negro / gris oscuro | `#000000` / `#3D3D3D` |
| Fondo de tarjetas suaves | Gris claro | `#EBEBEB` |
| Tachado de descartes | Rojo puro (a mano alzada) | `#C00000` aprox. |

**Proporción visual:** ciruela dominante (bandas y bloques), magenta y gris de apoyo, celeste y azul solo en tarjetas de datos.

## 3. Elementos fijos

- **Triple raya superior** (del tema): tres segmentos ciruela · magenta · gris en el borde superior de cada diapositiva de contenido.
- **Banda de título** ciruela a todo el ancho, con el **título en mayúsculas, blanco**, alineado a la izquierda (≈32 pt).
- **Columna lateral ciruela** (≈⅓ del ancho) con el título en blanco para diapositivas de apartado (Microbiología, Broncoscopia, Diagnóstico sindrómico).
- **Tarjeta de doble marco**: rectángulo redondeado ciruela relleno con un segundo rectángulo blanco-gris desplazado y borde magenta (Antecedentes, frases clave, debate final).

## 4. Tipografía y tamaños

| Elemento | Tamaño |
|---|---|
| Portada | ≈48–54 pt, mayúsculas, ciruela |
| Título de diapositiva | 32 pt, mayúsculas |
| Frase clave / transición | 54–61 pt |
| Cuerpo | 20 pt |
| Listas densas (analítica, bibliografía) | 11 pt — **evitar**: mejor partir en dos diapositivas o pasar a tabla/tarjetas |

## 5. Catálogo de tipos de diapositiva

| Tipo | Ejemplo (caso 1) | Cómo es |
|---|---|---|
| **Portada** | 1 | Título a la izquierda en ciruela, línea vertical magenta, autora y cargo a la derecha, foto redonda con fundido |
| **Antecedentes en tarjetas** | 2 | 3–4 tarjetas de doble marco en fila + ilustraciones (mapa, órgano) debajo |
| **Flujo de la historia** | 3 | Cajas grises con flechas finas + ilustración del paciente |
| **Línea temporal en tarjetas de color** | 4 | Rejilla 3×2 de tarjetas magenta/frambuesa/gris/celeste/azul con texto blanco |
| **Frase clave en tarjeta grande** | 5 | Dos tarjetas de doble marco con texto a 28–32 pt |
| **Exploración física** | 6 | Lista con separadores horizontales finos |
| **Analítica en tarjetas con icono** | 7, 8 | Una banda de color por bloque (hemograma, hemostasia, gasometría, bioquímica) con icono blanco a la izquierda |
| **Informe de imagen** | 9 | Texto del informe con las frases clave en negrita |
| **Apartado con columna lateral** | 10, 11, 16 | Columna ciruela con título + contenido a la derecha |
| **Transición con humor** | 12, 59 | Foto o meme + frase grande («Se reciben pruebas diagnósticas…», «Mi apuesta») |
| **Síntomas guía** | 13 | Cajas de borde fino unidas por «+» |
| **Mecanismo** | 14, 15 | Lista corta con flechas «→» y una pregunta final que engancha |
| **Mapa de categorías** | 17, 57 | Las categorías etiológicas repartidas por la diapositiva; al final se **rodean con óvalos** las que sobreviven |
| **Sub-mapa con llaves** | 18, 29 | Llaves que agrupan subtipos (bacterianas, hongos, virales, parásitos) |
| **Hipótesis: a favor / en contra** | 19–52 | Título «CATEGORÍA: HIPÓTESIS»; ✓ **A favor** y ✗ **En contra** en guiones; imagen a la derecha |
| **Tachado de descartes** | 29, 33, 37, 42, 49, 53, 56 | La misma diapositiva-mapa, con **tachones rojos a mano alzada** sobre lo descartado. Es la **firma** de la presentación |
| **El debate final** | 58 | 3 tarjetas de doble marco con los finalistas |
| **Mi apuesta** | 59 | Columna ciruela con título grande + meme, y el diagnóstico en magenta a la derecha |
| **Resultado** | 60 | Lo que se pidió y el resultado en un recuadro de borde «manuscrito» |
| **Bibliografía** | 61, 62 | Lista a 11 pt con DOI |
| **Cierre** | 63 | Foto a sangre |

## 6. Narrativa (estructura)

1. Portada → antecedentes → historia (flujo y línea temporal) → exploración → analítica → imagen → microbiología/otras pruebas.
2. **Transición** («Se reciben pruebas…») con humor.
3. **Síntomas guía** → **mecanismo** → **diagnóstico sindrómico**.
4. **Mapa de categorías** → cada categoría: sub-mapa → hipótesis una a una (a favor / en contra) → **tachado** de lo descartado → vuelta al mapa.
5. Mapa final con **óvalos** en las supervivientes → **el debate** → **mi apuesta**.
6. **Resultado** → bibliografía → cierre.

## 7. Qué mantener y qué mejorar

**Mantener:** la paleta y la banda ciruela; el esquema a favor / en contra; el tachado progresivo como hilo conductor; el humor en las transiciones; una pregunta al final de cada mecanismo.

**Mejorar:**
- Unificar la tipografía (Gill Sans en todo; fuera Aptos).
- Evitar el texto a 11 pt: analítica en tarjetas con 3–4 valores clave y el resto en un anexo; bibliografía en 2–3 diapositivas o con QR a la web.
- Citas cortas en cada diapositiva de hipótesis (autor y año, o `REF-NNN`), enlazables a la web del caso.
- Más gráficos con datos (barras, escalas) en lugar de listas: los recursos de cada caso ya vienen preparados así.
- Un diagrama de mecanismo propio en vez de imágenes de internet de calidad variable.

## 8. Requisitos para los recursos gráficos

Los genera `scripts/recursos.py` en `casos/<caso>/imagenes/` y se ven en la pestaña **Recursos** de cada caso.

- Paleta exacta de la sección 2; tipografía **Gill Sans**.
- **PNG a 200 ppp** (para la diapositiva) y **SVG** (editable y escalable).
- Formatos: **16:9** (diapositiva entera o media), **4:3** y cuadrado para tarjetas.
- Fondo blanco; sin título dentro de la imagen cuando va bajo la banda de título de la diapositiva (el título lo pone la diapositiva).
- Toda cifra lleva su fuente en pie pequeño (`REF-NNN`) o `[caso]`.
- Recursos «firma»: mapas de categorías **con y sin tachado**, tarjetas a favor / en contra, tarjetas de analítica, cronología, mecanismo, árbol de decisión y tarjeta de «mi apuesta».
