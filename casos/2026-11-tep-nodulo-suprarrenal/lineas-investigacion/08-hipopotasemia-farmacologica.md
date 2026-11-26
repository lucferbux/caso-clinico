# Línea 08 — Alcalosis hipopotasémica farmacológica

## Estado

- **Estado:** debilitada _(con la medicación que consta, ningún fármaco lo explica; queda abierta la posibilidad de un fármaco o producto **no listado**)_
- **Confianza:** baja de que la causa sea farmacológica (con la lista actual)
- **Última actualización:** 2026-11-26

## Hipótesis

La alcalosis hipopotasémica repetida de 2026 se debe al **tratamiento del paciente**, como se le atribuyó en los ingresos de abril y mayo `[caso]`.

## Por qué (datos del caso a favor)

- En los ingresos previos se **atribuyó a fármacos** `[caso]`. No consta a cuáles: puede que hubiera algún diurético o corticoide temporal que ya no figura `[caso]` `[razonamiento clínico — no verificado]`.
- El paciente está **polimedicado**: 8 principios activos o productos, entre ellos un antipsicótico y una benzodiacepina en pauta descendente `[caso]`.
- La **quetiapina** tiene casos publicados de hipopotasemia e incluso de parálisis periódica hipopotasémica `[ref: REF-053]`.

## Argumentos en contra / antagonista (steelman)

- **Ningún fármaco de la lista produce hipopotasemia con alcalosis y renina y aldosterona suprimidas.** Revisión fármaco a fármaco `[caso]`:

| Fármaco (caso) | Efecto esperado sobre K / ácido-base / renina-aldosterona | Fuente |
|---|---|---|
| **Enalapril 20 mg** | Los IECA **suben la renina y bajan la aldosterona**, y predisponen a la **hiperpotasemia**, no a la hipopotasemia | [[referencias#REF-048]], [[referencias#REF-051]] |
| **Mirabegrón 50 mg** (agonista β3) | 0 resultados en PubMed para mirabegrón + hipopotasemia. Los agonistas **β-adrenérgicos** se citan entre las causas adquiridas de pseudohiperaldosteronismo `[ref: REF-039]`, pero la redistribución de K es un efecto **β2** `[razonamiento clínico — no verificado]` y no está descrito para el mirabegrón | [[referencias#REF-039]] |
| **AAS 100 mg** | A dosis antiagregante no se espera alteración del K ni del equilibrio ácido-base. Los AINE se asocian a **hiperpotasemia** | [[referencias#REF-051]] |
| **Atorduo 10 mg** | **Atorvastatina + ezetimiba** (verificado en el registro CIMA-AEMPS, nregistro 86256, ATC C10BA05; fuente regulatoria, no bibliográfica). El caso pone «10 mg» y el producto se comercializa como 10/10, 20/10 o 40/10 mg: la dosis exacta **no está verificada** `[caso]`. 0 resultados en PubMed para ezetimiba + hipopotasemia | — |
| **Clonazepam** (pauta descendente) | Sin relación causal descrita (solo 3 resultados en PubMed, en contexto de intoxicaciones mixtas) `[razonamiento clínico — no verificado]` | — |
| **Quetiapina 25 mg de rescate** | Casos aislados de hipopotasemia o parálisis periódica `[ref: REF-053]`. Es un efecto **raro**, aquí a dosis baja y a demanda, y **no explica la renina suprimida** `[razonamiento clínico — no verificado]` | [[referencias#REF-053]] |
| **Tiamina** | Sin relación descrita `[razonamiento clínico — no verificado]` | — |
| **Vitamina B12 oral** | La hipopotasemia por captación celular se describe al **tratar una anemia megaloblástica grave**. Aquí Hb 13,9 y B12 404 → no aplica `[caso]` `[razonamiento clínico — no verificado]` | — |

- **Los fármacos que de verdad dan alcalosis hipopotasémica no figuran en la lista:**
  - **Diuréticos** (tiazidas, diuréticos de asa) `[ref: REF-051]`. Producen un hiperaldosteronismo **secundario**, con la **renina alta** `[ref: REF-040, REF-048]`. Es justo lo contrario de este caso.
  - **Corticoides exógenos, regaliz o carbenoxolona** `[ref: REF-039]`. Darían el patrón correcto (renina y aldosterona bajas), pero **no constan** `[caso]`.
- **La renina y la aldosterona suprimidas cambian la pregunta.** Ya no se trata de «qué fármaco pierde K» sino de «qué está activando el RM sin aldosterona» `[ref: REF-039, REF-041]` → [[04-exceso-mineralocorticoide-no-aldosteronico]]. Con **ACTH suprimida y un nódulo suprarrenal nuevo**, la explicación endógena (cortisol) es más parsimoniosa ([[01-cushing-acth-independiente]]) `[caso]`.
- **El IECA debería haber protegido contra la hipopotasemia.** En un caso de pseudoaldosteronismo por glicirricina con enalapril 20 mg, se describió que el IECA «retardó» el cuadro `[ref: REF-052]`. Que haya hipopotasemia **a pesar** del IECA habla de un estímulo mineralocorticoide potente `[razonamiento clínico — no verificado]`.

**Steelman que sobrevive (por qué no se descarta del todo):**
- **Un hipercortisolismo exógeno no declarado** (hidrocortisona, prednisona; corticoides inhalados, tópicos o infiltrados) daría HTA, hipopotasemia, DM2 de novo, **ACTH suprimida** y renina y aldosterona bajas. Es la gran simuladora del Cushing suprarrenal `[ref: REF-039]` `[razonamiento clínico — no verificado]`. Si el cortisol medido es **alto**, encaja con hidrocortisona exógena o con producción endógena. La prednisona da reacción cruzada variable según el inmunoensayo, y la dexametasona no se detecta (el cortisol saldría bajo) `[razonamiento clínico — no verificado]`. No consta ningún corticoide `[caso]`.
- **Regaliz, fitoterapia o laxantes de herbolario** en un anciano: dan exactamente el patrón y solo se diagnostican preguntando `[ref: REF-045, REF-052]`. La edad y la albúmina baja aumentan la susceptibilidad `[ref: REF-044]`.
- **No sabemos qué fármaco se culpó en abril y mayo** `[caso]`.

## Pruebas discriminantes (qué la confirmaría o refutaría)

- **Conciliación completa**, con la receta electrónica y la residencia: diuréticos previos, corticoides en cualquier vía, laxantes, productos de herbolario y regaliz `[ref: REF-039]` («an accurate personal and pharmacological history is mandatory»). Estado: **no consta**.
- **Qué fármaco se culpó en los informes de Geriatría (abril) y Neurología (mayo)**. Estado: no consta.
- **Cloro urinario y K urinario:** el uso de diuréticos da K y Cl urinarios altos, igual que un exceso mineralocorticoide; distinguirlos requiere la renina (alta con diuréticos) `[ref: REF-040]` `[razonamiento clínico — no verificado]`. Estado: no consta.
- **Prueba de retirada:** si se suspende un fármaco sospechoso y el K y la alcalosis persisten, se descarta. Estado: no realizada.
- **Cortisol + CLU + perfil de esteroides urinario o LC-MS/MS:** detectaría esteroides sintéticos o el patrón endógeno (ver [[04-exceso-mineralocorticoide-no-aldosteronico]]). Estado: no realizado.

## Búsquedas realizadas

| Fecha | Endpoint | Query | Nº hits | Refs útiles |
|-------|----------|-------|---------|-------------|
| 2026-11-26 | Europe PMC /search | `(drug-induced OR medication-induced) hypokalemia review mechanisms` | 6475 | [[referencias#REF-051]] |
| 2026-11-26 | NCBI esearch | `mirabegron[tiab] AND (hypokalemia[tiab] OR hypokalaemia[tiab])` | 0 | — |
| 2026-11-26 | NCBI esearch + efetch | `quetiapine[tiab] AND (hypokalemia[tiab] OR hypokalaemia[tiab])` | 18 | [[referencias#REF-053]] |
| 2026-11-26 | NCBI esearch | `ezetimibe[tiab] AND (hypokalemia[tiab] OR hypokalaemia[tiab])` | 0 | — |
| 2026-11-26 | NCBI esearch | `clonazepam[tiab] AND (hypokalemia[tiab] OR hypokalaemia[tiab])` | 3 | (intoxicaciones mixtas; no útiles) |
| 2026-11-26 | NCBI esearch + efetch | `enalapril[tiab] AND hypokalemia[tiab] AND alkalosis[tiab]` | 4 | [[referencias#REF-052]] |
| 2026-11-26 | Europe PMC /search | `licorice glycyrrhizin pseudohyperaldosteronism hypokalemia review` | 25 | [[referencias#REF-044]], [[referencias#REF-045]] |
| 2026-11-26 | NCBI esearch + efetch | `Liddle[tiab] AND Cushing[tiab] AND (licorice[tiab] OR liquorice[tiab]) AND renin[tiab]` | 2 | [[referencias#REF-039]], [[referencias#REF-040]] |
| 2026-11-26 | CIMA-AEMPS REST (fuente regulatoria) | `medicamentos?nombre=atorduo` → `medicamento?nregistro=86256` | 15 registros | composición: atorvastatina + ezetimiba (no es una REF bibliográfica) |

## Evidencia de literatura

- **Fármacos y K en el anciano: los inhibidores del SRAA dan hiperpotasemia y los diuréticos, hipopotasemia** — `[ref: REF-051]` — "Renin-angiotensin-aldosterone system inhibitors, mineralocorticoid receptor antagonists, trimethoprim and non-steroidal anti-inflammatory drugs predispose to hyperkalemia... diuretics and proton pump inhibitors are associated with hypokalemia and hypomagnesemia" ([[referencias#REF-051]]). → El enalapril y el AAS empujan hacia la **hiper**potasemia; no hay diuréticos `[caso]`.
- **Los fármacos (diuréticos y otros) dan un hiperaldosteronismo secundario con renina alta** — `[ref: REF-040]` — "plasma aldosterone and renin concentrations are increased in patients with hypokalaemic hypertension which represents secondary aldosteronism... due to renal or renovascular or other disorders, antihypertensive drugs or other medications." ([[referencias#REF-040]]); `[ref: REF-048]` — "Diuretics can cause volume depletion, which can elevate renin" ([[referencias#REF-048]]). → **Incompatible** con la renina 3,1 baja `[caso]`.
- **Los fármacos que sí darían renina y aldosterona bajas** — `[ref: REF-039]` — "the use of drugs, as contraceptives, corticosteroids, β-adrenergic agonists and FANS" · "excessive intake of licorice, grapefruits or carbenoxolone" · "an accurate personal and pharmacological history is mandatory for a correct diagnosis" ([[referencias#REF-039]]). Ninguno consta en el tratamiento `[caso]`.
- **Regaliz en ancianos: solo se ve con la historia dietética** — `[ref: REF-045]` — "a detailed dietary history revealed significant daily consumption of licorice" · "characterized by suppressed aldosterone and renin levels" ([[referencias#REF-045]]). El riesgo aumenta con la edad y la hipoalbuminemia — `[ref: REF-044]` ([[referencias#REF-044]]).
- **Precedente con enalapril 20 mg y glicirricina en un varón de 77 años** — `[ref: REF-052]` — "marked metabolic alkalosis with severe hypokalemia associated with urinary wasting of potassium and chloride" · "an ACE-I retarded the development of pseudoaldosteronism." ([[referencias#REF-052]]). → El IECA no impide un pseudoaldosteronismo, pero lo amortigua. Hay que preguntar por la fitoterapia.
- **Quetiapina: hipopotasemia rara y reversible** — `[ref: REF-053]` — "Quetiapine-induced hypokalemic periodic paralysis (QIHPP) is a rare condition." ([[referencias#REF-053]]). No hay datos de que suprima la renina ni de que cause alcalosis `[razonamiento clínico — no verificado]`.

## Síntesis de la línea

**Debilitada.** Repasada la medicación que consta (enalapril, mirabegrón, AAS, Atorduo = atorvastatina/ezetimiba según CIMA, clonazepam, quetiapina, tiamina y B12), **ninguno de los fármacos produce alcalosis hipopotasémica con renina y aldosterona suprimidas** `[ref: REF-039, REF-040, REF-051]`. El enalapril va en contra: subiría la renina y el K `[ref: REF-048, REF-051]`. La quetiapina tiene casos aislados de hipopotasemia, pero no explica el eje renina-aldosterona `[ref: REF-053]`. Los fármacos típicos que sí la causan (**diuréticos**) darían **renina alta** `[ref: REF-040]`. Los que darían el patrón correcto (**corticoides exógenos, regaliz, carbenoxolona**) **no constan** `[ref: REF-039]`. La etiqueta de «causa farmacológica» de abril y mayo parece un **cierre prematuro** que retrasó el estudio del eje suprarrenal ([[04-exceso-mineralocorticoide-no-aldosteronico]], [[01-cushing-acth-independiente]]) `[razonamiento clínico — no verificado]`. **Lo que queda:** una conciliación exhaustiva, en especial de **corticoides en cualquier vía**, que simularían un Cushing suprarrenal con ACTH suprimida, y de **regaliz o fitoterapia**, además de saber qué fármaco se culpó antes.
