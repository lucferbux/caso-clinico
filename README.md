# 🩺 Caso Clínico — Razonamiento y defensa

> Resolución y **defensa** de un caso clínico real del **Hospital General Universitario Gregorio Marañón** mediante **razonamiento clínico multi-línea y adversarial**: varias hipótesis en paralelo, agrupadas por **categoría etiológica**, cada una con sus puntos a favor y en contra e investigada con literatura citable. **Requisito: cero alucinaciones** — toda cita anclada a una fuente real (PMID/PMCID/DOI).

## El caso en una frase

Varón de 32 años, de Paraguay, con cuadro emético crónico de meses, **hiponatremia grave hipoosmolar** (Na 114), **potasio alto-normal + acidosis**, tendencia hipotensiva y **suprarrenales atróficas sin calcificaciones** en TAC, con **Quantiferon positivo** y huella apical de TB. → [Ver el caso completo](case-clinic.md).

## Hipótesis actual

| Concepto | Estado |
|----------|--------|
| **Síndrome unificador** | Insuficiencia suprarrenal primaria (Addison) — déficit gluco-mineralocorticoide |
| **Confianza** | media-alta (pendiente de confirmación con cortisol/ACTH) |
| **Debate abierto** | la **etiología**: TB vs autoinmune vs micosis endémica vs adrenoleucodistrofia-X |
| **Evidencia** | 16 líneas de investigación · 71 referencias (REF-01 a REF-71) |

→ [Diagnóstico final y defensa](diagnostico-final.md) · [Índice del diferencial](lineas-investigacion/00-INDICE.md)

## Cómo navegar

- **[📋 El caso clínico](case-clinic.md)** — la fuente de verdad (datos, pruebas, hallazgos pivote).
- **[🧭 Índice del diferencial](lineas-investigacion/00-INDICE.md)** — las 16 líneas, organizadas por categoría etiológica con su estado y confianza.
- **[🎯 Diagnóstico final](diagnostico-final.md)** — síntesis viva: hipótesis principal, diferencial por categorías y respuesta defendible ante el clínico.
- **[📚 Registro de referencias](referencias/referencias.md)** — toda la literatura citable. Las etiquetas `[ref: REF-NN]` del texto son **enlaces clicables** que llevan directamente a la referencia.
- **[🔬 Metodología](metodologia.md)** — el bucle de razonamiento, el protocolo de búsqueda y las reglas anti-alucinación.

## Reglas (resumen)

- Razonamiento y documentos en **español**; literatura en ES/EN (citas en idioma original).
- Cada afirmación lleva etiqueta de origen: `[caso]`, `[ref: REF-NN]`, `[razonamiento clínico — no verificado]`.
- Nunca se cita un artículo no recuperado. Toda cita lleva PMID/PMCID/DOI real.
- La confianza del diagnóstico no supera lo que sostienen los datos + la evidencia recuperada.

Metodología completa y protocolo de búsqueda: [metodologia.md](metodologia.md).

## Usarlo con Claude Code

```bash
git clone https://github.com/lucferbux/caso-clinico.git
cd caso-clinico
claude
```

- `CLAUDE.md` es el harness: persona de internista adversarial, metodología, protocolo de búsqueda (Europe PMC / NCBI) y reglas anti-alucinación. Claude lo carga solo al abrir la carpeta.
- `/clinic-diagnose` abre o avanza el diferencial completo; `/clinic-diagnose <línea>` trabaja una hipótesis concreta.
- `.claude/settings.json` deja usar Europe PMC y NCBI sin pedir permiso en cada búsqueda.
