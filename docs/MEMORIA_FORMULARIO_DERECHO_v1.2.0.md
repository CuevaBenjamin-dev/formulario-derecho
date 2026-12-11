# Memoria del proyecto — Inteligencia Artificial para el Derecho

- **Versión:** 1.2.0
- **Fecha:** 2026-12-11 (America/Lima)
- **Ruta:** `C:\Valana-Pruebas\benjamin-cueva\valana-comercial\formulario-derecho`
- **Estado:** código fuente publicado en GitHub público por autorización expresa; sin despliegue ni servicios reales.
- **Fuente técnica:** código local vigente de `formulario-docente` y memoria v1.5.1 consultada. El código vigente prevaleció para interfaz, navegación, animaciones y mecanismos de reserva. No se copiaron memorias históricas del producto docente.

## 1. Objetivo y público

Diagnosticar necesidades relacionadas con inteligencia artificial y reservar una sesión útil para estudiantes de Derecho, egresados, abogados en ejercicio y otras personas del ámbito jurídico. El diagnóstico recoge contexto, actividades, herramientas y expectativas; también permite detectar oportunidades para soluciones tecnológicas. No solicita documentos de identidad ni información confidencial de clientes, casos o expedientes reales.

## 2. Oferta

Una única sesión gratuita de **50 minutos exactos**, individual, virtual, en vivo y personalizada según el diagnóstico. No requiere conocimientos previos de IA. Identidad: Benjamín Cueva.

## 3. Interfaz e identidad visual

Se conservan la página única, jerarquía, navegación, componentes, transiciones y duraciones de animación de la fuente. La bienvenida presenta «INTELIGENCIA ARTIFICIAL PARA EL DERECHO», «¡Personalicemos tu sesión!», la descripción solicitada, «1–2 minutos aprox.», «Comenzar» y la nota sobre conocimientos previos. Paleta: carbón `#171717`, dorado principal `#B89A56`, dorado claro `#D4BB82`, blanco cálido `#F7F5EF`; dorado oscuro `#725B2B` para foco y elementos que requieren más contraste. Sin imágenes pesadas ni iconografía jurídica nueva. Se mantuvieron las reglas responsive y las animaciones originales.

## 4. Flujo y preguntas

Bienvenida → identificación → P01 → P02 → P03 → P04/P05 condicionales → P06 → P07 → calendario → confirmación → agradecimiento. Identificación obligatoria: nombre y apellido, WhatsApp con prefijo editable y normalización existente. No se envían datos antes de «Confirmar mi sesión».

- **P01, situación actual** (`professionalStatus`, selección única obligatoria): estudiante (`student`), egresado (`graduate`), abogado en ejercicio (`lawyer`), trabajo jurídico sin ejercer (`legal_work`), otra situación (`other`). `professionalDetail` es un campo opcional siempre disponible para especialidad, área, ciclo o contexto; sirve también para precisar «Otra situación».
- **P02, experiencia con IA** (`aiExperience`, selección única obligatoria): nunca (`never`), algunas veces (`sometimes`), frecuentemente en estudios (`frequently_studies`), frecuentemente en trabajo (`frequently_work`), frecuentemente en ambos (`frequently_both`). Conserva «Siguiente».
- **P03, actividades** (`activities`, selección múltiple obligatoria): buscar y analizar información jurídica (`legal_research`); analizar leyes, jurisprudencia y doctrina (`sources_analysis`); redactar documentos jurídicos (`legal_drafting`); leer, resumir y comprender documentos extensos (`long_documents`); revisar contratos y otros documentos (`contract_review`); analizar casos y estructurar argumentos (`case_arguments`); trabajos académicos e investigaciones (`academic_research`); organizar documentos, expedientes e información (`document_organization`); presentaciones y exposiciones (`presentations`); tareas y actividades administrativas (`administration`); otra actividad (`other`); aún no lo sé (`unknown`). `otherActivity` es opcional y se limpia al desmarcar «Otra actividad».
- **P04, frecuencia** (`frequency`, obligatoria cuando aplica): 5 o más días (`5_plus_days`), 2 a 4 días (`2_4_days`), 1 día (`1_day`), menos de 1 día (`less_than_1_day`), no lo sé (`unknown`).
- **P05, tiempo total en un día activo** (`timeSpent`, obligatoria cuando aplica): hasta 30 minutos (`up_to_30_min`), más de 30 y hasta 60 (`30_to_60_min`), más de 1 y hasta 2 horas (`1_to_2_hours`), más de 2 y hasta 4 (`2_to_4_hours`), más de 4 (`over_4_hours`), no lo sé (`unknown`).
- **P06, herramientas** (`programs`, selección múltiple opcional): Microsoft Office (`microsoft_office`), Google Workspace (`google_workspace`), ChatGPT/Claude/Gemini (`ai_chat`), lector PDF (`pdf_reader`), consulta jurídica (`legal_platforms`), gestión de expedientes o casos (`case_management`), Canva (`canva`). `otherPrograms` está siempre visible y es opcional. Se puede continuar sin respuesta.
- **P07, expectativas** (`expectations`, texto opcional): campo libre y opción de omitir. La interfaz recuerda no incluir información confidencial de clientes, casos o expedientes reales.

## 5. Lógica condicional

P01 cambia el **orden**, no la disponibilidad, de las doce opciones de P03. Estudiantes ven primero investigación académica, comprensión, casos y exposiciones; profesionales ven primero investigación jurídica, fuentes, redacción, contratos, casos, organización y administración; egresados y otros perfiles ven una mezcla. No se infiere que estudiar excluya trabajar ni que ejercer excluya estudiar. Cambiar P01 conserva las actividades válidas y las respuestas independientes.

«Aún no lo sé» excluye las demás selecciones. P04 y P05 aparecen solo si P03 incluye una actividad concreta o «Otra actividad» tiene texto. La redacción singular, doble o general se calcula a partir de las actividades elegidas; las actividades referidas se enumeran explícitamente. Cambiar el conjunto medido o el texto de «Otra actividad» invalida frecuencia y tiempo; reordenar el mismo conjunto no los invalida. P06 y P07 se conservan. El progreso, el avance y la navegación atrás siguen la ruta dinámica.

## 6. Agenda y reserva

La demostración local usa **solo horarios ficticios** del 14 al 20 de diciembre de 2026, martes, jueves y sábado, con sesiones de 50 minutos y separación de 10 minutos. No reproduce la agenda oficial docente. La interfaz identifica expresamente la agenda ficticia cuando se abre con `?demo=1` en localhost. La agenda futura deberá administrarse desde una hoja de Google independiente. Frontend, Worker y Apps Script comprueban 50 minutos; Apps Script solo expone y acepta filas de disponibilidad con esa duración. Inicio, fin, resumen y confirmación reflejan 50 minutos.

El modo de demostración almacena únicamente ID opaco de operación e ID de horario, nunca nombre, teléfono ni respuestas. Conserva idempotencia y bloqueo de horarios del prototipo. El servicio real preparado conserva bloqueo de Apps Script, hash del payload, rechazo de conflictos, validaciones del servidor, prevención de reserva duplicada por operación/horario y reintentos sin pérdida de respuestas.

## 7. Arquitectura y decisiones técnicas

HTML5, CSS nativo y JavaScript puro, sin framework ni dependencia de ejecución. `js/questions.js` define IDs y lógica; `js/app.js` conserva el estado y la navegación; `js/calendar.js` calcula horarios y comprueba duración; `js/api.js` separa demo local y API; `worker/index.js` valida las solicitudes y actúa como intermediario; `integration/Code.gs` es una plantilla nueva para almacenamiento en Sheets. `scripts/build-public.mjs` publica mediante lista explícita de nueve archivos. Se copiaron fuentes y archivos de configuración mediante lista cerrada; se excluyeron `.git`, `.dev.vars`, estados de Cloudflare, `node_modules`, `dist`, reservas, datos personales y memorias docentes.

El contrato v1 usa `participant`, `answers`, `booking`, `submissionId` y `schemaVersion`; `answers` contiene `professionalStatus`, `professionalDetail`, `aiExperience`, `activities`, `otherActivity`, `frequency`, `timeSpent`, `programs`, `otherPrograms` y `expectations`. Se adaptaron los encabezados previstos de `Respuestas` y los conjuntos de IDs de Apps Script. No se cambiaron los mecanismos generales de arquitectura.

## 8. Integración prevista

Nombres reservados para fase posterior: repositorio GitHub `formulario-derecho`, Worker `formulario-derecho`, dominio `derecho.valana.tech`. Se deberán crear una hoja y un Apps Script independientes, con `SPREADSHEET_ID`, `APPS_SCRIPT_URL` y `API_SECRET` nuevos. Ninguno existe ni está configurado aquí. El modo API falla de forma cerrada si faltan secretos. No usar servicios ni credenciales del formulario docente. Ver `integration/README.md`.

## 9. Estado y resultados comprobados

- **Pruebas focalizadas:** 17 de 17 pasan en entorno de ejecución aislado: preguntas e IDs, prioridad de P03, exclusión y limpieza, P04/P05, campos opcionales, conservación de respuestas, WhatsApp, demo, idempotencia, conflicto, validación de Apps Script, Worker y contrato HTTP.
- **Duración:** prueba de agenda local y rechazos de 35 minutos en Worker y Apps Script; la configuración y los horarios de demo son de 50 minutos.
- **Publicación:** build aislado completado con nueve archivos públicos permitidos; el `dist` generado para comprobarlo se eliminó.
- **Carga de interfaz:** módulo de `app.js` cargado y bienvenida renderizada con un DOM simulado aislado.
- **Legibilidad:** cálculo estático de contraste: dorado sobre carbón 6,65:1; dorado claro sobre carbón 9,59:1; texto secundario sobre blanco cálido 6,43:1; dorado oscuro sobre blanco cálido 5,93:1. La hoja conserva 12 reglas `@media` y duraciones de animación originales.
- **Referencia docente:** escaneo de fuentes y configuración sin referencias funcionales heredadas; solo la documentación menciona al proyecto de origen para prohibir su reutilización como servicio.
- **Vigencia del código base:** el commit más reciente consultado en GitHub fue `a99a534566be5d3b528f67520b27662d6d60d564`; `js/app.js`, `js/config.js` e `integration/Code.gs` del proyecto local coincidían con ese commit. El `HEAD` local del proyecto docente sigue en `e13f4666d9b552ff982aee2574682e8d116837b8`; no se alteró su historial ni sus archivos.

No se controló el navegador o escritorio del usuario, por lo que no se realizó una inspección visual interactiva en móvil o escritorio. No hubo solicitudes a producción ni reservas reales.

## 10. Pendientes y roadmap

1. Revisar visualmente el flujo en un navegador local y distintos tamaños, con autorización o manualmente.
2. Definir agenda oficial, fechas vigentes y zona horaria.
3. Crear Google Sheets y Apps Script independientes, configurar encabezados y ejecutar `setupSpreadsheet()` en el proyecto nuevo.
4. Crear credenciales nuevas, configurar Worker y probar disponibilidad, duración, conflictos e idempotencia con datos ficticios.
5. Definir la información de privacidad para publicar; revisar observabilidad del Worker y configuración de despliegue.
6. Crear repositorio remoto, conectar dominio y desplegar solo en una intervención posterior autorizada.

El proyecto docente permanece separado. Esta memoria describe únicamente el nuevo producto.

## 11. Fase 02 — GitHub e integración independiente (2026-12-11)

**Estado real:** GitHub respondió 404 para `CuevaBenjamin-dev/formulario-derecho`; la conexión autenticada corresponde a `CuevaBenjamin-dev`, pero el conector no expone una operación para crear repositorios. No existe commit inicial. La carpeta nueva carece de `.git` propio y los directorios superiores comprobados tampoco tienen `.git`. No se ejecutaron comandos Git en la computadora. No se creó Google Sheets, Apps Script, Worker ni DNS.

### Repositorio y vinculación manual

En `https://github.com/new`: propietario `CuevaBenjamin-dev`; nombre `formulario-derecho`; descripción exacta: «Formulario de diagnóstico y reserva de sesiones personalizadas de inteligencia artificial para estudiantes y profesionales del Derecho.»; visibilidad **Private**; repositorio vacío, sin README, licencia ni .gitignore generados. Configurar `main` como rama principal. Desde **la carpeta nueva**, tras verificar la ruta, ejecutar:

```powershell
git init -b main
git remote add origin https://github.com/CuevaBenjamin-dev/formulario-derecho.git
git add -- .gitignore README.md index.html package.json package-lock.json cloudflare.config.ts wrangler.config.ts dev.vars.example assets css js worker integration scripts tests docs
git status --short
git commit -m "Initial legal AI diagnostic form"
git push -u origin main
```

La lista explícita evita añadir `.dev.vars`, `node_modules`, `dist`, reservas y estados locales. Si Git pide identidad, configurarla antes del commit. El repositorio vacío evita sobreescribir archivos locales. No vincular a la rama o URL del proyecto docente. Después del push, verificar `main` y la lista de archivos en GitHub.

### Google Sheets privado: estructura exacta

Nombre recomendado: **Formulario Derecho — Diagnóstico y Reservas**. Pestañas exactas: `Respuestas` y `Disponibilidad`. En `Respuestas!A1`, pegar esta fila TSV de **19 columnas**, en orden:

```tsv
ID de reserva	Fecha de registro	Nombre y apellido	WhatsApp	Situación en Derecho	Especialidad o contexto	Experiencia con IA	Actividades a facilitar	Otra actividad	Frecuencia	Tiempo invertido	Programas habituales	Otros programas	Expectativas	Fecha de sesión	Hora de inicio	Hora de finalización	Estado de reserva	Contactado por WhatsApp
```

En `Disponibilidad!A1`, pegar esta fila TSV de **4 columnas**:

```tsv
Fecha	Inicio	Fin	Estado
```

`setupSpreadsheet()` verifica ambos encabezados y agrega al final de `Respuestas` solo las columnas técnicas faltantes: `submissionId`, `slotId`, `schemaVersion`, `payloadHash`. Con los 19 encabezados base, quedan en T–W. Si alguna ya existe, conserva su posición y agrega solo las faltantes; la prueba existente confirma idempotencia. Formatea la columna D (WhatsApp) y las técnicas como texto, y `Disponibilidad!A:C` como texto. Guardar WhatsApp con `+` y código internacional, nunca como número. Fecha de disponibilidad: `AAAA-MM-DD`; inicio y fin: `HH:mm` en 24 horas; zona horaria `America/Lima`. Estado manual: `DISPONIBLE` o `BLOQUEADO`; las fórmulas calculan `RESERVADO` y `PASADO`. Cada diferencia entre fin e inicio debe ser **50 minutos exactos**. Dejar `Disponibilidad` sin filas de agenda hasta recibir los horarios oficiales.

Correspondencia: C=`participant.fullName`, D=`participant.whatsapp`, E=`answers.professionalStatus`, F=`answers.professionalDetail`, G=`answers.aiExperience`, H=`answers.activities`, I=`answers.otherActivity`, J=`answers.frequency`, K=`answers.timeSpent`, L=`answers.programs`, M=`answers.otherPrograms`, N=`answers.expectations`; O–Q son fecha, inicio y fin de `booking`. A, B, R y S son ID, registro, estado y contacto. La disponibilidad devuelve solo fecha, horario, zona y estado, sin datos del participante.

### Apps Script independiente

En la **hoja jurídica nueva**, abrir Extensiones → Apps Script, crear el proyecto propio y sustituir su `Code.gs` con `integration/Code.gs` de esta carpeta. Ajustar la zona horaria del proyecto a `America/Lima`. En Propiedades del proyecto → Propiedades de secuencia de comandos, crear `SPREADSHEET_ID` con el ID de la hoja nueva y `API_SECRET` con un secreto aleatorio nuevo; no copiar valores docentes. Ejecutar `setupSpreadsheet()` una vez, autorizar los permisos y comprobar las cuatro columnas técnicas; una segunda ejecución no debe duplicarlas. Solo después de definir la agenda oficial, cargar turnos de 50 minutos sin superposición con sesiones docentes, incluidas las segundas sesiones. Para la integración futura, implementar con Implementar → Nueva implementación → Aplicación web, «Ejecutar como: yo» y acceso «Cualquier persona» (incluidos visitantes sin sesión, equivalente a ANYONE_ANONYMOUS), ya que el Worker llama sin cuenta Google; proteger doPost con el API_SECRET nuevo, copiar su URL nueva en el secreto `APPS_SCRIPT_URL` del Worker y configurar el mismo `API_SECRET` nuevo allí. Comprobar disponibilidad, conflicto, idempotencia y no exposición de datos personales con datos ficticios antes de publicar.

El código vigente usa `participant` y los IDs jurídicos, valida respuestas y 50 minutos, exige `API_SECRET`, escribe una fila por reserva bajo `LockService`, compara `payloadHash` para idempotencia y bloquea turnos ocupados, bloqueados o pasados. Esas garantías están cubiertas por las 17 pruebas aprobadas de la fase anterior; no hubo cambios funcionales ni se repitió la batería.

### Cloudflare y pendientes

Consulta de solo lectura en la cuenta y zona `valana.tech`: no hay Worker `formulario-derecho`, dominio Worker `derecho.valana.tech` ni registro DNS con ese nombre. Son nombres libres según el estado consultado, sin reserva de nombre garantizada. `wrangler.config.ts`, `scripts/build-public.mjs` y `package.json` son iguales a los del despliegue docente; `cloudflare.config.ts` solo cambia nombre, dominio y fecha de compatibilidad. Se mantiene Workers + Static Assets y Workers Builds como procedimiento previsto. No se configuró Builds ni se desplegó.

**Pendientes estrictos:** crear el repositorio privado vacío y ejecutar la vinculación/publicación manual anterior; definir la agenda oficial; crear hoja y Apps Script nuevos, sus secretos e integración; después configurar Workers Builds y solicitar despliegue en una fase posterior.

## 12. Fase 03 — Publicación de código fuente (2026-12-11)

El usuario creó manualmente el repositorio `https://github.com/CuevaBenjamin-dev/formulario-derecho` y autorizó expresamente publicar con visibilidad **pública** tras comprobarla en GitHub. La cuenta conectada tiene `push` y `admin`; la rama principal es `main`. El conector creó un primer commit de inicialización `8b9147ebf7b584d3d6562ab0104abb9c4d7d55f1` y después publicó el árbol de 24 archivos fuente en `e466128c1dd31bb7912c0e580ed786e6542805da`. La lectura remota de `main` devolvió 24 blobs y todos sus SHA de Git coincidieron con los archivos locales antes de la actualización documental. Se excluyeron `.dev.vars`, `.env` real, `node_modules`, `dist`, estados de Cloudflare, reservas, referencias visuales e historial Git docente. El archivo `dev.vars.example` contiene solo valores vacíos. Un aparente patrón de credencial en `package-lock.json` era el hash de integridad de una dependencia.

Esta actualización del README y de la memoria se incorpora en un commit documental posterior al commit de código, verificado antes del cierre. No se ejecutaron comandos en la computadora del usuario; la carpeta `formulario-derecho` sigue sin `.git` local.

### Vinculación local tras la publicación

Desde la carpeta `C:\Valana-Pruebas\benjamin-cueva\valana-comercial\formulario-derecho`, verificar primero que no exista `.git`. Para adoptar el historial remoto sin sobrescribir los archivos locales: `git init -b main`, `git remote add origin https://github.com/CuevaBenjamin-dev/formulario-derecho.git`, `git fetch origin main`, `git reset --mixed origin/main`, `git status --short --branch`. El `reset --mixed` mueve la referencia local al commit remoto y conserva intactos los archivos de trabajo; cualquier diferencia local queda visible en `git status`. No ejecutar estos comandos dentro de `formulario-docente`.

### Orden exacto para Apps Script nuevo

1. Crear una hoja de Google **privada y nueva** con las pestañas `Respuestas` y `Disponibilidad`; pegar los TSV exactos de la sección 11 en A1. Dejar la agenda sin filas hasta definir horarios oficiales de 50 minutos en `America/Lima`, sin superponerse con las sesiones docentes, incluidas las segundas sesiones.
2. Desde esa hoja nueva, abrir Extensiones → Apps Script. En el proyecto nuevo, sustituir `Code.gs` por `integration/Code.gs` de esta carpeta y guardar. Configurar la zona horaria del proyecto como `America/Lima`.
3. En Propiedades del proyecto → Propiedades de secuencia de comandos, definir `SPREADSHEET_ID` con el ID **nuevo** y `API_SECRET` con un secreto aleatorio **nuevo**. No reutilizar ninguna propiedad docente.
4. Ejecutar `setupSpreadsheet()`, autorizar el acceso a la hoja nueva y verificar que se añadieron `submissionId`, `slotId`, `schemaVersion` y `payloadHash` sin duplicados. Esta función exige que existan primero ambas pestañas y sus encabezados correctos.
5. Solo después de aprobar la agenda oficial, cargar filas con fecha `AAAA-MM-DD`, inicio y fin `HH:mm`, diferencia exacta de 50 minutos y estado `DISPONIBLE` o `BLOQUEADO`. Comprobar manualmente conflictos con la agenda docente.
6. En una fase posterior, usar Implementar → Nueva implementación → Aplicación web; ejecutar como propietario y permitir solicitudes sin sesión de Google. Conservar la URL `/exec` nueva (no la URL `/dev`). El `doPost` exige `API_SECRET`; no compartir la hoja. Configurar en el Worker nuevo los secretos `APPS_SCRIPT_URL` y el mismo `API_SECRET` nuevo. Probar con datos ficticios antes de desplegar.

No se creó la hoja, el Apps Script, el Worker, los secretos, el dominio ni una reserva durante esta fase.
