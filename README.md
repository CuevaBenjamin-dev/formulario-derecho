# Inteligencia Artificial para el Derecho

Formulario independiente para diagnosticar necesidades y reservar **una sesión gratuita, individual, virtual y en vivo de 50 minutos** con Benjamín Cueva. Dirigido a estudiantes, egresados, abogados en ejercicio y otras personas del ámbito jurídico. No se requieren conocimientos previos de IA.

## Estado

Proyecto local, sin despliegue público ni conexión a servicios reales. El calendario de demostración usa fechas y horarios **ficticios** de diciembre de 2026; no es la agenda oficial. El código fuente está en GitHub con visibilidad pública autorizada; todavía no existen Google Sheets, Apps Script, secretos ni dominio conectado para este producto.

## Vista local

Desde la carpeta `formulario-derecho`, iniciar un servidor estático local, por ejemplo con `python -m http.server 8000`, y abrir `http://localhost:8000/?demo=1`. El parámetro `demo=1` funciona solo en `localhost` o `127.0.0.1`; muestra la agenda ficticia y permite probar reservas locales sin contactar servicios externos. No abrir `index.html` directamente como archivo porque usa módulos JavaScript. Las reservas de demostración guardan solo IDs de operación y horario en el almacenamiento del navegador. Para reiniciar esa agenda, borrar la clave `derecho-demo-bookings-v1` del almacenamiento local del sitio.

No introducir datos personales reales ni información confidencial de clientes, casos o expedientes en la demostración.

## Flujo

Bienvenida → identificación (nombre, WhatsApp) → P01 perfil → P02 experiencia con IA → P03 actividades → P04/P05 si hay actividades concretas → P06 herramientas → P07 expectativas → calendario → confirmación → agradecimiento. Los datos se envían únicamente al pulsar **Confirmar mi sesión**. P06 y P07 pueden quedar vacías.

P01 cambia el orden de prioridad de P03 sin ocultar opciones. Si cambia el conjunto de actividades medidas en P03, se invalidan P04 y P05; P06 y P07 se conservan. «Aún no lo sé» es excluyente.

## Estructura

- `index.html`, `css/`, `js/`, `assets/`: interfaz HTML5, CSS nativo y JavaScript puro.
- `worker/index.js`: API de disponibilidad y reserva, preparada para una integración futura.
- `integration/Code.gs`: plantilla para **un Apps Script y una hoja nuevos**, nunca para el proyecto docente.
- `scripts/build-public.mjs`: lista explícita de los nueve archivos públicos autorizados.
- `tests/`: pruebas focalizadas de lógica y contrato.
- `docs/MEMORIA_FORMULARIO_DERECHO_v1.0.0.md`: especificación y estado persistente.

## Integración pendiente

El repositorio `CuevaBenjamin-dev/formulario-derecho` ya existe y contiene el código. El Worker `formulario-derecho` y el dominio `derecho.valana.tech` quedan para una fase posterior. Crear una hoja de Google y un Apps Script independientes, definir la agenda oficial, y proporcionar credenciales nuevas `APPS_SCRIPT_URL`, `API_SECRET` y `SPREADSHEET_ID`. El código falla sin esa configuración; nunca se conecta al formulario docente como alternativa.

Antes de publicar: definir la información de privacidad para nombre, WhatsApp, respuestas y reserva; revisar la agenda oficial y realizar pruebas de extremo a extremo con servicios nuevos. Ver [guía de integración](integration/README.md).

## Fase 02 — GitHub e integración independiente

Antes de la publicación del 2026-12-11, el repositorio GitHub todavía no existía: la consulta autenticada a `CuevaBenjamin-dev/formulario-derecho` devolvió 404 y el conector GitHub no ofrece crear repositorios. La carpeta local no tiene `.git` ni pertenece a un repositorio superior. Crear manualmente un repositorio **privado**, vacío, en `https://github.com/new`, propietario `CuevaBenjamin-dev`, nombre `formulario-derecho`, descripción «Formulario de diagnóstico y reserva de sesiones personalizadas de inteligencia artificial para estudiantes y profesionales del Derecho», rama principal `main`, sin README, licencia ni .gitignore automáticos. Después, vincular y publicar desde esta carpeta siguiendo las instrucciones de `docs/MEMORIA_FORMULARIO_DERECHO_v1.1.0.md`. No ejecutar estos pasos dentro de `formulario-docente`.

La hoja y el Apps Script independientes tampoco se crearon. Nombre recomendado de la hoja privada: «Formulario Derecho — Diagnóstico y Reservas». Crear las pestañas exactas `Respuestas` y `Disponibilidad`; los TSV, formatos, propiedades y pasos de instalación están en la memoria v1.1.0. No cargar todavía la agenda ficticia ni horarios del formulario docente.

Las consultas de solo lectura a Cloudflare no encontraron el Worker `formulario-derecho`, dominio Worker ni registro DNS `derecho.valana.tech`. `cloudflare.config.ts` conserva la configuración de Workers + Static Assets del proyecto docente con nombre, dominio y fecha de compatibilidad propios. No se creó ni desplegó ningún recurso.

## Fase 03 — Código fuente publicado

El usuario creó `CuevaBenjamin-dev/formulario-derecho` y autorizó expresamente la publicación con visibilidad pública. `main` contiene los 24 archivos fuente permitidos en el commit `e466128c1dd31bb7912c0e580ed786e6542805da`; los hashes Git de sus blobs coincidieron con los archivos locales antes de actualizar esta documentación. Esta actualización documental se registra en la memoria v1.2.0. La carpeta local sigue sin `.git`, por decisión de no ejecutar comandos en la computadora del usuario. No se crearon servicios de producción ni reservas.
