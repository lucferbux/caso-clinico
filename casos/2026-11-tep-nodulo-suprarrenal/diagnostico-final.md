# Diagnóstico final — síntesis (documento vivo)

> Se actualiza tras revisar las líneas de investigación. Refleja el **estado actual** de la síntesis, no una versión congelada. Toda afirmación lleva etiqueta de origen: `[caso]`, `[ref: REF-NNN]`, `[razonamiento clínico — no verificado]`.
>
> **Estado: CONVERGIDO tras 3 rondas (2026-11-26)** — ronda 1: diferencial y literatura; ronda 2: adenoma frente a carcinoma, estrés y unidades, abogado del diablo y manejo; ronda 3: auditoría cita a cita. Lo que falta ya no es bibliografía, sino los datos de la §7. 11 líneas, 158 referencias, revisión adversarial con auditoría de citas ([abogado del diablo](revision-adversarial.md)) y plan de [manejo](manejo.md). **Diagnóstico a presentar:** hipercortisolismo **ACTH-independiente** por un **tumor corticosuprarrenal derecho de comportamiento sospechoso**, de grado por confirmar. **Prueba diagnóstica:** TC suprarrenal sin contraste + supresión con 1 mg de dexametasona ([prueba diagnóstica](prueba-diagnostica.md)).

## 1. Resumen del caso

Varón de 87 años, **independiente hasta abril de 2026**, que en unos 4 meses pasa a **dependencia total** con alteraciones conductuales y debilidad. Por el camino se le etiqueta de «ansiedad», **diabetes de novo** y **«demencia rápidamente progresiva de probable causa frontotemporal»**, con **alcalosis hipopotasémica** repetida atribuida a fármacos. Ingresa tras una caída con TCE y presenta **TEP bilateral con sobrecarga derecha + TVP femoral** y un **nódulo suprarrenal derecho de 3,3 cm, nuevo respecto a 2016**. Hormonas: **cortisol 25,6, ACTH 3,2, aldosterona 1, renina 3,1**, metanefrinas normales, todo **sin unidades ni hora** `[caso]`. Se pide una **prueba diagnóstica**.

## 2. Diagnóstico a presentar

> **Hipercortisolismo endógeno ACTH-independiente, probablemente por un tumor corticosuprarrenal derecho productor de cortisol, cuyo comportamiento (aparición desde 2016, instauración clínica en meses, alcalosis hipopotasémica con renina suprimida) obliga a descartar activamente un carcinoma adrenocortical. El grado (Cushing manifiesto o secreción autónoma leve) está por confirmar.**

| Pieza | Confianza | Por qué no es más alta |
|---|---|---|
| **Hipercortisolismo autónomo** de algún grado procedente del nódulo | **media** | Una sola pareja cortisol/ACTH, sin unidades ni prueba dinámica |
| **Cushing manifiesto que explica todo el cuadro** | **media-baja** | K 3,2 leve, glucosa 91 sin antidiabéticos y pH venoso 7,42 en este ingreso `[caso]` |
| **Sustrato: adenoma** | media | Lo favorece el tamaño; lo desfavorecen el crecimiento, el ritmo y la hipoK |
| **Sustrato: carcinoma** | media-baja | Lo favorece el comportamiento; lo desfavorece el tamaño (3,3 cm) |
| **La prueba diagnóstica propuesta** | **media-alta** | Discrimina entre todas las hipótesis, incluidas las rivales |

```mermaid
flowchart LR
  T["<b>Nódulo suprarrenal derecho</b><br/>3,3 cm · nuevo desde 2016"]:::src --> CX["<b>Exceso de cortisol</b><br/>autónomo · grado por confirmar"]:::core
  CX --> H["ACTH 3,2<br/>suprimida si son pg/mL"]
  CX --> R["Saturación de la 11β-HSD2<br/>el cortisol actúa como mineralocorticoide"]
  R --> K["Alcalosis hipopotasémica<br/>renina y aldosterona bajas pese al IECA"]
  CX --> M["Resistencia a la insulina<br/>DM de novo · HbA1c 7,3 %"]
  CX -. "contribuye" .-> B["Cerebro<br/>conducta · deterioro rápido"]
  CX --> W["Músculo + hipoK<br/>debilidad · caídas"]
  CX -. "contribuye" .-> C["Hipercoagulabilidad"]
  C --> P["TVP → TEP bilateral<br/>síncope + TCE"]:::evt
  HOSP["Ingreso reciente · inmovilidad · edad"]:::alt --> P
  CX -. "contribuye" .-> I["Inmunosupresión<br/>ITU · tos"]
  classDef src fill:#EDE9FE,stroke:#7C3AED,color:#3B0764,stroke-width:2px
  classDef core fill:#7C3AED,stroke:#3B0764,color:#FFFFFF
  classDef evt fill:#FEE2E2,stroke:#B91C1C,color:#7F1D1D
  classDef alt fill:#F3F1EC,stroke:#D6D0C4,color:#3B4A49
```

_Línea continua: mecanismo directo; discontinua: el cortisol contribuye, pero no es la única causa (Hickam). Cada flecha está desarrollada en su línea._

### 2.1 Por qué el síndrome (y no sus rivales)

1. **El eje mineralocorticoide es la pista más específica.** Hipopotasemia con **renina y aldosterona bajas pese a un IECA**, que debería subir la renina `[ref: REF-048]`, es un pseudohiperaldosteronismo `[ref: REF-039, REF-041]`. Con la ACTH baja, el candidato es el cortisol que satura la 11β-HSD2 `[ref: REF-005, REF-042]` ([[04-exceso-mineralocorticoide-no-aldosteronico]]). **Matices honestos:** la edad >65 años baja por sí sola la renina y la hipoK baja la aldosterona `[ref: REF-048]`; y la hipoK es **rara en el Cushing suprarrenal benigno** (8,1 % en 346 adenomas `[ref: REF-104]`; el K más bajo es el del ectópico `[ref: REF-036, REF-038]`), lo que empuja hacia un hipercortisolismo intenso o hacia un carcinoma (§2.2). El hiperaldosteronismo primario queda descartado ([[07-hiperaldosteronismo-primario]]) y ningún fármaco listado da este patrón ([[08-hipopotasemia-farmacologica]]).
2. **El estrés agudo explica la ACTH baja, pero no la cronología.** En la enfermedad grave la ACTH **sube** al principio y, a partir del 3.º–5.º día, cae y se mantiene por debajo de 5 pmol/L `[ref: REF-117]`; en la UCI la ACTH es más baja que en los controles `[ref: REF-014]`. Por tanto, una ACTH baja extraída en pleno TEP **no** distingue por sí sola estrés de tumor `[ref: REF-094]`. Lo que el estrés no explica es lo previo: la hipoK del estrés (por adrenalina) va con la **renina alta** `[ref: REF-119, REF-120]`, la hiperglucemia de estrés es transitoria `[ref: REF-121]`, y la **hipoK y la DM vienen de abril**, meses antes del TEP `[caso]`. Depresión y Alzheimer suben el cortisol con la ACTH **normal** `[ref: REF-122, REF-123]` ([[01-cushing-acth-independiente]]).
3. **Si se confirma el hipercortisolismo, una ACTH suprimida lo sitúa en la suprarrenal** `[ref: REF-003]`: <5 pg/mL es suprarrenal, 5–15 indeterminada `[ref: REF-124]`. Eso aleja el Cushing ectópico ([[05-cushing-ectopico-acth]]).
4. **El anciano con Cushing no tiene fenotipo clásico**: debilidad, diabetes, caídas, trombosis y deterioro cognitivo `[ref: REF-011, REF-012]`.
5. **El cortisol puede agravar la demencia, no necesariamente explicarla entera.** Hay precedente de una demencia rápida «de perfil frontotemporal» que se recuperó en 2 semanas al tratar un Cushing (hipofisario) `[ref: REF-009]`, y la pérdida de volumen cerebral es parcialmente reversible `[ref: REF-007, REF-084]`. Pero 4 meses también cabe en una ECJ o un Alzheimer rápido, y el estudio de la demencia rápida está **incompleto** `[ref: REF-082]` ([[10-demencia-rapidamente-progresiva]]).
6. **El TEP es multifactorial.** El Cushing endógeno es protrombótico `[ref: REF-073, REF-074]`, pero el ingreso médico reciente es por sí mismo un factor de riesgo de ETV `[ref: REF-081]`. En los ancianos ingresados por un primer síncope, 1 de cada 6 tiene TEP `[ref: REF-079]` ([[09-tromboembolismo-hipercoagulabilidad]]).

### 2.2 El debate abierto: ¿adenoma o carcinoma?

**Resumen: el adenoma es «probable por tamaño, improbable por comportamiento».**

| Dato del caso | Inclina hacia | Apoyo |
|---|---|---|
| **3,3 cm** | **Adenoma** | Solo ~4 % de los ACC localizados mide <4 cm `[ref: REF-102]`; el Cushing por adenoma mide de media ~28 mm `[ref: REF-035]` |
| **Nuevo desde 2016** (≥2,3–3,3 mm/año, cálculo propio) | **Carcinoma** (zona de solapamiento) | Adenomas: 0,3–1 mm/año, máximo 2,8 `[ref: REF-099, REF-100]`; corte de malignidad 2,68 mm/año `[ref: REF-100]`; a más edad, menos crecimiento del adenoma `[ref: REF-112]` |
| **Alcalosis hipopotasémica repetida** | **Carcinoma** | HipoK en el 81,3 % de los Cushing por ACC frente al 8,3 % de los benignos `[ref: REF-103]`; 8,1 % en 346 Cushing por adenoma `[ref: REF-104]` |
| **Clínica instaurada en ~4 meses** | **Carcinoma** | En el Cushing suprarrenal manifiesto el retraso diagnóstico típico es de ~4 años `[ref: REF-003]` |
| Varón de 87 años | No discrimina | El Cushing por adenoma es sobre todo de mujeres de mediana edad `[ref: REF-035]` |
| TEP | No discrimina | En el ACC el hipercortisolismo no se asoció a más ETV `[ref: REF-025]` |

**Qué lo separa:** HU sin contraste (≤10 y homogéneo = adenoma) `[ref: REF-020]`, **perfil de precursores** (11-desoxicortisol, DOC) y metabolómica urinaria `[ref: REF-022, REF-024]`, y el crecimiento en un control a corto plazo `[ref: REF-091]`. Un control estable **no** cierra el carcinoma: hay ACC con fases de estabilidad `[ref: REF-029]`.

> 🔴 **No biopsiar** si se sospecha un carcinoma adrenocortical: la biopsia previa se asoció a más progresión `[ref: REF-028]` y no está indicada de rutina `[ref: REF-092]`.

### 2.3 Hipótesis rivales que la defensa debe nombrar

Desarrolladas en la [revisión adversarial](revision-adversarial.md). Las cuatro se resuelven con la misma prueba.

| Rival | Qué la haría ganar |
|---|---|
| **A · Hickam:** incidentaloma no funcionante + estrés del TEP + demencia neurodegenerativa + hipoK de otra causa | DST ≤1,8 µg/dL `[ref: REF-020]`; DHEA-S normal para la edad `[ref: REF-090]`; RM/LCR compatibles con ECJ o Alzheimer `[ref: REF-082]` |
| **B · Secreción autónoma leve (MACS)** que contribuye pero no explica la hipoK | DST entre 1,9 y 5 µg/dL `[ref: REF-020, REF-089]` y otra causa de la hipoK (DOC, regaliz) `[ref: REF-043, REF-045]` |
| **C · Corticoide exógeno o artefacto del inmunoensayo** | Historia de corticoides (incluidos pulsos en Neurología); la prednisolona y el 11-desoxicortisol interfieren en el inmunoensayo de cortisol `[ref: REF-115]` |
| **D · Recidiva prostática / metástasis** | Un PSA de 0,38 tras prostatectomía no es «remisión»: 0,4 ng/mL es el corte que mejor predice progresión `[ref: REF-114]`; TC >10 HU, PET-PSMA |

## 3. Diferencial por categorías etiológicas

Ver el [índice con el mapa del diferencial](lineas-investigacion/00-INDICE.md).

- ⚗️ **Metabólica / endocrina:** **01 reforzada** (síndrome) · **04 reforzada** (mecanismo de la hipoK) · **07 descartada**.
- 🎗️ **Tumoral:** **03 y 02 en investigación** (sustrato; el margen se ha estrechado) · **05 y 06 debilitadas**.
- 🩸 **Vascular:** **09 reforzada**, multifactorial.
- 💊 **Farmacológica:** **08 debilitada**; queda preguntar por corticoides y regaliz.
- 🧠 **Neurológica:** **10**, etiqueta de DFT «probable» debilitada; estudio de demencia rápida pendiente.
- 🦠 **Infecciosa:** **11**, inmunosupresión como consecuencia; infección del nódulo descartada.
- 🛡️ **Autoinmune** y 🧬 **genética:** sin candidato plausible (justificado en el índice).

## 4. Prueba diagnóstica solicitada

Detalle y algoritmo en **[Prueba diagnóstica](prueba-diagnostica.md)**.

**Respuesta (opción A): TC suprarrenal dedicado sin contraste (con lavado si es indeterminado) + supresión nocturna con 1 mg de dexametasona, con dexametasona sérica**, en situación clínica estable. Es lo que la ESE 2023 pide ante todo incidentaloma: «Every patient needs a thorough clinical and endocrine work-up to exclude hormone excess including the measurement of plasma or urinary metanephrines and a 1-mg overnight dexamethasone suppression test» `[ref: REF-020]`.

- **En el mismo acto:** ACTH matutina repetida **con unidades** y bien procesada `[ref: REF-124]`, DHEA-S `[ref: REF-090]` y precursores (11-desoxicortisol, DOC) `[ref: REF-022, REF-024]`.
- **Coste cero:** leer el informe original del laboratorio (unidades, hora, técnica) y la hoja de administración de fármacos `[ref: REF-115]`.
- **Segundo escalón:** RM con desplazamiento químico o FDG-PET si la TC es indeterminada `[ref: REF-091, REF-092]`; comité, sin biopsia `[ref: REF-020, REF-021, REF-092]`.
- **Por qué no las otras pruebas de cribado aquí:** la incontinencia invalida el cortisol libre urinario de 24 h, y la demencia y el insomnio alteran el cortisol salival nocturno `[caso]` `[razonamiento clínico — no verificado]`. La DST da más falsos positivos con la edad `[ref: REF-095]` y en el pseudo-Cushing `[ref: REF-089]`; en la enfermedad aguda su rendimiento es incierto `[razonamiento clínico — no verificado]`.

### Qué hacer con cada resultado

```mermaid
flowchart TD
  D["DST 1 mg en situación estable"] --> D1["≤ 1,8 µg/dL"]
  D --> D2["1,9 – 5 µg/dL"]
  D --> D3["> 5 µg/dL"]
  D1 --> R1["Sin exceso de cortisol<br/>→ rival A (Hickam) · buscar otra causa de hipoK y demencia"]:::alt
  D2 --> R2["MACS<br/>→ rival B · hipoK necesita otra causa (DOC, regaliz)"]:::warn
  D3 --> R3["Hipercortisolismo autónomo<br/>→ síndrome unificador confirmado"]:::ok
  R3 --> T["TC sin contraste + precursores"]
  T --> T1["≤ 10 HU, homogéneo, precursores normales<br/>→ adenoma"]:::ok
  T --> T2["> 10 HU, heterogéneo o precursores altos<br/>→ sospecha de carcinoma: comité, sin biopsia"]:::bad
  classDef ok fill:#DCFCE7,stroke:#15803D,color:#14532D
  classDef warn fill:#FEF3C7,stroke:#B45309,color:#78350F
  classDef alt fill:#F3F1EC,stroke:#D6D0C4,color:#3B4A49
  classDef bad fill:#FEE2E2,stroke:#B91C1C,color:#7F1D1D
```

_Umbrales de la DST según la ESE `[ref: REF-020, REF-031]`; HU según `[ref: REF-020]`._

## 5. Manejo (resumen)

Detalle en **[Manejo](manejo.md)**: anticoagulación con HBPM y después apixabán, prolongada mientras persista el hipercortisolismo; corrección del potasio con antagonista mineralocorticoide; metirapona si hace falta controlar el cortisol (pocas interacciones con el anticoagulante); cirugía solo si la fragilidad y los objetivos del paciente lo permiten; comité sin biopsia si se sospecha carcinoma.

## 6. Defensa ante el clínico (objeciones previsibles y respuesta)

| Objeción | Respuesta |
|---|---|
| «Un cortisol de 25,6 en pleno TEP es estrés.» | Puede serlo: en el enfermo grave la ACTH cae por debajo de 5 pmol/L tras los primeros días `[ref: REF-117]`, así que el par cortisol alto/ACTH baja no basta. Pero la hipoK del estrés va con renina alta `[ref: REF-119]`, y la hipoK y la DM son de abril `[caso]`. Por eso pedimos la DST en situación estable. |
| «Glucosa 91 sin antidiabéticos: ¿dónde está el Cushing?» | Es un argumento real contra un hipercortisolismo **intenso** ahora. Por eso no presentamos el grado como confirmado: lo mide la DST `[razonamiento clínico — no verificado]`. |
| «pH 7,42 y K 3,2: ¿qué alcalosis?» | La alcalosis consta en los ingresos previos `[caso]`; ahora la hipoK es leve. Pediríamos bicarbonato y K seriados. |
| «La hipopotasemia era por fármacos.» | Ningún fármaco listado da hipoK con renina y aldosterona bajas; el enalapril haría lo contrario `[ref: REF-048]`. |
| «¿Habéis descartado corticoides exógenos?» | Es el primer paso `[ref: REF-001, REF-012]`. Preguntamos por todas las vías y por pulsos en Neurología; si hay dudas, cortisol por LC-MS/MS `[ref: REF-115]`. |
| «Es un adenoma de 3,3 cm, nada más.» | Es lo más probable por tamaño, pero un adenoma rara vez aparece y crece así en una década `[ref: REF-099, REF-100]` y solo ~8 % de los Cushing por adenoma tiene hipoK `[ref: REF-104]`. Hay que excluir el carcinoma. |
| «Tiene antecedente de cáncer de próstata.» | Una metástasis no produce cortisol; pero el PSA de 0,38 tras prostatectomía no es remisión `[ref: REF-114]`, así que una colisión no se excluye sin imagen dirigida. |
| «La demencia es frontotemporal.» | No hay neuroimagen que la sostenga como «probable» `[ref: REF-083]` y el estudio de demencia rápida está incompleto (RM, LCR, EEG) `[ref: REF-082]`. El cortisol puede ser un factor **tratable** `[ref: REF-009]`. |
| «Tiene 87 años y es dependiente: ¿para qué?» | El resultado cambia la conducta aunque no se opere: duración de la anticoagulación, control del K y la glucosa, prueba con metirapona. Se decide por la función, no por la edad `[ref: REF-012]`. |
| «Si la ACTH estuviera en pmol/L no estaría suprimida.» | Correcto: ≈14,5 pg/mL sería indeterminada `[ref: REF-124]` y reabriría el ectópico. Por eso la repetimos con unidades. |

## 7. Pendiente antes de la defensa

- [ ] Confirmar **unidades, hora y técnica** de cortisol, ACTH, aldosterona y renina.
- [ ] Preguntar por **corticoides** en cualquier vía (incluidos pulsos en Neurología) y por **regaliz o fitoterapia**.
- [ ] Revisar el ingreso de Neurología: ¿hubo RM, LCR o EEG?
- [ ] **PSA**: serie, unidades y tipo de cirugía de 1997.
- [ ] Qué estudio se hizo en **2016** y si cubría la suprarrenal.
- [ ] Aclarar con Cardiología **bioprótesis quirúrgica o TAVI** (condiciona el anticoagulante).

> ⚠️ **Lo que no sabemos:** el grado real de hipercortisolismo, el sustrato del nódulo y las unidades del laboratorio. Ninguna búsqueda bibliográfica adicional lo resuelve: lo resuelven las pruebas de la sección 4.
