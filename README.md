# 🌸 Menú integrador · INF-5170 Laboratorio de Programación III

Aplicación web que integra todas las prácticas del laboratorio en un **menú dinámico** (cargado desde `data/menu.json`) con **login**, **CRUD**, **formulario de varias páginas** guardado en base de datos y **validador de cédula (módulo 10)**.

## Tecnologías
Node.js · Express · SQLite (better-sqlite3) · bcryptjs (contraseñas con hash) · express-session · HTML/CSS/JS.

## Uso de Inteligencia Artificial
Desarrollado con apoyo de Claude (Anthropic) para diseñar la arquitectura, generar el código base y revisarlo. (Agrega aquí tus propios prompts y ajustes.)

## Ejecutar en local
```bash
npm install
npm start        # http://localhost:3000
```
Usuario inicial: `profesora` / `uasd2026` (cámbialo con las variables `ADMIN_USER`, `ADMIN_PASS`).

## Variables de entorno
| Variable | Uso |
|---|---|
| `SESSION_SECRET` | Secreto de sesión (obligatorio en producción) |
| `ADMIN_USER` / `ADMIN_PASS` | Credenciales iniciales |
| `DB_PATH` | Ruta del archivo SQLite |

## Menú dinámico
Edita `data/menu.json`. Cada grupo tiene `titulo`, `icono` e `items`; cada item usa `url` (enlace externo, p. ej. GitHub Pages) o `ruta` (módulo interno).

## Endpoints
`POST /api/login` · `GET /api/menu` · `GET|POST|PUT|DELETE /api/registros` · `GET|POST /api/solicitudes` · `GET /api/cedula/:numero`

## Despliegue en Render
1. Sube el proyecto a GitHub.
2. En Render: *New → Web Service*, conecta el repo. Build: `npm install`. Start: `npm start`.
3. Agrega `SESSION_SECRET`, `ADMIN_USER`, `ADMIN_PASS`.
4. Nota: el plan gratuito no conserva archivos entre reinicios; para persistir datos añade un disco o usa PostgreSQL.

## Credenciales para el profesor
URL: _(pegar aquí)_ · Usuario: _(…)_ · Contraseña: _(…)_
