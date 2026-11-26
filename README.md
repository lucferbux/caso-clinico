# Casos clínicos — razonamiento y defensa

> Resolución y **defensa** de casos clínicos reales del **Hospital General Universitario Gregorio Marañón** mediante **razonamiento clínico multi-línea y adversarial**: varias hipótesis en paralelo, agrupadas por **categoría etiológica**, cada una con sus puntos a favor y en contra e investigada con literatura citable. **Requisito: cero alucinaciones** — toda cita anclada a una fuente real (PMID/PMCID/DOI).

## Casos

| Nº | Caso | Presentación | Estado |
|----|------|--------------|--------|
| 2 | [**Noviembre 2026** — TEP bilateral y nódulo suprarrenal](casos/2026-11-tep-nodulo-suprarrenal/) | Varón de 87 años, deterioro cognitivo rápido, alcalosis hipopotasémica, TEP + TVP, nódulo suprarrenal de 3,3 cm | listo para defender (3 rondas) |
| 1 | [**Junio 2026** — Hiponatremia grave e insuficiencia suprarrenal](casos/2026-06-hiponatremia-suprarrenal/) | Varón de 32 años, vómitos crónicos, Na 114, Quantiferon + | cerrado |

## Cómo se trabaja un caso

1. **Alta del caso** — el DOCX se transcribe tal cual a `case-clinic.md` (fuente de verdad) con sus hallazgos pivote.
2. **Investigación** — rondas de diferencial por categorías → una línea por hipótesis → literatura (Europe PMC / NCBI) → antagonismo → síntesis en `diagnostico-final.md`.
3. **Revisión en esta web** — cada push a `main` la vuelve a publicar.
4. **Presentación** — los PDF/diapositivas se hacen a mano a partir de lo que hay aquí.

Metodología completa y reglas anti-alucinación: [metodologia.md](metodologia.md).

## Usarlo con Claude Code

```bash
git clone https://github.com/lucferbux/caso-clinico.git
cd caso-clinico
claude
```

- `CLAUDE.md` es el harness: persona de internista adversarial, metodología, protocolo de búsqueda (Europe PMC / NCBI), reglas anti-alucinación y estructura multi-caso.
- `/nuevo-caso <docx>` crea la carpeta `casos/AAAA-MM-<slug>/` con el caso transcrito y el andamiaje.
- `/clinic-diagnose <caso> [línea]` abre o avanza el diferencial de un caso (por defecto, el más reciente).
- `npm run dev` sirve la web en local (`http://localhost:3001`); `npm run check` comprueba enlaces y referencias.
