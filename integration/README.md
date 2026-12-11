# Integración prevista: formulario-derecho

Esta carpeta contiene una **plantilla sin conexión**. No copiarla al Apps Script del formulario docente ni usar su hoja, reservas, URL o secretos. Todavía no se ha creado ni modificado ningún servicio.

## Componentes futuros

- Repositorio GitHub: `formulario-derecho`.
- Worker: `formulario-derecho`; dominio previsto: `derecho.valana.tech`.
- Una hoja de Google independiente con pestañas `Respuestas` y `Disponibilidad`.
- Un Apps Script independiente que ejecute `Code.gs`.
- Credenciales nuevas: `SPREADSHEET_ID` y `API_SECRET` en propiedades del Apps Script; `APPS_SCRIPT_URL` y el mismo `API_SECRET` como secretos del Worker. Nunca en el código ni en archivos públicos.

`cloudflare.config.ts` declara los nombres previstos, pero no establece una conexión ni despliega nada. `dev.vars.example` contiene valores vacíos. `.dev.vars` real está excluido de Git.

## Columnas previstas

`Respuestas`: ID de reserva, Fecha de registro, Nombre y apellido, WhatsApp, Situación en Derecho, Especialidad o contexto, Experiencia con IA, Actividades a facilitar, Otra actividad, Frecuencia, Tiempo invertido, Programas habituales, Otros programas, Expectativas, Fecha de sesión, Hora de inicio, Hora de finalización, Estado de reserva, Contactado por WhatsApp. `setupSpreadsheet()` añade `submissionId`, `slotId`, `schemaVersion` y `payloadHash` si faltan.

`Disponibilidad`: Fecha, Inicio, Fin, Estado. Cada fila representa un horario de **50 minutos exactos** en `America/Lima`. Solo la agenda oficial futura deberá cargarse aquí. `DISPONIBLE` abre el horario y `BLOQUEADO` lo cierra. Las fórmulas calculan `RESERVADO` y `PASADO`.

## Contrato y seguridad

El frontend envía `schemaVersion`, `submissionId`, `participant`, `answers` y `booking` solo al confirmar. Apps Script valida IDs y respuestas, teléfono y duración; usa bloqueo de escritura, hash del payload e idempotencia, y rechaza horarios ocupados. El Worker valida origen, JSON, tamaño, duración, configuración y redirecciones; envía el secreto exclusivamente a Apps Script. El build público copia solo los nueve archivos permitidos.

## Puesta en marcha posterior

1. Definir con Benjamín la agenda oficial y crear la hoja y el Apps Script nuevos.
2. Preparar las pestañas y encabezados indicados; configurar propiedades nuevas y ejecutar `setupSpreadsheet()` en el proyecto nuevo.
3. Configurar los secretos nuevos del Worker y revisar el dominio previsto.
4. Probar disponibilidad, reservas, conflictos e idempotencia con datos ficticios en los servicios nuevos.
5. Definir información de privacidad, revisar el build público y solicitar autorización antes de desplegar.

Ninguno de estos pasos se ha realizado en esta intervención.
