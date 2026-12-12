# GRUPOJAVAL - Sistema de Sufragio

Aplicación web para que el personal de GRUPOJAVAL elija a sus equipos de los distintos comités mediante sufragio. Cada proceso de elección está disponible un único día, en un horario definido.

**Autora:** Fabianna Perdomo · **Curso:** SEMINARIO II · SENATI

## Tecnologías

- Node.js + Express (API REST)
- MySQL (`mysql2`)
- HTML, CSS y JavaScript (sin frameworks) servidos por Express

## Requisitos

- Node.js 18 o superior
- MySQL 8 (o compatible) en ejecución

## Instalación

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Crear la base de datos y cargar los datos de prueba (ejecutar en este orden en MySQL):
   1. `database/db.sql` (crea la base `JAVAL` y las tablas; **elimina la base si ya existía**)
   2. `database/inserciones.sql` (30 trabajadores, 3 procesos, 12 candidatos y 36 propuestas)
3. Crear el archivo `.env` a partir de `.env.example` y completar la contraseña de MySQL:
   ```
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=tu_clave
   DB_NAME=JAVAL
   ```
4. Iniciar el servidor:
   ```bash
   npm start
   ```
5. Abrir <http://localhost:3000>

## Pantallas

| Pantalla | Qué hace |
|---|---|
| **Home** | Resumen de resultados (candidato, puntos y %) del proceso activo o de comicios pasados |
| **Trabajadores** | CRUD de trabajadores (crear, editar, eliminar) |
| **Equipos** | Candidatos y propuestas de cada proceso |
| **Sufragio** | El trabajador ingresa su DNI, elige a su candidato y confirma su voto |

## Cómo probar (fechas de los procesos)

Un proceso está **activo** solo si la fecha y hora del sistema caen dentro de su horario. Para probar cada uno, cambiar la fecha del sistema y recargar la página:

| Proceso | Fecha | Horario |
|---|---|---|
| Innovación y tecnología | 03-12-2026 | 08:00 - 12:00 |
| Bienestar y convivencia | 05-12-2026 | 08:00 - 12:00 |
| Seguridad y salud laboral | 07-12-2026 | 08:00 - 12:00 |

Fuera de esos horarios, la pantalla de Sufragio muestra "No existen comicios activos en este momento".

## Reglas implementadas

- Un proceso dura un solo día, con hora de inicio y fin. Se registra cuándo se creó, su objetivo y su periodo.
- Máximo 5 candidatos por proceso, cada uno con slogan y al menos 3 propuestas (datos cargados por script).
- Cada trabajador puede votar **una sola vez por proceso**, validado en el servidor y con una restricción `UNIQUE (idtrabajador, idproceso)` en la base de datos.
- El proceso en el que se vota lo decide el servidor según la hora actual; el navegador solo envía el DNI y el candidato.
- Se pide confirmación ("¿Está seguro...?") antes de registrar el voto.

## API

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/trabajadores` | Listar trabajadores |
| GET | `/api/trabajadores/:id` | Ver un trabajador |
| POST | `/api/trabajadores` | Crear trabajador |
| PUT | `/api/trabajadores/:id` | Editar trabajador |
| DELETE | `/api/trabajadores/:id` | Eliminar trabajador |
| GET | `/api/procesos` | Listar procesos con su estado |
| GET | `/api/procesos/activo` | Proceso activo ahora (o `null`) |
| GET | `/api/procesos/:id/candidatos` | Candidatos y propuestas de un proceso |
| POST | `/api/votos/verificar` | Verificar DNI y situación del votante |
| POST | `/api/votos` | Registrar un voto |
| GET | `/api/votos/resultados/:idproceso` | Resultados de un proceso |

## Estructura

```
├── database/        scripts SQL (tablas y datos de prueba)
├── public/          interfaz (HTML, CSS, JS)
├── src/
│   ├── app.js       servidor Express
│   ├── db.js        conexión a MySQL
│   └── routes/      trabajadores, procesos y votos
├── .env.example
└── package.json
```