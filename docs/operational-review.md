# ROYAL.ops — revisión del flujo operativo

Fuente: grabación del contacto de Royal Dynamics, duración aproximada 10:24. La grabación y su transcripción permanecen fuera del sitio publicado. La implementación usa los datos de ejemplo existentes; no importa datos de clientes de la grabación.

## Problemas observados y respuesta

| Momento del video | Problema | Cambio implementado |
| --- | --- | --- |
| 00:18–01:47 | La búsqueda mezcla clientes vigentes e históricos; los frecuentes quedan enterrados. | Directorio con favorito/activo, accesos a cinco clientes frecuentes e inclusión explícita de inactivos. Desactivar conserva el historial. |
| 01:07–02:40 | Se necesitan combinaciones de cliente, transportista, referencia, estado y fechas. | Filtros que se combinan, búsqueda por referencia propia o del transportista, equipo, ruta y cliente; vistas con nombre, búsqueda y columnas guardadas. Filtros aplicados siempre visibles. |
| 02:40–03:30 | Sobran opciones ajenas al trabajo diario; actualizar el estado requiere varios pasos. | Mesa operativa y vista de mis embarques. Etapa editable en la fila, ficha accesible desde la referencia o la fila, asignación múltiple de responsable. Globo disponible como vista alternativa. |
| 04:44–05:33 | La etapa que se actualiza es la que debe conocer el cliente. | Etapas específicas: puerto, CFS, carga, tránsito, reparto y entrega. La misma información alimenta etiquetas y reporte para el cliente. Los servicios terrestres no ofrecen fases marítimas irrelevantes. |
| 05:33–06:00 | Se usan comentarios libres para pendientes, documentos y días libres. | Separación entre nota interna y actualización del cliente; control documental estructurado y acceso al centro de plazos. Se mantiene texto libre para contexto. |
| 06:00–07:38 | Se repiten referencias y campos que no corresponden al servicio. | Referencia propia, del transportista y equipo separados; House B/L opcional para marítimo/aéreo, sin exigir duplicarlo en terrestre. Oficina de facturación como dato independiente. |
| 07:38–10:18 | Advertencias, fechas y tareas quedan fuera de vista; faltan datos y se sustituyen por notas. | Columnas diarias elegibles y ficha por secciones: movimiento, notas, fechas, documentos, cierre e historial. Fechas previstas y reales separadas; información no registrada permanece vacía. Tablet y móvil usan tarjetas sin obligar a recorrer una tabla horizontal. |

## Flujos implementados

- Seleccionar un cliente habitual → combinar transportista/servicio/etapa → guardar vista → volver a usarla sin reconstruir filtros.
- Editar etapa en una fila → actualizar el registro compartido por las vistas → conservar el cambio en el historial del embarque.
- Marcar entregado → pedir fecha real y referencia de evidencia → excluirlo de la lista de activos y conservarlo en historial.
- Abrir ficha → registrar fechas previstas/reales, notas y documentos → guardar una sola vez.
- Revisar pendientes documentales con estados explícitos: sin configurar, no requerido, pendiente y recibido. Un documento recibido exige referencia de evidencia.
- Mantener facturación y cierre separados del movimiento físico. Facturado/cerrado exige referencia y fecha de factura; el cierre requiere entrega confirmada.
- Revisar un reporte del cliente sin notas internas ni información de facturación; descargar CSV filtrado o un respaldo JSON completo del espacio.

## Límites de esta versión

La aplicación sigue siendo una demostración con almacenamiento en el navegador. Las preferencias, modificaciones y vistas persisten en ese navegador; no representan una base de datos compartida entre empleados.

El historial registra el actor de demostración y conserva antes/después, pero no es un registro inmutable de servidor ni un sistema de permisos. El reporte del cliente es una vista previa/descarga: no publica un tracker real ni envía mensajes.

La facturación es seguimiento administrativo, no emisión fiscal. Las obligaciones de terminal y devolución siguen confirmándose por separado con fuente y evidencia; una ETA o un cambio de etapa no las resuelve.

Para operación productiva se requiere acordar el acceso a SPAA y las fuentes de transportistas/terminales, conectar una base de datos compartida, autenticación y permisos reales, definir quién puede publicar al cliente, e integrar la contabilidad y comunicación. No se inventaron conexiones ni credenciales para esas plataformas.

La grabación termina indicando que habrá otro video sobre la creación de referencias. Este análisis no presupone información que ese segundo video todavía no contiene en esta conversación.

## Verificación

- Pruebas de filtros combinados, búsqueda de referencias, recuperación del historial de clientes inactivos y coherencia de etapas.
- Validación de evidencia de entrega, orden de fechas reales y referencias de documentos recibidos.
- Prueba de exclusión de notas internas y facturación del reporte de cliente.
- Revisión en navegador de edición, guardado, filtros combinados, vistas operativas y reporte de cliente.
- Revisión de layout en escritorio, tablet y teléfono, incluyendo desplazamiento interno de la ficha y acceso al botón Guardar.
