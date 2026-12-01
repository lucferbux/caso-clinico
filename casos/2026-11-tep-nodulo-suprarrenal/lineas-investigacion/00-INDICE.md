# Índice del diferencial — tablero de estado

> Una fila por línea de investigación, agrupadas por **categoría etiológica**. Estados: `abierta` → `en investigación` → `reforzada` / `debilitada` / `descartada`. Se sincroniza en cada ejecución de `/clinic-diagnose`.
>
> **Ronda 6 (2026-12-01):** líneas 19 (tumorales) y 20 (endocrino-metabólicas) y [revisión de la presentación en el orden del PPT](../revision-presentacion.md).
>
> **Ronda 5 (2026-12-01):** siete líneas nuevas (12–18) que documentan con literatura las diapositivas «a favor / en contra» de las causas alternativas, con una sección «Revisión de la diapositiva» en cada una. 318 referencias.
>
> **Ronda 4 (2026-11-30) — Cushing confirmado por el equipo responsable `[clínico]`:** síndrome validado contra los datos (sin fenotipo clásico, como es habitual en el anciano; grave por complicaciones), adenoma **reforzado** como sustrato más probable, carcinoma a excluir, ectópico y causa farmacológica **descartados**, manejo reordenado. 198 referencias.
>
> **Ronda 3 (2026-11-26):** auditoría final de las citas del diagnóstico, el manejo y la prueba diagnóstica (14 hallazgos ampliados, 12 frases corregidas). El estrés agudo **puede** contribuir a la ACTH baja; el argumento fuerte es la cronología.
>
> **Ronda 2 (2026-11-26):** 158 referencias. Adenoma frente a carcinoma cuantificado (el adenoma es «probable por tamaño, improbable por comportamiento»), estrés agudo y unidades analizados, [revisión adversarial](../revision-adversarial.md) con auditoría de citas (3 corregidas) y plan de [manejo](../manejo.md).
>
> **Ronda 1 (2026-11-26):** 11 líneas abiertas e investigadas en paralelo. **Síndrome unificador candidato: hipercortisolismo ACTH-independiente de origen suprarrenal** ([[01-cushing-acth-independiente]]). **Debate abierto:** el sustrato del nódulo, adenoma ([[03-adenoma-productor-cortisol]]) frente a carcinoma ([[02-carcinoma-adrenocortical]]). Ver [diagnóstico final](../diagnostico-final.md) y [prueba diagnóstica](../prueba-diagnostica.md).

## Mapa del diferencial

```mermaid
flowchart TD
  N["Nódulo suprarrenal derecho 3,3 cm<br/>nuevo desde 2016"]:::src
  C01["01 · Cushing ACTH-independiente<br/><b>confirmado por el clínico</b>"]:::ok
  N --> C01
  C03["03 · Adenoma productor de cortisol<br/><b>sustrato más probable</b>"]:::ok
  C02["02 · Carcinoma adrenocortical"]:::open
  C03 -. "sustrato" .-> N
  C02 -. "sustrato" .-> N
  C01 --> C04["04 · Exceso mineralocorticoide<br/>no aldosterónico: mecanismo de la hipoK"]:::ok
  C01 --> C09["09 · TEP + TVP<br/>hipercoagulabilidad"]:::ok
  C01 --> C10["10 · «Demencia rápidamente progresiva»<br/>¿causa endocrina reversible?"]:::warn
  C01 --> C11["11 · Inmunosupresión<br/>linfopenia · ITU · tos"]:::ok
  C05["05 · Cushing ectópico ACTH"]:::bad -. "rival: ACTH suprimida" .-> C01
  C06["06 · Metástasis / feocromocitoma"]:::warn -. "rival de la masa" .-> N
  C07["07 · Hiperaldosteronismo primario"]:::bad -. "rival de la hipoK" .-> C04
  C08["08 · Hipopotasemia farmacológica"]:::bad -. "rival de la hipoK" .-> C04
  classDef src fill:#EDE9FE,stroke:#7C3AED,color:#3B0764,stroke-width:2px
  classDef ok fill:#DCFCE7,stroke:#15803D,color:#14532D
  classDef open fill:#E0F2FE,stroke:#0369A1,color:#0C4A6E
  classDef warn fill:#FEF3C7,stroke:#B45309,color:#78350F
  classDef bad fill:#FEE2E2,stroke:#B91C1C,color:#7F1D1D
```

_Verde: reforzada · azul: en investigación · ámbar: debilitada · rojo: descartada. Línea continua: consecuencia del síndrome; discontinua: hipótesis rival o sustrato._

## Diferencial por categorías etiológicas

### ⚗️ Metabólica / endocrina

| Nº | Línea | Estado | Confianza | Clave |
|----|-------|--------|-----------|-------|
| 01 | [Síndrome de Cushing ACTH-independiente](01-cushing-acth-independiente.md) | reforzada | alta | Cushing ACTH-independiente suprarrenal, confirmado por el clínico; grado (manifiesto o MACS) por documentar |
| 04 | [Exceso mineralocorticoide no aldosterónico](04-exceso-mineralocorticoide-no-aldosteronico.md) | reforzada | alta (mecanismo) | El cortisol satura la 11β-HSD2; DOC solo como cofactor si es un carcinoma |
| 07 | [Hiperaldosteronismo primario](07-hiperaldosteronismo-primario.md) | descartada | alta | Aldosterona 1 con renina baja: lo contrario de un HAP (reserva: unidades) |
| 20 | [Revisión de las diapositivas endocrino-metabólicas](20-causas-endocrino-metabolicas.md) | reforzada | alta | Cushing confirmado; pseudohiperaldosteronismo como mecanismo; DM de debut como pista del Cushing |

### 🎗️ Tumoral / neoplásica

| Nº | Línea | Estado | Confianza | Clave |
|----|-------|--------|-----------|-------|
| 03 | [Adenoma productor de cortisol](03-adenoma-productor-cortisol.md) | reforzada | media | Sustrato más probable: tamaño, frecuencia y edad. En contra, crecimiento y ritmo |
| 02 | [Carcinoma adrenocortical](02-carcinoma-adrenocortical.md) | en investigación | media-baja | 4–25 % de los Cushing suprarrenales, pero raro a los 87 años y con 3,3 cm. Lo decide la TC sin contraste |
| 05 | [Cushing ectópico (ACTH)](05-cushing-ectopico-acth.md) | descartada | muy baja | Cushing confirmado + ACTH suprimida; solo reabre si la ACTH estuviera en pmol/L |
| 06 | [Metástasis, feocromocitoma y otras masas](06-metastasis-feocromocitoma-otras-masas.md) | debilitada | muy baja | Solo como colisión o coexistencia (PSA 0,38) |
| 19 | [Revisión de las diapositivas tumorales](19-causas-tumorales.md) | reforzada | alta | El nódulo es la fuente del cortisol; metástasis, feocromocitoma, otras masas y TEV paraneoplásico no lo explican |

### 🩸 Vascular / trombótica

| Nº | Línea | Estado | Confianza | Clave |
|----|-------|--------|-----------|-------|
| 09 | [Tromboembolismo e hipercoagulabilidad](09-tromboembolismo-hipercoagulabilidad.md) | reforzada | alta-media | TEV multifactorial; el Cushing obliga a anticoagular hasta curarlo y 3 meses después |
| 15 | [Causas vasculares: demencia vascular y hemorragia suprarrenal](15-causas-vasculares.md) | descartada | media-alta / alta | El TC no excluye pequeño vaso (falta RM); la hemorragia daría insuficiencia y solo si es bilateral |

### 💊 Farmacológica / tóxica

| Nº | Línea | Estado | Confianza | Clave |
|----|-------|--------|-----------|-------|
| 08 | [Hipopotasemia farmacológica](08-hipopotasemia-farmacologica.md) | descartada | alta (descarte) | La hipoK la explica el Cushing; excluir corticoides exógenos sigue siendo obligatorio |
| 17 | [Causas farmacológicas: corticoides exógenos, regaliz, psicofármacos](17-causas-farmacologicas.md) | descartada | media-alta | Los corticoides exógenos suprimen también el cortisol; regaliz no cambia la ACTH; psicofármacos como cofactor |

### 🧠 Neurológica / funcional

| Nº | Línea | Estado | Confianza | Clave |
|----|-------|--------|-----------|-------|
| 10 | [Demencia rápidamente progresiva](10-demencia-rapidamente-progresiva.md) | debilitada | media-alta | DFT «probable» a revisar tras tratar el Cushing; mejoría probable pero parcial |
| 18 | [Causas neurológicas y funcionales: DFT, Alzheimer rápido, pseudo-Cushing](18-causas-neurologicas-funcionales.md) | debilitada | alta (no explican el cuadro) | DFT y Alzheimer, posibles comorbilidades; el pseudo-Cushing es ACTH-dependiente: descartado |

### 🦠 Infecciosa

| Nº | Línea | Estado | Confianza | Clave |
|----|-------|--------|-----------|-------|
| 11 | [Infección granulomatosa e inmunosupresión](11-infeccion-granulomatosa-inmunosupresion.md) | reforzada | alta | Inmunosupresión por el Cushing: cotrimoxazol antes de bajar el cortisol. Infección del nódulo: no |
| 12 | [Encefalopatía por ITU / sepsis y delirium](12-encefalopatia-septica-itu.md) | descartada | alta | El deterioro empieza antes de la ITU; sin sepsis. Posible delirium sobreañadido |
| 13 | [Enfermedad priónica (ECJ)](13-enfermedad-prionica.md) | debilitada | baja | El ritmo cabe, pero a los 4 meses estaba orientado y sin focalidad; falta RM, EEG y LCR |

### 🛡️ Autoinmune

| Nº | Línea | Estado | Confianza | Clave |
|----|-------|--------|-----------|-------|
| 14 | [Causas autoinmunes: encefalitis, tiroides, SAF, adrenalitis](14-causas-autoinmunes.md) | debilitada | alta (no explican el cuadro) | Encefalitis sin criterios de Graus; tiroides normal; SAF no unifica (pero la ASH sugiere estudiarlo); adrenalitis da insuficiencia |

### 🧬 Genética

| Nº | Línea | Estado | Confianza | Clave |
|----|-------|--------|-----------|-------|
| 16 | [Causas genéticas: Liddle/AME/HSC y Cushing hereditario](16-causas-geneticas.md) | descartada | alta / media-alta | Debut en la juventud; en la HSC la ACTH estaría alta; las formas hereditarias son bilaterales |

## Datos del caso que condicionan todas las líneas

> ⚠️ **Unidades:** cortisol, ACTH, aldosterona y renina vienen **sin unidades, hora ni condiciones de extracción** `[caso]`. Si la ACTH 3,2 fuera pmol/L (≈14,5 pg/mL) no estaría suprimida y se reabriría la línea 05. Si la renina 3,1 fuera actividad (ng/mL/h) no estaría baja. Hay que confirmarlo antes de la defensa.

- La extracción pudo coincidir con el TEP: el estrés agudo también da cortisol alto con ACTH baja `[ref: REF-014]`. La **cronología** (hipoK y DM desde abril) es el contraargumento.
- El angio-TC era con contraste y el nódulo estaba solo parcialmente incluido: **no hay densidad sin contraste** `[caso]`.
