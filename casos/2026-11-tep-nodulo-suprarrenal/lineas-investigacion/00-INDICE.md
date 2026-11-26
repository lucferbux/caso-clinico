# Índice del diferencial — tablero de estado

> Una fila por línea de investigación, agrupadas por **categoría etiológica**. Estados: `abierta` → `en investigación` → `reforzada` / `debilitada` / `descartada`. Se sincroniza en cada ejecución de `/clinic-diagnose`.
>
> **Ronda 3 (2026-11-26) — convergido:** auditoría final de las citas del diagnóstico, el manejo y la prueba diagnóstica (14 hallazgos ampliados, 12 frases corregidas). El estrés agudo **puede** contribuir a la ACTH baja; el argumento fuerte es la cronología.
>
> **Ronda 2 (2026-11-26):** 158 referencias. Adenoma frente a carcinoma cuantificado (el adenoma es «probable por tamaño, improbable por comportamiento»), estrés agudo y unidades analizados, [revisión adversarial](../revision-adversarial.md) con auditoría de citas (3 corregidas) y plan de [manejo](../manejo.md).
>
> **Ronda 1 (2026-11-26):** 11 líneas abiertas e investigadas en paralelo. **Síndrome unificador candidato: hipercortisolismo ACTH-independiente de origen suprarrenal** ([[01-cushing-acth-independiente]]). **Debate abierto:** el sustrato del nódulo, adenoma ([[03-adenoma-productor-cortisol]]) frente a carcinoma ([[02-carcinoma-adrenocortical]]). Ver [diagnóstico final](../diagnostico-final.md) y [prueba diagnóstica](../prueba-diagnostica.md).

## Mapa del diferencial

```mermaid
flowchart TD
  N["Nódulo suprarrenal derecho 3,3 cm<br/>nuevo desde 2016"]:::src
  C01["01 · Cushing ACTH-independiente<br/><b>síndrome unificador</b>"]:::ok
  N --> C01
  C03["03 · Adenoma productor de cortisol"]:::open
  C02["02 · Carcinoma adrenocortical"]:::open
  C03 -. "sustrato" .-> N
  C02 -. "sustrato" .-> N
  C01 --> C04["04 · Exceso mineralocorticoide<br/>no aldosterónico: mecanismo de la hipoK"]:::ok
  C01 --> C09["09 · TEP + TVP<br/>hipercoagulabilidad"]:::ok
  C01 --> C10["10 · «Demencia rápidamente progresiva»<br/>¿causa endocrina reversible?"]:::warn
  C01 --> C11["11 · Inmunosupresión<br/>linfopenia · ITU · tos"]:::ok
  C05["05 · Cushing ectópico ACTH"]:::warn -. "rival: ACTH suprimida" .-> C01
  C06["06 · Metástasis / feocromocitoma"]:::warn -. "rival de la masa" .-> N
  C07["07 · Hiperaldosteronismo primario"]:::bad -. "rival de la hipoK" .-> C04
  C08["08 · Hipopotasemia farmacológica"]:::warn -. "rival de la hipoK" .-> C04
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
| 01 | [Síndrome de Cushing ACTH-independiente](01-cushing-acth-independiente.md) | reforzada | media | Cortisol 25,6 con ACTH 3,2; explica hipoK, DM, debilidad, linfopenia, TEV y deterioro. Falta la prueba de supresión |
| 04 | [Exceso mineralocorticoide no aldosterónico](04-exceso-mineralocorticoide-no-aldosteronico.md) | reforzada | media-alta (mecanismo) | Renina y aldosterona bajas pese a IECA: el cortisol satura la 11β-HSD2; DOC como alternativa |
| 07 | [Hiperaldosteronismo primario](07-hiperaldosteronismo-primario.md) | descartada | alta | Aldosterona 1 con renina baja: lo contrario de un HAP (reserva: unidades) |

### 🎗️ Tumoral / neoplásica

| Nº | Línea | Estado | Confianza | Clave |
|----|-------|--------|-----------|-------|
| 03 | [Adenoma productor de cortisol](03-adenoma-productor-cortisol.md) | en investigación | media | Probable por tamaño; improbable por comportamiento: crecimiento ≥2,3 mm/año y hipoK solo en ~8 % de los Cushing por adenoma |
| 02 | [Carcinoma adrenocortical](02-carcinoma-adrenocortical.md) | en investigación | media-baja | HipoK en ~81 % de los Cushing por ACC, crecimiento y ritmo compatibles; en contra, los 3,3 cm. No biopsiar |
| 05 | [Cushing ectópico (ACTH)](05-cushing-ectopico-acth.md) | debilitada | baja | ACTH 3,2 suprimida; repetirla con unidades para cerrarla |
| 06 | [Metástasis, feocromocitoma y otras masas](06-metastasis-feocromocitoma-otras-masas.md) | debilitada | baja | Metanefrinas normales; ninguna lesión no cortical da hipercortisolismo |

### 🩸 Vascular / trombótica

| Nº | Línea | Estado | Confianza | Clave |
|----|-------|--------|-----------|-------|
| 09 | [Tromboembolismo e hipercoagulabilidad](09-tromboembolismo-hipercoagulabilidad.md) | reforzada | media | TEV multifactorial con el Cushing como factor persistente; síncope por TEP |

### 💊 Farmacológica / tóxica

| Nº | Línea | Estado | Confianza | Clave |
|----|-------|--------|-----------|-------|
| 08 | [Hipopotasemia farmacológica](08-hipopotasemia-farmacologica.md) | debilitada | baja | Ningún fármaco listado da hipoK con renina baja; preguntar por corticoides y regaliz |

### 🧠 Neurológica / funcional

| Nº | Línea | Estado | Confianza | Clave |
|----|-------|--------|-----------|-------|
| 10 | [Demencia rápidamente progresiva](10-demencia-rapidamente-progresiva.md) | debilitada | media | DFT «probable» sin neuroimagen que la sostenga; estudio de demencia rápida incompleto (RM, LCR, EEG) |

### 🦠 Infecciosa

| Nº | Línea | Estado | Confianza | Clave |
|----|-------|--------|-----------|-------|
| 11 | [Infección granulomatosa e inmunosupresión](11-infeccion-granulomatosa-inmunosupresion.md) | reforzada | media | La inmunosupresión, como consecuencia del cortisol. Como causa del nódulo no se sostiene: TB y micosis dan insuficiencia bilateral |

### 🛡️ Autoinmune y 🧬 genética — sin línea propia

- **Autoinmune:** la TSH 0,44 está dentro de la normalidad y no aporta `[razonamiento clínico — no verificado]`; la encefalitis autoinmune se aplaza hasta tener RM y LCR. Justificación en [[11-infeccion-granulomatosa-inmunosupresion]].
- **Genética:** Liddle y exceso aparente de mineralocorticoides congénito, implausibles a los 87 años ([[04-exceso-mineralocorticoide-no-aldosteronico]]); síndromes suprarrenales hereditarios, rendimiento muy bajo con un nódulo unilateral ([[11-infeccion-granulomatosa-inmunosupresion]]).

## Datos del caso que condicionan todas las líneas

> ⚠️ **Unidades:** cortisol, ACTH, aldosterona y renina vienen **sin unidades, hora ni condiciones de extracción** `[caso]`. Si la ACTH 3,2 fuera pmol/L (≈14,5 pg/mL) no estaría suprimida y se reabriría la línea 05. Si la renina 3,1 fuera actividad (ng/mL/h) no estaría baja. Hay que confirmarlo antes de la defensa.

- La extracción pudo coincidir con el TEP: el estrés agudo también da cortisol alto con ACTH baja `[ref: REF-014]`. La **cronología** (hipoK y DM desde abril) es el contraargumento.
- El angio-TC era con contraste y el nódulo estaba solo parcialmente incluido: **no hay densidad sin contraste** `[caso]`.
