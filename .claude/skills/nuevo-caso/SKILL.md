---
name: 'nuevo-caso'
description: 'Da de alta un caso clínico nuevo en casos/AAAA-MM-<slug>/ a partir de un DOCX o texto: transcripción fiel a case-clinic.md, hallazgos pivote, esqueleto de investigación, sidebar y portada de la web. No investiga: eso es /clinic-diagnose.'
---

# Nuevo caso

Preparas la carpeta de un caso clínico nuevo para que `/clinic-diagnose` pueda trabajar sobre él. **No abres hipótesis ni buscas literatura**: solo dejas el caso transcrito y el andamiaje listo. Lee antes el [harness](../../../CLAUDE.md).

## Entrada

`$ARGUMENTS`: ruta a un `.docx` (o texto pegado) con el caso, y opcionalmente el mes/año y un título.

## Pasos

1. **Extraer el texto** del DOCX sin tocar el original: `textutil -convert txt -output <scratchpad>/caso.txt "<docx>"` (macOS) o `pandoc`. Comprueba si el DOCX trae imágenes (`unzip -l <docx> | grep media`); si las hay, avisa al usuario (no se transcriben solas).
2. **Nombrar el caso:** `casos/AAAA-MM-<slug>/`, con el mes de presentación y un slug **descriptivo de la presentación, no del diagnóstico** (p. ej. `2026-11-tep-nodulo-suprarrenal`, no `…-cushing`): el nombre es público y no debe dar la respuesta por sentada. Número de caso = nº de carpetas en `casos/` + 1.
3. **Copiar el esqueleto** `_templates/caso/` a la carpeta nueva y sustituir los `{{…}}` (`{{SLUG}}`, `{{N}}`, `{{MES}}`, `{{AÑO}}`, `{{TITULO}}`, `{{FRASE}}`, `{{RESUMEN_UNA_LINEA}}`).
4. **`case-clinic.md` — transcripción fiel:** misma información que el DOCX, reordenada en secciones (paciente y motivo, antecedentes, tratamiento habitual, situación funcional/social, enfermedad actual, exploración, analítica, imagen y otras pruebas, pregunta del caso). Reglas:
   - **No inventes ni completes datos.** No añadas unidades ni rangos que el original no da (si hacen falta para leerlo, márcalos como `_(unidad habitual — no consta en el original)_`).
   - Erratas evidentes se conservan con `[sic]` (y la lectura probable entre paréntesis si es inequívoca).
   - Las analíticas van en **tablas** (parámetro · valor · fecha si consta).
   - Termina con **«Hallazgos pivote»**: lista de los datos discriminantes, cada uno con `[caso]`, **sin interpretar el diagnóstico** (puedes agruparlos por sistema y decir por qué discriminan, marcando cualquier inferencia como `[razonamiento clínico — no verificado]`).
   - Y **«Pregunta del caso»**: qué se pide (p. ej. «Se solicita prueba diagnóstica»).
5. **Portada de la web:** añade el caso ARRIBA en `casos.js` (selector, tarjetas y pestañas) y en la tabla «Casos» de `README.md`.
6. **Comprobar:** `node scripts/check-links.mjs` (enlaces y referencias). Si tienes navegador, `npm run dev` y abre `http://localhost:3001/#/casos/<slug>/`.
7. **Informar** al usuario: carpeta creada, dudas de transcripción, y proponer la primera ronda: `/clinic-diagnose <slug>`. **No hagas push sin preguntar.**
