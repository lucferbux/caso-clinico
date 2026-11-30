# Revisión adversarial — abogado del diablo y auditoría de citas (ronda 2)

> Revisor **H** · 2026-11-26. Punto de vista: el clínico que llevó el caso y quiere desmontar la defensa, más un auditor de citas. Datos del paciente solo de [case-clinic.md](case-clinic.md). Documentos auditados: [diagnóstico final](diagnostico-final.md), [prueba diagnóstica](prueba-diagnostica.md), [índice](lineas-investigacion/00-INDICE.md) y una muestra de las líneas 01, 02, 03, 04, 09 y 10. Referencias nuevas en el bloque **REF-114 a REF-116** (al final de este documento, para fusionar).

## Resumen ejecutivo

1. **La prueba pedida (TC suprarrenal sin contraste + DST 1 mg) es robusta**: es la correcta con cualquiera de las hipótesis, incluidas las rivales. El ataque no va contra la respuesta a la pregunta, sino contra el **diagnóstico que presentamos**.
2. **Sobrevendemos el síndrome.** Ningún dato demuestra hoy un Cushing **manifiesto**. K 3,2 es leve, el pH venoso es 7,42, la glucosa es 91 sin antidiabéticos en pleno TEP, la TA está controlada con un solo IECA y un cortisol de 25,6 en un TEP de riesgo intermedio-alto es lo esperable por estrés `[caso]` `[ref: REF-014]`. Lo más probable por frecuencia es un **incidentaloma con MACS** (o no funcionante) **más** comorbilidades del anciano (hipótesis de Hickam).
3. **Hay 3 citas que no sostienen lo que afirmamos** y que el tribunal puede leer: REF-082 (los «4 meses son demasiado rápidos para una DFT»: la propia fuente dice que las neurodegenerativas rápidas tardan «several months up to 2 years» y la ECJ, semanas o meses), REF-079 (invertimos el sentido: el TEP en el síncope, no el síncope en el TEP) y REF-003 en la fila de la DHEA-S de la línea 01 (REF-003 no menciona la DHEA-S). Otras 15 o más sostienen solo parcialmente.
4. **Faltan 3 alternativas en la defensa:** el glucocorticoide exógeno o la reactividad cruzada del inmunoensayo (la prednisolona y el 11-desoxicortisol interfieren en el inmunoensayo de cortisol `[ref: REF-115]`), la demencia rápidamente progresiva sin estudiar (ECJ y Alzheimer rápido) y un **PSA de 0,38 tras prostatectomía, que no es «remisión»** `[ref: REF-114]`.
5. **Confianza honesta:** que el nódulo produzca **algo** de cortisol autónomo, media. Que un **Cushing manifiesto lo explique todo**, baja-media. Sustrato: adenoma, alta frente al carcinoma, y metástasis no excluida. **Hay que reformular** el diagnóstico como «hipercortisolismo ACTH-independiente probable, de grado por determinar (Cushing manifiesto o MACS)», con los componentes de Hickam explícitos.

---

## 1. Auditoría de citas

**Criterio.** *Sostiene*: el «Hallazgo citado» de [referencias.md](referencias/referencias.md) respalda la afirmación concreta. *Parcial*: respalda el tema pero no la cifra, la población o el matiz, o la frase no está en el hallazgo registrado. *No sostiene*: el hallazgo no lo dice o dice lo contrario. Las frases dudosas se verificaron en Europe PMC en esta sesión (abstract o texto completo): REF-012, REF-020, REF-035, REF-068, REF-079 y REF-082.

### 1.1 `diagnostico-final.md`

| Ubicación | Afirmación | REF | Veredicto | Corrección propuesta |
|---|---|---|---|---|
| §2, punto 1 | HipoK con renina y aldosterona suprimidas **«pese a un IECA»** = pseudohiperaldosteronismo | [[referencias#REF-039]], [[referencias#REF-041]] | Parcial | REF-039 define el pseudohiperaldosteronismo y REF-041 la HTA con renina y aldosterona bajas. Lo de «pese a un IECA» es de [[referencias#REF-048]], que **también** dice que la edad >65 años baja la renina y que la hipoK baja la aldosterona. Citar REF-048 con los dos matices |
| §2, punto 1 | El cortisol satura la 11β-HSD2 y activa el RM | [[referencias#REF-004]], [[referencias#REF-005]] | Parcial | REF-005 sostiene el mecanismo (sin decir que la saturación sea segura: «may be secondary to substrate saturation»). REF-004 es una **serie de Cushing ectópico** y dice que allí la hipoK es «much more prevalent than in patients with other causes». Usarla como apoyo de un tumor suprarrenal va en contra nuestra. Añadir [[referencias#REF-042]] (saturación como mecanismo principal) y declarar el contrapeso ([[referencias#REF-036]], [[referencias#REF-038]]) |
| §2, punto 2 | **«ACTH suprimida con cortisol no bajo = origen suprarrenal»** | [[referencias#REF-003]] | Parcial | REF-003 exige ACTH «usually <10 pg/mL» **una vez demostrado el hipercortisolismo** y tras excluir el glucocorticoide exógeno. En la enfermedad aguda se da el mismo par sin tumor ([[referencias#REF-014]], [[referencias#REF-094]]). Reescribir: «*si* se confirma el hipercortisolismo, una ACTH suprimida lo sitúa en la suprarrenal» |
| §2, punto 3 | El anciano se presenta con debilidad, diabetes, caídas, trombosis y deterioro cognitivo | [[referencias#REF-011]], [[referencias#REF-012]] | Sostiene | REF-011 no menciona caídas ni cognición (sí fracturas); REF-012 sí (verificado en el abstract). Añadir de REF-012 el «dual risk», que incluye «overdiagnosing mild biochemical abnormalities with limited clinical relevance» (ver §3) |
| §2, punto 4 | **El ritmo de 4 meses casa mal con una DFT** | [[referencias#REF-082]] | **No sostiene** | El texto completo (PMC9067549) dice que la ECJ suele dar demencia completa «within a time span of a few weeks or a few months» y que las demás neurodegenerativas rápidas tardan «from several months up to 2 years». **4 meses cabe en una neurodegenerativa rápida y es típico de la ECJ.** Retirar el argumento temporal y sustituirlo por «el estudio de la demencia rápidamente progresiva está incompleto (RM con difusión, LCR con RT-QuIC, EEG)» |
| §2, punto 4 | Sin atrofia frontotemporal | [[referencias#REF-083]] | Parcial | REF-083 dice que la DFT «probable» requiere neuroimagen característica. Un **TC** sin atrofia focal no excluye la DFT; solo impide llamarla «probable». Además, REF-083 avisa de que los mayores cumplen peor los criterios |
| §2, punto 4 | Clínica neuropsiquiátrica y pérdida de volumen parcialmente reversible | [[referencias#REF-006]], [[referencias#REF-007]], [[referencias#REF-084]] | Sostiene | Matiz: el título de REF-084 habla de efectos «irreversible» y la reversibilidad es «incomplete». Decir «reversibilidad parcial e incierta a los 87 años» |
| §2, punto 5 | El Cushing endógeno es protrombótico | [[referencias#REF-073]], [[referencias#REF-074]] | Sostiene | La población de REF-073 es joven y mayoritariamente femenina (línea 09), así que no es trasladable sin más a este paciente |
| §2, punto 5 | Hospitalización reciente **sin profilaxis tras el alta** | [[referencias#REF-081]] | Parcial | El hallazgo dice que el paciente médico hospitalizado tiene más riesgo de ETV. Que no recibiera profilaxis tras el alta **no consta en el caso**. Quitar «sin profilaxis» o marcarlo `[razonamiento clínico — no verificado]` |
| §2, punto 5 | **«El síncope es una forma frecuente de presentarse el TEP»** | [[referencias#REF-079]] | **No sostiene** (sentido invertido) | PESIT mide el TEP **entre los ingresados por síncope** (17,3 %), no el síncope entre los TEP. Corregir: «uno de cada seis ancianos ingresados por un primer síncope tiene TEP» `[ref: REF-079]`, y para el perfil del TEP sincopal, [[referencias#REF-080]] |
| §2, punto 6 | Linfopenia e infecciones como marcadores del cortisol | [[referencias#REF-068]], [[referencias#REF-065]] | Parcial | REF-068 es un estudio de casos y controles **fuera de la enfermedad aguda**. En un TEP con PCR 25,5 el cociente N/L elevado es la regla y tiene valor pronóstico `[ref: REF-116]`. REF-065 sostiene, pero también para la **MACS** (ITU con OR de 3,7), lo que apoya igual a la hipótesis rival B |
| §2, tabla | 3,3 cm es el tamaño típico del Cushing suprarrenal por adenoma | [[referencias#REF-035]] | Sostiene | Población japonesa de 46,9 años de media, que **excluye** el subclínico (verificado en el abstract) |
| §2, tabla | Un incidentaloma benigno rara vez crece y casi nunca pasa a Cushing manifiesto | [[referencias#REF-034]] | Sostiene | — |
| §2, tabla | Casi todos los ACC miden ≥4 cm | [[referencias#REF-022]] | Sostiene | — |
| §2, tabla | «Los publicados con hipoK medían **11–15 cm**» | [[referencias#REF-026]] | Parcial | REF-026 da 11 cm; los 15,5 cm son de [[referencias#REF-027]]. Citar las dos; son 2 casos aislados, no «los publicados» |
| §2, tabla | «**hipoK intensa**» como argumento a favor del ACC | — | No sostiene (dato del caso) | K 3,2 es **leve** `[caso]`. Escribir «hipoK leve-moderada recurrente» |
| §2, tabla | Separa el adenoma: HU ≤10 y homogéneo | [[referencias#REF-020]] | Sostiene | — |
| §2, tabla | Separa el adenoma: DHEA-S baja | [[referencias#REF-090]] | Parcial | REF-090 valida la DHEA-S baja para el **hipercortisolismo subclínico**, no para separar adenoma de carcinoma. Una DHEA-S alta en un ACC está descrita en un solo caso ([[referencias#REF-027]]) |
| §2, tabla | HU >10 y precursores altos (11-desoxicortisol, DOC) | [[referencias#REF-022]] | Parcial | REF-022 sostiene la metabolómica urinaria. Los precursores séricos son de [[referencias#REF-024]] y [[referencias#REF-093]] |
| §2, aviso de biopsia | La biopsia previa se asoció a más progresión | [[referencias#REF-028]] | Sostiene | Cohorte retrospectiva, con probable sesgo de indicación: decir «se asoció», que ya se dice |
| §2, aviso de biopsia | La biopsia no está indicada de rutina | [[referencias#REF-092]] | Sostiene | — |
| §2, aviso de biopsia | La guía de ACC exige estudio hormonal completo **antes de la cirugía** | [[referencias#REF-021]] | Parcial | El hallazgo dice «detailed endocrine work-up» ante sospecha de ACC; «antes de la cirugía» no está literal |
| §4 | La ESE 2023 pide TC + DST en **todo** incidentaloma | [[referencias#REF-020]] | Parcial → sostiene | El hallazgo registrado no lo dice. Verificado en el abstract: «Every patient needs a thorough clinical and endocrine work-up to exclude hormone excess including the measurement of plasma or urinary metanephrines and a 1-mg overnight dexamethasone suppression test». **Añadir esta frase al hallazgo** |
| §4 | La DST es la prueba inicial si se sospecha origen suprarrenal | [[referencias#REF-089]] | Sostiene | Ojo: REF-089 es un consenso sobre la enfermedad de Cushing (hipofisaria); el apartado suprarrenal es secundario |
| §4, opción B | DHEA-S, precursores y metabolómica | [[referencias#REF-090]], [[referencias#REF-022]] | Sostiene | — |
| §4, opción C | Comité sin biopsia | [[referencias#REF-021]], [[referencias#REF-092]] | Sostiene | — |
| §4 | La DST da más falsos positivos con la edad | [[referencias#REF-095]] | Sostiene | Evidencia débil (Cureus, retrospectivo) |
| §5, defensa | El estrés agudo da cortisol alto con ACTH baja | [[referencias#REF-014]] | Parcial | Es una población de UCI. Nuestro paciente (SatO₂ 80 %, lactato 4,2, troponina 1348) está cerca de ella. El argumento cronológico de la respuesta **no tiene cita** y es su punto débil (ver §3) |
| §5, defensa | El enalapril haría lo contrario | [[referencias#REF-048]] | Sostiene | — |
| §5, defensa | Aldosterona 1, lo contrario de un HAP | [[referencias#REF-041]] | Sostiene | — |
| §5, defensa | **«Una metástasis daría insuficiencia»** | [[referencias#REF-055]] | Parcial / afirmación incorrecta | REF-055 solo sostiene lo de las metanefrinas, y el caso no dice si eran plasmáticas o urinarias. Una metástasis **unilateral** no da insuficiencia: se necesita afectación bilateral (línea 06, [[referencias#REF-058]]). Corregir: «una metástasis no produce cortisol» |
| §5, defensa | Sin fenotipo cushingoide en el anciano | [[referencias#REF-011]], [[referencias#REF-012]] | Sostiene | — |
| §5, defensa | La DFT es demasiado rápida y sin atrofia focal | [[referencias#REF-082]], [[referencias#REF-083]] | **No sostiene** | Igual que en §2, punto 4 |
| §5, defensa | 3,2 pmol/L ≈ 14,5 pg/mL | — | Correcto (aritmética, factor 4,54) | — |
| Diagrama | «Hipófisis frenada: ACTH 3,2 · **TSH 0,44**» | — | No sostiene | Una TSH de 0,44 está dentro del intervalo de referencia habitual `[razonamiento clínico — no verificado]` y en un enfermo agudo no es específica. **Quitar la TSH del diagrama y del índice** («la TSH 0,44 se explica mejor por la supresión que ejerce el cortisol») |

### 1.2 `prueba-diagnostica.md`

| Ubicación | Afirmación | REF | Veredicto | Corrección propuesta |
|---|---|---|---|---|
| §1 | <10 pg/mL = <2,2 pmol/L | [[referencias#REF-090]] | Sostiene | — |
| §2 | Una prueba de alta precisión y luego una segunda | [[referencias#REF-001]] | Parcial | El hallazgo recoge solo la prueba inicial. La segunda prueba concordante no está en la frase registrada |
| §2 | Disociación ACTH-cortisol en el enfermo grave | [[referencias#REF-094]] | Sostiene | — |
| §2.1 | Umbrales de 1,8 y 5 µg/dL; sensibilidad 98 % y especificidad 81 % | [[referencias#REF-089]] | Sostiene | — |
| §2.1 | ESE 2016: >5 µg/dL = «autonomous cortisol secretion» | [[referencias#REF-031]] | Sostiene | — |
| §2.1 | ESE 2023: MACS = >1,8 sin Cushing franco | [[referencias#REF-020]] | Parcial | El hallazgo tiene el término y el corte de 1,8, pero no la definición literal |
| §2.1 | Los inhibidores (fluoxetina, cimetidina, diltiazem) dan falsos negativos | [[referencias#REF-089]] | No verificable en el hallazgo | Añadir la frase textual o marcarlo |
| §2.1 | Pseudo-Cushing, incluidas las enfermedades psiquiátricas | [[referencias#REF-089]], [[referencias#REF-098]] | Parcial | El hallazgo de REF-098 no dice qué enfermedades («these conditions») |
| §2.2 | Variabilidad del CLU de hasta el 50 %; alternativas si CrCl <60 | [[referencias#REF-089]] | No verificable en el hallazgo | Añadir la frase o retirar las cifras |
| §2.2 | CLU con sensibilidad del 69 % y especificidad del 72 % en incidentalomas | [[referencias#REF-090]] | Sostiene | — |
| §2.3 | El LNSC tiene menor especificidad en el tumor suprarrenal y no sirve si el ciclo día/noche está alterado | [[referencias#REF-089]] | Sostiene | — |
| §3 | ACTH <10 pg/mL en todos los hipercortisolismos subclínicos; DHEA-S con cociente 1,12 | [[referencias#REF-090]] | Sostiene | — |
| §3 | La guía de 2008 pide buscar la causa solo tras confirmar el hipercortisolismo | [[referencias#REF-001]] | Parcial | No está en el hallazgo registrado |
| §4.1 | Subir el umbral a 20 HU aumentó la especificidad para ACC | [[referencias#REF-022]] | No verificable en el hallazgo | El hallazgo de REF-022 no contiene la frase de los 20 HU. Copiarla del texto completo (PMC7447976) o retirarla |
| §4.1 | Las metástasis suelen medir 10–20 HU | [[referencias#REF-091]] | Sostiene | Es el punto clave por el PSA (ver §2, hipótesis D) |
| §4.1 | El lavado con contraste es una opción complementaria | [[referencias#REF-092]] | No verificable en el hallazgo | — |
| §4.1 | La PET-FDG discrimina la metástasis de la lesión benigna | [[referencias#REF-092]] | No verificable en el hallazgo | Usar solo [[referencias#REF-091]] («problem-solving modality») |
| §4.2 | VPP del 34,6 %; tetrahidro-11-desoxicortisol | [[referencias#REF-022]], [[referencias#REF-093]] | Sostiene | — |
| §4.2 | DOC en el ACC: unos 10 casos descritos | [[referencias#REF-096]] | Sostiene | — |
| §5 | Biopsia solo tras excluir el feocromocitoma; sensibilidad del 70 % para ACC | [[referencias#REF-054]] | Sostiene | — |
| §5 | Metanefrinas falsamente altas en hospitalizados | [[referencias#REF-098]] | Sostiene | — |
| §6, opción A | La TC no distingue adenoma productor de carcinoma si >10 HU | [[referencias#REF-022]] | Parcial | El mejor apoyo es [[referencias#REF-024]]: el 31 % de los adenomas tiene ≥20 HU |
| §6, opción C | La ESE 2023 pondera la malignidad, el exceso hormonal, la edad y el estado general | [[referencias#REF-020]] | No verificable en el hallazgo | Usar [[referencias#REF-012]], verificado en el abstract: «Management should be based on etiology and functional status rather than chronological age» |

### 1.3 `00-INDICE.md`

| Ubicación | Afirmación | REF | Veredicto | Corrección propuesta |
|---|---|---|---|---|
| Datos que condicionan | El estrés agudo también da cortisol alto con ACTH baja | [[referencias#REF-014]] | Sostiene | Es la única cita del índice |
| Autoinmune | «La TSH 0,44 se explica mejor por la supresión del cortisol» | — | Sin cita y discutible | La TSH es normal. Retirarlo o etiquetarlo `[razonamiento clínico — no verificado]` |
| Línea 10 | «Demasiado rápida» | (REF-082 en la línea) | No sostiene | Ver §1.1 |

### 1.4 Muestra de las líneas (24 citas)

| Ubicación | Afirmación | REF | Veredicto | Corrección propuesta |
|---|---|---|---|---|
| 01, L13 | ACTH suprimida <10 pg/mL | [[referencias#REF-003]] | Sostiene | — |
| 01, L19 | Linfopenia, neutrofilia, hipoK y APTT corto en el Cushing suprarrenal | [[referencias#REF-003]] | Sostiene | Son inespecíficos en el TEP agudo `[ref: REF-116]` |
| 01, L30 | El pseudo-Cushing va por CRH, así que la ACTH no estaría suprimida | [[referencias#REF-015]] | Parcial | La deducción sobre la ACTH no está en la fuente. Además no cubre el estrés agudo, que es el que suprime la ACTH ([[referencias#REF-014]]) |
| 01, L43 | **DHEA-S baja** (supresión de ACTH) | [[referencias#REF-003]] | **No sostiene** | El hallazgo de REF-003 no menciona la DHEA-S. Usar [[referencias#REF-090]] o [[referencias#REF-037]] |
| 01, L87 | La demencia rápidamente progresiva está descrita como presentación del Cushing | [[referencias#REF-009]] | Parcial | Solo se recuperó el título |
| 01, L87 | La cirugía frenó el deterioro de un anciano | [[referencias#REF-010]] | Sostiene, y **arma de doble filo** | El paciente de REF-010 tenía **Alzheimer + Cushing**: es un ejemplo de Hickam, no de demencia «toda por cortisol» |
| 01, L104 | TEP/TVP | [[referencias#REF-002]], [[referencias#REF-011]] | Sostiene | — |
| 02, L19 | Ambos mecanismos casan mejor con un tumor de esteroidogénesis desordenada | [[referencias#REF-023]], [[referencias#REF-026]] | Parcial | La saturación por cortisol no es propia del ACC |
| 02, L31 | ACC con hipoK de 11 y 15,5 cm; media de 129 mm | [[referencias#REF-026]], [[referencias#REF-027]], [[referencias#REF-025]] | Sostiene | — |
| 02, L43 | DHEA-S normal o alta en el ACC | [[referencias#REF-027]] | Parcial | n = 1 |
| 02, L76 | HU ≥20 en todos los ACC y en el 31 % de los adenomas | [[referencias#REF-024]] | Sostiene | — |
| 02, L80 | ETV en el ACC; el hipercortisolismo no se asoció | [[referencias#REF-025]] | Sostiene | Debilita el vínculo «cortisol → TEP» |
| 03, L17 | Tamaño medio de unos 28 mm | [[referencias#REF-035]] | Sostiene | — |
| 03, L31 | La hipoK no es típica del Cushing suprarrenal benigno | [[referencias#REF-036]], [[referencias#REF-004]], [[referencias#REF-038]] | Sostiene | **Este párrafo contradice el punto 1 del diagnóstico final** y debería subir a él |
| 03, L32 | Demografía: mujeres de 46,9 años | [[referencias#REF-035]] | Sostiene | — |
| 04, L26 | La saturación es más marcada en el ectópico | [[referencias#REF-042]] | Sostiene | — |
| 04, L50 | Una renina baja con IECA pesa más | [[referencias#REF-048]] | Parcial | Omite que la misma fuente dice que la edad baja la renina y la hipoK baja la aldosterona |
| 04, L55 | Agonistas β-adrenérgicos entre las causas | [[referencias#REF-039]] | Sostiene | El mirabegrón es agonista β3: la línea 08 lo trata bien |
| 09, L44 | Perfil del TEP sincopal | [[referencias#REF-080]] | Sostiene | — |
| 09, L50 y L113 | Ventana tras el alta; seguimiento de hasta 90 días | [[referencias#REF-081]] | Parcial | No está en el hallazgo |
| 09, L52 | Edad media de 42 años y 77,7 % de mujeres | [[referencias#REF-073]] | No verificable en el hallazgo | Añadir la frase |
| 10, L17 | **«La rapidez apunta más a una causa no neurodegenerativa»** | [[referencias#REF-082]] | **No sostiene** | Ver §1.1 |
| 10, L36 | Encefalitis tratables en el 8–21 % | [[referencias#REF-082]] | Sostiene | Verificado en el texto completo. La misma frase dice que el Alzheimer es «the most frequent differential diagnosis (16–51%)» entre las no priónicas. Añadirlo |
| 10, L95 | Debilidad por hipoK | [[referencias#REF-087]] | Sostiene | — |

**Balance:** de unas 80 citas auditadas, **3 no sostienen** la afirmación (REF-082, en tres sitios; REF-079; REF-003 para la DHEA-S), unas **22 la sostienen solo en parte o no son verificables con el hallazgo registrado**, y el resto la sostienen. No se detectó ningún PMID inventado: los 6 que se comprobaron existen y coinciden con su título.

---

## 2. Ataque a la hipótesis principal: hipótesis alternativas completas

Punto de partida del abogado del diablo: **la prevalencia manda.** El incidentaloma afecta a un 10 % de las personas a los 70 años `[ref: REF-022]`; la mayoría son adenomas no funcionantes `[ref: REF-031]`, y entre los funcionantes predomina la MACS (34,6 % + 10,7 %) frente al Cushing manifiesto (5,0 %) `[ref: REF-033]`. Sin embargo, el diagnóstico final apuesta por el 5 %.

```mermaid
flowchart LR
  subgraph P["Hipótesis principal"]
    P1["Cushing manifiesto suprarrenal"] --> P2["hipoK + DM + demencia + TEP + linfopenia"]
  end
  subgraph A["A · Hickam"]
    A1["Incidentaloma no funcionante"]
    A2["Estrés del TEP: cortisol alto, ACTH baja"]
    A3["Demencia neurodegenerativa o ECJ"]
    A4["HipoK de otra causa + renina baja por edad"]
    A5["DM2 del anciano · ETV provocada"]
  end
  subgraph B["B · MACS + otra causa de la hipoK"]
    B1["Adenoma con MACS"] --> B2["DM, ITU, cognición: contribuye"]
    B3["HipoK: regaliz, fármaco previo o DOC"]
  end
  subgraph C["C · Glucocorticoide exógeno o artefacto"]
    C1["Corticoide no declarado o reactividad cruzada"] --> C2["ACTH baja + cortisol medido alto"]
    C3["Nódulo incidental"]
  end
```

_Lectura: las tres rivales comparten la misma prueba discriminante (DST + TC sin contraste + DHEA-S + historia farmacológica dirigida)._

### Hipótesis A — Hickam: incidentaloma no funcionante + estrés agudo + demencia neurodegenerativa + hipoK de otra causa + DM2 del anciano + ETV provocada

| | |
|---|---|
| **Qué explica** | El **par cortisol/ACTH**: la extracción se hizo en un TEP con SatO₂ 80 %, lactato 4,2 y troponina 1348 `[caso]`, y en la enfermedad grave el cortisol sube y la ACTH baja `[ref: REF-014, REF-094]`. El **nódulo**: es la lesión suprarrenal más frecuente a esta edad `[ref: REF-022, REF-031]`. La **ETV**: hospitalización reciente con ITU, diabetes, HTA, edad e inmovilidad `[ref: REF-081]` `[caso]`; el síncope de un anciano ingresado oculta un TEP en 1 de cada 6 casos `[ref: REF-079]`. La **linfopenia con neutrofilia** (N/L 11,6) es la del TEP agudo, donde el cociente tiene valor pronóstico (corte mediano de 5,7) `[ref: REF-116]`. La **demencia rápidamente progresiva**: 4 meses es el tiempo de una ECJ y está dentro del de las neurodegenerativas rápidas, con el Alzheimer como diagnóstico no priónico más frecuente `[ref: REF-082]`. Además, el estudio no consta (RM, LCR, EEG) `[caso]`. La **DM2 de novo** con HbA1c 7,3 % es frecuente en el anciano `[razonamiento clínico — no verificado]`. La **renina baja** cuadra con la edad: «In patients aged >65 years, renin can be lowered more than aldosterone by age alone» `[ref: REF-048]`. La **aldosterona baja** cuadra con la propia hipoK: «hypokalemia lowering the PAC» `[ref: REF-048]`. La HTA con renina baja esencial existe como diagnóstico de exclusión `[ref: REF-041]` |
| **Qué no explica bien** | Una **renina baja pese al enalapril**, que debería subirla `[ref: REF-048]`. Una **alcalosis hipopotasémica repetida** sin diuréticos que conste `[caso]`: necesita una causa adicional no identificada. La **coincidencia temporal** de todo desde abril de 2026 en un paciente antes independiente `[caso]`. El nódulo **nuevo** desde 2016, cuando los benignos crecen de media 2 mm en 52,8 meses `[ref: REF-034]` |
| **Qué la haría ganar** | **DST ≤1,8 µg/dL**, que excluye el exceso de cortisol `[ref: REF-020, REF-089]`, o una **DHEA-S normal para la edad** (cociente >1,12, con sensibilidad >99 %) `[ref: REF-090]`. HU ≤10 homogéneo `[ref: REF-020]`. Una ACTH matutina repetida en fase estable no suprimida. RM con difusión o RT-QuIC compatibles con ECJ, o un perfil de Alzheimer en LCR `[ref: REF-082]`. Un K que se normaliza al reponerlo y corregir la ingesta, o el hallazgo del fármaco «culpable» que el propio equipo de Geriatría o Neurología señaló `[caso]` |
| **Peso honesto** | Plausible por frecuencia (es la explicación «por defecto»), pero necesita 4 o 5 causas independientes coincidiendo en 4 meses. **No se puede descartar hoy** `[razonamiento clínico — no verificado]` |

### Hipótesis B — MACS que contribuye, pero que no explica la hipopotasemia (ni probablemente la demencia)

| | |
|---|---|
| **Qué explica** | La forma funcional más frecuente del incidentaloma `[ref: REF-033]`. Explica la ACTH baja si es real `[ref: REF-090]`, la DM, la HTA y la dislipemia como comorbilidades que la guía manda buscar `[ref: REF-020]`, y las **ITU**, con un riesgo aumentado también en la MACS (OR 3,7) `[ref: REF-065]`. Explica un **deterioro cognitivo medible**: en la MACS es comparable al del Cushing y mejora con la cirugía `[ref: REF-086]`. Y cuadra con un **K solo levemente bajo** (3,2): el gradiente electrolítico entre la MACS y el Cushing es real pero modesto `[ref: REF-038]` |
| **Qué no explica** | Una **alcalosis hipopotasémica repetida con renina suprimida**: la hipoK sigue a la magnitud del cortisol `[ref: REF-004]` y es más propia del Cushing ectópico `[ref: REF-036, REF-042]`, como admite la propia línea 03. Tampoco explica la caída a **dependencia total en 4 meses** ni la novedad del nódulo, porque la progresión de MACS a Cushing manifiesto es <0,1 % `[ref: REF-034]` |
| **Qué la haría ganar** | **DST entre 1,9 y 5 µg/dL**, con CLU normal o casi normal y DHEA-S baja `[ref: REF-020, REF-090]`. Y para la hipoK, una causa aparte: regaliz o fitoterapia `[ref: REF-045]`, un fármaco previo, o **DOC elevada** (co-secreción de un tumor productor de DOC, que suele ser grande y a menudo carcinoma) `[ref: REF-043]` |
| **Consecuencia práctica** | El «diagnóstico a presentar» cambia: el Cushing deja de ser el síndrome unificador y pasa a ser **un contribuyente**. En un anciano frágil y dependiente, el manejo sería sobre todo conservador y por objetivos funcionales: «Management should be based on etiology and functional status rather than chronological age» `[ref: REF-012]` |
| **Peso honesto** | Para el abogado del diablo es **la más probable a priori** entre las que incluyen un nódulo funcionante `[razonamiento clínico — no verificado]` |

### Hipótesis C — Glucocorticoide exógeno no declarado o artefacto del inmunoensayo

| | |
|---|---|
| **Qué explica** | La ACTH suprimida. La hipoK con renina y aldosterona bajas: los corticoides están entre las causas de pseudohiperaldosteronismo `[ref: REF-039]`. Y la DM, la clínica neuropsiquiátrica, la ETV, la linfopenia y las infecciones, todo como en un Cushing endógeno. Las dos guías empiezan por aquí: «After excluding exogenous glucocorticoid use» `[ref: REF-001]` y «A practical approach begins by excluding exogenous glucocorticoid exposure» `[ref: REF-012]`. **El cortisol 25,6 puede estar sobreestimado:** en el inmunoensayo de Roche, «prednisolone, 17-hydroxyprogesterone and 11-deoxycortisol exhibited statistically significant cross-reactivities», «whereas dexamethasone and metyrapone did not» `[ref: REF-115]`. Esto cuenta para un corticoide exógeno (prednisolona) y **también para un ACC**, cuyo 11-desoxicortisol elevado `[ref: REF-024]` inflaría el «cortisol» medido |
| **Qué no explica** | Ningún corticoide figura en el tratamiento `[caso]`. La DM apareció en abril, antes del ingreso en Neurología `[caso]`, así que haría falta una exposición previa. El nódulo nuevo quedaría como hallazgo casual |
| **Qué la haría ganar** | Una historia dirigida positiva: corticoides orales, inhalados, tópicos o infiltraciones, **pulsos empíricos por sospecha de encefalitis autoinmune durante el ingreso en Neurología**, o fármacos de la residencia `[razonamiento clínico — no verificado]`. Un cortisol por **LC-MS/MS** discordante con el inmunoensayo. Un cribado de esteroides sintéticos en orina |
| **Peso honesto** | Baja, pero **barata de excluir y vergonzosa de no haber preguntado**. Debe ir en la defensa |

### Hipótesis D (secundaria) — Neoplasia oculta: recidiva prostática o metástasis suprarrenal con TEV paraneoplásica

- **A favor:** un **PSA de 0,38 tras una cirugía que dejó incontinencia** (probable prostatectomía radical) `[caso]` no es «remisión». Con cortes de 0,2, 0,3 y 0,4 ng/mL, el PSA siguió subiendo a 5 años en el 61 %, 67 % y 74 % de los pacientes, y 0,4 ng/mL es el corte que mejor predice la progresión sistémica `[ref: REF-114]`. A eso se suman un nódulo **nuevo**, una ETV a pesar de la profilaxis, una ferritina de 1124 y una LDH de 458 `[caso]`, y las metástasis pueden medir 10–20 HU `[ref: REF-091]`.
- **En contra:** no explica la ACTH baja ni la hipoK con renina suprimida. La suprarrenal es un destino raro del cáncer de próstata (línea 06).
- **Qué la haría ganar:** PSA seriado con unidades e informe quirúrgico de 1997; TC sin contraste >10 HU; PET-PSMA o FDG.

---

## 3. Preguntas previsibles del tribunal que aún no tenemos respondidas

| # | Pregunta del clínico | Mejor respuesta | Apoyo |
|---|---|---|---|
| 1 | «Glucosa 91 sin antidiabéticos en pleno TEP: ¿dónde está el Cushing?» | Es un argumento real **en contra de un hipercortisolismo intenso en curso**. La HbA1c de 7,3 % refleja unos 3 meses; habría que confirmar que no se le retiró algún antidiabético. Lo concedemos: por eso el grado se mide con la DST y el CLU, no se presupone | `[caso]` `[razonamiento clínico — no verificado]` |
| 2 | «pH venoso 7,42 y K 3,2: ¿qué alcalosis hipopotasémica?» | La alcalosis está documentada en los ingresos previos, no ahora `[caso]`. Pediríamos el bicarbonato y los K seriados. Con K 3,2 la hipoK es leve, compatible incluso con una MACS | `[ref: REF-038]` |
| 3 | «La TSH de 0,44 es normal; ¿por qué la llamáis "frenada"?» | Tiene razón: lo retiramos del razonamiento | §1.1 |
| 4 | «Vuestra propia referencia dice que una neurodegenerativa rápida tarda meses y una ECJ semanas o meses. ¿Habéis descartado una ECJ?» | No: falta la RM con difusión, el LCR con RT-QuIC y 14-3-3, y el EEG. Lo pedimos antes de atribuir la demencia al cortisol | `[ref: REF-082]` |
| 5 | «¿Habéis descartado corticoides exógenos? ¿Con qué técnica se midió el cortisol?» | Es el primer paso de las guías. Se pregunta por todas las vías y por los pulsos en Neurología. Si hay dudas, cortisol por LC-MS/MS, porque la prednisolona y el 11-desoxicortisol interfieren en el inmunoensayo y la dexametasona no | `[ref: REF-001, REF-012, REF-115]` |
| 6 | «Si el cortisol satura la 11β-HSD2, ¿cómo es que la TA está controlada con solo enalapril y el cortisol es de 25,6?» | Un cortisol sérico aislado no mide la producción diaria. La hipoK se relaciona con el CLU y no con la ACTH. Si el CLU y la DST salen modestos, la hipoK necesita otra explicación (DOC, regaliz) | `[ref: REF-004, REF-043, REF-045]` |
| 7 | «Tiene 87 años y es dependiente total: ¿para qué todo esto? ¿Lo vais a operar?» | El estudio cambia la conducta aunque no se opere: anticoagulación prolongada si hay hipercortisolismo activo, cobertura con corticoides si se interviene, y la prueba terapéutica con un inhibidor de la esteroidogénesis para ver si la cognición mejora. El manejo se decide por la función y no por la edad, y en el frágil caben opciones escalonadas o menos invasivas | `[ref: REF-012, REF-074, REF-086]` |
| 8 | «El PSA de 0,38 tras la prostatectomía no es remisión» | Correcto: tras una prostatectomía radical es un PSA detectable, en la zona de la recidiva bioquímica. Pedimos la serie del PSA y, si la TC es indeterminada, una PET-PSMA. Además, obliga a usar el corte de 10 HU y no el de 20 | `[ref: REF-114, REF-091]` |
| 9 | «La linfopenia con neutrofilia es la del TEP, no la del Cushing» | Lo concedemos: en la fase aguda no discrimina. Se reevalúa en la fase estable | `[ref: REF-116, REF-068]` |
| 10 | «Si la DST sale a 3 µg/dL, ¿qué diagnóstico presentáis?» | Una MACS, no un Cushing. Entonces el síndrome unificador cae y pasamos a la hipótesis B; buscamos otra causa de la hipoK (DOC, regaliz) y la demencia se estudia por su cuenta | `[ref: REF-020, REF-043]` |
| 11 | «¿Hacer la DST con el TEP agudo no garantiza un falso positivo?» | Sí, puede darlo: la enfermedad aguda y la edad dan falsos positivos. Se hace cuando esté estable, midiendo la dexametasona sérica. La TC sin contraste no tiene que esperar | `[ref: REF-089, REF-095]` |
| 12 | «¿Por qué no empezáis por la DHEA-S, que es un solo análisis y más específica?» | Es un buen complemento basal y se puede pedir ya, siempre con el cociente ajustado por edad. No sustituye a la DST, que es la prueba que pide la guía | `[ref: REF-090, REF-020]` |
| 13 | «¿El paciente de vuestro caso de "demencia por Cushing" no tenía Alzheimer?» | Sí. REF-010 describe un Alzheimer complicado con un Cushing. Lo honesto es decir que el cortisol puede **agravar** una demencia, no que la explique toda | `[ref: REF-010]` |
| 14 | «¿Por qué decís que el ACC da más TEV si en vuestra cohorte el hipercortisolismo no se asoció a la ETV?» | Lo concedemos: el TEP no discrimina entre el adenoma y el carcinoma | `[ref: REF-025]` |

---

## 4. Veredicto

**Confianza honesta**
- **Hipercortisolismo autónomo de algún grado** procedente del nódulo: **media** (sin cambios).
- **Cushing manifiesto como síndrome unificador que lo explica todo:** **baja-media**. Lo frenan el K leve, la glucosa normal sin tratamiento, la ausencia de prueba dinámica, una extracción en plena fase aguda y la prevalencia, que favorece la MACS `[ref: REF-033]`.
- **Sustrato:** adenoma cortical frente a ACC, **adenoma con confianza media-alta** por el tamaño `[ref: REF-022, REF-035]`. ACC baja. **Metástasis no excluida** mientras el PSA de 0,38 no se aclare `[ref: REF-114]`.
- **Respuesta a «se solicita prueba diagnóstica»:** confianza media-alta, sin cambios. La opción A discrimina entre todas las hipótesis, incluidas las rivales.

**Lista priorizada de correcciones al diagnóstico final**
1. **Reformular el diagnóstico:** «Hipercortisolismo ACTH-independiente probable por un nódulo suprarrenal derecho, **de grado por determinar (Cushing manifiesto o MACS)**», con las alternativas A, B y C explícitas y qué resultado de la DST lleva a cada una.
2. **Retirar el argumento «4 meses es demasiado rápido para una DFT»** (en el diagnóstico final, la tabla de defensa, la línea 10 y el índice). Sustituirlo por «el estudio de la demencia rápidamente progresiva está incompleto», y añadir RM con difusión, LCR con RT-QuIC y EEG a la lista «Además, antes de la defensa» `[ref: REF-082]`.
3. **Corregir REF-079** (el sentido está invertido) y la fila de la DHEA-S de la línea 01 (REF-003 → REF-090 o REF-037).
4. **Quitar la TSH 0,44** del diagrama y del índice.
5. **Añadir a la defensa** las preguntas 1, 2, 5 y 8 (glucosa, pH, corticoides exógenos con inmunoensayo, PSA), con REF-114 y REF-115.
6. **Rebajar los adjetivos:** «hipoK intensa» → «leve-moderada»; «metástasis daría insuficiencia» → «no produce cortisol»; «sin profilaxis tras el alta» → no consta.
7. **Subir al punto 1 del diagnóstico final** el contrapeso de la línea 03: la hipoK es rara en el Cushing suprarrenal benigno `[ref: REF-036, REF-038]`. Y tratar REF-004 como lo que es, una serie de ectópico.
8. **Completar los hallazgos de referencias.md** con las frases verificadas en esta sesión: REF-020 («Every patient needs…»), REF-012 (manejo según la función; doble riesgo de infradiagnóstico y sobrediagnóstico) y REF-082 (ECJ «within … a few weeks or a few months»; Alzheimer 16–51 %). Copiar o retirar las cifras que no están en los hallazgos (la de 20 HU en REF-022; las de 50 % y CrCl en REF-089; las de 42 años y 77,7 % en REF-073).
9. Matizar REF-014 (población de UCI) y REF-068 (fuera de la enfermedad aguda).

---

## Búsquedas realizadas

| Fecha | Endpoint | Query | Nº hits | Refs útiles |
|-------|----------|-------|---------|-------------|
| 2026-11-26 | Europe PMC /search | `TITLE:"biochemical recurrence" AND (TITLE:"definition" OR TITLE:"defining") AND prostatectomy` | 12 | REF-114 |
| 2026-11-26 | Europe PMC /search | `TITLE:"cross-reactivity" AND TITLE:"cortisol" AND (prednisolone OR immunoassay)` | 1 | REF-115 |
| 2026-11-26 | Europe PMC /search | `TITLE:"neutrophil" AND TITLE:"lymphocyte" AND TITLE:"pulmonary embolism" AND PUB_TYPE:"meta-analysis"` | 2 | REF-116 |
| 2026-11-26 | Europe PMC /search | `TITLE:"hypokalemia" AND TITLE:"hypercortisolism"` y variantes sobre hipoK en el Cushing suprarrenal | 4 / 70 / 2 | (casos; sin refs útiles) |
| 2026-11-26 | Europe PMC /search | `TITLE:"mild autonomous cortisol secretion" AND (prevalence OR cardiometabolic) AND review` | 3 | (no se usan; MACS cubierta por REF-033 y REF-038) |
| 2026-11-26 | Europe PMC /search (core, verificación) | `EXT_ID:42701317 / 27797317 / 40294052 / 35943722 / 37318239 AND SRC:MED` | 1 c/u | REF-012 / REF-079 / REF-035 / REF-068 / REF-020 |
| 2026-11-26 | Europe PMC fullTextXML | `PMC9067549` (frases de REF-082) | — | REF-082 |

## Ronda 4 (2026-11-30) — qué queda del ataque con el Cushing confirmado

El equipo responsable orienta a **síndrome de Cushing** `[clínico]`. Efecto sobre las alternativas de la §2:

| Rival | Estado | Por qué |
|---|---|---|
| A · Hickam global | **cae** | Hay un hipercortisolismo real; queda un Hickam **parcial**: el TEP y la demencia siguen siendo multifactoriales ([[09-tromboembolismo-hipercoagulabilidad]], [[10-demencia-rapidamente-progresiva]]) |
| B · MACS | **debilitada** | Sin CLU ni signos discriminantes no se puede separar del todo de un Cushing manifiesto ([[01-cushing-acth-independiente]]) |
| C · Exógeno / artefacto | **viva** | La confirmación no la excluye: hay que documentar por escrito que no recibió corticoides `[ref: REF-001, REF-012]` |
| D · Próstata | **cae como causa** | Un tumor que produce cortisol no es una metástasis; el PSA 0,38 sigue siendo un problema paralelo `[ref: REF-114]` |

Las objeciones de la §3 sobre glucosa, pH y TSH siguen valiendo para el **grado**, no para el síndrome: la defensa las incorpora en la tabla de [diagnóstico final](diagnostico-final.md) §6.

## Referencias nuevas

REF-114 a REF-116 se han fusionado en el [registro de referencias](referencias/referencias.md).
