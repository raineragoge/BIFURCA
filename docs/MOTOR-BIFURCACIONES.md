# Motor de bifurcaciones — MVP manual

Rama de desarrollo: feature/ai-bifurcation-mvp. La versión de producción no se ha modificado.

## Flujo actual
1. Elegir un nodo y pulsar Bifurcar.
2. Elegir de 2 a 6 caminos (dos por defecto), modo y criterios opcionales.
3. Copiar el prompt a ChatGPT u otra IA y traer su respuesta.
4. Revisar, editar y confirmar propuestas con el sistema existente.

La configuración de Cloudflare vuelve al modo estático. No se hacen llamadas automáticas a modelos, no se piden credenciales y no hay coste de API. El código de worker.mjs se conserva inactivo para una futura integración.

## Alcance
- Cuatro modos: alternativas, conocimientos, cuestionamiento y consecuencias.
- Contexto: ruta desde la raíz, explicaciones, ejemplos y notas de antecesores; títulos de hijos existentes. Máximo 24 nodos de contexto (raíz y 23 últimos si la ruta es más larga), campos acotados, sin imágenes ni biblioteca completa.
- Las instrucciones para decisiones piden beneficios, costes, riesgos, supuestos, evidencia, reversibilidad y primer paso. Para conocimientos piden definición, ejemplo y aspectos de estudio. Se reutilizan las cuatro etiquetas originales y la revisión editable.
- El número exacto y la calidad semántica se solicitan en el prompt; la importación manual conserva su compatibilidad y no impone un número exacto. El usuario revisa antes de guardar.
- El prompt contiene contexto del árbol: revisar qué información se comparte con la IA externa.

## Prueba local
```powershell
git clone https://github.com/raineragoge/BIFURCA.git
cd BIFURCA
git switch feature/ai-bifurcation-mvp
npx wrangler dev
```
No se requieren secretos para este MVP.

## Verificación
Sintaxis de los scripts y 20 combinaciones de modo/número de caminos comprobadas, además de las 11 validaciones puras del backend inactivo. Pendientes: pruebas Playwright, aspecto real en escritorio y móvil, portapapeles, importación de respuestas reales y exportación/recarga de una copia de la biblioteca. La suite Node con proveedor simulado se incluye, pero aún no se ha ejecutado. No se ha desplegado.

## Futura integración API
El endpoint worker.mjs no se utiliza en la configuración actual. Antes de activarlo habrá que revisar el modelo, pruebas de integración, autenticación, cuotas, limitación de frecuencia y gasto. No publicar secretos ni desplegar sobre producción sin pruebas y respaldo de la biblioteca.
