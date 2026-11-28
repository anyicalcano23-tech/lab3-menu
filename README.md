# 🌸 Menú integrador · INF-5170 Laboratorio de Programación III

**Estudiante:** Anyi Carelis Calcaño López · **Matrícula:** 100730165

Aplicación web que integra todas las prácticas del laboratorio en un **menú dinámico** (cargado desde `data/menu.json`), con **login**, **formulario de varias páginas** guardado en base de datos, **CRUD** y **validador de cédula (módulo 10)**.

## Acceso para revisión
- **URL:** https://lab3-menu.onrender.com
- **Usuario:** `profesora`
- **Contraseña:** `uasd2026`

> Nota: al usar el plan gratuito de Render, si el sitio estuvo inactivo la primera carga puede tardar cerca de un minuto.

## Requisitos del trabajo
| Requisito | Dónde se cumple |
|---|---|
| Login con usuario y contraseña | `POST /api/login` (contraseñas con hash y sesión) |
| Formulario de varias páginas guardado en BD | Módulo "Formulario de varias páginas" → tabla `solicitudes` |
| Menú usando el ejercicio de menú dinámico | `data/menu.json` → `GET /api/menu` |
| Todo montado en la Web | https://lab3-menu.onrender.com |
| Uso de herramientas de IA como apoyo | Sección siguiente |
| Proyecto en GitHub y documentado | Este repositorio |

## Uso de Inteligencia Artificial
Como pide el trabajo, se utilizó **Claude (Anthropic)** como herramienta de apoyo en el desarrollo del proyecto.

## Tecnologías
Node.js · Express · SQLite (`node:sqlite`) · bcryptjs · express-session · HTML/CSS/JavaScript.

## Menú dinámico
Las opciones se definen en `data/menu.json`. Cada grupo tiene `titulo`, `icono` e `items`, y cada item usa `url` (enlace externo) o `ruta` (módulo interno). Con `"nueva": true` se abre en una pestaña nueva.

## Ejecutar en local
Requiere Node.js 22.5 o superior.
```bash
npm install
npm start        # http://localhost:3000
```

## Despliegue
Publicado en Render (Web Service). Build: `npm install` · Start: `npm start` · Variables: `NODE_VERSION=22` y `SESSION_SECRET`.