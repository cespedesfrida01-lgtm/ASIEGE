# Sitio web ASIEGE — Arquitectura de contenido

> Documento base para definir qué contendrá cada apartado del sitio.
> Este mapa define **jerarquía, contenido y funcionalidades**; la ubicación en el sitio (menú, pie de página, etc.) se decidirá después.

## Leyenda de funcionalidades

Cada apartado indica qué necesita más allá de mostrar contenido estático:

| Marca | Significado |
|---|---|
| 🔐 | Requiere **inicio de sesión** (contenido solo para miembros) |
| 📝 | Incluye un **formulario** que guarda información en base de datos |
| 📤 | Permite **subir archivos** (fotografía, documentos) |
| 🗄️ | Contenido **dinámico**: se lee de una base de datos o CMS y lo administra el equipo de ASIEGE |
| ⚙️ | Proceso **automático** (generar certificados, enviar correos, etc.) |
| 🔒 | Apartado **bloqueado** por ahora (a futuro) |

Las marcas con *(sugerido)* son funcionalidades que se infieren de lo que describiste y conviene confirmar.

---

## 1. ASIEGE

### 1.1 ¿Quiénes somos?
- Historia
- Misión
- Visión
- Valores
- Objetivos
- Alcance en Iberoamérica

### 1.2 Organización 🗄️ *(sugerido)*
- Mesa directiva
- Comités
- Coordinadores
- Representaciones nacionales

### 1.3 Documentos institucionales 🗄️ *(sugerido)*
- Estatutos
- Reglamentos
- Códigos de ética
- Comunicados

---

## 2. Comunidad

### 2.1 Mapa de nuestra comunidad 🗄️
- Asociaciones aliadas
- Países de Iberoamérica que pertenecen a la comunidad
- Profesionales
- Eventos por país

**Funcionalidad:** mapa interactivo alimentado por una base de datos (países, asociaciones, profesionales y eventos con su ubicación).

### 2.2 Conoce a nuestra comunidad 🗄️
- Profesionales destacados
- Coordinadores
- Embajadores
- Asociaciones colaboradoras

---

## 3. Colaboraciones

- Convenios
- Colaboraciones científicas

---

## 4. Membresía

### 4.1 ¿Por qué pertenecer?
- Educación continua
- Acceso a contenidos
- Descuentos
- Eventos
- Networking
- Proyectos
- Recursos exclusivos

### 4.2 Tipos de membresía
- Profesional
- Estudiante
- Internacional
- Institucional

---

## 5. Registro 📝 📤 ⚙️

Alta de nuevos miembros.

**Datos a capturar** *(sugerido, por definir)*:
- Datos personales y de contacto
- País y especialidad
- Tipo de membresía (profesional, estudiante, internacional, institucional)
- Institución o lugar de trabajo

**Archivos a subir:**
- 📤 Fotografía
- 📤 Documentos de comprobación según el tipo de membresía *(por definir cuáles)*

**Procesos:**
- ⚙️ Creación de cuenta (usuario y contraseña)
- ⚙️ Correo de confirmación
- ⚙️ Validación o aprobación del registro por parte de ASIEGE *(sugerido)*
- Pago de membresía *(por definir si se hará en el sitio)*

---

## 6. Mi perfil 🔐

*(Área de acceso para miembros)*

- Datos del miembro y fotografía (editables) 📝 📤
- Cursos certificados 🗄️
- Eventos inscritos 🗄️
- Recursos exclusivos 🗄️

---

## 7. Eventos

### 7.1 Eventos 🗄️ 📝
- Avisos
- Webinars
- Congresos
- Talleres
- Simposios

**Funcionalidad:** inscripción a eventos 📝 (con o sin cuenta, por definir). Las inscripciones se reflejan en *Mi perfil → Eventos inscritos*.

### 7.2 Calendario ASIEGE 🗄️
- Visualización de todos los eventos por mes
- Filtro por categoría

### 7.3 Eventos anteriores 🗄️
- Fotografías
- Videos
- Presentaciones
- Memorias

### 7.4 Eventos de asociaciones aliadas 🗄️
- Difusión científica
- Convocatorias

---

## 8. Educación

### 8.1 Cursos 🗄️ 📝
- Cursos disponibles
- Próximos cursos
- Cursos anteriores

**Funcionalidad:** inscripción a cursos 📝 (requiere cuenta 🔐 *(sugerido)*). Se refleja en *Mi perfil*.

### 8.2 Webinars 🗄️
- Próximos
- Anteriores
- Grabaciones 🔐 *(por definir si son solo para miembros)*

### 8.3 Programas de formación 🗄️
- Gastroenterología
- Endoscopía
- Seguridad del paciente
- Reprocesamiento
- Nuevas tecnologías
- Otros

### 8.4 Material 🗄️
- Presentaciones
- Infografías
- Videos
- Guías
- Descargas 🔐 *(por definir qué material es abierto y cuál exclusivo para miembros)*

### 8.5 Evaluaciones y certificaciones 🔐 ⚙️
- Evaluaciones 📝
- Constancias ⚙️
- Certificados ⚙️
- Consulta de certificados (verificación pública por folio) 🗄️

**Funcionalidad:** el sistema genera constancias y certificados con los datos del miembro (nombre, curso, fecha, folio) y los guarda en su perfil.

---

## 9. Biblioteca

### 9.1 Biblioteca científica 🗄️
- Artículos científicos
- Guías y consensos
- Revisiones
- Documentos técnicos
- Documentos normativos
- Recursos de interés

### 9.2 Contenido ASIEGE 🗄️
- Artículos de ASIEGE
- Boletines
- Infografías
- Videos educativos
- Podcast
- Blog ASIEGE

### 9.3 Buscador 🗄️
- Búsqueda por:
  - Tema
  - Autor
  - Tipo de documento
  - Año
  - Especialidad
- **A futuro:** chatbot para realizar la búsqueda de forma conversacional, como alternativa al buscador tradicional.

**Funcionalidad:** cada documento se guarda con sus datos (tema, autor, tipo, año, especialidad) para poder filtrarlo.

---

## 10. Para profesionales 🔒

> **Estado:** bloqueado (candado) y sin contenido por ahora.
> Se mantiene en la arquitectura como proyecto a futuro; se activará cuando la asociación crezca y haya información para publicar.

Áreas previstas *(probablemente 🔐 solo miembros)*:
- Investigación
- Endoscopía
- Gastroenterología
- Reprocesamiento
- Seguridad del paciente
- Gestión
- Educación

---

## 11. Contacto

- Correo electrónico general de la asociación
- Redes sociales
- Formulario de contacto 📝 *(sugerido, opcional)*

---

# Resumen técnico: dónde se necesita backend

## Puntos de registro y captura de datos

| Dónde | Qué se captura | Archivos |
|---|---|---|
| Registro | Datos del miembro y tipo de membresía | 📤 Fotografía, documentos de comprobación |
| Mi perfil | Edición de datos | 📤 Fotografía |
| Inscripción a eventos | Datos del asistente | — |
| Inscripción a cursos | Datos del alumno | — |
| Evaluaciones | Respuestas y calificación | — |
| Contacto *(sugerido)* | Nombre, correo, mensaje | — |

## Contenido que debe administrarse (CMS o base de datos)
- Mapa de comunidad (países, asociaciones, profesionales)
- Organización (mesa directiva, comités, coordinadores, representaciones)
- Documentos institucionales
- Eventos y calendario (incluidos los de asociaciones aliadas)
- Eventos anteriores (fotos, videos, memorias)
- Cursos, webinars y programas de formación
- Material educativo
- Biblioteca científica y contenido ASIEGE
- Certificados emitidos

## Funciones de cuenta y acceso
- Registro e inicio de sesión
- Recuperación de contraseña
- Niveles de acceso según tipo de membresía *(sugerido)*
- Panel de administración para el equipo de ASIEGE *(sugerido)*

## Procesos automáticos
- Correos de confirmación (registro, inscripción)
- Generación de constancias y certificados
- Verificación pública de certificados por folio

---

## Notas pendientes por definir

- Ubicación de cada apartado dentro del sitio (menú principal, secundario, pie de página)
- Qué documentos se piden para cada tipo de membresía
- Si habrá pago en línea de membresías o cursos
- Qué contenido es abierto y cuál exclusivo para miembros
- Quién administrará el contenido del sitio y con qué herramienta
- Textos, imágenes y archivos que necesita cada apartado
