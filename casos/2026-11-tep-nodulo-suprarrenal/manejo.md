# Manejo — «¿y qué harías?» (condicionado a los resultados)

> Documento de apoyo para la defensa (no es una línea de investigación). Responde a la pregunta que sigue a la prueba diagnóstica: **qué haríamos con este paciente**. El diagnóstico **no está confirmado**: el plan se ramifica según lo que den la supresión con 1 mg de dexametasona, la ACTH repetida y la TC suprarrenal sin contraste ([prueba diagnóstica](prueba-diagnostica.md), [diagnóstico final](diagnostico-final.md)). Etiquetas de origen: `[caso]`, `[ref: REF-NN]`, `[razonamiento clínico — no verificado]`.
>
> **Fecha:** 2026-11-26 (ronda 2).

## Diagrama de decisión

```mermaid
flowchart TD
    A["Varón 87 años, dependiente total<br/>TEP bilateral con sobrecarga VD + TVP<br/>hipoK, DM, bioprótesis/TAVI"] --> B["Medidas inmediatas, sea cual sea el resultado"]
    B --> B1["Anticoagulación terapéutica<br/>HBPM al inicio, luego apixabán<br/>suspender AAS"]
    B --> B2["Potasio: KCl + espironolactona<br/>vigilar K con enalapril"]
    B --> B3["Glucemia: objetivos laxos<br/>evitar hipoglucemias"]
    B --> B4["IGRA, vacunas<br/>valorar profilaxis de Pneumocystis"]
    B --> C["DST 1 mg + ACTH con unidades + TC sin contraste"]
    C -->|"cortisol post-DST hasta 1,8 µg/dL"| N["Sin autonomía de cortisol<br/>reabrir diferencial de la hipoK"]
    C -->|"1,9 a 5 µg/dL, HU hasta 10"| M["MACS sobre adenoma"]
    C -->|"más de 5 µg/dL, ACTH suprimida, HU hasta 10"| S["Cushing suprarrenal por adenoma"]
    C -->|"HU más de 10, heterogéneo o precursores altos"| K["Sospecha de carcinoma adrenocortical"]
    M --> M1["ESE 2023: decisión individual<br/>lo habitual aquí: vigilar y tratar comorbilidades"]
    S --> D["Decisión compartida con la familia<br/>valoración geriátrica y de fragilidad"]
    D -->|"objetivo curativo aceptado y riesgo asumible"| S1["Metirapona como puente<br/>adrenalectomía laparoscópica en centro experto"]
    D -->|"fragilidad extrema o rechazo de cirugía"| S2["Tratamiento médico crónico<br/>metirapona u osilodrostat"]
    S1 --> S3["Hidrocortisona tras la cirugía<br/>HBPM perioperatoria y anticoagulación prolongada"]
    K --> K1["Comité multidisciplinar<br/>sin biopsia"]
    K1 -->|"localizado y paciente apto"| K2["Resección en bloque por cirujano experto"]
    K1 -->|"avanzado o no apto"| K3["Control hormonal y cuidados paliativos<br/>mitotano solo si encaja con los objetivos"]
```

_El diagrama resume el texto; cada rama se justifica abajo con sus citas. El corte de 1,8 µg/dL de la DST es el de la guía ESE 2023 `[ref: REF-020]` y el de 5 µg/dL, el del consenso de 2021 `[ref: REF-089]`; los de HU, los de la ESE 2023 `[ref: REF-020]`._

## 0. Datos del caso que condicionan el manejo

| Dato `[caso]` | Por qué importa en el manejo |
|---|---|
| 87 años, **dependiente total (DABVD)**, no deambula, institucionalizado | Riesgo quirúrgico, fragilidad y objetivos de cuidado |
| **TEP bilateral** con VD/VI 1,18, troponina I 1348, NT-proBNP 3752, lactato 4,2; **TVP femoral derecha** | Anticoagulación inmediata; el TEP es reciente (mayo 2026) y condiciona cualquier cirugía |
| «Prótesis aórtica biológica desde 2022» frente a «TAVI» en el angio-TC | En ambos casos es una **válvula biológica de más de 3 meses**: no cambia la elección de anticoagulante (ver 1.1) |
| **K 3,2**, alcalosis, renina y aldosterona bajas; toma **enalapril** | Corrección de K; riesgo de hiperpotasemia si se suma un antagonista mineralocorticoide |
| DM de novo, **HbA1c 7,3 %** | Control glucémico; mejorará si baja el cortisol |
| **Linfopenia 0,7**, tos seca, ITU previa, **granulomas hepáticos calcificados** | Profilaxis de infecciones, IGRA |
| Toma **AAS 100 mg** | Riesgo de sangrado sumado al anticoagulante |
| Creatinina 0,7, FG 85, plaquetas 184, ALT 60 | Permiten un AOD a dosis plena; la ALT alta pesa en contra del cetoconazol |
| 25-OH-vitamina D 16,4 | Hueso (fracturas por caídas + cortisol) |
| Deterioro cognitivo, clonazepam en retirada, quetiapina de rescate | Capacidad de decisión, delirium perioperatorio |

## 1. Medidas inmediatas (antes de conocer los resultados)

### 1.1 Anticoagulación

**Fase aguda.** Con disfunción de VD en la TC y troponina elevada, pero estable `[caso]`, es un TEP de **riesgo intermedio-alto**, que exige disfunción de VD y troponina elevada `[ref: REF-130]` (no se ha podido abrir el texto de la guía ESC 2019; la definición se toma de la revisión que la resume). En esa situación lo razonable es empezar con **HBPM a dosis terapéutica** (u otra heparina parenteral) durante los primeros días, con monitorización por si se descompensa `[razonamiento clínico — no verificado]`. Las terapias de reperfusión por catéter en riesgo intermedio-alto reducen la descompensación precoz en pacientes seleccionados, sin beneficio demostrado en supervivencia `[ref: REF-130]`, y no se plantean de entrada en este paciente `[razonamiento clínico — no verificado]`.

**Elección del anticoagulante oral: apixabán.** Argumentos:

1. **La válvula no lo impide.** Tanto si es una bioprótesis quirúrgica (2022) como si es una TAVI, es una válvula **biológica implantada hace más de 3 meses** `[caso]`. Las guías solo excluyen los AOD en las **prótesis mecánicas** (*"DOACs and/or DAPT are not recommended to prevent thrombosis in patients with an MHV"*) y, en bioprótesis de más de 3 meses, consideran el AOD una alternativa eficaz al AVK (*"a DOAC is an effective alternative to VKA anticoagulation"*) `[ref: REF-131]`. Los ensayos que lo sostienen son de **fibrilación auricular**: RIVER con bioprótesis mitral (rivaroxabán no inferior a warfarina) `[ref: REF-132]` y ENVISAGE-TAVI AF tras TAVI (edoxabán no inferior, pero **más sangrado mayor, sobre todo digestivo**) `[ref: REF-133]`. Extrapolarlos a una indicación por TEV es razonable, pero no hay ensayo específico de TEV con bioprótesis `[razonamiento clínico — no verificado]`.
2. **La discrepancia bioprótesis/TAVI sí importa en otro punto:** si fuera una TAVI, el ETT que describe la válvula aórtica como «morfológicamente normal» `[caso]` debería revisarse para descartar trombosis valvular subclínica o disfunción, porque cambiaría la intensidad y la duración de la anticoagulación `[razonamiento clínico — no verificado]`. Conviene aclarar el tipo de válvula con Cardiología antes de la defensa.
3. **Por qué apixabán y no otro AOD.** Apixabán y rivaroxabán se pueden empezar sin heparina previa, mientras que dabigatrán y edoxabán exigen al menos 5 días de anticoagulación parenteral `[ref: REF-130]`. En el ensayo COBRRA, el sangrado clínicamente relevante a 3 meses fue menor con apixabán que con rivaroxabán (3,3 % frente a 7,1 %), según la revisión `[ref: REF-130]`. En un paciente de 87 años, con caídas, el perfil de sangrado manda `[razonamiento clínico — no verificado]`. La pauta habitual de TEP (10 mg/12 h 7 días y luego 5 mg/12 h) no se reduce por la edad con FG 85 y 80 kg `[razonamiento clínico — no verificado]`.
4. **Suspender el AAS.** El paciente toma AAS 100 mg sin una indicación clara que lo justifique junto al anticoagulante (no constan cardiopatía isquémica ni stent) `[caso]`. Sumar antiagregante y anticoagulante añade riesgo de sangrado `[ref: REF-134]`.
5. **Las caídas no contraindican la anticoagulación.** En ancianos, las caídas raramente justifican por sí solas no anticoagular `[ref: REF-130]`.

**Interacciones con el tratamiento del hipercortisolismo** (relevante si se llega a tratamiento médico):

| Fármaco para el cortisol | Interacción con el AOD | Consecuencia práctica |
|---|---|---|
| **Cetoconazol** | Inhibidor potente dual de CYP3A4 y P-gp: duplica la exposición a apixabán `[ref: REF-135]` y aumenta un 87 % la de edoxabán `[ref: REF-136]`. La AHA aconseja evitar inhibidores potentes duales con apixabán y rivaroxabán `[ref: REF-134]` | **Evitar** con AOD |
| **Levocetoconazol** | Inhibe CYP3A4 `[ref: REF-138]` | Evitar o vigilar estrechamente `[razonamiento clínico — no verificado]` |
| **Mifepristona** | Inhibe CYP3A4 y CYP2C8/9; la revisión pide reducir la dosis de warfarina `[ref: REF-138]` | Evitar con AOD o AVK `[razonamiento clínico — no verificado]` |
| **Osilodrostat** | Sustrato de CYP3A4 (le afectan inductores e inhibidores) `[ref: REF-138]` | Interacción con AOD no documentada en lo recuperado `[razonamiento clínico — no verificado]` |
| **Metirapona** | *"Drug-drug interactions are rare"* `[ref: REF-138]` | **La más cómoda** con apixabán |
| **Mitotano** (si ACC) | Inductor de CYP3A4 `[ref: REF-137]`; la AHA pide evitar inductores potentes con cualquier AOD `[ref: REF-134]` | Pasar a **HBPM** si se usa mitotano `[razonamiento clínico — no verificado]` |

**Duración.** Mínimo **3 meses** en todo TEP; después se decide entre riesgo de recidiva, riesgo de sangrado y preferencias. Los factores de riesgo **persistentes** favorecen el tratamiento prolongado, y la guía AHA/ACC 2026 recomienda continuar (con dosis reducida de apixabán o rivaroxabán como opción) salvo que el TEP fuera un primer episodio fuertemente provocado por un factor transitorio `[ref: REF-130]`. Aquí el factor de riesgo, si se confirma, es un **hipercortisolismo activo**, que es protrombótico `[ref: REF-073]` y cuyo riesgo persiste **3–6 meses tras la remisión** `[ref: REF-075]`. A eso se suman inmovilidad total y hospitalización reciente `[caso]`. Propuesta: **anticoagulación indefinida mientras persista el hipercortisolismo y la inmovilidad**, con dosis reducida de apixabán (2,5 mg/12 h) a partir del sexto mes si se mantiene `[ref: REF-130]` `[razonamiento clínico — no verificado]`. Reevaluar si se cura el Cushing y el paciente recupera movilidad.

### 1.2 Potasio y tensión arterial

- **Reponer K** (cloruro potásico) y añadir un **antagonista mineralocorticoide**. Si la hipopotasemia es por cortisol que satura la 11β-HSD2 y actúa sobre el receptor mineralocorticoide ([[04-exceso-mineralocorticoide-no-aldosteronico]]), bloquear el receptor es el tratamiento lógico. La revisión de tratamiento del Cushing recoge que la espironolactona *"may be especially useful for patients with CS when there are associated hypokalemia"* y que la hipopotasemia *"can be anticipated and prevented through close monitoring and judicious use of potassium supplements and spironolactone"* `[ref: REF-138]`.
- **¿Espironolactona o eplerenona?** La eplerenona es más selectiva y da menos ginecomastia, pero es menos potente y se metaboliza por CYP3A4 `[razonamiento clínico — no verificado]`. En un varón de 87 años encamado, la ginecomastia pesa poco; se empezaría con **espironolactona 25 mg** y se pasaría a eplerenona si hay efectos antiandrogénicos `[razonamiento clínico — no verificado]`.
- **Ojo con el enalapril** `[caso]`: IECA + antagonista mineralocorticoide (y, si se añade, cotrimoxazol) suben el riesgo de hiperpotasemia. Control de K y creatinina a los 3–7 días y tras cada cambio `[razonamiento clínico — no verificado]`. En la hipertensión del Cushing, la revisión sitúa IECA/ARA-II como primera línea y la espironolactona como complemento `[ref: REF-138]`, así que el enalapril se mantiene.
- **Varios fármacos anticortisol agravan la hipoK:** osilodrostat (18 % en una cohorte de vida real de Cushing no hipofisario) `[ref: REF-141]`, metirapona (7–14 %) por acumulación de precursores `[ref: REF-138]` y mifepristona `[ref: REF-144]`. El antagonista mineralocorticoide sirve también para eso.

### 1.3 Control glucémico

- HbA1c 7,3 % y glucosa 91 en este ingreso `[caso]`. En un paciente de 87 años, dependiente y con deterioro cognitivo, el objetivo es **evitar hipoglucemias y síntomas**, no una HbA1c baja (por ejemplo, HbA1c por debajo de 8–8,5 %) `[razonamiento clínico — no verificado]` (no se pudo abrir el texto de la ADA para personas mayores).
- La revisión de tratamiento del Cushing insiste en que la terapia sea *"patient-centered and not glycemia-centered"* `[ref: REF-138]`; los iDPP-4, los arGLP-1 y la insulina los señala como especialmente útiles solo en la hiperglucemia por pasireotida `[ref: REF-138]`. Aquí se preferiría un **iDPP-4** (sin hipoglucemias, sin pérdida de peso en un anciano frágil) y, si hace falta, insulina basal `[razonamiento clínico — no verificado]`.
- Si se trata el hipercortisolismo, la glucemia mejora y hay que **desescalar**. Con mifepristona, por ejemplo, la HbA1c bajó de 7,43 % a 6,29 % en SEISMIC `[ref: REF-144]`.

### 1.4 Infecciones (sobre todo si se confirma el Cushing)

- **Riesgo de partida:** el Cushing multiplica el riesgo de infecciones (HR 4,9) `[ref: REF-066]`, sobre todo ITU, micosis y gripe `[ref: REF-065]`. El paciente ya tiene linfopenia, una ITU previa y tos `[caso]`.
- **Profilaxis de *Pneumocystis*.** La revisión recomienda considerarla con cotrimoxazol (800/160 mg 3 veces por semana o 400/80 mg al día) en el **Cushing grave** `[ref: REF-138]`. La neumonía por *Pneumocystis* se asocia a cortisol muy alto y suele aparecer **al bajar el cortisol** (reconstitución inmune), con alta mortalidad `[ref: REF-067, REF-064]`. Propuesta: empezar cotrimoxazol **si el hipercortisolismo resulta franco**, y en todo caso **antes de iniciar fármacos anticortisol o la cirugía** `[razonamiento clínico — no verificado]`. Con enalapril y espironolactona, vigilar el K `[razonamiento clínico — no verificado]`.
- **Vacunas:** neumococo y gripe están recomendadas en el Cushing `[ref: REF-138]`. Añadir COVID-19 y herpes zóster recombinante según el calendario del adulto mayor `[razonamiento clínico — no verificado]`.
- **IGRA por los granulomas hepáticos calcificados.** En una serie ibérica la tuberculosis fue la primera causa de granuloma hepático `[ref: REF-063]`. Los glucocorticoides y la diabetes son factores de riesgo independientes de tuberculosis `[ref: REF-158]`. Se pediría un **IGRA** (y radiografía) antes de tratar, para decidir una profilaxis ([[11-infeccion-granulomatosa-inmunosupresion]]). Con linfopenia y cortisol alto, un IGRA negativo o indeterminado tranquiliza menos `[razonamiento clínico — no verificado]`. Si sale positivo, la rifampicina **no** sirve (induce CYP3A4 y anula el AOD `[ref: REF-134]`); se usaría isoniazida sola `[razonamiento clínico — no verificado]`.

### 1.5 Otras medidas

- **Hueso:** vitamina D 16,4 `[caso]`; la revisión recomienda calcio y vitamina D en todo Cushing `[ref: REF-138]`.
- **Fármacos que empeoran la cognición:** completar la retirada del clonazepam y usar la quetiapina lo menos posible `[caso]`. El efecto del benzodiacepínico crónico sobre la demencia no es concluyente `[ref: REF-088]`, pero en el corto plazo empeora la confusión y las caídas `[razonamiento clínico — no verificado]`.
- **Rehabilitación y movilización precoz** en cuanto lo permita el TEP `[razonamiento clínico — no verificado]`.

## 2. Si se confirma un Cushing suprarrenal por adenoma

**Criterios:** cortisol tras DST por encima de 5 µg/dL (138 nmol/L) en situación estable, ACTH suprimida con unidades, y nódulo homogéneo con HU ≤10 en la TC sin contraste `[ref: REF-020, REF-089]` ([[01-cushing-acth-independiente]], [[03-adenoma-productor-cortisol]]).

### 2.1 ¿Operar? Adrenalectomía laparoscópica

**A favor:**

- Es el tratamiento de elección del Cushing `[ref: REF-139]` y el único curativo. En el adenoma unilateral benigno la adrenalectomía cura el 100 % de los casos `[ref: REF-138]`.
- **Tratar el Cushing reduce la mortalidad y las comorbilidades** `[ref: REF-139]`.
- La edad, por sí sola, no excluye la cirugía. En una serie emparejada de ≥70 años, las complicaciones graves fueron del 9,1 % frente al 6,5 % en jóvenes (sin diferencia significativa), y los autores concluyen que *"older age itself should not be a reason to refrain from adrenalectomy"* `[ref: REF-146]`. En un centro experto, la laparoscopia tras los 75 años fue segura en pacientes **seleccionados** `[ref: REF-147]`.

**En contra (lo que pesa en este paciente):**

- En NSQIP, los **mayores de 80 años** tuvieron el doble de morbilidad y **9 veces más alta no domiciliaria** que los menores de 60 `[ref: REF-145]`.
- El **hipercortisolismo** por sí mismo duplica las complicaciones tras la adrenalectomía (OR 2,4) `[ref: REF-148]`.
- La **fragilidad** predice complicaciones, estancia e institucionalización mejor que la edad `[ref: REF-149]`. Este paciente es dependiente total `[caso]`, muy lejos de los «pacientes seleccionados» de las series.
- El **TEP reciente** obliga a interrumpir la anticoagulación en el periodo de máximo riesgo trombótico. Lo prudente es **no operar antes de 3 meses tras el TEP** salvo necesidad `[razonamiento clínico — no verificado]`.
- Las complicaciones más frecuentes en ≥70 años son infecciosas y cardiovasculares `[ref: REF-146]`, justo los dominios más frágiles aquí.

**Postura que defendería:** la adrenalectomía **no se descarta por la edad**, sino por la **función**. La revisión sobre Cushing en el anciano lo resume: el tratamiento se decide por la etiología y el estado funcional, no por la edad cronológica; a los frágiles les pueden convenir estrategias escalonadas o menos invasivas `[ref: REF-012]`. Haría **valoración geriátrica integral y de fragilidad**, controlaría el cortisol con fármacos (2.2) durante 2–3 meses y **reevaluaría**. Si el paciente mejora (fuerza, cognición, se sienta o camina) y la familia comparte el objetivo, la cirugía en centro experto es razonable. Si no mejora, el tratamiento médico crónico es la opción `[razonamiento clínico — no verificado]`.

### 2.2 Tratamiento médico

Indicado como **puente a la cirugía** o como **tratamiento definitivo** si no se opera `[ref: REF-138, REF-139]`. Se puede usar en **titulación** (ajustar la dosis para normalizar el cortisol) o en **bloqueo y sustitución** (dosis altas y glucocorticoide añadido) `[ref: REF-138]`.

| Fármaco | Eficacia | Efectos adversos relevantes aquí | Interacción con anticoagulantes | ¿Para este paciente? |
|---|---|---|---|---|
| **Metirapona** | PROMPT: normaliza el CLU en 46,9 % a 12 semanas y responde el 80,9 % `[ref: REF-140]`; en otra cohorte alcanzó el cortisol objetivo más que el cetoconazol (74 % frente a 39 %) `[ref: REF-142]` | Náuseas 38 %, astenia 26 %, insuficiencia suprarrenal en 6/50 `[ref: REF-140]`; hipoK 7–14 % por precursores `[ref: REF-138]` | Rara `[ref: REF-138]` | **Primera opción.** Rápida, la revisión la considera utilizable en ancianos `[ref: REF-138]` |
| **Osilodrostat** | En Cushing suprarrenal, control en 66,7 % a más de 4 semanas y 87,5 % a más de 12 `[ref: REF-103]` | Insuficiencia suprarrenal 28 %, hipoK 18 % `[ref: REF-141]`; QT largo en 4 % `[ref: REF-138]` | Sustrato de CYP3A4 `[ref: REF-138]` | **Alternativa** si falla o no se tolera la metirapona |
| **Cetoconazol** | Alcanzó el cortisol objetivo en 39 % `[ref: REF-142]` | Hepatotoxicidad, QT largo, insuficiencia suprarrenal `[ref: REF-138]`; transaminasas ≥3 veces el límite en 22 % `[ref: REF-142]` | **Duplica la exposición a apixabán** `[ref: REF-135]` | **No.** ALT ya alta `[caso]` e interacción con el AOD |
| **Levocetoconazol** | SONICS: normaliza el CLU en 61 %, 55 % y 41 % a 6, 9 y 12 meses `[ref: REF-143]` | QT largo en 5 % de SONICS `[ref: REF-138]` | Inhibe CYP3A4 `[ref: REF-138]` | Poco atractivo; poca experiencia en ancianos `[razonamiento clínico — no verificado]` |
| **Mifepristona** | SEISMIC: HbA1c de 7,43 % a 6,29 %; mejora clínica en 87 % `[ref: REF-144]` | **Hipopotasemia** (el cortisol sube y satura la 11β-HSD2) `[ref: REF-138, REF-144]`; no se puede vigilar con el cortisol `[razonamiento clínico — no verificado]` | Inhibe CYP3A4 y CYP2C8/9 `[ref: REF-138]` | **No.** Empeoraría la hipoK, que es el problema principal |
| **Mitotano** | Útil en el ACC, de acción lenta `[ref: REF-138]` | Confusión, somnolencia, pérdida de memoria `[ref: REF-138]` | Inductor de CYP3A4 `[ref: REF-137]` | Solo si ACC (ver 4) |

**Monitorización:** cortisol por espectrometría de masas o inmunoensayo específico con metirapona u osilodrostat, porque el 11-desoxicortisol interfiere `[ref: REF-138]`; vigilar K, TA y síntomas de insuficiencia suprarrenal `[razonamiento clínico — no verificado]`.

### 2.3 Si se opera: perioperatorio

- **Tromboprofilaxis.** El periodo tras la adrenalectomía es el de mayor riesgo, y el riesgo puede persistir 3–6 meses tras la remisión `[ref: REF-075]`. El consenso prefiere la **HBPM en el perioperatorio**, y deja los AOD para el manejo a largo plazo en pacientes seleccionados `[ref: REF-075]`. Plan: suspender apixabán unas 48 h antes, HBPM terapéutica en cuanto lo permita la hemostasia y volver a apixabán cuando tolere la vía oral `[razonamiento clínico — no verificado]`. En la cohorte multicéntrica, el TEV posoperatorio del Cushing ACTH-independiente fue bajo `[ref: REF-076]`, pero este paciente ya ha tenido un TEP `[caso]`.
- **Insuficiencia suprarrenal posoperatoria: es la norma.** La sufre el 99,7 % de los Cushing francos, y la recuperación del eje tarda una media de **11,2 meses** `[ref: REF-150]`. Hay que dar **hidrocortisona** desde la cirugía: dosis de estrés en el quirófano y en los primeros días, luego sustitución oral (unos 15–25 mg/día repartidos) y descenso lento según la clínica y el cortisol basal o el test de ACTH `[razonamiento clínico — no verificado]`. Educar a la residencia en **dosis de estrés** y en los signos de crisis suprarrenal `[razonamiento clínico — no verificado]`.
- **Síndrome de retirada y reconstitución inmune:** al bajar el cortisol pueden aparecer infecciones oportunistas (Pneumocystis) y fenómenos de rebote inflamatorio `[ref: REF-067, REF-064]`. Mantener la profilaxis en esta fase `[razonamiento clínico — no verificado]`.
- **Potasio tras la cirugía:** al desaparecer el exceso de cortisol, retirar la espironolactona y el KCl para evitar la hiperpotasemia, sobre todo con enalapril e insuficiencia suprarrenal `[razonamiento clínico — no verificado]`.

## 3. Si el resultado es MACS (cortisol post-DST de 1,9 a 5 µg/dL) sobre adenoma

- **Qué dice la guía ESE 2023:** a todos los pacientes con MACS se les deben buscar las comorbilidades atribuibles al cortisol (hipertensión, DM2) y tratarlas; la cirugía *"should be considered in an individualized approach"* en quien tenga comorbilidades relevantes, y la decisión depende de *"the likelihood of malignancy, the presence and degree of hormone excess, age, general health, and patient preference"* `[ref: REF-020]`.
- **Qué ganaría operando:** hay datos de mejoría de la fuerza de prensión tras la adrenalectomía en MACS, frente a deterioro con manejo conservador (cohorte pequeña) `[ref: REF-152]`, y mejoría de la memoria a 12 meses en operados `[ref: REF-086]`. También hay riesgo de **insuficiencia suprarrenal posoperatoria (54,5 %)**, menos frecuente con la edad, con la mitad recuperada a los 3,9 meses `[ref: REF-151]`.
- **Postura:** en un paciente de 87 años, dependiente, con TEP reciente, **vigilaría** y trataría las comorbilidades (K, DM, TA, hueso, anticoagulación) `[ref: REF-020]` `[razonamiento clínico — no verificado]`.
- **Pero un MACS no explica bien este cuadro.** La hipopotasemia con renina y aldosterona suprimidas encaja mal con un exceso de cortisol leve. Si la DST da un MACS, hay que **reabrir el diferencial del exceso mineralocorticoide** (DOC, 11-desoxicortisol, regaliz, corticoides ocultos) antes de atribuirle el cuadro ([[04-exceso-mineralocorticoide-no-aldosteronico]], [[08-hipopotasemia-farmacologica]]) `[razonamiento clínico — no verificado]`.
- **Si la DST suprime (≤1,8 µg/dL):** no hay autonomía de cortisol. Se mantiene el manejo de 1.1–1.5, se estudia el nódulo solo por imagen `[ref: REF-020]` y se reabre el diferencial de la hipopotasemia y del deterioro cognitivo ([[10-demencia-rapidamente-progresiva]]) `[razonamiento clínico — no verificado]`.

## 4. Si se sospecha un carcinoma adrenocortical

**Criterios de sospecha:** HU >10 o heterogéneo, crecimiento, precursores o andrógenos altos, metabolómica sugestiva `[ref: REF-020, REF-022]` ([[02-carcinoma-adrenocortical]]).

- **Comité multidisciplinar** en centro de referencia para todo ACC sospechado o probado `[ref: REF-021]`.
- **No biopsiar:** la biopsia previa al diagnóstico de ACC se asoció a más riesgo de progresión y muerte `[ref: REF-028]`, y la biopsia suprarrenal no está indicada de rutina `[ref: REF-092]`.
- **Cirugía:** solo por cirujanos con experiencia en cirugía suprarrenal y oncológica, buscando la **resección completa en bloque** `[ref: REF-021]`. En la práctica suele implicar cirugía abierta en lesiones sospechosas `[razonamiento clínico — no verificado]`, con un riesgo aún mayor en este paciente (2.1).
- **Mitotano adyuvante:** la guía lo sugiere solo con **alto riesgo de recidiva** (estadio ENSAT III, resección R1 o Ki67 >10 %) `[ref: REF-021]`. En el bajo riesgo, el reanálisis del ADIUVO no muestra un beneficio claro en supervivencia `[ref: REF-156]`. En enfermedad avanzada no resecable: mitotano solo o con etopósido, doxorrubicina y cisplatino según el pronóstico `[ref: REF-021]`. En este paciente, el mitotano tiene efectos neurológicos (confusión, pérdida de memoria) `[ref: REF-138]`, **aumenta la necesidad de glucocorticoides** `[ref: REF-137]` e **induce CYP3A4**, lo que obliga a pasar el anticoagulante a HBPM `[ref: REF-134, REF-137]` `[razonamiento clínico — no verificado]`.
- **Pronóstico por estadio ENSAT** (III: ganglios, infiltración o trombo venoso; IV: metástasis a distancia `[ref: REF-154]`): supervivencia a 5 años del **65–82 % en estadio I, 58–68 % en II, 35–45 % en III y 10–15 % en IV** `[ref: REF-155]`. La recidiva tras una resección con intención curativa es del 54–70 % `[ref: REF-155]`. La **edad avanzada** empeora la supervivencia de forma independiente, y la cirugía se asocia a una supervivencia mayor `[ref: REF-157]`. Un nódulo de 3,3 cm sin extensión sería un estadio I por tamaño (T1 ≤5 cm) `[razonamiento clínico — no verificado]`.
- **TEV y ACC:** la prevalencia de TEV en el ACC es alta (18,7 %), sobre todo en estadios III–IV `[ref: REF-077]`. Es un motivo más para la anticoagulación prolongada.
- **Postura:** si es un ACC localizado, el paciente tendría que recuperar función para ser candidato a cirugía en bloque. Si no la recupera, el objetivo sería **controlar el cortisol y los síntomas** (metirapona u osilodrostat, que también funcionan en el ACC `[ref: REF-103, REF-141]`) dentro de un plan de **cuidados paliativos** `[razonamiento clínico — no verificado]`.

## 5. Objetivos de cuidado y decisión compartida

**Punto de partida:** paciente de 87 años, **independiente hasta abril de 2026**, que en 4 meses pasa a dependencia total `[caso]`. Lo que se está decidiendo no es solo tratar un nódulo, sino si parte de ese deterioro es **reversible**. Eso cambia la conversación con la familia `[razonamiento clínico — no verificado]`.

**Cómo plantearlo:**

1. **Capacidad:** valorar si el paciente puede participar en la decisión (deterioro cognitivo, posible componente reversible) e identificar a su representante y sus voluntades previas `[razonamiento clínico — no verificado]`.
2. **Objetivos explícitos:** la revisión sobre Cushing en el anciano propone que *"Preservation of mobility, cognition, independence, and quality of life should be explicit treatment goals."* `[ref: REF-012]`.
3. **Decisión compartida** cuando hay más de una opción razonable (duración de la anticoagulación, cirugía frente a fármacos) `[ref: REF-130]`.
4. **Estrategia escalonada:** primero lo de bajo riesgo y alto rendimiento (anticoagular, K, glucemia, profilaxis, metirapona), y la cirugía solo si el paciente mejora `[ref: REF-012]` `[razonamiento clínico — no verificado]`.

**Qué mejoraría de verdad al corregir el cortisol, y con qué evidencia:**

| Dominio | Qué cabe esperar | Evidencia | Certeza en este paciente |
|---|---|---|---|
| **Cognición** | La pérdida de volumen cerebral es al menos parcialmente reversible `[ref: REF-007]`; la cognición mejora pero no se normaliza del todo `[ref: REF-008]`; en MACS operados mejoró la memoria `[ref: REF-086]` | Cohortes pequeñas, sobre todo en pacientes jóvenes | **Baja-moderada.** Si hay una demencia degenerativa de fondo, no se revertirá ([[10-demencia-rapidamente-progresiva]]) |
| **Fuerza / movilidad** | La remisión es el paso más importante para recuperar la función muscular, pero la recuperación *"depends on age, co-morbidities"* y suele quedar incompleta `[ref: REF-153]`; en MACS mejoró la prensión `[ref: REF-152]` | Revisión y cohortes pequeñas | **Baja.** Tras meses encamado, sin rehabilitación activa no habrá mejoría `[razonamiento clínico — no verificado]` |
| **Potasio / TA** | La hipoK depende del cortisol (o se controla con espironolactona) `[ref: REF-138]` | Fisiopatología y series | **Alta** |
| **Diabetes** | Mejora al bajar el cortisol `[ref: REF-144]` | Ensayo abierto | **Alta** |
| **TEV** | El riesgo baja con la remisión, pero tarda 3–6 meses `[ref: REF-075]` | Revisión y consenso | **Moderada**; el TEP ya ocurrido no cambia |
| **Infecciones** | El exceso de infecciones depende del cortisol `[ref: REF-065, REF-066]`; al bajarlo hay un pico de riesgo transitorio `[ref: REF-067]` | Cohortes | **Moderada** |
| **Supervivencia** | Tratar el Cushing reduce la mortalidad `[ref: REF-139]`; los ancianos se tratan de forma conservadora con más frecuencia `[ref: REF-011]` | Guía y registro | **Incierta** a los 87 años con TEP y dependencia `[razonamiento clínico — no verificado]` |

**Mensaje para la familia** `[razonamiento clínico — no verificado]`: «Es posible que parte del deterioro de estos meses se deba a un exceso de cortisol, que tiene tratamiento. Vamos a confirmarlo con pruebas sencillas y, mientras, tratar lo que ya sabemos que le hace daño (el trombo, el potasio, el azúcar). Si se confirma, empezaremos con pastillas para bajar el cortisol y veremos si mejora. Solo si mejora hablaremos de operar. Si no mejora, el objetivo será que esté cómodo y sin complicaciones».

## 6. Respuesta de defensa en una frase

> **«Anticoagularía ya con HBPM y luego apixabán, que la bioprótesis de más de 3 meses permite, sin AAS y de forma prolongada mientras persista el hipercortisolismo. Corregiría el potasio con espironolactona y la glucemia sin buscar objetivos estrictos. Pediría IGRA, vacunaría y daría cotrimoxazol si el Cushing es franco. Si se confirma un Cushing suprarrenal, empezaría por metirapona, que no interacciona con el AOD, y solo plantearía la adrenalectomía laparoscópica si el paciente recupera función y la familia comparte ese objetivo, con hidrocortisona y HBPM perioperatorias. Si es un MACS, vigilaría. Si parece un carcinoma, lo llevaría a un comité experto sin biopsiar.»**

## Lo que queda sin cita o abierto

- **Guía ESC 2019 de TEP:** no tiene resumen disponible en Europe PMC ni texto abierto. La estratificación de riesgo intermedio-alto y el uso de HBPM inicial van como `[razonamiento clínico — no verificado]`. La duración y el uso de dosis reducidas se apoyan en la revisión que recoge la guía AHA/ACC 2026 `[ref: REF-130]`.
- **AOD en TEV con bioprótesis o TAVI:** la evidencia es de fibrilación auricular `[ref: REF-131, REF-132, REF-133]`; la extrapolación a TEV es razonamiento propio.
- **Dosis de hidrocortisona posoperatoria, objetivos de HbA1c en el anciano, eplerenona frente a espironolactona y profilaxis de TB con isoniazida:** sin fuente recuperada (el texto de la ADA para personas mayores no estaba disponible).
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

**Referencias reutilizadas del registro (ronda 1):** [[referencias#REF-007]] / [[referencias#REF-008]] / [[referencias#REF-011]] / [[referencias#REF-012]] / [[referencias#REF-020]] / [[referencias#REF-021]] / [[referencias#REF-022]] / [[referencias#REF-028]] / [[referencias#REF-063]] / [[referencias#REF-064]] / [[referencias#REF-065]] / [[referencias#REF-066]] / [[referencias#REF-067]] / [[referencias#REF-073]] / [[referencias#REF-075]] / [[referencias#REF-076]] / [[referencias#REF-077]] / [[referencias#REF-086]] / [[referencias#REF-088]] / [[referencias#REF-089]] / [[referencias#REF-092]]. Para [[referencias#REF-012]], [[referencias#REF-020]], [[referencias#REF-021]] y [[referencias#REF-075]] se usan frases de su resumen distintas de las ya registradas, verificadas en esta sesión. Ya están añadidas a su «Hallazgo citado» (ronda 3), junto con las de REF-089, REF-103, REF-130, REF-138, REF-140 y REF-144 que usa este documento.
