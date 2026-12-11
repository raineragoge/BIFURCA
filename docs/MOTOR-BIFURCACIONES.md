# Motor de bifurcaciones — MVP privado

Rama de desarrollo: feature/ai-bifurcation-mvp. No publicar todavía sobre el Worker existente.

## Alcance
- Acción Bifurcar en cada nodo y en la barra superior.
- Dos caminos por defecto para cada nodo nuevo; selector 2–6.
- Cuatro modos: alternativas, conocimientos, cuestionamiento y consecuencias.
- Contexto: ruta desde la raíz, explicaciones, ejemplos y notas de antecesores; títulos de hijos existentes. Máximo 24 nodos de contexto (raíz y 23 últimos si la ruta es más larga), campos acotados, sin imágenes ni biblioteca completa.
- Respuestas estructuradas, número exacto validado, rechazo de títulos duplicados y del proveedor si la respuesta está incompleta. La distinción semántica entre alternativas es una instrucción al modelo, no una garantía.
- Usa la revisión editable existente; la aceptación de todos o algunos caminos sigue siendo explícita y deshacible.
- El botón de copiar prompt externo sigue disponible. El flujo antiguo de importación conserva sus formatos y no impone el límite de seis.

## Prueba local (Node 22+)
```powershell
git clone https://github.com/raineragoge/BIFURCA.git
cd BIFURCA
git switch feature/ai-bifurcation-mvp
node --test tests/bifurcation.test.mjs
npx wrangler dev
```

Para una prueba de IA real, crear .dev.vars localmente con OPENAI_API_KEY y BIFURCA_ACCESS_TOKEN (código aleatorio fuerte e independiente de la clave API). Opcional OPENAI_MODEL; el valor predeterminado es gpt-4.1-mini. No compartir ni subir secretos. Introducir únicamente el código de beta en la interfaz.

## Verificación pendiente
Se comprobó la sintaxis de los scripts y once casos de validación pura en un entorno JavaScript aislado. La suite Node con Request/Response y proveedor simulado se incluye, pero aún no se ha ejecutado. Pendientes: pruebas Playwright, integración real OpenAI/Cloudflare, comprobar móvil y exportación/recarga de una copia de la biblioteca, ausencia de regresiones y revisión visual del botón adicional. Verificar límites y gasto antes de usar la API.

## Seguridad y publicación
El endpoint exige autorización, acepta un solo nivel por petición, acota entrada y salida y no almacena la clave API en el navegador. El código de acceso está pensado para una beta personal, no sustituye autenticación por usuario, cuotas ni limitación de frecuencia. Configurar presupuesto del proveedor y proteger el acceso antes de publicar para terceros. No usar wrangler deploy sobre el Worker de producción durante esta iteración. Probar primero en local o en un Worker de prueba separado; respaldar la biblioteca antes de cualquier migración.
