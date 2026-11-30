# Manejo — «¿y qué harías?» (con el Cushing confirmado por el clínico)

> Documento de apoyo para la defensa (no es una línea de investigación). Responde a la pregunta que sigue a la prueba diagnóstica: **qué haríamos con este paciente**. El equipo responsable orienta el caso como **síndrome de Cushing** (comunicación verbal, pendiente de confirmar por escrito) `[clínico]`. **No sabemos el grado, el sustrato del nódulo ni qué prueba se hizo** `[clínico]`. Por eso el documento empieza por lo que se haría **ya**, sea cual sea el sustrato, y mantiene las dos ramas (adenoma y carcinoma) para lo que depende de él ([prueba diagnóstica](prueba-diagnostica.md), [diagnóstico final](diagnostico-final.md)). Etiquetas de origen: `[caso]`, `[clínico]`, `[ref: REF-NNN]`, `[razonamiento clínico — no verificado]`.
>
> **Fecha:** 2026-11-30 (ronda 4). Los cambios respecto a la ronda 2 están resumidos al final.

## Diagrama de decisión

```mermaid
flowchart TD
    A["Varón 87 años, dependiente total<br/>TEP bilateral con sobrecarga VD + TVP<br/>hipoK, DM, bioprótesis/TAVI<br/>Síndrome de Cushing confirmado por el clínico"] --> B["Lo que haría ya"]
    B --> B1["Anticoagulación terapéutica<br/>HBPM al inicio, luego apixabán<br/>suspender AAS; sin fecha de fin<br/>mientras dure el Cushing"]
    B --> B2["Cotrimoxazol antes de bajar el cortisol<br/>vacunas, IGRA"]
    B --> B3["Potasio: KCl + espironolactona<br/>vigilar K con enalapril"]
    B --> B4["Glucemia: objetivos laxos"]
    B --> B5["Excluir corticoides exógenos<br/>situación basal cognitiva y funcional"]
    B --> C["Completar grado y sustrato<br/>CLU, cortisol tras DST, ACTH con unidades<br/>DHEA-S, TC sin contraste"]
    C -->|"HU hasta 10, homogéneo"| S["Cushing suprarrenal por adenoma"]
    C -->|"HU más de 10, heterogéneo o precursores altos"| K["Sospecha de carcinoma adrenocortical"]
    S --> D["Decisión compartida con la familia<br/>valoración geriátrica y de fragilidad"]
    D -->|"objetivo curativo aceptado y riesgo asumible"| S1["Metirapona como puente<br/>reevaluar a los 2-3 meses<br/>adrenalectomía laparoscópica en centro experto"]
    D -->|"fragilidad extrema o rechazo de cirugía"| S2["Tratamiento médico crónico<br/>metirapona u osilodrostat"]
    S1 --> S3["Hidrocortisona tras la cirugía<br/>HBPM puente y anticoagulación<br/>al menos 3 meses tras la remisión"]
    K --> K1["Comité multidisciplinar<br/>sin biopsia"]
    K1 -->|"localizado y paciente apto"| K2["Resección en bloque por cirujano experto"]
    K1 -->|"avanzado o no apto"| K3["Control hormonal y cuidados paliativos<br/>mitotano solo si encaja con los objetivos"]
```

_El diagrama resume el texto; cada rama se justifica abajo con sus citas. El corte de HU ≤10 es el de la guía ESE 2023 `[ref: REF-020]`. Si el grado resultara leve (MACS), ver la sección 5._

## 0. Datos del caso que condicionan el manejo

| Dato | Por qué importa en el manejo |
|---|---|
| **Síndrome de Cushing** según el equipo responsable; grado, sustrato y prueba desconocidos `[clínico]` | Todo lo de la sección 1 se hace ya; el resto depende del sustrato (secciones 3 y 4) |
| 87 años, **dependiente total (DABVD)**, no deambula, institucionalizado `[caso]` | Riesgo quirúrgico, fragilidad y objetivos de cuidado |
| **TEP bilateral** con VD/VI 1,18, troponina I 1348, NT-proBNP 3752, lactato 4,2; **TVP femoral derecha** `[caso]` | Anticoagulación inmediata; el TEP es reciente (mayo 2026) y condiciona cualquier cirugía |
| «Prótesis aórtica biológica desde 2022» frente a «TAVI» en el angio-TC `[caso]` | En ambos casos es una **válvula biológica de más de 3 meses**: no cambia la elección de anticoagulante (ver 1.1) |
| **K 3,2**, alcalosis, renina y aldosterona bajas; toma **enalapril** `[caso]` | Corrección de K; riesgo de hiperpotasemia si se suman un antagonista mineralocorticoide y cotrimoxazol. La hipopotasemia sugiere un hipercortisolismo importante (1.2) |
| DM de novo, **HbA1c 7,3 %** `[caso]` | Control glucémico; mejorará si baja el cortisol |
| **Linfopenia 0,7**, tos seca, ITU previa, **granulomas hepáticos calcificados** `[caso]` | Profilaxis de *Pneumocystis*, vacunas, IGRA |
| Toma **AAS 100 mg** `[caso]` | Riesgo de sangrado sumado al anticoagulante |
| Creatinina 0,7, FG 85, plaquetas 184, ALT 60 `[caso]` | Permiten un AOD a dosis plena; la ALT alta pesa en contra del cetoconazol |
| 25-OH-vitamina D 16,4 `[caso]` | Hueso (fracturas por caídas + cortisol) |
| Deterioro cognitivo, clonazepam en retirada, quetiapina de rescate `[caso]` | Capacidad de decisión, delirium, y la cognición como resultado a medir tras el tratamiento |

## 1. Lo que haría ya (sea cual sea el sustrato)

Por orden de prioridad: lo que puede matar al paciente en semanas (TEP, infección oportunista al bajar el cortisol, hipopotasemia) va antes que lo que decide el tratamiento definitivo `[razonamiento clínico — no verificado]`.

### 1.1 Anticoagulación

**Fase aguda.** Con disfunción de VD en la TC y troponina elevada, pero estable `[caso]`, es un TEP de **riesgo intermedio-alto**, que exige disfunción de VD y troponina elevada `[ref: REF-130]` (no se ha podido abrir el texto de la guía ESC 2019; la definición se toma de la revisión que la resume). En esa situación lo razonable es empezar con **HBPM a dosis terapéutica** (u otra heparina parenteral) durante los primeros días, con monitorización por si se descompensa `[razonamiento clínico — no verificado]`. Las terapias de reperfusión por catéter en riesgo intermedio-alto reducen la descompensación precoz en pacientes seleccionados, sin beneficio demostrado en supervivencia `[ref: REF-130]`, y no se plantean de entrada en este paciente `[razonamiento clínico — no verificado]`.

**Elección del anticoagulante oral: apixabán.** Argumentos:

1. **La válvula no lo impide.** Tanto si es una bioprótesis quirúrgica (2022) como si es una TAVI, es una válvula **biológica implantada hace más de 3 meses** `[caso]`. Las guías solo excluyen los AOD en las **prótesis mecánicas** (*"DOACs and/or DAPT are not recommended to prevent thrombosis in patients with an MHV"*) y, en bioprótesis de más de 3 meses, consideran el AOD una alternativa eficaz al AVK (*"a DOAC is an effective alternative to VKA anticoagulation"*) `[ref: REF-131]`. Los ensayos que lo sostienen son de **fibrilación auricular**: RIVER con bioprótesis mitral (rivaroxabán no inferior a warfarina) `[ref: REF-132]` y ENVISAGE-TAVI AF tras TAVI (edoxabán no inferior, pero **más sangrado mayor, sobre todo digestivo**) `[ref: REF-133]`. Extrapolarlos a una indicación por TEV es razonable, pero no hay ensayo específico de TEV con bioprótesis `[razonamiento clínico — no verificado]`.
2. **La discrepancia bioprótesis/TAVI sí importa en otro punto:** si fuera una TAVI, el ETT que describe la válvula aórtica como «morfológicamente normal» `[caso]` debería revisarse para descartar trombosis valvular subclínica o disfunción, porque cambiaría la intensidad y la duración de la anticoagulación `[razonamiento clínico — no verificado]`. Conviene aclarar el tipo de válvula con Cardiología antes de la defensa.
3. **Por qué apixabán y no otro AOD.** Apixabán y rivaroxabán se pueden empezar sin heparina previa, mientras que dabigatrán y edoxabán exigen al menos 5 días de anticoagulación parenteral `[ref: REF-130]`. En el ensayo COBRRA, el sangrado clínicamente relevante a 3 meses fue menor con apixabán que con rivaroxabán (3,3 % frente a 7,1 %), según la revisión `[ref: REF-130]`. En un paciente de 87 años, con caídas, el perfil de sangrado manda `[razonamiento clínico — no verificado]`. La pauta habitual de TEP (10 mg/12 h 7 días y luego 5 mg/12 h) no se reduce por la edad con FG 85 y 80 kg `[razonamiento clínico — no verificado]`.
4. **Suspender el AAS.** El paciente toma AAS 100 mg sin una indicación clara que lo justifique junto al anticoagulante (no constan cardiopatía isquémica ni stent) `[caso]`. Sumar antiagregante y anticoagulante añade riesgo de sangrado `[ref: REF-134]`.
5. **Las caídas no contraindican la anticoagulación.** En ancianos, las caídas raramente justifican por sí solas no anticoagular `[ref: REF-130]`.

**Duración: ya no es «al menos 3 meses y reevaluar», sino «hasta curar el Cushing y después».**

- Mínimo **3 meses** en todo TEP; los factores de riesgo **persistentes** favorecen el tratamiento prolongado, y la guía AHA/ACC que recoge la revisión recomienda continuar (con dosis reducida de apixabán o rivaroxabán como opción) salvo que el TEP fuera un primer episodio fuertemente provocado por un factor transitorio `[ref: REF-130]`.
- El **hipercortisolismo confirmado** `[clínico]` es ese factor persistente. El consenso Delphi de 2025: «For VTE treatment, extended thromboprophylaxis is advised continuing for 3 months after Cushing is resolved» `[ref: REF-177]`. La revisión que lo resume: mínimo de 3 meses, «with extension to 6 months or longer if laboratory markers of hypercoagulability (e.g., FVIII, vWF, PAI-1) remain elevated or if remission has not been achieved» `[ref: REF-075]`.
- La hipercoagulabilidad **no desaparece al curar**: los marcadores mejoran «within an average of 6 months after surgery» `[ref: REF-180]`, y el riesgo se mantiene «during several months postoperatively» `[ref: REF-179]`.
- **Propuesta** `[razonamiento clínico — no verificado]`:
  1. Anticoagulación **terapéutica sin fecha de fin** mientras el Cushing esté activo.
  2. Mantenerla **al menos 3 meses tras la remisión** `[ref: REF-177]`, y más si el factor VIII o el vWF siguen altos `[ref: REF-075]`.
  3. Después, **reevaluar según la movilidad**. Si el paciente sigue encamado, persiste otro factor de riesgo y lo razonable es seguir con apixabán 2,5 mg/12 h `[ref: REF-130]`.
  4. Si el Cushing no se cura (tratamiento médico crónico o carcinoma no resecable), anticoagulación indefinida mientras el riesgo de sangrado lo permita.
- Detalle en [[09-tromboembolismo-hipercoagulabilidad]].

**Interacciones con el tratamiento del hipercortisolismo:**

| Fármaco para el cortisol | Interacción con el AOD | Consecuencia práctica |
|---|---|---|
| **Cetoconazol** | Inhibidor potente dual de CYP3A4 y P-gp: duplica la exposición a apixabán `[ref: REF-135]` y aumenta un 87 % la de edoxabán `[ref: REF-136]`. La AHA aconseja evitar inhibidores potentes duales con apixabán y rivaroxabán `[ref: REF-134]` | **Evitar** con AOD |
| **Levocetoconazol** | Inhibe CYP3A4 `[ref: REF-138]` | Evitar o vigilar estrechamente `[razonamiento clínico — no verificado]` |
| **Mifepristona** | Inhibe CYP3A4 y CYP2C8/9; la revisión pide reducir la dosis de warfarina `[ref: REF-138]` | Evitar con AOD o AVK `[razonamiento clínico — no verificado]` |
| **Osilodrostat** | Sustrato de CYP3A4 (le afectan inductores e inhibidores) `[ref: REF-138]` | Interacción con AOD no documentada en lo recuperado `[razonamiento clínico — no verificado]` |
| **Metirapona** | *"Drug-drug interactions are rare"* `[ref: REF-138]` | **La más cómoda** con apixabán |
| **Mitotano** (si carcinoma) | Inductor de CYP3A4 `[ref: REF-137]`; la AHA pide evitar inductores potentes con cualquier AOD `[ref: REF-134]` | Pasar a **HBPM** si se usa mitotano `[razonamiento clínico — no verificado]` |

### 1.2 Prevención de infecciones (antes de empezar a bajar el cortisol)

- **Riesgo de partida:** el Cushing multiplica el riesgo de infecciones (HR 4,9) `[ref: REF-066]`, sobre todo ITU, micosis y gripe `[ref: REF-065]`. En el Cushing suprarrenal, las hospitalizaciones por infección se duplican (HR 2,3), el riesgo **persiste tras la remisión** y la edad avanzada lo predice `[ref: REF-194]`. El paciente ya tiene linfopenia, una ITU previa y tos `[caso]`.
- **Profilaxis de *Pneumocystis*: empezar ya, antes de la metirapona o de la cirugía.**
  - La revisión de tratamiento la recomienda con cotrimoxazol (800/160 mg 3 veces por semana o 400/80 mg al día) en el **Cushing grave** `[ref: REF-138]`. La revisión de van Halem va más allá: «we recommend PCP chemoprophylaxis for all patients diagnosed with Cushing's syndrome, especially those with high 24-h UFCs», y aconseja empezarla «before initiation of cortisol-lowering therapy» `[ref: REF-067]`.
  - **Por qué antes:** en una serie francesa de 25 casos, la neumonía apareció en todos tras introducir los bloqueantes del cortisol, con una mediana de 5,5 días y sobre todo con **metirapona (88 %)**; el 20 % murió `[ref: REF-193]`.
  - **Por qué en este paciente, aunque no sepamos el grado:** la hipopotasemia se relaciona con la cantidad de cortisol `[ref: REF-004, REF-198]` y es rara en el Cushing suprarrenal benigno (8,3 %) `[ref: REF-103]`; con la linfopenia `[caso]`, sugiere un hipercortisolismo importante `[razonamiento clínico — no verificado]`.
  - **Cuánto tiempo:** hasta que pase el efecto inmunosupresor del cortisol `[ref: REF-067]`; en la práctica, unos meses tras la eucortisolemia y la corrección de la linfopenia `[razonamiento clínico — no verificado]`.
  - **Precauciones:** el trimetoprim sube el K; con enalapril y espironolactona, controlar el K a los 3–7 días y tras cada cambio `[razonamiento clínico — no verificado]`. La profilaxis no lo evita todo: 7 de 25 pacientes enfermaron con ella `[ref: REF-193]`, así que hay que vigilar la clínica respiratoria en las primeras semanas de metirapona.
- **Vacunas:** neumococo y gripe están recomendadas en el Cushing, y la de SARS-CoV-2 «should also be considered» `[ref: REF-138]`. Añadir herpes zóster **recombinante** (no viva), porque el zóster puede tener un curso grave en el Cushing `[ref: REF-195]` `[razonamiento clínico — no verificado]`. Ninguna vacuna viva mientras dure el hipercortisolismo `[razonamiento clínico — no verificado]`.
- **IGRA por los granulomas hepáticos calcificados.** En una serie ibérica la tuberculosis fue la primera causa de granuloma hepático `[ref: REF-063]`. Los glucocorticoides y la diabetes son factores de riesgo independientes de tuberculosis `[ref: REF-158]`. Se pediría un **IGRA** con imagen de tórax antes de bajar el cortisol ([[11-infeccion-granulomatosa-inmunosupresion]]).
  - **Interpretación:** el corticoide sistémico, la linfopenia, la albúmina baja y la PCR alta se asocian a resultados **indeterminados** `[ref: REF-197]`, igual que la edad y estar ingresado `[ref: REF-196]`. Un negativo tranquiliza menos de lo habitual, y un indeterminado se repite al mejorar la linfopenia `[razonamiento clínico — no verificado]`.
  - **Si sale positivo,** la rifampicina **no** sirve (induce CYP3A4 y anula el AOD `[ref: REF-134]`); se usaría isoniazida sola `[razonamiento clínico — no verificado]`.

### 1.3 Potasio y tensión arterial

- **Reponer K** (cloruro potásico) y añadir un **antagonista mineralocorticoide**. Si la hipopotasemia es por cortisol que satura la 11β-HSD2 y actúa sobre el receptor mineralocorticoide ([[04-exceso-mineralocorticoide-no-aldosteronico]]), bloquear el receptor es el tratamiento lógico. La revisión de tratamiento del Cushing recoge que la espironolactona *"may be especially useful for patients with CS when there are associated hypokalemia"* y que la hipopotasemia *"can be anticipated and prevented through close monitoring and judicious use of potassium supplements and spironolactone"* `[ref: REF-138]`.
- **¿Espironolactona o eplerenona?** La eplerenona es más selectiva y da menos ginecomastia, pero es menos potente y se metaboliza por CYP3A4 `[razonamiento clínico — no verificado]`. En un varón de 87 años encamado, la ginecomastia pesa poco; se empezaría con **espironolactona 25 mg** y se pasaría a eplerenona si hay efectos antiandrogénicos `[razonamiento clínico — no verificado]`.
- **Ojo con el enalapril** `[caso]`: IECA + antagonista mineralocorticoide + cotrimoxazol suben el riesgo de hiperpotasemia. Control de K y creatinina a los 3–7 días y tras cada cambio `[razonamiento clínico — no verificado]`. En la hipertensión del Cushing, la revisión sitúa los IECA/ARA-II como primera línea (*"Angiotensin-converting enzyme inhibitors or angiotensin receptor blockers are considered the first-line treatment."*) y la espironolactona como complemento `[ref: REF-138]`, así que el enalapril se mantiene.
- **Varios fármacos anticortisol agravan la hipoK:** osilodrostat (18 % en una cohorte de vida real de Cushing no hipofisario) `[ref: REF-141]`, metirapona (7–14 %) por acumulación de precursores `[ref: REF-138]` y mifepristona `[ref: REF-144]`. El antagonista mineralocorticoide sirve también para eso.

### 1.4 Control glucémico

- HbA1c 7,3 % y glucosa 91 en este ingreso `[caso]`. En un paciente de 87 años, dependiente y con deterioro cognitivo, el objetivo es **evitar hipoglucemias y síntomas**, no una HbA1c baja (por ejemplo, HbA1c por debajo de 8–8,5 %) `[razonamiento clínico — no verificado]` (no se pudo abrir el texto de la ADA para personas mayores).
- La revisión de tratamiento del Cushing insiste en que la terapia sea *"patient-centered and not glycemia-centered"* `[ref: REF-138]`; los iDPP-4, los arGLP-1 y la insulina los señala como especialmente útiles en la hiperglucemia por pasireotida `[ref: REF-138]`. Aquí se preferiría un **iDPP-4** (sin hipoglucemias, sin pérdida de peso en un anciano frágil) y, si hace falta, insulina basal `[razonamiento clínico — no verificado]`.
- Si se trata el hipercortisolismo, la glucemia mejora y hay que **desescalar**. Con mifepristona, por ejemplo, la HbA1c bajó de 7,43 % a 6,29 % en SEISMIC `[ref: REF-144]`.

### 1.5 Excluir el Cushing yatrógeno (paso obligatorio)

- «A practical approach begins by excluding exogenous glucocorticoid exposure» `[ref: REF-012]`. Los corticoides exógenos dan el mismo fenotipo: ACTH suprimida y renina y aldosterona bajas `[ref: REF-039]`.
- **Qué documentar por escrito** `[razonamiento clínico — no verificado]`: receta electrónica y hoja de la residencia; corticoides orales, inhalados, nasales, tópicos, intraarticulares o epidurales; lo administrado en las visitas a Urgencias de 2026 `[caso]`; productos de herbolario; y qué fármaco se culpó de la hipopotasemia en abril y mayo `[caso]` ([[08-hipopotasemia-farmacologica]]).

### 1.6 Otras medidas

- **Situación basal cognitiva y funcional antes de tratar** (MMSE o MoCA, FAB, escala de Barthel): el tratamiento del Cushing es también la prueba diagnóstica del deterioro, y hace falta con qué comparar ([[10-demencia-rapidamente-progresiva]]) `[razonamiento clínico — no verificado]`.
- **Hueso:** vitamina D 16,4 `[caso]`; la revisión recomienda calcio y vitamina D en todo Cushing `[ref: REF-138]`.
- **Fármacos que empeoran la cognición:** completar la retirada del clonazepam y usar la quetiapina lo menos posible `[caso]`. El efecto del benzodiacepínico crónico sobre la demencia no es concluyente `[ref: REF-088]`, pero en el corto plazo empeora la confusión y las caídas `[razonamiento clínico — no verificado]`.
- **Rehabilitación y movilización precoz** en cuanto lo permita el TEP `[razonamiento clínico — no verificado]`.

## 2. Completar la caracterización: grado y sustrato

El clínico confirma el síndrome, pero no comunica el grado ni el sustrato `[clínico]`. Lo que falta, y por qué cambia el manejo:

| Pregunta | Prueba | Qué decide |
|---|---|---|
| ¿Qué grado? | CLU de 24 h (2–3 recogidas), cortisol tras 1 mg de dexametasona, ACTH con unidades. Tras la DST, más de 5 µg/dL identifica en general un Cushing franco en un incidentaloma `[ref: REF-089]` | Intensidad de la profilaxis de *Pneumocystis*, urgencia del tratamiento y si el cuadro es un MACS (sección 5) |
| ¿Adenoma o carcinoma? | TC suprarrenal **sin contraste** (HU): el nódulo homogéneo con HU ≤10 es benigno `[ref: REF-020]`; si no, DHEA-S, andrógenos y precursores, y metabolómica urinaria si está disponible `[ref: REF-022, REF-092]` | Rama de la sección 3 o de la 4 |
| ¿Esteroides exógenos? | Conciliación (1.5); LC-MS/MS si hay dudas | Descarta el Cushing yatrógeno |

## 3. Rama A: Cushing suprarrenal por adenoma

**Criterios:** nódulo homogéneo con HU ≤10 en la TC sin contraste `[ref: REF-020]`, ACTH suprimida y cortisol tras DST por encima de 5 µg/dL (138 nmol/L) `[ref: REF-089]` ([[01-cushing-acth-independiente]], [[03-adenoma-productor-cortisol]]).

### 3.1 ¿Operar? Adrenalectomía laparoscópica

**A favor:**

- Es el tratamiento de elección del Cushing `[ref: REF-139]` y el único curativo. En el adenoma unilateral benigno la adrenalectomía cura el 100 % de los casos `[ref: REF-138]`.
- **Tratar el Cushing reduce la mortalidad y las comorbilidades** `[ref: REF-139]`.
- La edad, por sí sola, no excluye la cirugía. En una serie emparejada de ≥70 años, las complicaciones graves fueron del 9,1 % frente al 6,5 % en jóvenes (sin diferencia significativa), y los autores concluyen que *"older age itself should not be a reason to refrain from adrenalectomy"* `[ref: REF-146]`. En un centro experto, la laparoscopia tras los 75 años fue segura en pacientes **seleccionados** `[ref: REF-147]`.

**En contra (lo que pesa en este paciente):**

- En NSQIP, los **mayores de 80 años** tuvieron el doble de morbilidad y **9 veces más alta no domiciliaria** que los de 60 o menos `[ref: REF-145]`.
- El **hipercortisolismo** por sí mismo duplica las complicaciones tras la adrenalectomía (OR 2,4) `[ref: REF-148]`.
- La **fragilidad** predice complicaciones, estancia e institucionalización mejor que la edad `[ref: REF-149]`. Este paciente es dependiente total `[caso]`, muy lejos de los «pacientes seleccionados» de las series.
- El **TEP reciente** obliga a interrumpir la anticoagulación en el periodo de máximo riesgo trombótico. Lo prudente es **no operar antes de 3 meses tras el TEP** salvo necesidad `[razonamiento clínico — no verificado]`.
- Las complicaciones más frecuentes en ≥70 años son infecciosas (33,8 %) y cardiovasculares (27,0 %) `[ref: REF-146]`, justo los dominios más frágiles aquí.

**Postura que defendería:** la adrenalectomía **no se descarta por la edad**, sino por la **función**. La revisión sobre Cushing en el anciano lo resume: el tratamiento se decide por la etiología y el estado funcional, no por la edad cronológica; a los frágiles les pueden convenir estrategias escalonadas o menos invasivas `[ref: REF-012]`. Haría **valoración geriátrica integral y de fragilidad**, controlaría el cortisol con fármacos (3.2) durante 2–3 meses y **reevaluaría**. Si el paciente mejora (fuerza, cognición, se sienta o camina) y la familia comparte el objetivo, la cirugía en centro experto es razonable. Si no mejora, el tratamiento médico crónico es la opción `[razonamiento clínico — no verificado]`.

### 3.2 Tratamiento médico

Indicado como **puente a la cirugía** o como **tratamiento definitivo** si no se opera: la revisión lo considera necesario en muchos pacientes, «including those who are not candidates for curative surgery», y «in the presurgical period when hypercortisolism is severe» `[ref: REF-138]`. Se puede usar en **titulación** (ajustar la dosis para normalizar el cortisol) o en **bloqueo y sustitución** (dosis altas y glucocorticoide añadido) `[ref: REF-138]`. **Antes de la primera dosis: cotrimoxazol** (1.2) `[ref: REF-067, REF-193]`.

| Fármaco | Eficacia | Efectos adversos relevantes aquí | Interacción con anticoagulantes | ¿Para este paciente? |
|---|---|---|---|---|
| **Metirapona** | PROMPT: alcanza la variable principal (normalización del CLU) en el 46,9 % y responde el 80,9 % a las 12 semanas `[ref: REF-140]`; en otra cohorte alcanzó el cortisol objetivo más que el cetoconazol (74 % frente a 39 %) `[ref: REF-142]` | Náuseas 38 %, astenia 26 %, insuficiencia suprarrenal en 6 de 50 `[ref: REF-140]`; hipoK 7–14 % por precursores `[ref: REF-138]`; es el fármaco con el que se dieron la mayoría de las neumonías por *Pneumocystis* de la serie francesa (88 %) `[ref: REF-193]` | Rara `[ref: REF-138]` | **Primera opción**, con profilaxis de *Pneumocystis*. Rápida; la revisión la considera utilizable en ancianos `[ref: REF-138]` |
| **Osilodrostat** | En Cushing suprarrenal, control en el 66,7 % a más de 4 semanas y el 87,5 % a más de 12 `[ref: REF-103]` | Insuficiencia suprarrenal 28 %, hipoK 18 % `[ref: REF-141]`; QT largo en 4 % `[ref: REF-138]` | Sustrato de CYP3A4 `[ref: REF-138]` | **Alternativa** si falla o no se tolera la metirapona |
| **Cetoconazol** | Alcanzó el cortisol objetivo en el 39 % `[ref: REF-142]` | Hepatotoxicidad, QT largo, insuficiencia suprarrenal `[ref: REF-138]`; transaminasas ≥3 veces el límite en el 22 % `[ref: REF-142]` | **Duplica la exposición a apixabán** `[ref: REF-135]` | **No.** ALT ya alta `[caso]` e interacción con el AOD |
| **Levocetoconazol** | SONICS: normaliza el CLU en el 61 %, 55 % y 41 % a 6, 9 y 12 meses `[ref: REF-143]` | QT largo en el 5 % de SONICS `[ref: REF-138]` | Inhibe CYP3A4 `[ref: REF-138]` | Poco atractivo; poca experiencia en ancianos `[razonamiento clínico — no verificado]` |
| **Mifepristona** | SEISMIC: HbA1c de 7,43 % a 6,29 %; mejora clínica en el 87 % `[ref: REF-144]` | **Hipopotasemia** (el cortisol sube y satura la 11β-HSD2) `[ref: REF-138, REF-144]`; no se puede vigilar con el cortisol `[razonamiento clínico — no verificado]` | Inhibe CYP3A4 y CYP2C8/9 `[ref: REF-138]` | **No.** Empeoraría la hipoK, que es el problema principal |
| **Mitotano** | Útil en el carcinoma; suprime el hipercortisolismo en el 80 %, pero de acción lenta `[ref: REF-138]` | Confusión, somnolencia, pérdida de memoria `[ref: REF-138]` | Inductor de CYP3A4 `[ref: REF-137]` | Solo si carcinoma (ver 4) |

**Monitorización:** cortisol por espectrometría de masas o inmunoensayo específico con metirapona u osilodrostat, porque el 11-desoxicortisol interfiere `[ref: REF-138]`; vigilar K, TA y síntomas de insuficiencia suprarrenal `[razonamiento clínico — no verificado]`; y en las primeras semanas, fiebre, disnea o desaturación (*Pneumocystis*) `[ref: REF-193]`.

### 3.3 Si se opera: perioperatorio

- **Anticoagulación puente.** El periodo tras la adrenalectomía es el de mayor riesgo, y el riesgo puede persistir 3–6 meses tras la remisión `[ref: REF-075]`. El consenso Delphi prefiere la HBPM («The standard weight-based prophylactic dose of low molecular-weight heparin is the preferred agent») `[ref: REF-177]`, y la revisión de 2026 deja los AOD para el manejo a largo plazo en pacientes seleccionados `[ref: REF-075]`. Como el paciente ya está anticoagulado a dosis plenas, no es una profilaxis sino un puente: suspender apixabán unas 48 h antes, HBPM terapéutica en cuanto lo permita la hemostasia y volver a apixabán cuando tolere la vía oral `[razonamiento clínico — no verificado]`. Después, **al menos 3 meses de anticoagulación tras la remisión** `[ref: REF-177]` (1.1). En la cohorte multicéntrica, el TEV posoperatorio del Cushing ACTH-independiente fue del 0 % `[ref: REF-076]`, pero en otras series de cirugía hipofisaria y suprarrenal fue del 2,6 al 5,6 % `[ref: REF-179]`, y este paciente ya ha tenido un TEP `[caso]`. El tratamiento médico previo **no** se usa para reducir el TEV posoperatorio `[ref: REF-181]`.
- **Insuficiencia suprarrenal posoperatoria: es la norma.** La sufre el 99,7 % de los Cushing francos, y la recuperación del eje tarda 11,2 meses (frente a 6,5 en el subclínico) `[ref: REF-150]`. Hay que dar **hidrocortisona** desde la cirugía: dosis de estrés en el quirófano y en los primeros días, luego sustitución oral (unos 15–25 mg/día repartidos) y descenso lento según la clínica y el cortisol basal o el test de ACTH `[razonamiento clínico — no verificado]`. Educar a la residencia en **dosis de estrés** y en los signos de crisis suprarrenal `[razonamiento clínico — no verificado]`.
- **Síndrome de retirada y reconstitución inmune:** al bajar el cortisol pueden aparecer infecciones oportunistas (*Pneumocystis*) y fenómenos de rebote inflamatorio `[ref: REF-067, REF-064]`. Mantener la profilaxis en esta fase `[ref: REF-067]`.
- **Potasio tras la cirugía:** al desaparecer el exceso de cortisol, retirar la espironolactona y el KCl para evitar la hiperpotasemia, sobre todo con enalapril, cotrimoxazol e insuficiencia suprarrenal `[razonamiento clínico — no verificado]`.

## 4. Rama B: sospecha de carcinoma adrenocortical

**Criterios de sospecha:** HU >10 o heterogéneo, crecimiento, precursores o andrógenos altos, metabolómica sugestiva `[ref: REF-020, REF-022]` ([[02-carcinoma-adrenocortical]]). La hipopotasemia también orienta: en una serie de Cushing suprarrenal tratados con osilodrostat la tenían el 81,3 % de los carcinomas y el 8,3 % de los benignos `[ref: REF-103]`.

- **Comité multidisciplinar** en centro de referencia para todo carcinoma sospechado o probado `[ref: REF-021]`.
- **No biopsiar:** la biopsia previa al diagnóstico de carcinoma se asoció a más riesgo de progresión y muerte `[ref: REF-028]`, y la biopsia suprarrenal no está indicada de rutina `[ref: REF-092]`.
- **Cirugía:** solo por cirujanos con experiencia en cirugía suprarrenal y oncológica, buscando la **resección completa en bloque** `[ref: REF-021]`. En la práctica suele implicar cirugía abierta en lesiones sospechosas `[razonamiento clínico — no verificado]`, con un riesgo aún mayor en este paciente (3.1).
- **Mitotano adyuvante:** la guía lo sugiere solo con **alto riesgo de recidiva** (estadio ENSAT III, resección R1 o Ki67 >10 %) `[ref: REF-021]`. En el bajo riesgo, el reanálisis del ADIUVO no muestra un beneficio claro en supervivencia `[ref: REF-156]`. En enfermedad avanzada no resecable: mitotano solo o con etopósido, doxorrubicina y cisplatino según el pronóstico `[ref: REF-021]`. En este paciente, el mitotano tiene efectos neurológicos (confusión, pérdida de memoria) `[ref: REF-138]`, **aumenta la necesidad de glucocorticoides** `[ref: REF-137]` e **induce CYP3A4**, lo que obliga a pasar el anticoagulante a HBPM `[ref: REF-134, REF-137]` `[razonamiento clínico — no verificado]`.
- **Pronóstico por estadio ENSAT** (III: ganglios, infiltración o trombo venoso; IV: metástasis a distancia `[ref: REF-154]`): supervivencia a 5 años del **65–82 % en estadio I, 58–68 % en II, 35–45 % en III y 10–15 % en IV** `[ref: REF-155]`. La recidiva tras una resección con intención curativa es del 54–70 % `[ref: REF-155]`. La **edad avanzada** empeora la supervivencia de forma independiente, y la cirugía se asocia a una supervivencia mayor `[ref: REF-157]`. Un nódulo de 3,3 cm sin extensión sería un estadio I por tamaño (T1 ≤5 cm) `[razonamiento clínico — no verificado]`.
- **TEV y carcinoma:** la prevalencia de TEV es alta (18,7 %), y el 88 % de los eventos posteriores al diagnóstico se dio en estadios 3–4 `[ref: REF-077]`. El TEV pasaría a ser también asociado a cáncer: anticoagulación mientras el cáncer esté activo `[razonamiento clínico — no verificado]`.
- **Profilaxis de *Pneumocystis*:** con más motivo; en la serie francesa, el 84 % de los casos tenía un Cushing de origen neoplásico `[ref: REF-193]`.
- **Postura:** si es un carcinoma localizado, el paciente tendría que recuperar función para ser candidato a cirugía en bloque. Si no la recupera, el objetivo sería **controlar el cortisol y los síntomas** dentro de un plan de **cuidados paliativos**. El osilodrostat funciona también en el carcinoma, aunque peor que en el benigno (53,9 % frente a 87,5 %) `[ref: REF-103]`; la metirapona es la alternativa rápida `[razonamiento clínico — no verificado]`.

## 5. Si el grado resultara leve (MACS: cortisol tras DST de 1,9 a 5 µg/dL)

Con el Cushing confirmado por el clínico `[clínico]`, esta rama es poco probable, pero conviene tenerla preparada por si el «Cushing» comunicado fuera una secreción autónoma leve.

- **Qué dice la guía ESE 2023:** a todos los pacientes con MACS se les deben buscar las comorbilidades atribuibles al cortisol (hipertensión, DM2) y tratarlas; la cirugía *"should be considered in an individualized approach"* en quien tenga comorbilidades relevantes, y la decisión depende de *"the likelihood of malignancy, the presence and degree of hormone excess, age, general health, and patient preference"* `[ref: REF-020]`.
- **Qué ganaría operando:** hay datos de mejoría de la fuerza de prensión tras la adrenalectomía en MACS, frente a deterioro con manejo conservador (cohorte pequeña) `[ref: REF-152]`, y mejoría de la memoria a 12 meses en operados `[ref: REF-086]`. También hay riesgo de **insuficiencia suprarrenal posoperatoria (54,5 %)**, menos frecuente con la edad, con la mitad recuperada a los 3,9 meses `[ref: REF-151]`.
- **Postura:** en un paciente de 87 años, dependiente, con TEP reciente, **vigilaría** y trataría las comorbilidades (K, DM, TA, hueso, anticoagulación) `[ref: REF-020]` `[razonamiento clínico — no verificado]`.
- **Pero un MACS no explica bien este cuadro.** La hipopotasemia con renina y aldosterona suprimidas encaja mal con un exceso de cortisol leve `[ref: REF-004, REF-103]`. Si el grado es leve, hay que **reabrir el diferencial del exceso mineralocorticoide** (DOC, 11-desoxicortisol, regaliz, corticoides ocultos) antes de atribuirle el cuadro ([[04-exceso-mineralocorticoide-no-aldosteronico]], [[08-hipopotasemia-farmacologica]]) `[razonamiento clínico — no verificado]`.

## 6. Objetivos de cuidado y decisión compartida

**Punto de partida:** paciente de 87 años, **independiente hasta abril de 2026**, que en 4 meses pasa a dependencia total `[caso]`. Con el Cushing confirmado `[clínico]`, lo que se está decidiendo no es solo tratar un nódulo, sino si parte de ese deterioro es **reversible**. Eso cambia la conversación con la familia `[razonamiento clínico — no verificado]`.

**Cómo plantearlo:**

1. **Capacidad:** valorar si el paciente puede participar en la decisión (deterioro cognitivo, posible componente reversible) e identificar a su representante y sus voluntades previas `[razonamiento clínico — no verificado]`.
2. **Objetivos explícitos:** la revisión sobre Cushing en el anciano propone que *"Preservation of mobility, cognition, independence, and quality of life should be explicit treatment goals."* `[ref: REF-012]`.
3. **Decisión compartida** cuando hay más de una opción razonable (duración de la anticoagulación, cirugía frente a fármacos) `[ref: REF-130]`.
4. **Estrategia escalonada:** primero lo de bajo riesgo y alto rendimiento (anticoagular, profilaxis, K, glucemia, metirapona), y la cirugía solo si el paciente mejora `[ref: REF-012]` `[razonamiento clínico — no verificado]`.

**Qué mejoraría de verdad al corregir el cortisol, y con qué evidencia:**

| Dominio | Qué cabe esperar | Evidencia | Certeza en este paciente |
|---|---|---|---|
| **Conducta y ansiedad** | Los trastornos psiquiátricos mejoran tras la curación `[ref: REF-085]` | Revisión | **Moderada-alta** |
| **Cognición** | Mejora pero no se normaliza `[ref: REF-008]`; el hipocampo se recupera en parte, en proporción a la bajada del cortisol `[ref: REF-188]`; los mayores se recuperan más despacio `[ref: REF-184]`; puede no haber cambios al año `[ref: REF-186]`; en MACS operados mejoró la memoria `[ref: REF-086]` | Metaanálisis, cohortes pequeñas y casos, sobre todo en pacientes jóvenes `[ref: REF-192]` | **Baja-moderada, parcial y lenta** (12–18 meses). Si hay una demencia degenerativa de fondo, no se revertirá ([[10-demencia-rapidamente-progresiva]]) |
| **Fuerza / movilidad** | La remisión es el paso más importante para recuperar la función muscular, pero la recuperación *"depends on age, co-morbidities"* y suele quedar incompleta `[ref: REF-153]`; en MACS mejoró la prensión `[ref: REF-152]` | Revisión y cohortes pequeñas | **Baja.** Tras meses encamado, sin rehabilitación activa no habrá mejoría `[razonamiento clínico — no verificado]` |
| **Potasio / TA** | La hipoK depende del cortisol `[ref: REF-004, REF-198]` (o se controla con espironolactona `[ref: REF-138]`) | Series | **Alta** |
| **Diabetes** | Mejora al bajar el cortisol `[ref: REF-144]` | Ensayo abierto | **Alta** |
| **TEV** | El riesgo baja con la remisión, pero tarda meses `[ref: REF-075, REF-180]` | Revisión, consenso y cohortes | **Moderada**; el TEP ya ocurrido no cambia |
| **Infecciones** | El exceso de infecciones depende del cortisol `[ref: REF-065, REF-066]`, pero persiste tras la remisión `[ref: REF-194]`; al bajarlo hay un pico de riesgo transitorio `[ref: REF-067, REF-193]` | Cohortes y series | **Moderada** |
| **Supervivencia** | Tratar el Cushing reduce la mortalidad `[ref: REF-139]`; los ancianos se tratan de forma conservadora con más frecuencia `[ref: REF-011]` | Guía y registro | **Incierta** a los 87 años con TEP y dependencia `[razonamiento clínico — no verificado]` |

**Mensaje para la familia** `[razonamiento clínico — no verificado]`: «Tiene un exceso de cortisol producido por la glándula suprarrenal. Es posible que parte del deterioro de estos meses se deba a eso, y tiene tratamiento. Mientras terminamos de estudiarlo, vamos a tratar lo que ya sabemos que le hace daño: el trombo, el potasio y el azúcar, y a protegerle de infecciones. Después empezaremos con pastillas para bajar el cortisol y veremos si mejora; si mejora, lo hará despacio y probablemente no del todo. Solo si mejora hablaremos de operar. Si no mejora, el objetivo será que esté cómodo y sin complicaciones.»

## 7. Respuesta de defensa en una frase

> **«Anticoagularía ya con HBPM y luego apixabán, que la bioprótesis de más de 3 meses permite, sin AAS y sin fecha de fin mientras dure el Cushing, y al menos 3 meses después de curarlo, como pide el consenso Delphi de 2025. Antes de bajar el cortisol daría cotrimoxazol, porque la neumonía por *Pneumocystis* aparece al empezar la metirapona; vacunaría y pediría un IGRA sabiendo que la linfopenia lo hace menos fiable. Corregiría el potasio con espironolactona, la glucemia sin objetivos estrictos y descartaría por escrito los corticoides exógenos. Si es un adenoma, empezaría por metirapona, que no interacciona con el AOD, y solo plantearía la adrenalectomía laparoscópica si el paciente recupera función y la familia comparte ese objetivo, con hidrocortisona y HBPM perioperatorias. Si parece un carcinoma, lo llevaría a un comité experto sin biopsiar. Y mediría la cognición antes y después, porque la etiqueta de demencia frontotemporal hay que revisarla tras tratar el Cushing.»**

## Lo que queda sin cita o abierto

- **Grado y sustrato del Cushing:** no comunicados `[clínico]`. Deciden la rama (3 o 4) y la intensidad de la profilaxis.
- **Guía ESC 2019 de TEP:** no tiene resumen disponible en Europe PMC ni texto abierto. La estratificación de riesgo intermedio-alto y el uso de HBPM inicial van como `[razonamiento clínico — no verificado]`. La duración y el uso de dosis reducidas se apoyan en la revisión que recoge la guía AHA/ACC `[ref: REF-130]` y, en el Cushing, en el consenso Delphi `[ref: REF-177]`.
- **AOD en TEV con bioprótesis o TAVI:** la evidencia es de fibrilación auricular `[ref: REF-131, REF-132, REF-133]`; la extrapolación a TEV es razonamiento propio.
- **AOD en el Cushing:** la evidencia es limitada y la HBPM sigue siendo la preferida en el perioperatorio `[ref: REF-075, REF-177]`; el uso de apixabán a largo plazo es una extrapolación.
- **Dosis de hidrocortisona posoperatoria, objetivos de HbA1c en el anciano, eplerenona frente a espironolactona, alternativas al cotrimoxazol y profilaxis de TB con isoniazida:** sin fuente recuperada (el texto de la ADA para personas mayores no estaba disponible).
- **Umbral de gravedad para la profilaxis de *Pneumocystis*:** no hay un corte validado; las recomendaciones van desde «severe CS» `[ref: REF-138]` hasta «all patients» `[ref: REF-067]`, y la serie francesa la considera controvertida `[ref: REF-193]`.
- **Interacción de osilodrostat con AOD:** no documentada en lo recuperado.
- **Tipo de válvula (bioprótesis quirúrgica o TAVI):** pendiente de aclarar con Cardiología; no cambia la elección del AOD, pero sí la vigilancia ecocardiográfica.

## Búsquedas realizadas

| Fecha | Endpoint | Query | Hits | Refs útiles |
|---|---|---|---|---|
| 2026-11-26 | Europe PMC /search + fullTextXML | `"pulmonary embolism" guidelines ESC 2019 diagnosis management` | 1545 | [[referencias#REF-130]] |
| 2026-11-26 | Europe PMC /search | `TITLE:"2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism"` | 4 | (sin resumen; no citada) |
| 2026-11-26 | Europe PMC /search + fullTextXML | `rivaroxaban bioprosthetic mitral valve atrial fibrillation RIVER trial` | 88 | [[referencias#REF-131]] / [[referencias#REF-132]] |
| 2026-11-26 | Europe PMC /search | `TITLE:"Edoxaban versus Vitamin K Antagonist for Atrial Fibrillation after TAVR"` | 1 | [[referencias#REF-133]] |
| 2026-11-26 | Europe PMC /search | `direct oral anticoagulants bioprosthetic valves meta-analysis` | 341 | (metaanálisis de FA; no añaden) |
| 2026-11-26 | Europe PMC /search | `mitotane (apixaban OR rivaroxaban OR "direct oral anticoagulant") interaction` | 39 | [[referencias#REF-134]] |
| 2026-11-26 | Europe PMC /search | `TITLE:ketoconazole AND TITLE:(apixaban OR rivaroxaban OR edoxaban)` | 2 | [[referencias#REF-135]] / [[referencias#REF-136]] |
| 2026-11-26 | Europe PMC /search | `TITLE:mitotane AND TITLE:(CYP3A4 OR interaction*)` | 6 | [[referencias#REF-137]] |
| 2026-11-26 | Europe PMC /search + fullTextXML | `adrenal insufficiency after unilateral adrenalectomy cortisol-producing adenoma glucocorticoid replacement recovery duration` | 109 | [[referencias#REF-138]] |
| 2026-11-26 | Europe PMC /search | `EXT_ID:26222757` y `EXT_ID:22466348` | 1 / 1 | [[referencias#REF-139]] / [[referencias#REF-144]] |
| 2026-11-26 | Europe PMC /search | `TITLE:metyrapone AND PROMPT Cushing` | 11 | [[referencias#REF-140]] / [[referencias#REF-142]] |
| 2026-11-26 | Europe PMC /search | `TITLE:"osilodrostat" AND (LINC-3 OR "phase III") Cushing` | 28 | [[referencias#REF-103]] / [[referencias#REF-141]] |
| 2026-11-26 | Europe PMC /search | `TITLE:levoketoconazole Cushing SONICS` | 12 | [[referencias#REF-143]] |
| 2026-11-26 | Europe PMC /search | `TITLE:adrenalectomy AND (TITLE:elderly OR TITLE:octogenarian* OR TITLE:"older" OR TITLE:age OR TITLE:aged)` | 29 | [[referencias#REF-145]] / [[referencias#REF-146]] / [[referencias#REF-147]] |
| 2026-11-26 | Europe PMC /search | `adrenalectomy frailty outcomes` | 202 | [[referencias#REF-148]] |
| 2026-11-26 | NCBI efetch | `id=20510798` (fragilidad y cirugía) | 1 | [[referencias#REF-149]] |
| 2026-11-26 | Europe PMC /search | `TITLE:"Adrenal function after adrenalectomy for subclinical hypercortisolism"` | 1 | [[referencias#REF-150]] |
| 2026-11-26 | Europe PMC /search | `TITLE:"adrenal insufficiency" AND TITLE:adrenalectomy AND (cortisol OR Cushing)` | 21 | [[referencias#REF-151]] |
| 2026-11-26 | Europe PMC /search | `adrenalectomy (octogenarians OR "elderly patients" OR "older adults") outcomes complications laparoscopic` | 243 | [[referencias#REF-152]] |
| 2026-11-26 | Europe PMC /search | `TITLE:myopathy AND TITLE:Cushing AND (recovery OR remission)` | 2 | [[referencias#REF-153]] |
| 2026-11-26 | Europe PMC /search | `TITLE:"Limited prognostic value of the 2004 International Union Against Cancer staging classification for adrenocortical carcinoma"` | 2 | [[referencias#REF-154]] |
| 2026-11-26 | Europe PMC /search + fullTextXML | `ADIUVO mitotane adjuvant adrenocortical carcinoma randomized` | 58 | [[referencias#REF-155]] / [[referencias#REF-156]] |
| 2026-11-26 | Europe PMC /search | `adrenocortical carcinoma elderly patients age survival outcomes` | 742 | [[referencias#REF-157]] |
| 2026-11-26 | Europe PMC /search | `TITLE:"Glucocorticoid use, other associated factors, and the risk of tuberculosis"` | 1 | [[referencias#REF-158]] |
| 2026-11-26 | Europe PMC /search | `Cushing syndrome spironolactone OR eplerenone hypokalemia mineralocorticoid receptor antagonist treatment` | 201 | (sin hits útiles; se usa [[referencias#REF-138]]) |
| 2026-11-26 | Europe PMC /search | `TITLE:"Older Adults: Standards of Care in Diabetes"` | 4 | (texto no disponible; no citada) |
| 2026-11-30 | Europe PMC /search | `(Delphi OR consensus) AND thromboprophylaxis AND "Cushing" AND PUB_YEAR:[2024 TO 2026]` | 20 | [[referencias#REF-177]] |
| 2026-11-30 | Europe PMC /search + fullTextXML | `Cushing venous thromboembolism remission persistent hypercoagulability after surgery`; texto completo `PMC13659295` | 63 | [[referencias#REF-075]] / [[referencias#REF-179]] / [[referencias#REF-180]] / [[referencias#REF-181]] |
| 2026-11-30 | Europe PMC fullTextXML | `PMC5414011` (texto completo de REF-067) | — | [[referencias#REF-067]] |
| 2026-11-30 | NCBI esearch + efetch | `Pneumocystis[ti] AND (Cushing*[tiab] OR hypercortisolism[tiab])` | 18 | [[referencias#REF-193]] |
| 2026-11-30 | NCBI esearch + efetch | `(infection*[ti] OR infectious[ti] OR opportunistic[ti]) AND (Cushing*[ti] OR hypercortisolism[ti])` | 57 | [[referencias#REF-194]] / [[referencias#REF-195]] |
| 2026-11-30 | Europe PMC fullTextXML | `PMC13167195` (REF-138: vacunas e IECA) | — | [[referencias#REF-138]] |
| 2026-11-30 | NCBI esearch + efetch | `("interferon-gamma release assay"[tiab] OR QuantiFERON[tiab]) AND indeterminate[ti] AND (lymphopenia[tiab] OR corticosteroid*[tiab] OR glucocorticoid*[tiab])` | 23 | [[referencias#REF-196]] / [[referencias#REF-197]] |
| 2026-11-30 | NCBI esearch + efetch | `hypokalemia[ti] AND Cushing*[ti]` | 28 | [[referencias#REF-198]] ([[referencias#REF-004]] ya registrada) |
| 2026-11-30 | NCBI esearch + efetch | `Cushing[ti] AND (cognitive[ti] OR cognition[ti] OR memory[ti]) AND (age[ti] OR aging[ti] OR elderly[ti] OR older[ti])` | 4 | [[referencias#REF-184]] / [[referencias#REF-188]] (ver [[10-demencia-rapidamente-progresiva]]) |

**Referencias reutilizadas del registro:** [[referencias#REF-004]] / [[referencias#REF-007]] / [[referencias#REF-008]] / [[referencias#REF-011]] / [[referencias#REF-012]] / [[referencias#REF-020]] / [[referencias#REF-021]] / [[referencias#REF-022]] / [[referencias#REF-028]] / [[referencias#REF-039]] / [[referencias#REF-063]] / [[referencias#REF-064]] / [[referencias#REF-065]] / [[referencias#REF-066]] / [[referencias#REF-067]] / [[referencias#REF-073]] / [[referencias#REF-075]] / [[referencias#REF-076]] / [[referencias#REF-077]] / [[referencias#REF-085]] / [[referencias#REF-086]] / [[referencias#REF-088]] / [[referencias#REF-089]] / [[referencias#REF-092]] / [[referencias#REF-103]].

## Ronda 4 (2026-11-30) — con el Cushing confirmado por el clínico

**Qué ha cambiado en este documento:**

1. **Título y enfoque:** de «condicionado a los resultados» a «con el Cushing confirmado» `[clínico]`. La sección 1 recoge lo que se haría **ya**; la 2, lo que falta saber (grado y sustrato); las ramas adenoma (3) y carcinoma (4) se mantienen; el MACS pasa a una rama de reserva (5) y se retira la rama «la DST suprime», que ya no aplica.
2. **Anticoagulación:** la duración pasa a ser «hasta curar el Cushing y al menos 3 meses después», con el consenso Delphi de 2025 `[ref: REF-177]` y los datos de persistencia de la hipercoagulabilidad `[ref: REF-075, REF-179, REF-180]`.
3. **Profilaxis de *Pneumocystis*:** de «si el Cushing es franco» a «antes de la primera dosis de metirapona o de la cirugía», por la serie francesa `[ref: REF-193]`, el texto completo de van Halem `[ref: REF-067]` y la hipopotasemia como marcador de gravedad `[ref: REF-004, REF-198, REF-103]`. Sube de la sección 1.4 a la 1.2.
4. **Vacunas e IGRA:** se añade la vacuna de SARS-CoV-2 `[ref: REF-138]`, el zóster recombinante y los factores que vuelven indeterminado el IGRA `[ref: REF-196, REF-197]`.
5. **Nuevos pasos obligatorios:** excluir por escrito los corticoides exógenos `[ref: REF-012]` y medir la situación cognitiva y funcional basal.
6. **Cognición:** la tabla de la sección 6 incorpora la edad como modificador de la recuperación `[ref: REF-184]` y la reversibilidad parcial del hipocampo `[ref: REF-188]`.

**Revisión cifra a cifra (cada cifra con su frase textual en el registro o en el borrador M):**

| Cifra en el texto anterior | Problema | Corrección |
|---|---|---|
| «la guía AHA/ACC **2026**» `[ref: REF-130]` | El año no figura en la frase registrada («The AHA/ACC guideline recommends…») | Se retira el año |
| «la recuperación del eje tarda **una media de** 11,2 meses» `[ref: REF-150]` | La frase dice «The time to achieve eucortisolism [...] (6.5 vs 11.2 mo)», sin precisar si es media o mediana | «tarda 11,2 meses (frente a 6,5 en el subclínico)» |
| «metirapona u osilodrostat, que **también funcionan en el ACC**» `[ref: REF-103, REF-141]` | REF-103 da datos de osilodrostat en el ACC (53,9 %); ninguna de las dos habla de la metirapona en el ACC | El osilodrostat, con su cifra; la metirapona queda como `[razonamiento clínico — no verificado]` |
| «iDPP-4, arGLP-1 e insulina especialmente útiles **solo** en la hiperglucemia por pasireotida» `[ref: REF-138]` | «solo» no está en la fuente | Se retira «solo» |
| «PROMPT: normaliza el CLU en 46,9 %» `[ref: REF-140]` | La frase registrada dice «The primary endpoint was met in 46.9%»; que la variable principal sea la normalización del CLU no consta en la frase | Verificado en el resumen (ronda 4): «Pre-defined endpoints included normalization of mUFC at weeks 12 (primary)». Se deja «alcanza la variable principal (normalización del CLU)» y se añade la frase al registro (abajo) |
| «La IECA/ARA-II como primera línea» `[ref: REF-138]` | Estaba en el registro, pero no citada textualmente | Se añade la frase textual |
| «Indicado como puente o como tratamiento definitivo» `[ref: REF-138, REF-139]` | La frase de apoyo no estaba copiada | Se añaden dos frases del resumen de REF-138 |
| Complicaciones infecciosas y cardiovasculares en ≥70 años `[ref: REF-146]` | Correcta | Se añaden las cifras (33,8 % y 27,0 %) que ya estaban en la frase |

**Frases nuevas de referencias ya registradas, verificadas en esta ronda (para añadir a su «Hallazgo citado» al fusionar):**
- [[referencias#REF-075]] (texto completo PMC13659295): «The Delphi consensus 2025 recommends a minimum of 3 months of anticoagulation, with extension to 6 months or longer if laboratory markers of hypercoagulability (e.g., FVIII, vWF, PAI-1) remain elevated or if remission has not been achieved» · «After biochemical remission and normalization of coagulation parameters, most patients can discontinue anticoagulation after 3–6 months, provided there is no recurrence of hypercortisolism or other risk factors» · «Data in pediatric, elderly, and ectopic ACTH subgroups are extremely limited».
- [[referencias#REF-067]] (texto completo PMC5414011): «we recommend PCP chemoprophylaxis for all patients diagnosed with Cushing's syndrome, especially those with high 24-h UFCs» · «a patient with Cushing's syndrome should preferably start PCP chemoprophylaxis before initiation of cortisol-lowering therapy» · «The duration of prophylaxis should be extended to the time that the effects of hypercortisolism on the immune system have waned» · «the number of patients needed to be treated with chemoprophylaxis to prevent 1 PCP case is probably <50» · «4 of 53 patients (7.5%) had a 24-h UFC above 10000 nmol (>67 times upper limit of normal [ULN]), all of whom developed PCP».
- [[referencias#REF-140]] (resumen, NCBI efetch 40966724): «Pre-defined endpoints included normalization of mUFC at weeks 12 (primary), 24, and 36».
- [[referencias#REF-138]] (resumen y texto completo PMC13167195): «including those who are not candidates for curative surgery» · «It may also be used in the presurgical period when hypercortisolism is severe» · «Therefore, vaccination against SARS-CoV-2 should also be considered for patients with CS».
