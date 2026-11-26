# Diagnóstico final — síntesis (documento vivo)

> Se actualiza tras revisar las líneas de investigación. Refleja el **estado actual** de la síntesis, no una versión congelada. Toda afirmación lleva etiqueta de origen: `[caso]`, `[ref: REF-NN]`, `[razonamiento clínico — no verificado]`.
>
> **Estado: RONDA 1 (2026-11-26) — hipótesis de trabajo.** 11 líneas investigadas y 98 referencias. **Síndrome:** hipercortisolismo endógeno ACTH-independiente de origen suprarrenal. Confianza **media**: no hay todavía prueba de supresión y la pareja cortisol/ACTH no trae unidades. **Sustrato:** adenoma frente a carcinoma, **abierto**. **Prueba diagnóstica:** TC suprarrenal sin contraste + supresión con 1 mg de dexametasona ([prueba diagnóstica](prueba-diagnostica.md)).

## 1. Resumen del caso

Varón de 87 años, **independiente hasta abril de 2026**, que en unos 4 meses desarrolla alteraciones conductuales, debilidad y **dependencia total**. Por el camino se le etiqueta de «ansiedad», **diabetes de novo** y **«demencia rápidamente progresiva de probable causa frontotemporal»**, con **alcalosis hipopotasémica** repetida atribuida a fármacos. Ingresa tras una caída con TCE y presenta **TEP bilateral con sobrecarga derecha + TVP femoral**, **linfopenia** y un **nódulo suprarrenal derecho de 3,3 cm, nuevo respecto a 2016**. El estudio hormonal muestra **cortisol 25,6, ACTH 3,2, aldosterona 1 y renina 3,1**, con metanefrinas normales. El caso pide una **prueba diagnóstica** `[caso]`.

## 2. Diagnóstico a presentar

**Síndrome de Cushing ACTH-independiente por un tumor suprarrenal derecho productor de cortisol**, que explica en un solo mecanismo el cuadro de los últimos meses ([[01-cushing-acth-independiente]]):

```mermaid
flowchart LR
  T["<b>Nódulo suprarrenal derecho</b><br/>3,3 cm · nuevo desde 2016"]:::src --> CX["<b>Exceso de cortisol</b><br/>autónomo"]:::core
  CX --> H["Hipófisis frenada<br/>ACTH 3,2 · TSH 0,44"]
  CX --> R["Saturación de la 11β-HSD2<br/>el cortisol actúa como mineralocorticoide"]
  R --> K["Alcalosis hipopotasémica<br/>renina y aldosterona bajas · HTA"]
  CX --> M["Resistencia a la insulina<br/>DM de novo · HbA1c 7,3 %"]
  CX --> B["Cerebro<br/>conducta · deterioro rápido"]
  CX --> W["Músculo + hipoK<br/>debilidad · caídas"]
  CX --> C["Hipercoagulabilidad<br/>FVIII · vWF · PAI-1"]
  C --> P["TVP → TEP bilateral<br/>síncope + TCE"]:::evt
  CX --> I["Inmunosupresión<br/>linfopenia · ITU · tos"]
  classDef src fill:#EDE9FE,stroke:#7C3AED,color:#3B0764,stroke-width:2px
  classDef core fill:#7C3AED,stroke:#3B0764,color:#FFFFFF
  classDef evt fill:#FEE2E2,stroke:#B91C1C,color:#7F1D1D
```

_Cada flecha está respaldada en la línea correspondiente; abajo, las citas clave._

**Por qué es la mejor hipótesis (poder explicativo + parsimonia):**

1. **El eje mineralocorticoide es la pista.** Hipopotasemia con **renina y aldosterona suprimidas pese a un IECA** es un pseudohiperaldosteronismo `[ref: REF-39, REF-41]`. Con la ACTH baja, el candidato es el cortisol en exceso que satura la 11β-HSD2 y activa el receptor mineralocorticoide `[ref: REF-04, REF-05]` ([[04-exceso-mineralocorticoide-no-aldosteronico]]). El hiperaldosteronismo primario queda descartado por la aldosterona baja ([[07-hiperaldosteronismo-primario]]) y ningún fármaco de la lista da este patrón ([[08-hipopotasemia-farmacologica]]).
2. **ACTH suprimida con cortisol no bajo = origen suprarrenal** `[ref: REF-03]`. Esto aleja el Cushing ectópico, que cursa con ACTH alta ([[05-cushing-ectopico-acth]]).
3. **El anciano con Cushing no tiene fenotipo clásico.** Se presenta con debilidad, diabetes, caídas, trombosis y deterioro cognitivo, justo como aquí `[ref: REF-11, REF-12]`.
4. **La «demencia» puede ser parcialmente reversible.** El ritmo (4 meses) y la falta de atrofia frontotemporal casan mal con una DFT `[ref: REF-82, REF-83]`. El hipercortisolismo produce clínica neuropsiquiátrica y una pérdida de volumen cerebral que mejora en parte al corregirlo `[ref: REF-06, REF-07, REF-84]` ([[10-demencia-rapidamente-progresiva]]).
5. **El TEP encaja.** El Cushing endógeno es protrombótico `[ref: REF-73, REF-74]`. Se suma a la hospitalización reciente sin profilaxis tras el alta `[ref: REF-81]`, y el síncope es una forma frecuente de presentarse el TEP `[ref: REF-79]` ([[09-tromboembolismo-hipercoagulabilidad]]).
6. **La linfopenia y las infecciones** son marcadores conocidos del exceso de cortisol `[ref: REF-68, REF-65]` ([[11-infeccion-granulomatosa-inmunosupresion]]).

### El debate abierto: ¿adenoma o carcinoma?

| | [[03-adenoma-productor-cortisol]] | [[02-carcinoma-adrenocortical]] |
|---|---|---|
| **A favor** | 3,3 cm es el tamaño típico del Cushing suprarrenal por adenoma `[ref: REF-35]`; es lo más frecuente | Lesión **nueva** desde 2016 y cuadro que se instaura en **meses**; hipoK intensa (cortisol masivo o DOC) |
| **En contra** | Un incidentaloma benigno rara vez crece y casi nunca pasa a Cushing manifiesto `[ref: REF-34]` | Casi todos los ACC miden 4 cm o más `[ref: REF-22]`; los publicados con hipoK medían 11–15 cm `[ref: REF-26]` |
| **Qué lo separa** | HU ≤10 y homogéneo en TC sin contraste `[ref: REF-20]`; DHEA-S baja `[ref: REF-90]` | HU >10, heterogéneo; precursores altos (11-desoxicortisol, DOC) y metabolómica urinaria `[ref: REF-22]` |

> 🔴 **No biopsiar** si se sospecha un carcinoma adrenocortical: en una serie de ACC la biopsia previa se asoció a más riesgo de progresión `[ref: REF-28]`, y la biopsia suprarrenal no está indicada de rutina por su riesgo y bajo rendimiento `[ref: REF-92]`. La guía de ACC exige estudio hormonal completo antes de la cirugía `[ref: REF-21]`.

## 3. Diferencial por categorías etiológicas

Ver el [índice con el mapa del diferencial](lineas-investigacion/00-INDICE.md). En resumen:

- ⚗️ **Metabólica / endocrina:** **01 reforzada** (síndrome) · **04 reforzada** (mecanismo de la hipoK) · **07 descartada**.
- 🎗️ **Tumoral:** **03 y 02 en investigación** (sustrato del nódulo) · **05 y 06 debilitadas**.
- 🩸 **Vascular:** **09 reforzada**, como consecuencia del síndrome con un desencadenante hospitalario.
- 💊 **Farmacológica:** **08 debilitada**; falta preguntar por corticoides en cualquier vía y por regaliz.
- 🧠 **Neurológica:** **10**, la DFT queda debilitada como explicación principal.
- 🦠 **Infecciosa:** **11**, inmunosupresión reforzada como consecuencia; la infección granulomatosa del nódulo no se sostiene.
- 🛡️ **Autoinmune** y 🧬 **genética:** sin candidato plausible, justificado en el índice.

## 4. Prueba diagnóstica solicitada

Detalle y algoritmo en **[Prueba diagnóstica](prueba-diagnostica.md)**.

**Respuesta propuesta (opción A):** **TC suprarrenal dedicado sin contraste** (con lavado si sale indeterminado) **+ test de supresión nocturna con 1 mg de dexametasona** (con dexametasona sérica). Es lo que la guía ESE 2023 pide ante todo incidentaloma `[ref: REF-20]`, y la DST es la prueba inicial ante sospecha de origen suprarrenal `[ref: REF-89]`. Las dos responden a las dos preguntas del caso: **¿hay autonomía del cortisol?** y **¿la masa es benigna?**

- **Complementos (opción B):** ACTH repetida con unidades, DHEA-S `[ref: REF-90]`, precursores (11-desoxicortisol, DOC) y metabolómica esteroidea urinaria `[ref: REF-22]`.
- **Segundo escalón (opción C):** RM con desplazamiento químico o FDG-PET si la TC es indeterminada; comité multidisciplinar, sin biopsia `[ref: REF-21, REF-92]`.
- **Por qué no las otras pruebas de cribado aquí:** la incontinencia invalida el cortisol libre urinario de 24 h, y la demencia y el insomnio alteran el ritmo del cortisol salival nocturno `[caso]` `[razonamiento clínico — no verificado]`. La DST tiene más falsos positivos con la edad `[ref: REF-95]`.

**Además, antes de la defensa:**

- [ ] Confirmar **unidades y hora** de cortisol, ACTH, aldosterona y renina.
- [ ] Preguntar por **corticoides** (orales, inhalados, tópicos, infiltraciones) y por **regaliz o fitoterapia**.
- [ ] Revisar el ingreso de Neurología: ¿hubo RM, LCR o EEG?
- [ ] Conseguir el texto completo del caso clínico español sobre demencia rápidamente progresiva como presentación de Cushing, del que solo se recuperó el título (ver [[10-demencia-rapidamente-progresiva]]).

## 5. Defensa ante el clínico (objeciones previsibles y respuesta)

| Objeción | Respuesta |
|---|---|
| «Un cortisol de 25,6 en pleno TEP es estrés, no Cushing.» | Cierto que el estrés agudo da cortisol alto con ACTH baja `[ref: REF-14]`. Pero la **hipoK con renina suprimida y la DM de novo vienen de abril**, meses antes del TEP `[caso]`. Por eso se pide la DST en situación estable, no se diagnostica con este valor. |
| «La hipopotasemia era por fármacos.» | Ningún fármaco de la lista da hipoK con **renina y aldosterona bajas**; el enalapril haría lo contrario `[ref: REF-48]` ([[08-hipopotasemia-farmacologica]]). |
| «¿Y si es un hiperaldosteronismo con el nódulo?» | Aldosterona 1: lo contrario de un HAP `[ref: REF-41]` ([[07-hiperaldosteronismo-primario]]). |
| «Tiene antecedente de cáncer de próstata: es una metástasis.» | Una metástasis sustituye tejido y daría insuficiencia, no exceso de cortisol; además las metanefrinas normales alejan el feocromocitoma `[ref: REF-55]` ([[06-metastasis-feocromocitoma-otras-masas]]). Una colisión no se puede excluir sin imagen dirigida. |
| «No tiene aspecto cushingoide.» | En el anciano el fenotipo clásico falta a menudo; predominan debilidad, diabetes, caídas y trombosis `[ref: REF-11, REF-12]`. |
| «La demencia es frontotemporal.» | 4 meses es demasiado rápido para una DFT y el TC no muestra atrofia focal `[ref: REF-82, REF-83]`. Hay que reevaluar tras normalizar el cortisol y el potasio. |
| «Si fuera ACTH en pmol/L no estaría suprimida.» | Correcto: 3,2 pmol/L ≈ 14,5 pg/mL. Por eso la ACTH se **repite con unidades**; si no estuviera suprimida se reabre el Cushing ectópico ([[05-cushing-ectopico-acth]]). |

> ⚠️ **Lo que no sabemos:** el grado real de hipercortisolismo, el sustrato del nódulo y las unidades del laboratorio. La confianza del síndrome es **media** y no sube hasta tener la DST, la ACTH repetida y la TC sin contraste.
