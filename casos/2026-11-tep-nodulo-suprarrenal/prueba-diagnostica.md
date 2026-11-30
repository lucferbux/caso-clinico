# Prueba diagnóstica — qué pedir ante «Se solicita prueba diagnóstica»

> Documento de apoyo (no es una línea de investigación). Responde a la pregunta literal del caso con el algoritmo endocrinológico del nódulo suprarrenal con sospecha de hipercortisolismo ACTH-independiente, y propone una respuesta principal con sus alternativas. Datos del paciente solo de [case-clinic.md](case-clinic.md). **Fecha:** 2026-11-26 · **actualizado:** 2026-11-30 (ronda 4: el equipo responsable orienta el caso como síndrome de Cushing `[clínico]`; §6 reescrita).

## Respuesta en una frase

> **Test de supresión nocturna con 1 mg de dexametasona** (con dexametasona sérica), que confirma el hipercortisolismo y, con la ACTH ya suprimida, define un **Cushing suprarrenal**, acompañado de un **TC suprarrenal sin contraste** que caracteriza el nódulo (homogéneo y ≤10 UH = adenoma). `[ref: REF-020, REF-089]`

_Si la pregunta se refiere a la prueba que identifica la **causa** (el síndrome ya se da por hecho), la respuesta es el TC suprarrenal sin contraste. La ACTH-independencia ya está demostrada en lo esencial (ACTH 3,2 `[caso]`). Justificación en §6._

## Algoritmo diagnóstico

```mermaid
flowchart TD
    A["DM de novo, alcalosis hipopotasémica, debilidad y ETV, con nódulo suprarrenal derecho de 3,3 cm nuevo desde 2016"] --> Q1
    Q1["Paso 1: ¿hay hipercortisolismo? PRUEBA PRINCIPAL: supresión con 1 mg de dexametasona más dexametasona sérica"]
    Q1 -->|"cortisol hasta 1,8 µg/dL"| N1["Excluye el exceso de cortisol: reabrir el diferencial de la hipopotasemia"]
    Q1 -->|"cortisol 1,9 a 5 µg/dL"| N2["MACS: no explica la hipopotasemia; buscar un cofactor"]
    Q1 -->|"cortisol mayor de 5 µg/dL con clínica"| Q2
    Q1 -.->|"dudoso o en fase aguda"| R["Repetir en situación estable; segunda prueba: CLU con sondaje o cortisol nocturno"]
    Q2["Paso 2: ¿es ACTH-independiente? Ya consta ACTH 3,2: confirmar unidades, repetir en frío y añadir DHEA-S"]
    Q2 -->|"ACTH menor de 5 pg/mL"| Q3
    Q2 -.->|"ACTH mayor de 15 pg/mL"| E["Reabrir el Cushing ectópico, línea 05"]
    Q3["Paso 3: ¿qué es la lesión? TC suprarrenal sin contraste"]
    Q3 -->|"homogéneo y hasta 10 UH"| AD["Adenoma productor de cortisol"]
    Q3 -->|"más de 10 UH o heterogéneo"| IND["Perfil de esteroides: 11-desoxicortisol, DHEA-S, DOC y andrógenos; RM o PET-FDG"]
    IND -->|"perfil normal"| AD
    IND -->|"precursores o andrógenos altos, más de 20 UH"| ACC["Sospecha de carcinoma: estadificar y NO biopsiar"]
    AD --> C["Comité multidisciplinar: cirugía según edad, fragilidad y TEP reciente"]
    ACC --> C
```

_Lectura: el paso 1 es la prueba que pide la pregunta si se lee como «diagnóstico del síndrome»; el paso 3, si se lee como «diagnóstico de la lesión». En la práctica se piden **a la vez** y convergen en el comité. Las cifras de corte son las de las guías citadas abajo `[ref: REF-020, REF-089, REF-124]`; en el diagrama se escriben con palabras por compatibilidad con Mermaid._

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

## 6. Propuesta de respuesta a «Se solicita prueba diagnóstica» (reescrita en la ronda 4)

**Dato nuevo.** El equipo responsable orienta el caso como **síndrome de Cushing** `[clínico]`. No se sabe qué prueba lo confirmó, su grado ni el sustrato del nódulo `[clínico]`. La pregunta del caso admite entonces **dos lecturas**, y la respuesta tiene que servir para las dos.

| Cómo se lee «prueba diagnóstica» | Qué pregunta responde | Prueba | Estado en el caso |
|---|---|---|---|
| **Diagnóstico del síndrome** | ¿Hay hipercortisolismo endógeno? | **Supresión con 1 mg de dexametasona** (alternativas: CLU, cortisol salival nocturno) | No hecha: solo un cortisol aislado sin hora `[caso]` |
| Diagnóstico de la ACTH-independencia | ¿Es suprarrenal o dependiente de ACTH? | ACTH basal (más DHEA-S) | **Ya hecha:** ACTH 3,2 `[caso]` |
| **Diagnóstico de la lesión** | ¿Qué es el nódulo: adenoma, carcinoma u otra cosa? | **TC suprarrenal sin contraste** (más RM, perfil de esteroides y PET si es indeterminado) | No hecha: solo angio-TC con contraste `[caso]` |

### 6.1 Respuesta principal: supresión nocturna con 1 mg de dexametasona, con dexametasona sérica

**Por qué es la principal:**

1. **Es la prueba que convierte la sospecha en el diagnóstico que da el clínico.** El cortisol 25,6 con ACTH 3,2 `[caso]` no basta. La guía pide una prueba de alta precisión, y una segunda si es anormal, antes de buscar la causa `[ref: REF-001]`. En pleno TEP, además, la enfermedad grave puede dar cortisol alto con ACTH baja `[ref: REF-094]`. La DST es lo que separa un Cushing de ese patrón de estrés.
2. **Es la primera prueba cuando hay un tumor suprarrenal.** El consenso de 2021 dice que se empiece por la DST si se sospecha un Cushing de origen suprarrenal, y que el cortisol salival nocturno es menos específico en estos pacientes `[ref: REF-089]`. La ESE 2023 la pide en **todo** incidentaloma `[ref: REF-020]`.
3. **Es la más sensible en el Cushing suprarrenal, que suele ser más leve.**
   - En una cohorte moderna de 185 Cushing (60 % suprarrenales), la DST salió alterada en el 97,6 %, el cortisol salival nocturno en el 75,1 % y el CLU solo en el 58,0 % `[ref: REF-171]`. Esas cifras son del conjunto de la cohorte, no solo de los suprarrenales.
   - En los suprarrenales, el CLU medio fue de 64,2 µg/24 h, con un límite normal de 45 `[ref: REF-171]`: un CLU normal no descarta un Cushing suprarrenal.
4. **Es la que mejor se adapta al paciente** `[caso]`:
   - no depende de recoger orina de 24 h, que la incontinencia urinaria y la dependencia total hacen poco fiable;
   - no depende del ritmo circadiano, alterado por la demencia, el insomnio y la quetiapina de rescate;
   - se hace en planta en una noche.
5. **Su resultado ya decide el sustrato clínico:**
   - **>5 µg/dL** con clínica y ACTH suprimida: Cushing suprarrenal, compatible con lo que orienta el equipo `[ref: REF-089]` `[clínico]`;
   - **1,9-5 µg/dL**: MACS `[ref: REF-020]`, que **no** explicaría la alcalosis hipopotasémica ni el deterioro y obligaría a buscar otra causa ([[03-adenoma-productor-cortisol]]);
   - **≤1,8 µg/dL**: excluye el exceso de cortisol `[ref: REF-089]`.

**Cautelas** (no cambian la elección, pero hay que decirlas):

- Falsos positivos por la **edad** `[ref: REF-095]` y por la **enfermedad aguda** o un pseudo-Cushing `[ref: REF-089, REF-094]`. Si es posible, hacerla en situación estable tras el TEP.
- Medir **dexametasona sérica** para descartar un metabolismo acelerado de la dexametasona `[ref: REF-089]`. En el tratamiento del paciente no figura ninguno de los inductores clásicos del CYP3A4 `[caso]` `[razonamiento clínico — no verificado]`.
- Una sola prueba no basta según la guía `[ref: REF-001]`. La segunda puede ser un CLU con sondaje, más útil para **cuantificar** la intensidad (relación con la hipopotasemia `[ref: REF-004]`) que para diagnosticar `[ref: REF-171]`.

### 6.2 Si la pregunta es por la lesión: TC suprarrenal sin contraste

- **Cuándo es esta la respuesta:** si el examinador da el Cushing por confirmado y pregunta qué prueba diagnostica su **causa** `[clínico]`.
- **Por qué:** una lesión homogénea con ≤10 UH en TC sin contraste es benigna sea cual sea el tamaño `[ref: REF-020]`. Todos los ACC tenían ≥20 UH `[ref: REF-024]`. Por el antecedente de cáncer de próstata se usa el corte de 10 UH `[ref: REF-091]`. **Es el dato que cierra la discusión adenoma frente a carcinoma**, que la ronda 4 deja así: adenoma más probable, carcinoma minoritario pero real ([[02-carcinoma-adrenocortical]], [[03-adenoma-productor-cortisol]]).
- **Qué más aporta:** la heterogeneidad haría pensar en un tumor de colisión con una metástasis ([[06-metastasis-feocromocitoma-otras-masas]]), y en ese contexto el lavado no es fiable `[ref: REF-172]`.
- **Límite:** si la lesión mide >10 UH, la TC no basta. El 31 % de los adenomas mide ≥20 UH `[ref: REF-024]`. Siguen la RM con desplazamiento químico o la PET-FDG `[ref: REF-091, REF-092]` y el perfil de esteroides (§4.2).

### 6.3 La ACTH-independencia no es «la prueba» que falta

- Con un Cushing confirmado `[clínico]`, una ACTH de 3,2 `[caso]` lo clasifica como suprarrenal: <5 pg/mL orienta a fuente suprarrenal y >15 pg/mL a ACTH-dependiente `[ref: REF-124]`. En una cohorte moderna, la ACTH media fue de 6,3 pg/mL en el Cushing suprarrenal y de 180 pg/mL en el ectópico `[ref: REF-171]`.
- Solo hay que **leer las unidades del informe y repetir la ACTH en frío**, porque una ACTH suprimida debe confirmarse para excluir un error preanalítico `[ref: REF-124]`. Se añade la **DHEA-S** (baja en el hipercortisolismo suprarrenal `[ref: REF-090]`; alta haría pensar en un carcinoma `[ref: REF-103]`). Con eso, [[05-cushing-ectopico-acth]] queda descartada.

### 6.4 Complementos que se piden a la vez (no son «la prueba»)

- **Perfil de esteroides:** 11-desoxicortisol (el mejor discriminador entre carcinoma y adenoma `[ref: REF-109]`), DHEA-S, DOC, 17-OH-progesterona, androstenediona y, en un varón, 17β-estradiol `[ref: REF-106]`. En un varón de 87 años la cosecreción de andrógenos no se ve en la clínica, y la tienen entre la mitad y dos tercios de los carcinomas con Cushing `[ref: REF-166, REF-167]`. Por eso hay que medirla.
- **Estadificación** solo si la TC o el perfil sugieren un carcinoma. **Sin biopsia** `[ref: REF-028, REF-092]`.

### Frase defendible ante el clínico

> «Si el diagnóstico es un síndrome de Cushing, la prueba que lo establece en un paciente con un nódulo suprarrenal es la **supresión nocturna con 1 mg de dexametasona**, con dexametasona sérica. Es la primera prueba en el tumor suprarrenal, la más sensible en el Cushing suprarrenal y la única factible en un paciente incontinente y con el ritmo circadiano alterado. El cortisol de 25,6 extraído en pleno TEP no basta, porque la enfermedad aguda da el mismo patrón. La ACTH de 3,2 ya lo sitúa en la suprarrenal: solo hay que repetirla con unidades y añadir DHEA-S. Si la pregunta es por la lesión, pediría un **TC suprarrenal sin contraste**: con ≤10 UH es un adenoma; si no, perfil de esteroides, RM o PET y comité, sin biopsia.» `[ref: REF-001, REF-020, REF-089, REF-094, REF-124, REF-171]`

**Confianza:**

- **Media** en que la DST sea, exactamente, la prueba que espera el examinador. No sabemos qué prueba hizo el equipo responsable `[clínico]`.
- **Alta** en que la pareja DST + TC sin contraste cubre las dos lecturas de la pregunta y es lo que dictan las guías `[ref: REF-020, REF-089]`.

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
| 2026-11-30 (R4) | Europe PMC /search + /fullTextXML | `("late-night salivary cortisol" OR "late night salivary cortisol") AND ("adrenal Cushing" OR "ACTH-independent" OR "adrenal CS") AND (sensitivity) AND (dexamethasone OR "urinary free cortisol")` → `PMC13043494` | 184 | [[referencias#REF-171]] |
| 2026-11-30 (R4) | Europe PMC /search | `TITLE:"poor outcome of cortisol-secreting tumors"` y `ABSTRACT:"adrenocortical carcinoma" AND ABSTRACT:"cortisol and androgen" …` | 1 / 6 | [[referencias#REF-166]] / [[referencias#REF-167]] |
| 2026-11-30 (R4) | Europe PMC /search + NCBI efetch | `TITLE:(collision) AND TITLE:(adrenal) AND (review OR systematic OR "literature review")` | 13 | [[referencias#REF-172]] |

_No recuperados (no citados):_ textos completos de las guías ESE 2016/2023 y ACC 2018 (solo abstract), de la guía Endocrine Society 2008 (solo abstract) y del «Approach to the Patient With Adrenal Incidentaloma» (JCEM 2021, PMC8530736: BioC sin resultado). Las recomendaciones de esas guías que van más allá del abstract (p. ej., la recomendación explícita de la ESE contra la biopsia) **no se citan**; se sostienen con [[referencias#REF-054]] y [[referencias#REF-092]].

## Referencias clave

- [[referencias#REF-171]] — Ronda 4: en el Cushing moderno (60 % suprarrenal), DST alterada en el 97,6 %, CLU en el 58 %; ACTH media de 6,3 pg/mL en el suprarrenal.
- [[referencias#REF-166]] / [[referencias#REF-167]] — Ronda 4: entre la mitad y dos tercios de los carcinomas con Cushing cosecretan andrógenos.
- [[referencias#REF-124]] — ACTH <5 pg/mL suprarrenal, >15 pg/mL dependiente; confirmar una ACTH suprimida.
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
