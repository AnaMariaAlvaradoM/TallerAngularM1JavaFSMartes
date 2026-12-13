# 🤖 Bitácora de IA · Huella Amiga

Una entrada por fase. Sé honesto: usar IA está permitido; lo que se evalúa es tu criterio para revisar lo que te da.

---

## Fase 1 · Base y componentes

**1. Qué le pedí a la IA (el prompt):**
Intento construir una app con una guia de requerimiento, pero me pierdo entre los archivos, y no se algunas cosas como que en html usan ejemplo evento().nombre de donde sale eso?

**2. Qué me propuso (resumen, sin pegar todo):**
Que identificará que componente muestra, cual controla, de donde vienen los datos, y quien utiliza los datos despues y de donde salen las variables y ejemplos de como se usan algunas: {{ nombre }} {{ nombre() }}

**3. Qué detecté** (señales de Angular viejo, errores o cosas que no entendía):
Inicialmente tenia errores porque agregue el código ts en el archivo css, cambie el código al archivo que correspondía.
No entendía en tarjeta mascota como debia incluir los requerimientos, qué iba en ts y qué en HTML, y como debia incluirlo.
No sé que es detector de angular viejo.


**4. Qué cambié y cómo lo verifiqué** (documentación, pruebas, navegador):
Agregue la lógica de edad en el ts de tarjeta-mascota y organice el html siguiendo el ejemplo de tarima.
---

## Fase 5 
**1. Qué le pedí a la IA (el prompt):**
Al crear los archivos del backend, tenía confusión con los nombres, por lo que no compilaba y tenia errores. Le pregunte la razón de esos errores y me explico que estaba confundiendo las clases SolicitudAdopcion y SolicitudRegistrada por lo que lo estaba mezclando.
Tuve errores con los datasets, la IA me ayudo a identificar la diferencia, estaba usando data-test-id y no data-testid