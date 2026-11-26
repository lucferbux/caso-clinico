# Diagnóstico final — síntesis (documento vivo)

> Se actualiza tras revisar las líneas de investigación. Refleja el **estado actual** de la síntesis, no una versión congelada. Toda afirmación lleva etiqueta de origen: `[caso]`, `[ref: REF-NN]`, `[razonamiento clínico — no verificado]`.
>
> **Estado: DIAGNÓSTICO A DEFENDER — versión final (REF-01 a REF-75).** Es un caso de **razonamiento**: las pruebas confirmatorias (cortisol/ACTH, anti-21-OH, cultivo) **no se dan** a propósito, así que la respuesta se alcanza por gestalt clínico. **Diagnóstico: insuficiencia suprarrenal primaria (Addison) de etiología tuberculosa** (síndrome 01 + etiología 05). Confianza **media-alta como diagnóstico de trabajo**. Diferencial principal a responder explícitamente: **adrenalitis autoinmune (08)**. La imagen suprarrenal está descrita en duda ("quizá ligeramente... de menor tamaño") → es el **distractor**, no la respuesta.

## 1. Resumen del caso

Varón de 32 años, de Paraguay, con cuadro emético crónico de meses (epigastralgia, distensión, náuseas, vómitos), antecedente de H. pylori no tratado, que reingresa por vómitos incoercibles. Destacan **hiponatremia grave hipoosmolar** (Na 114/122, osm 255), **tendencia a hipotensión** (95/65), **K alto-normal** (4.7–4.8), **urea elevada** (59) con función renal conservada, **suprarrenales pequeñas/hipodensas sin calcificaciones** en TAC, **Quantiferon positivo** y **cicatrices apicales con granuloma calcificado**. Acidosis metabólica leve (pH 7.33, HCO3 23, BE −2.9). `[caso]`

### Mapa del razonamiento

```mermaid
flowchart TD
  ETI["<b>Etiología a defender</b><br/>Adrenalitis tuberculosa"]:::lead
  ALT["Diferencial principal<br/>Adrenalitis autoinmune"]:::alt
  SIN["<b>Síndrome unificador</b><br/>Insuficiencia suprarrenal primaria<br/>déficit gluco- y mineralocorticoide"]:::core
  ETI --> SIN
  ALT -. "rival" .-> SIN
  SIN --> NA["Hiponatremia hipoosmolar<br/>Na 114"]
  SIN --> K["K alto-normal + acidosis<br/>firma mineralocorticoide"]
  SIN --> TA["Tendencia hipotensiva<br/>TA 95/65 · urea alta"]
  SIN --> GI["Cuadro digestivo crónico<br/>vómitos de meses"]
  TB["Huella TB<br/>Quantiferon + · granuloma · cicatrices apicales"]:::clue --> ETI
  EPI["Paraguay<br/>zona endémica"]:::clue --> ETI
  classDef core fill:#E3F2EF,stroke:#0F766E,color:#0B3B3A,stroke-width:2px
  classDef lead fill:#0F766E,stroke:#0B3B3A,color:#FFFFFF
  classDef alt fill:#FEF3C7,stroke:#B45309,color:#78350F
  classDef clue fill:#F3F1EC,stroke:#D6D0C4,color:#3B4A49
```

_Resumen visual de las secciones 1–2; cada dato y su cita están en el texto._

## 2. Diagnóstico a presentar (síndrome + etiología abierta)

**Síndrome (sólido): insuficiencia suprarrenal primaria (enfermedad de Addison) con déficit gluco- y mineralocorticoide.** Es el **síndrome unificador**: explica en un solo mecanismo la hiponatremia hipoosmolar, el **potasio alto-normal con acidosis** (firma del déficit mineralocorticoide `[ref: REF-52]`), la tendencia hipotensiva, la urea elevada y el cuadro digestivo crónico. — Confianza **media-alta**, **sin confirmación bioquímica todavía** (falta cortisol/ACTH). Ver [[lineas-investigacion/01-insuficiencia-suprarrenal-primaria]].

**Etiología (a defender): adrenalitis tuberculosa (TB suprarrenal crónica/"quemada").** Ver [[lineas-investigacion/05-tuberculosis-sistemica]]. Es la causa **más probable por gestalt clínico** en este paciente:

1. **Probabilidad pre-test máxima:** varón paraguayo de zona endémica, donde las infecciosas dominan la IS primaria (~60% vs ~25% autoinmune `[ref: REF-23]`); la TB es la causa histórica/líder de Addison en el mundo en desarrollo `[ref: REF-04, REF-05, REF-72, REF-74]`.
2. **Huella TB directa y abundante:** **Quantiferon POSITIVO** (resultado limpio e inequívoco), granuloma calcificado, cicatrices apicales bilaterales, derrames pleurales, mucosa bronquial friable, inflamación crónica (PCR 90, fibrinógeno 667 con procalcitonina normal, globulinas altas) `[caso]`.
3. **Diagnóstico por constelación, no por cultivo:** la TB suprarrenal se diagnostica con insuficiencia cortical + TB extra-adrenal + infección TB confirmada + imagen + (prueba terapéutica), criterios que el caso **ya reúne** `[ref: REF-72]`; el **BAL negativo no la excluye** (paucibacilar; baciloscopia ~26% `[ref: REF-73]`).

> 🛡️ **Diferencial principal a responder: adrenalitis autoinmune** (ver [[lineas-investigacion/08-adrenalitis-autoinmune-aps]]). Es el rival real porque la imagen no-calcificada también le encaja `[ref: REF-31]`. **Cómo se descarta sin la prueba confirmatoria:** la imagen está descrita **en duda** ("morfología normal, quizá ligeramente hipodensas y de menor tamaño" `[caso]`) — no es la atrofia marcada e inequívoca que sería su sello → es el **distractor** del caso, no la clave; y la epidemiología + toda la huella TB inclinan a infección. Para cerrarlo formalmente se pediría **anti-21-OH** (negativos → confirma vía no-autoinmune) `[ref: REF-16]`.

> ⚠️ **Naturaleza del diagnóstico:** es un caso de **razonamiento** — cortisol/ACTH, anti-21-OH y cultivo **no se aportan**, así que la respuesta se sostiene en el gestalt, no en un test confirmatorio. Confianza **media-alta como diagnóstico de trabajo**; la confirmación definitiva (cultivo / respuesta a tuberculostáticos + anti-21-OH negativos + cortisol-ACTH) es lo que se pediría a continuación.

**Por qué es la mejor hipótesis (poder explicativo + parsimonia):**
- **El patrón electrolítico-ácido-base es la clave:** el vómito puro predice **hipopotasemia + alcalosis** `[ref: REF-06]`, pero el paciente tiene **K alto-normal + acidosis** `[caso]`, que es la firma del **déficit mineralocorticoide** `[ref: REF-52]`.
- La **clínica digestiva crónica** y la **hiponatremia recidivante mal etiquetada** son presentación frecuente y descrita de la insuficiencia suprarrenal primaria `[ref: REF-07, REF-08, REF-19]`; el **81% de clínicos** pasa por alto el Addison en hiponatremia `[ref: REF-65]`.
- El **reingreso por intolerancia oral a la medicación por vómitos** es el mecanismo descrito de precipitación de crisis suprarrenal `[ref: REF-50]`.

> ⚠️ Preliminar: pendiente de **cortisol/ACTH**, **aldosterona/renina**, **iones en orina**, **anti-21-OH**, **cultivos/serologías** y, si procede, **VLCFA**.

## 3. El debate ahora es ETIOLÓGICO — diferencial por categorías

Confirmado el síndrome, la pregunta es **qué destruyó la corteza suprarrenal**. Cada categoría aporta candidatos con su favor/contra:

### ⚗️ Metabólica / endocrina
- **01 IS primaria** — el síndrome (líder). · **10 IS central** — *en contra:* el K↑+acidosis exige déficit mineralocorticoide ausente en la central `[ref: REF-47, REF-52]`. · **11 Hipotiroidismo** — *en contra:* no explica Na 114 sin mixedema `[ref: REF-43]`. · **02 Hipovolemia** y **03 SIADH** — contribuyentes, no causa única.

### 🦠 Infecciosa (categoría con mayor probabilidad pre-test)
- **05 Tuberculosis (ETIOLOGÍA A DEFENDER)** — *a favor:* Paraguay + zona endémica donde las infecciosas dominan `[ref: REF-23]`, **Quantiferon+** (positivo limpio), granuloma calcificado, huella apical, derrames pleurales, inflamación crónica `[caso]` `[ref: REF-04, REF-05, REF-72, REF-74]`; **criterios dx de TB suprarrenal cumplidos sin cultivo positivo** `[ref: REF-72]`; **BAL negativo no excluye** TB paucibacilar (baciloscopia ~26% `[ref: REF-73]`); **sin calcio NO excluye TB** (calcifica ~50%, aumenta con el tiempo; la TB crece primero y luego atrofia `[ref: REF-29, REF-30, REF-31]`). *En contra (a responder):* sin confirmación micro (cultivo en curso); imagen no-calcificada que comparte con la autoinmune. Confianza **media-alta** como dx de trabajo.
- **06 Paracoccidioidomicosis** — *a favor:* micosis endémica de Paraguay, varón 30-60 a, causa de Addison sudamericana `[ref: REF-26, REF-27, REF-28]`. *En contra:* Quantiferon no detecta hongos; sin micología.
- **07 Histoplasmosis/micosis** — *a favor:* puede superar a la TB en zonas endémicas e imita la TB `[ref: REF-23, REF-24]`. *En contra:* cursa con **aumento/masa** bilateral, no con atrofia `[ref: REF-24]`.

### 🛡️ Autoinmune
- **08 Adrenalitis autoinmune / APS-2 (DIFERENCIAL PRINCIPAL — a responder, no a abandonar)** — *a favor:* causa #1 en países desarrollados `[ref: REF-17]`; la imagen no-calcificada también le encaja `[ref: REF-31]`; fenotipo de hiponatremia refractaria + clínica GI en varón joven `[ref: REF-21, REF-22]`. *En contra:* epidemiología (varón, zona endémica, **Quantiferon+** y huella TB) `[ref: REF-23]`; la imagen está descrita **en duda** ("quizá ligeramente"), no como atrofia marcada → distractor, no clave; sin clínica de otra autoinmunidad ni anti-21-OH `[caso: no consta]`. **Cómo se descarta:** anti-21-OH (se pediría; negativos → confirma TB) `[ref: REF-16]`.

### 🧬 Genética
- **14 Adrenoleucodistrofia ligada al X / AMN** — *a favor:* causa infradiagnosticada de Addison en **varones jóvenes**; caso espejo de 32 años con 21-OH negativos y VLCFA elevados `[ref: REF-09, REF-10, REF-11]`. *En contra:* sin clínica neurológica (puede preceder); enfermedad rara. **Accionable con VLCFA.** · **15 HSC** — *en contra:* da hiperplasia, no atrofia; debut no neonatal `[ref: REF-14, REF-15]`.

### 🩸 Vascular
- **12 Hemorragia/infarto + SAF** — *en contra:* el evento agudo da glándulas aumentadas/hiperdensas `[ref: REF-53]`; solo sobrevive como **infarto antiguo ya atrofiado** `[ref: REF-54, REF-56]`; sin contexto trombótico.

### 🎗️ Tumoral
- **09 Metástasis/linfoma + SIADH paraneoplásico** — *en contra (casi descartada):* exige **glándulas aumentadas/masas** y enfermedad diseminada `[ref: REF-35, REF-37, REF-38]`; el caso tiene atrofia sin masas ni tumor primario `[caso]`.

### 💊 Farmacológica / iatrogénica
- **13 Omeprazol + agua libre** — *a favor:* omeprazol es de los fármacos más asociados a hiponatremia/SIADH `[ref: REF-60, REF-61]`; la pauta "2 L agua + 1 g sal" es **dilucional iatrogénica** `[ref: REF-63]`. *En contra:* no explica Na 114 con K↑ ni la imagen; contribuyente, no causa.

### 🧠 Funcional / GI / otros
- **04 GI primaria / obstrucción de salida gástrica** — red de seguridad "no perder" (GOO tratable `[ref: REF-66, REF-67]`); el vómito es más probablemente **síntoma** del hipocortisolismo `[ref: REF-50, REF-51]`. · **16 CVS/hiperémesis cannabinoide** — explica el **vómito** en varón joven `[ref: REF-68, REF-69]`, no el eje endocrino.

## 4. Pruebas que confirmarían el diagnóstico (lo que falta)

Panel ordenado por rendimiento (ver [[lineas-investigacion/00-INDICE]]):

1. **Cortisol basal matutino + ACTH** (cortisol bajo + ACTH alta → primaria). `[caso: no consta]`
2. **Aldosterona baja + renina alta** (confirma déficit mineralocorticoide, coherente con K↑). `[caso: no consta]`
3. **Anti-21-hidroxilasa** (positivos → autoinmune; negativos → reforzar infecciosa/genética) `[ref: REF-16]`. `[caso: no consta]`
4. **Cultivo de micobacterias** (sangre/orina/BAL, hasta 6 semanas) `[caso: pendiente]` + **serología/antígeno de *Paracoccidioides* e *Histoplasma***.
5. **VLCFA plasmáticos** si 3 y 4 son negativos (X-ALD) `[ref: REF-10]`.
6. **Iones y osmolalidad en orina** (hipovolemia vs SIADH vs pérdida renal). `[caso: no consta]`
7. **Descartes baratos:** TSH/T4L, 17-OH-progesterona, anticuerpos antifosfolípido.

## 5. Respuesta defendible ante el clínico responsable

**Tesis:** el caso no es "un síndrome emético con hiponatremia secundaria", sino una **insuficiencia suprarrenal primaria (Addison) de etiología tuberculosa**, disfrazada de patología digestiva. La defensa se construye en dos capas: (1) demostrar que es un Addison con el patrón electrolítico (Na↓/K↑/acidosis = déficit mineralocorticoide `[ref: REF-52]`), y (2) atribuirlo a la TB por el gestalt (Paraguay + Quantiferon+ + huella TB radiológica), **respondiendo de frente al diferencial autoinmune** y a las dos pegas clásicas (la imagen "sin calcio" y el BAL negativo), que no excluyen la TB `[ref: REF-29, REF-30, REF-31, REF-73]`. `[razonamiento clínico]`

Objeciones anticipadas y respuesta:

- *"La hiponatremia y la hipotensión se explican por los vómitos."* → No: el vómito puro tiende a **hipopotasemia + alcalosis** `[ref: REF-06]`, y el paciente tiene **K alto-normal + acidosis**, la firma del **déficit mineralocorticoide** `[ref: REF-52]` `[caso]`.
- *"Los síntomas son digestivos, encaja con su H. pylori."* → La insuficiencia suprarrenal cursa con **más frecuencia** con dolor abdominal/astenia/náuseas `[ref: REF-07, REF-19]`; el déficit aislado de cortisol simula enfermedad GI reversible con hidrocortisona `[ref: REF-51]`. Riesgo de anclaje (81% de clínicos lo pasan por alto `[ref: REF-65]`).
- *"Las suprarrenales del TAC son casi normales / no calcificadas, así que no es TB."* → Están **pequeñas, hipodensas, de menor tamaño** `[caso]`; la **calcificación falta en ~50% de las TB** y aumenta con la duración `[ref: REF-29, REF-30]`, y la TB primero aumenta y **luego atrofia** `[ref: REF-31]`. La atrofia sin calcio es **compatible con TB quemada** (y también con autoinmune — por eso pido anti-21-OH).
- *"El BAL es negativo para TB (PCR y BAAR), así que no hay tuberculosis."* → La **baciloscopia es poco sensible** (~26% en tejido granulomatoso) `[ref: REF-73]` y la TB suprarrenal es **paucibacilar**; su diagnóstico se basa en una **constelación** (insuficiencia cortical + TB extra-adrenal + infección TB confirmada + imagen + prueba terapéutica), **no en un cultivo positivo obligatorio** `[ref: REF-72]`. Un BAL negativo es **esperable** y no excluye la afectación adrenal.
- *"¿Por qué TB y no autoinmune, si la imagen no calcifica?"* → Porque el peso conjunto inclina a TB: epidemiología (paraguayo, infecciosas dominan `[ref: REF-04, REF-05, REF-23, REF-74]`) + huella TB abundante (Quantiferon+, granuloma, derrames) + criterios dx cumplidos `[ref: REF-72]`. La imagen del caso está descrita **en duda** ("quizá ligeramente"), no como la atrofia marcada que sería el sello autoinmune; y **la ausencia de calcio no excluye TB** (calcifica ~50%, la TB crece y luego atrofia `[ref: REF-29, REF-30, REF-31]`). La autoinmune se mantiene como **diferencial principal** y se descartaría con **anti-21-OH** `[ref: REF-16]` — mencionarlo demuestra que no hubo anclaje. Rivales menores (micosis endémica PCM/histo `[ref: REF-23, REF-24, REF-75]`, X-ALD `[ref: REF-10]`) se excluirían con serología fúngica / VLCFA.

**Conducta segura mientras se confirma:** ante sospecha de insuficiencia suprarrenal con hiponatremia grave, no demorar la **evaluación hormonal (cortisol/ACTH)**, considerar **cobertura con glucocorticoide** si hay inestabilidad, **corregir la natremia de forma controlada** (riesgo de mielinólisis `[ref: REF-63]`) y **retirar la sobrecarga de agua libre y el omeprazol** como agravantes. `[razonamiento clínico — no verificado]`

## 6. Referencias clave

Registro completo en [`referencias/referencias.md`](referencias/referencias.md) (REF-01 a REF-75).

- [[referencias#REF-72]] — Serie de 9 casos + 206 de literatura: **criterios diagnósticos de TB suprarrenal** (insuficiencia cortical + TB extra-adrenal + infección TB + imagen + prueba terapéutica; no exige cultivo positivo); 95% tratados con tuberculostáticos. Int Urol Nephrol 2026. (serie + revisión) — *sostiene que la TB se puede diagnosticar sin cultivo, no que este caso lo sea.*
- [[referencias#REF-31]] — Imagen: la TB **aumenta primero y luego atrofia** (no atrofia desde el inicio como la autoinmune) y calcifica solo en parte → la atrofia sin calcio del caso es **compatible con TB quemada**. Endocrinol Jpn 1992. (serie longitudinal) — *clave para responder la pega de "sin calcificación".*
- [[referencias#REF-73]] — Baciloscopia poco sensible (~26%) frente a PCR (63%) en tejido granulomatoso → el **BAL negativo no excluye** TB paucibacilar. Front Med 2026. (estudio diagnóstico, n=1.050)
- [[referencias#REF-74]] — TB como causa histórica/líder de Addison, sobre todo en el mundo en desarrollo. Int J Endocrinol 2014. (revisión)
- [[referencias#REF-75]] — Paracoccidioidomicosis con Addison en Latinoamérica, cura con antifúngico → antagonista a no perder. Med Mycol Case Rep 2020. (case report)
- [[referencias#REF-52]] — Hipoaldosteronismo: tríada Na↓/K↑/acidosis = firma mineralocorticoide. Front Endocrinol 2022. (cohorte) — *cita central del síndrome.*
- [[referencias#REF-16]] — Guía Endocrine Society: test corto de ACTH (patrón oro) + anti-21-OH. J Clin Endocrinol Metab 2016. (guía)
- [[referencias#REF-29]] / [[referencias#REF-30]] / [[referencias#REF-31]] — Imagen de la TB adrenal: calcificación solo ~42-50%, aumenta con el tiempo; TB aumenta→atrofia; idiopática atrofia desde el inicio. Eur J Radiol / Endocrinol Jpn. (series)
- [[referencias#REF-23]] / [[referencias#REF-24]] — En zona endémica las micosis pueden superar a la TB como causa de Addison (histo 45% vs TB 15%); histo y TB indistinguibles. (cohorte/retrospectivo)
- [[referencias#REF-10]] — Varón de 32 años con X-ALD (PAI, 21-OH neg, VLCFA altos): caso espejo. JCEM Case Rep 2026. (case report)
- [[referencias#REF-21]] / [[referencias#REF-22]] — APS-2 en varón joven con hiponatremia refractaria que cede con fludrocortisona. (case reports)
- [[referencias#REF-35]] / [[referencias#REF-37]] / [[referencias#REF-38]] — Metástasis/linfoma suprarrenal cursan con aumento/masas, no atrofia (descartan la categoría tumoral). (case reports/series)
- [[referencias#REF-56]] / [[referencias#REF-54]] — Infarto/SAF antiguo → suprarrenales atrofiadas (reconcilia la vía vascular crónica). (case reports)
- [[referencias#REF-63]] — Hiponatremia dilucional por agua libre con bajo soluto + riesgo de mielinólisis. Nutrients 2025. (revisión sistemática)

## 7. Próximos pasos de investigación

- **Confirmar el síndrome:** cortisol basal matutino + ACTH + aldosterona/renina (convierte "muy probable" en "confirmado": cortisol bajo + ACTH y renina altas).
- **Confirmar la etiología TB:** **cultivo de micobacterias** (sangre/orina/BAL, hasta 6 semanas, en curso) ± histología adrenal; en la práctica, **prueba terapéutica antituberculosa + hidrocortisona** (como se trató realmente `[ref: REF-72]`).
- **Excluir el diferencial con pruebas baratas (refuerza la respuesta, no la cambia):** **anti-21-OH** (negativos → confirma vía no-autoinmune `[ref: REF-16]`); **serología/antígeno de *Histoplasma* y *Paracoccidioides*** `[ref: REF-75]`; **VLCFA** si hiciera falta (X-ALD `[ref: REF-10]`).
- **Si la bioquímica suprarrenal saliera normal:** reabrir [[lineas-investigacion/04-causa-gi-h-pylori-obstruccion]] y [[lineas-investigacion/16-vomitos-ciclicos-cannabinoide]] para el vómito.
