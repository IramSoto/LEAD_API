# Leads API

Proyecto realizado para una prueba tecnica.

API REST para un mini CRM de leads. Incluye autenticacion con JWT, CRUD de leads, actividades/notas, filtros y un webhook para recibir leads externos.

## Stack

- Node.js
- TypeScript
- Express
- PostgreSQL con Docker
- Prisma ORM
- JWT
- bcryptjs
- Zod

## Requisitos

- Node.js 20+
- npm
- Docker

## Base de datos con Docker

Para levantar PostgreSQL en Docker:

```bash
docker run --name leads-api-db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=leads_api \
  -p 5433:5432 \
  -d postgres:15-alpine
```

Si ya tienes un contenedor de PostgreSQL corriendo, no necesitas crear otro. Solo asegúrate de tener una base de datos llamada `leads_api` y ajusta el puerto en `DATABASE_URL`.

Ejemplo para crear la base dentro de un contenedor existente:

```bash
docker exec -it <nombre-del-contenedor> createdb -U postgres leads_api
```

## Variables de entorno

Copia el archivo de ejemplo:

```bash
cp .env.example .env
```

Ejemplo de `.env` para desarrollo local:

```env
PORT=3000
DATABASE_URL="postgresql://postgres:postgres@localhost:5433/leads_api?schema=public"
JWT_SECRET="change-me"
JWT_EXPIRES_IN="1d"
WEBHOOK_API_KEY="Prueba_Lead_Api"
```

Para Este caso en particular deje los valores expuestos en `.env.example`. El archivo `.env` real no deberia subirse a git.

## Instalacion

```bash
npm install
npm run prisma:generate
npm run prisma:migrate -- --name init
```

## Ejecutar el proyecto

Modo desarrollo:

```bash
npm run dev
```

Compilar:

```bash
npm run build
```

Ejecutar compilado:

```bash
npm start
```

Base URL:

```text
http://localhost:3000
```

## Healthcheck

```http
GET /health
```

Respuesta:

```json
{
  "status": "ok"
}
```

## Autenticacion

Registrar usuario:

```http
POST /api/auth/register
```

```json
{
  "name": "Iram Alfaro",
  "email": "iram@example.com",
  "password": "password123"
}
```

Login:

```http
POST /api/auth/login
```

```json
{
  "email": "iram@example.com",
  "password": "password123"
}
```

Las rutas protegidas usan:

```http
Authorization: Bearer <token>
```

## Rutas principales

```http
GET /api/leads
POST /api/leads
GET /api/leads/:id
PUT /api/leads/:id
PATCH /api/leads/:id/status
DELETE /api/leads/:id
GET /api/leads/:leadId/activities
POST /api/leads/:leadId/activities
POST /api/webhooks/leads
```

El webhook usa API key:

```http
x-api-key: Prueba_Lead_Api
```

## Postman

El proyecto puede incluir una coleccion de Postman exportada en:

```text
postman/Lead API.postman_collection.json
```

Para usarla:

1. Importa la coleccion en Postman.
2. Crea una variable llamada `token`.
3. Ejecuta `POST /api/auth/login`.
4. El script post-response del login guarda el JWT en `token`.
5. Las rutas protegidas usan `Authorization: Bearer {{token}}`.

La URL local y la API key del webhook quedaron configuradas directamente en la coleccion para simplificar la prueba.

## Estructura

```text
src/
├── controllers/
├── services/
├── routes/
├── middlewares/
├── schemas/
├── database/
├── helpers/
├── errors/
├── app.ts
└── server.ts
```

Los controllers manejan HTTP (`req`, `res`, status codes). Los services contienen la logica de negocio y usan Prisma directamente.
