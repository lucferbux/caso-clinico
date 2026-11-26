# Prueba diagnóstica — qué pedir ante «Se solicita prueba diagnóstica»

> Documento de apoyo (no es una línea de investigación). Responde a la pregunta literal del caso con el algoritmo endocrinológico del nódulo suprarrenal con sospecha de hipercortisolismo ACTH-independiente, y propone 2–3 respuestas defendibles ordenadas. Datos del paciente solo de [case-clinic.md](case-clinic.md). **Fecha:** 2026-11-26.

## Algoritmo diagnóstico

```mermaid
flowchart TD
    A["Nódulo suprarrenal derecho 3,3 cm, nuevo desde 2016"] --> B["Metanefrinas normales: feocromocitoma improbable"]
    A --> C["Cortisol 25,6 con ACTH 3,2: sospecha de hipercortisolismo"]
    C --> D["Confirmar autonomía: supresión con 1 mg de dexametasona"]
    D -->|"cortisol hasta 1,8 µg/dL"| E["Excluye exceso de cortisol"]
    D -->|"cortisol 1,9 a 5 µg/dL"| F["Secreción autónoma leve MACS"]
    D -->|"cortisol > 5 µg/dL"| G["Hipercortisolismo autónomo franco"]
    G --> H["ACTH repetida < 10 pg/mL y DHEA-S baja: origen suprarrenal"]
    F --> H
    D -.->|"dudoso o discordante"| D2["Segunda prueba: CLU 24 h o cortisol salival nocturno, con limitaciones"]
    A --> I["TC suprarrenal sin contraste"]
    I -->|"HU hasta 10 y homogéneo"| J["Adenoma benigno"]
    I -->|"HU > 10 o heterogeneo"| K["Indeterminado"]
    K --> L["RM desplazamiento químico o FDG-PET TC"]
    K --> M["Perfil de esteroides: DHEA-S, 11-desoxicortisol, DOC, andrógenos, metabolómica urinaria"]
    L --> N["Comité multidisciplinar"]
    M --> N
    J --> N
    H --> N
    N --> O["Cirugía segun riesgo y estado general; NO biopsia si sospecha de carcinoma"]
```

_Lectura: las dos ramas (hormonal e imagen) se piden **a la vez**; convergen en el comité. Las cifras de corte son las de las guías citadas abajo; en el diagrama se omiten los símbolos por compatibilidad con Mermaid._

## 1. Qué pide el caso y qué está ya hecho

**La pregunta literal:** «Se solicita prueba diagnóstica» `[caso]`. Llega tras un angio-TC que, además del TEP bilateral, describe un **nódulo adrenal derecho de 3,3 cm, parcialmente incluido, indeterminado y no presente en 2016**, con la recomendación explícita de **«estudio dirigido»** `[caso]`.

**Lo que ya está hecho** `[caso]`:

| Dominio | Hecho | Lo que aporta | Lo que NO resuelve |
|---|---|---|---|
| Glucocorticoide | Cortisol **25,6** y ACTH **3,2** (sin unidades, hora ni condición de extracción) | Patrón «cortisol alto/normal-alto con ACTH baja» | Un cortisol aislado no prueba autonomía ni exceso; puede ser estrés agudo (TEP, caída) |
| Mineralocorticoide | Aldosterona **1**, renina **3,1**; K **3,2**; alcalosis hipopotasémica previa | Hipopotasemia con eje renina-aldosterona **suprimido** → exceso mineralocorticoide **no aldosterónico** | Qué mineralocorticoide: cortisol que satura 11β-HSD2 vs DOC u otros precursores |
| Médula | Metanefrinas **sin alteraciones** | Hace improbable el feocromocitoma | — |
| Metabólico | DM de novo (abril 2026), HbA1c 7,3 % | Comorbilidad atribuible a cortisol | — |
| Imagen | Angio-TC **con contraste** fase arterial pulmonar; nódulo **parcialmente incluido** | Detecta la masa y su novedad (crecimiento desde 2016) | **No** da densidad sin contraste (HU), ni lavado, ni morfología completa |

**Conclusión del punto 1:** falta **confirmar** el hipercortisolismo con una prueba dinámica, **demostrar** de forma robusta que es ACTH-independiente y **caracterizar la masa** con imagen dedicada. La pregunta del caso apunta a una (o un par) de estas pruebas `[razonamiento clínico — no verificado]`.

**Ambigüedad a declarar ante el clínico:** el caso no da unidades `[caso]`. Si ACTH 3,2 está en **pg/mL**, está claramente suprimida (<10 pg/mL); si estuviera en **pmol/L**, equivaldría a ~14,5 pg/mL y ya no sería concluyente (la equivalencia <10 pg/mL = <2,2 pmol/L figura en `[ref: REF-090]`). Lo mismo con el cortisol: 25,6 µg/dL es alto para cualquier hora salvo la mañana, pero el caso no dice la hora `[caso]` `[razonamiento clínico — no verificado]`.

## 2. Confirmar el hipercortisolismo (un cortisol aislado no basta)

**Por qué no basta el cortisol 25,6.** La guía de la Endocrine Society pide **una prueba de alta precisión** (CLU, cortisol salival nocturno o supresión con 1 mg de dexametasona) y, si es anormal, **una segunda** antes de buscar la causa `[ref: REF-001]`. Además, en la enfermedad aguda grave el cortisol sube **con ACTH baja** («ACTH-cortisol dissociation») por mecanismos ACTH-independientes `[ref: REF-094]`: el patrón «cortisol alto + ACTH baja» de este paciente, extraído en pleno TEP con troponina 1348, lactato 4,2 y SatO₂ 80 % `[caso]`, **puede imitar** un Cushing suprarrenal. Este es el mejor contraargumento contra leer el par cortisol/ACTH como diagnóstico. A favor de un hipercortisolismo real y previo: la DM de novo, la alcalosis hipopotasémica y el deterioro neuropsiquiátrico **preceden en meses** al TEP `[caso]` `[razonamiento clínico — no verificado]`.

### 2.1 Supresión nocturna con 1 mg de dexametasona (DST) — prueba de elección aquí

- **Técnica y umbrales:** 1 mg entre las 23:00 y las 24:00; cortisol a las 08:00. **≤1,8 µg/dL (50 nmol/L)** es respuesta normal y excluye producción desregulada en un incidentaloma; **>5 µg/dL** identifica en general secreción desregulada con Cushing franco `[ref: REF-089]`. La ESE 2016 llamaba «autonomous cortisol secretion» a >5 µg/dL sin Cushing clínico `[ref: REF-031]`; la ESE 2023 mantiene el corte ≤1,8 µg/dL y denomina **MACS** a >1,8 µg/dL sin Cushing franco `[ref: REF-020]`.
- **Rendimiento:** sensibilidad 98 %, especificidad 81 % (corte 1,8) `[ref: REF-089]`.
- **Por qué es la primera en tumor suprarrenal:** el consenso 2021 dice literalmente que, si se sospecha CS por tumor adrenal, se empiece por la DST y que el cortisol salival nocturno tiene menor especificidad en estos pacientes `[ref: REF-089]`. La ESE 2023 la exige en **todo** incidentaloma `[ref: REF-020]`.
- **Limitaciones en este paciente:**
  - **Edad 87 años** `[caso]`: el cortisol post-DST se correlaciona positivamente con la edad y la DST puede dar más falsos positivos en ancianos `[ref: REF-095]` (cohorte retrospectiva, evidencia modesta).
  - **Enfermedad aguda/estrés:** DST, CLU y cortisol salival pueden salir positivos en el hipercortisolismo no neoplásico (pseudo-Cushing), incluidas enfermedades psiquiátricas `[ref: REF-089, REF-098]`. Este paciente tiene diagnóstico de «ansiedad» y demencia `[caso]`. → Idealmente, **repetir cuando esté estable** tras el TEP `[razonamiento clínico — no verificado]`.
  - **Fármacos:** los inductores de CYP3A4 (fenobarbital, carbamazepina, hipérico) aceleran el metabolismo de la dexametasona y dan falsos positivos; los inhibidores (fluoxetina, cimetidina, diltiazem) dan falsos negativos `[ref: REF-089]`. En su tratamiento `[caso]` (enalapril, mirabegrón, AAS, Atorduo, tiamina, B12, clonazepam en descenso, quetiapina de rescate) no figura ninguno de los inductores clásicos citados `[razonamiento clínico — no verificado]`. Si se inicia anticoagulación u otros fármacos durante el ingreso, revisar interacciones.
  - **CBG/albúmina:** en la enfermedad grave bajan la CBG y la albúmina, lo que complica interpretar el cortisol total `[ref: REF-094]`; albúmina 3,5 `[caso]`.
  - **Mejora la interpretación:** medir **dexametasona sérica** junto al cortisol de la mañana `[ref: REF-089]`.

### 2.2 Cortisol libre urinario de 24 h (CLU)

- Sensibilidad 91 %, especificidad 81,5 %; se aconsejan **2–3 recogidas** por variabilidad de hasta el 50 %; influyen sexo, IMC, **edad** y volumen urinario `[ref: REF-089]`. En incidentalomas su sensibilidad (69 %) y especificidad (72 %) para hipercortisolismo subclínico fueron bajas `[ref: REF-090]`.
- **En este paciente:** **incontinencia urinaria** postprostatectomía y **dependencia total** `[caso]` → recogida de 24 h poco fiable salvo sondaje `[razonamiento clínico — no verificado]`. FG 85 `[caso]` no la invalida (el consenso propone alternativas si CrCl <60 `[ref: REF-089]`). Útil sobre todo para **cuantificar** un Cushing franco una vez confirmado (correlación del CLU con la hipopotasemia `[ref: REF-004]`).

### 2.3 Cortisol salival nocturno (LNSC)

- Sensibilidad 97 %, especificidad 97,5 % en el conjunto del CS `[ref: REF-089]`, pero **menor especificidad en tumor suprarrenal** y **no debe hacerse si el ciclo día/noche está alterado** `[ref: REF-089]`.
- **En este paciente:** demencia rápidamente progresiva, institucionalizado, quetiapina de rescate por insomnio/agitación `[caso]` → ritmo circadiano probablemente alterado y colaboración difícil (no comer/beber 15 min antes) `[razonamiento clínico — no verificado]`. Es la **peor** de las tres opciones aquí.

## 3. Demostrar la ACTH-independencia y el papel de la DHEA-S

- **ACTH <10 pg/mL** con hipercortisolismo confirmado orienta a origen suprarrenal; en la serie de incidentalomas de Dennedy, la ACTH fue <10 pg/mL (<2,2 pmol/L) en **todos** los hipercortisolismos subclínicos `[ref: REF-090]`. La guía de 2008 recomienda buscar la causa solo tras confirmar el hipercortisolismo con pruebas concordantes `[ref: REF-001]`.
- **Qué hacer:** **repetir la ACTH** por la mañana, en condiciones basales y fuera del episodio agudo, con unidades explícitas, porque la ACTH baja del caso puede ser la disociación del enfermo grave `[ref: REF-094]` y no consta la hora `[caso]`.
- **DHEA-S:** una DHEA-S **baja** (cociente frente al límite inferior por edad y sexo ≤1,12) fue sensible (>99 %) y específica (91,9 %) para hipercortisolismo subclínico en incidentalomas, con especificidad mayor que la DST `[ref: REF-090]`. Coste mínimo, un solo análisis basal. **Matiz:** en el anciano la DHEA-S fisiológica ya es baja, de ahí que se use el cociente ajustado por edad `[ref: REF-090]` `[razonamiento clínico — no verificado]`. Una DHEA-S **alta** con ACTH suprimida haría pensar en **carcinoma** más que en adenoma (los andrógenos, DHEA-S incluida, se piden ante sospecha de ACC `[ref: REF-092]`) `[razonamiento clínico — no verificado]`.
- Enlace con el diferencial: si la ACTH repetida no está suprimida, se reabre [[05-cushing-ectopico-acth]] (la hipopotasemia es más frecuente en el ectópico `[ref: REF-004]`).

## 4. Caracterizar la masa

### 4.1 Imagen

- **TC suprarrenal sin contraste (primera elección):** toda masa suprarrenal requiere imagen adrenal dedicada; una lesión **homogénea con ≤10 HU** en TC sin contraste es benigna y no necesita más imagen, sea cual sea su tamaño `[ref: REF-020]`. Subir el umbral a 20 HU aumentó la especificidad para ACC manteniendo la sensibilidad `[ref: REF-022]`, pero no debe aplicarse en pacientes oncológicos, porque las metástasis suelen medir 10–20 HU `[ref: REF-091]`. **Aquí importa:** antecedente de adenocarcinoma de próstata (1997, PSA 0,38) `[caso]` → usar el corte clásico de 10 HU `[razonamiento clínico — no verificado]`.
- **Lavado con contraste (TC con fase retardada):** su utilidad se cuestiona cada vez más por su mala discriminación del feocromocitoma y su coste-efectividad `[ref: REF-091]`; sigue siendo una opción complementaria `[ref: REF-092]`. El angio-TC ya hecho **no sirve** como estudio de lavado `[caso]` `[razonamiento clínico — no verificado]`.
- **RM con desplazamiento químico:** detecta lípido intracelular por pérdida de señal en fase opuesta `[ref: REF-091]`; sensibilidad 81–100 % y especificidad >90 % para adenoma `[ref: REF-092]`. Útil si la TC es indeterminada o si se quiere evitar contraste o radiación `[ref: REF-091]`. Paciente con demencia y agitación `[caso]` → dificultad para estudios largos `[razonamiento clínico — no verificado]`.
- **FDG-PET/TC:** herramienta de resolución de problemas en lesiones indeterminadas o contexto oncológico, no de primera línea `[ref: REF-091]`; discrimina bien metástasis frente a lesión benigna en pacientes con neoplasia extraadrenal `[ref: REF-092]`. Encaja si la TC es indeterminada, dado el antecedente prostático `[caso]`.
- **Datos de riesgo ya presentes:** masa **nueva** desde 2016 (es decir, crecimiento) `[caso]`. La ESE 2023 reserva la cirugía como norma para >4 cm heterogénea o >20 HU, y pide comité para el resto `[ref: REF-020]`. El tamaño (3,3 cm) no basta para descartar carcinoma: un nódulo nuevo, secretor y con hipopotasemia merece imagen completa `[razonamiento clínico — no verificado]`.

### 4.2 Bioquímica de la masa: precursores y metabolómica (sospecha de ACC)

- La guía de ACC exige, ante sospecha, un **estudio endocrino detallado** de todo exceso hormonal autónomo y **comité multidisciplinar** `[ref: REF-021]`. Ante sospecha de ACC se recomiendan esteroides sexuales y **perfil de esteroides** `[ref: REF-093]`.
- **Metabolómica esteroidea urinaria (GC-MS/LC-MS):** el estudio EURINE-ACT (n = 2017) validó una estrategia de triple prueba (diámetro, imagen y metabolómica urinaria) que mejora la detección de ACC; una metabolómica de alto riesgo tuvo un VPP del 34,6 % `[ref: REF-022]`. El tetrahidro-11-desoxicortisol urinario distingue ACC de masa benigna con alta sensibilidad y especificidad `[ref: REF-093]`. Limitación: disponible solo en centros de referencia `[razonamiento clínico — no verificado]`.
- **11-desoxicortisol y DOC (desoxicorticosterona) séricos para explicar la hipopotasemia:** con aldosterona y renina suprimidas `[caso]`, hay dos mecanismos posibles:
  1. **Cortisol en exceso que satura la 11β-HSD2 renal** y actúa como mineralocorticoide. En el ectópico, la hipopotasemia se asoció al CLU y no a la ACTH `[ref: REF-004]`; también se ha descrito déficit de 11β-HSD2 en Cushing ACTH-independiente hipopotasémico `[ref: REF-097]`. Si este es el mecanismo, la hipopotasemia indica un hipercortisolismo **intenso** `[razonamiento clínico — no verificado]`.
  2. **Secreción de DOC u otros precursores** por un **carcinoma** (raro: unos 10 casos descritos en 2005) `[ref: REF-096]`. Unos precursores elevados (11-desoxicortisol, DOC) son un indicio de esteroidogénesis ineficiente propia del ACC `[ref: REF-093]` `[razonamiento clínico — no verificado]`.
  → Pedir **11-desoxicortisol, DOC, 17-OH-progesterona, androstenediona, testosterona y DHEA-S** discrimina entre [[03-adenoma-productor-cortisol]], [[02-carcinoma-adrenocortical]] y [[04-exceso-mineralocorticoide-no-aldosteronico]] `[razonamiento clínico — no verificado]`.

## 5. Lo que NO hay que hacer

- **No biopsiar antes de excluir un feocromocitoma:** la biopsia solo debe hacerse si va a cambiar el manejo y tras excluir bioquímicamente un tumor productor de catecolaminas, para prevenir complicaciones potencialmente mortales `[ref: REF-054]`; la biopsia de un feocromocitoma puede desencadenar una crisis hipertensiva `[ref: REF-092]`. Aquí las metanefrinas son normales `[caso]`, pero una metanefrina **normal** obtenida en hospital es tranquilizadora (las alteraciones esperables en hospitalizados son al alza `[ref: REF-098]`) `[razonamiento clínico — no verificado]`.
- **No biopsiar si se sospecha ACC:** la biopsia no está indicada de rutina por su riesgo y su bajo rendimiento; puncionar una lesión maligna puede **sembrar el trayecto y aumentar el estadio** del cáncer `[ref: REF-092]`. Su sensibilidad para ACC es solo del 70 %, con un 8,7 % de muestras no diagnósticas `[ref: REF-054]`. Su único papel razonable es la sospecha de **metástasis** con neoplasia extraadrenal conocida `[ref: REF-054]`, que solo se plantearía si la PET apuntara a metástasis prostática y el resultado cambiara la conducta `[razonamiento clínico — no verificado]`. Además, el paciente necesitará **anticoagulación plena** por el TEP y la TVP `[caso]`, lo que añade riesgo hemorrágico a cualquier punción `[razonamiento clínico — no verificado]`.
- **No dar por confirmado el Cushing** con el cortisol 25,6 extraído en fase aguda `[ref: REF-001, REF-094]`.
- **No pedir el cortisol salival nocturno como prueba principal** en un paciente con ritmo circadiano alterado y tumor suprarrenal `[ref: REF-089]`.
- **No pedir un cociente aldosterona/renina ni pruebas de confirmación de hiperaldosteronismo:** con aldosterona 1 la vía está agotada `[caso]` (ver [[07-hiperaldosteronismo-primario]]) `[razonamiento clínico — no verificado]`.

## 6. Propuesta de respuesta a «Se solicita prueba diagnóstica»

### Opción A (recomendada): **TC suprarrenal dedicado sin contraste (más lavado si es indeterminado) + supresión nocturna con 1 mg de dexametasona, con dexametasona sérica**

- **Justificación:** es exactamente lo que la ESE 2023 pide para **todo** incidentaloma: imagen adrenal dedicada y DST 1 mg con corte 1,8 µg/dL (las metanefrinas ya están hechas) `[ref: REF-020]`. Ante sospecha de tumor adrenal, la DST es la prueba inicial `[ref: REF-089]`. Responde a las dos incógnitas del caso: si hay autonomía del cortisol y si la masa es benigna.
- **A favor en este paciente:** la DST es barata, se hace en planta en una noche, no depende de recoger orina (incontinencia) ni del ritmo circadiano (demencia) `[caso]`; su VPN es alto `[ref: REF-089]`. La TC sin contraste tiene buena disponibilidad, es rápida (tolerable con agitación) y una lesión ≤10 HU zanja la benignidad `[ref: REF-020]`.
- **En contra:** posibles falsos positivos por **edad** `[ref: REF-095]` y por **enfermedad aguda** o pseudo-Cushing `[ref: REF-089, REF-094]` → repetir en situación estable si sale positiva y la clínica es dudosa. La TC no distingue adenoma productor de carcinoma si la lesión es indeterminada (>10 HU): el 31 % de los adenomas mide ≥20 HU `[ref: REF-024]`.

### Opción B: **Confirmación bioquímica ampliada: DST 1 mg + ACTH basal repetida + DHEA-S + perfil de precursores (11-desoxicortisol, DOC, andrógenos) ± metabolómica esteroidea urinaria**

- **Justificación:** demuestra la ACTH-independencia (ACTH <10 pg/mL y DHEA-S baja en el hipercortisolismo suprarrenal `[ref: REF-090]`) y explica la **hipopotasemia con renina y aldosterona suprimidas** (cortisol masivo `[ref: REF-004]` frente a DOC tumoral `[ref: REF-096]`). Cribado de ACC por su «huella» esteroidea `[ref: REF-022, REF-093]`; la guía de ACC exige estudio hormonal completo `[ref: REF-021]`.
- **A favor:** es la opción más **explicativa** (une DM, hipopotasemia, deterioro y masa) y ayuda a decidir entre [[03-adenoma-productor-cortisol]] y [[02-carcinoma-adrenocortical]] antes de la cirugía.
- **En contra:** varias determinaciones son de laboratorio de referencia (DOC, metabolómica) y tardan; la DHEA-S fisiológicamente baja del anciano exige el cociente ajustado `[ref: REF-090]`; **no** caracteriza la imagen, así que no sustituye a la TC `[ref: REF-020]`. Como «una prueba» en examen, es menos nítida que la A.

### Opción C: **Si la TC sin contraste es indeterminada: RM con desplazamiento químico o FDG-PET/TC, y discusión en comité multidisciplinar (sin biopsia)**

- **Justificación:** la RM con desplazamiento químico identifica el adenoma rico en lípidos `[ref: REF-091, REF-092]`; la FDG-PET es la herramienta de resolución en lesiones indeterminadas o con neoplasia previa (próstata 1997) `[ref: REF-091, REF-092]`. Toda sospecha de ACC va a comité y, en su caso, a cirugía experta en bloque `[ref: REF-021]`.
- **A favor:** evita la biopsia `[ref: REF-054, REF-092]` y distingue metástasis de lesión benigna si preocupa la próstata.
- **En contra:** es un **segundo escalón**, no la primera prueba; la RM exige colaboración (demencia, agitación) `[caso]`; la PET es menos accesible y puede captar en adenomas funcionantes `[razonamiento clínico — no verificado]`. La decisión final pesará la edad (87 años), la dependencia total y el TEP reciente, como pide la ESE 2023: probabilidad de malignidad, grado de exceso hormonal, edad y estado general `[ref: REF-020]`.

### Frase defendible ante el clínico

> «Pediría un **TC suprarrenal sin contraste** (con lavado si es indeterminado) y un **test de supresión con 1 mg de dexametasona** con dexametasona sérica, y añadiría ACTH repetida, DHEA-S y 11-desoxicortisol/DOC. Un cortisol de 25,6 con ACTH 3,2 extraído en pleno TEP no confirma un Cushing, porque la enfermedad aguda da exactamente ese patrón; pero la DM de novo, la alcalosis hipopotasémica con renina y aldosterona suprimidas y el deterioro de meses previos hacen muy probable un hipercortisolismo ACTH-independiente por una masa suprarrenal nueva. No biopsiaría: si la TC es sospechosa, irían RM o PET y comité.» `[ref: REF-089, REF-020, REF-090, REF-094]`

**Confianza en la opción A como respuesta esperada:** **media-alta**. Es lo que dictan las guías ante cualquier incidentaloma `[ref: REF-020]`. La incertidumbre es si el examinador busca la prueba **hormonal** (DST) o la de **imagen** (TC sin contraste); la opción A da ambas.

## Búsquedas realizadas

| Fecha | Endpoint | Query | Nº hits | Refs útiles |
|-------|----------|-------|---------|-------------|
| 2026-11-26 | Europe PMC /search | `EXT_ID:18334580 / 34687601 / 37318239 / 30299884 / 27390021 AND SRC:MED` (verificación directa) | 1 c/u | [[referencias#REF-001]] / [[referencias#REF-089]] / [[referencias#REF-020]] / [[referencias#REF-021]] / [[referencias#REF-031]] |
| 2026-11-26 | NCBI BioC | `PMC8743006` (texto completo del consenso 2021) | — | [[referencias#REF-089]] |
| 2026-11-26 | Europe PMC /search | `"urine steroid metabolomics" adrenocortical carcinoma prospective` | 35 | [[referencias#REF-091]] / [[referencias#REF-092]] / [[referencias#REF-093]] |
| 2026-11-26 | Europe PMC /search | `TITLE:"urine steroid metabolomics" AND TITLE:"EURINE-ACT"` | 1 | [[referencias#REF-022]] |
| 2026-11-26 | Europe PMC /search | `adrenal biopsy diagnostic accuracy systematic review meta-analysis` | 1935 | (sin refs útiles en las primeras) |
| 2026-11-26 | Europe PMC /search | `TITLE:"diagnostic performance of adrenal biopsy"` | 1 | [[referencias#REF-054]] |
| 2026-11-26 | Europe PMC /search | `"low DHEAS" hypercortisolism adrenal incidentaloma` y `TITLE:"Low DHEAS" AND TITLE:"subclinical hypercortisolism"` | 19 / 1 | [[referencias#REF-090]] |
| 2026-11-26 | Europe PMC /search | `deoxycorticosterone adrenocortical carcinoma hypokalemia` | 174 | (casos; sin refs útiles) |
| 2026-11-26 | NCBI BioC | `PMC13122100 / PMC12130141 / PMC12896859` (textos completos) | — | [[referencias#REF-091]] / [[referencias#REF-092]] / [[referencias#REF-093]] |
| 2026-11-26 | Europe PMC /search | `critical illness cortisol HPA axis dexamethasone suppression hospitalized acute illness Cushing diagnosis` | 45 | [[referencias#REF-094]] / [[referencias#REF-098]] |
| 2026-11-26 | Europe PMC /search | `"adrenocortical carcinoma" Cushing hypokalemia older patients cortisol-secreting presentation` | 55 | (sin refs útiles) |
| 2026-11-26 | NCBI esearch pubmed | `hypokalemia Cushing syndrome 11beta-hydroxysteroid dehydrogenase` | 15 | [[referencias#REF-004]] / [[referencias#REF-097]] |
| 2026-11-26 | NCBI esearch pubmed | `deoxycorticosterone secreting adrenocortical carcinoma hypokalemia` | 15 | [[referencias#REF-096]] |
| 2026-11-26 | NCBI esearch pubmed | `dexamethasone suppression test elderly adrenal incidentaloma` | 157 | [[referencias#REF-095]] |

_No recuperados (no citados):_ textos completos de las guías ESE 2016/2023 y ACC 2018 (solo abstract), de la guía Endocrine Society 2008 (solo abstract) y del «Approach to the Patient With Adrenal Incidentaloma» (JCEM 2021, PMC8530736: BioC sin resultado). Las recomendaciones de esas guías que van más allá del abstract (p. ej., la recomendación explícita de la ESE contra la biopsia) **no se citan**; se sostienen con [[referencias#REF-054]] y [[referencias#REF-092]].

## Referencias clave

- [[referencias#REF-020]] — ESE 2023 incidentaloma: imagen dedicada, ≤10 HU, DST 1 mg con corte 1,8, MACS.
- [[referencias#REF-089]] — Consenso 2021: umbrales 1,8/5, falsos positivos por fármacos o pseudo-Cushing, DST primero en tumor adrenal.
- [[referencias#REF-001]] — Endocrine Society 2008: dos pruebas concordantes antes de buscar la causa.
- [[referencias#REF-031]] — ESE 2016: corte de 5 µg/dL para secreción autónoma.
- [[referencias#REF-090]] — ACTH <10 pg/mL y DHEA-S baja en el hipercortisolismo suprarrenal.
- [[referencias#REF-094]] — Disociación ACTH-cortisol en la enfermedad grave.
- [[referencias#REF-022]] / [[referencias#REF-093]] / [[referencias#REF-021]] — ACC: metabolómica, precursores y estudio hormonal completo.
- [[referencias#REF-004]] / [[referencias#REF-096]] / [[referencias#REF-097]] — Mecanismos de la hipopotasemia: cortisol frente a DOC.
- [[referencias#REF-054]] / [[referencias#REF-092]] — Biopsia: solo tras excluir feocromocitoma; riesgo de siembra en el ACC.
- [[referencias#REF-091]] / [[referencias#REF-095]] / [[referencias#REF-098]] — Imagen de segunda línea, DST en ancianos y pseudo-endocrinopatías.
