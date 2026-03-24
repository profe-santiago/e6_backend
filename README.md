# Scaffolding: Express + Prisma + JWT + PostgreSQL
### Arquitectura Multicapa · TypeScript · DSD-2303

> **¿Cuándo usar este enfoque?**  
> Proyectos Node.js donde se necesita una API REST con tipado estático, validación robusta y un ORM moderno. Express es minimalista por diseño — la arquitectura multicapa agrega la estructura que el framework no impone por sí solo.

---

## Diferencia clave vs. FastAPI y Django

| | Express + Prisma | FastAPI | Django |
|---|---|---|---|
| Lenguaje | TypeScript / Node.js | Python | Python |
| ORM | Prisma (schema declarativo) | SQLAlchemy | Django ORM |
| Migraciones | `prisma migrate dev` | `alembic upgrade head` | `manage.py migrate` |
| Validación | Zod | Pydantic | DRF Serializers |
| Documentación | swagger-jsdoc + swagger-ui-express | Swagger integrado en `/docs` | drf-spectacular |
| Servidor dev | `tsx watch` | `uvicorn --reload` | `manage.py runserver` |
| Tipado | Estático (TypeScript) | Estático (Pydantic) | Dinámico |

---

## Stack

**Dependencias de producción:**

| Librería | Versión | Propósito |
|---|---|---|
| express | 5.x | Framework HTTP |
| @prisma/client | 7.x | ORM — cliente generado con tipos automáticos |
| @prisma/adapter-pg | 7.x | Adaptador PostgreSQL para PrismaClient en runtime |
| jsonwebtoken | 9.x | Generación y validación de JWT |
| bcryptjs | 3.x | Hash de contraseñas |
| dotenv | 16.x | Carga variables desde `.env` |
| cors | 2.x | Cabeceras CORS |
| zod | 3.x | Validación de requests en runtime |
| swagger-jsdoc | 6.x | Genera spec OpenAPI desde comentarios JSDoc |
| swagger-ui-express | 5.x | Sirve Swagger UI |

**Dependencias de desarrollo:**

| Librería | Propósito |
|---|---|
| prisma | CLI: migraciones y generación del cliente |
| typescript | Compilador TypeScript |
| tsx | Servidor de desarrollo con recarga automática |
| @types/express | Tipos para Express |
| @types/node | Tipos para Node.js |
| @types/jsonwebtoken | Tipos para jsonwebtoken |
| @types/bcryptjs | Tipos para bcryptjs |
| @types/cors | Tipos para cors |
| @types/swagger-jsdoc | Tipos para swagger-jsdoc |
| @types/swagger-ui-express | Tipos para swagger-ui-express |

---

## Estructura de Carpetas

```
mi_proyecto/
├── src/
│   ├── app.ts                  ← Crea Express, registra middlewares y routers
│   ├── server.ts               ← Punto de entrada: levanta el servidor HTTP
│   ├── config.ts               ← Variables de entorno validadas con Zod
│   │
│   └── users/
│       ├── user.router.ts      ← Endpoints HTTP, recibe y responde requests   ⚠️ crear manualmente
│       ├── user.schema.ts      ← Validación Zod de entradas                   ⚠️ crear manualmente
│       ├── user.service.ts     ← Lógica de negocio                             ⚠️ crear manualmente
│       ├── user.repository.ts  ← Acceso a datos, abstrae Prisma                ⚠️ crear manualmente
│       └── user.types.ts       ← Interfaces y tipos TypeScript del dominio     ⚠️ crear manualmente
│
├── prisma/
│   ├── schema.prisma           ← Definición del modelo de BD y datasource
│   └── migrations/             ← Generado automáticamente por Prisma
│
├── prisma.config.ts            ← Configuración de conexión para Prisma 7
├── .env
├── .env.example
├── .gitignore
├── tsconfig.json
├── package.json
└── README.md
```

> **¿Por qué no hay `user.model.ts` con clases ORM?**  
> En Prisma, el modelo de BD se define en `schema.prisma`. El cliente generado (`@prisma/client`) exporta automáticamente los tipos correspondientes. `user.types.ts` contiene solo las interfaces y tipos propios del dominio (DTOs) que Prisma no genera.

---

## Arquitectura Multicapa

| Capa | Archivo | Responsabilidad |
|------|---------|-----------------|
| Router | `user.router.ts` | Endpoints HTTP, recibe y responde requests |
| Schema | `user.schema.ts` | Valida entradas con Zod |
| Servicio | `user.service.ts` | Lógica de negocio |
| Repositorio | `user.repository.ts` | Acceso a datos, abstrae Prisma |
| Tipos | `user.types.ts` | Interfaces y DTOs del dominio |

---

## Paso a Paso

### 1. Inicializar el proyecto

```bash
mkdir mi_proyecto && cd mi_proyecto

npm init -y
```

### 2. Instalar dependencias

```bash
# Producción
npm install express @prisma/client @prisma/adapter-pg \
            jsonwebtoken bcryptjs dotenv cors zod \
            swagger-jsdoc swagger-ui-express

# Desarrollo
npm install -D prisma typescript tsx \
  @types/express @types/node @types/jsonwebtoken \
  @types/bcryptjs @types/cors \
  @types/swagger-jsdoc @types/swagger-ui-express
```

### 3. Inicializar TypeScript y Prisma

```bash
npx tsc --init

npx prisma init
```

### 4. Scaffolding de carpetas y archivos

```bash
mkdir -p src/users

touch src/app.ts src/server.ts src/config.ts

touch src/users/user.router.ts
touch src/users/user.schema.ts
touch src/users/user.service.ts
touch src/users/user.repository.ts
touch src/users/user.types.ts

touch .env.example .gitignore
```

---

## Archivos de Configuración

### `.env`
```ini
DATABASE_URL=postgresql://testuser:testuser@localhost:5432/express_db
JWT_SECRET=MySecretKeyForExpressApp
JWT_EXPIRES_IN=30m
PORT=3000
NODE_ENV=development
APP_NAME=My Express App
APP_DESCRIPTION=A simple Express app
APP_VERSION=1.0.0
```

> ⚠️ La contraseña en `DATABASE_URL` **no debe contener caracteres especiales** (acentos, ñ, símbolos). Prisma construye la cadena de conexión directamente desde esta URL — una contraseña con caracteres fuera del rango ASCII puede romper la conexión.

### `.env.example`
```ini
DATABASE_URL=
JWT_SECRET=
JWT_EXPIRES_IN=
PORT=
NODE_ENV=
APP_NAME=
APP_DESCRIPTION=
APP_VERSION=
```

### `.gitignore`
```
node_modules/
dist/
.env
.DS_Store
/generated/prisma
```

### `tsconfig.json`

Reemplazar el contenido generado por `npx tsc --init` con:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### `package.json` — agregar scripts

```json
{
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js"
  }
}
```

> `tsx watch` reinicia el proceso al cambiar archivos — equivalente al `--reload` de uvicorn.

### `src/config.ts`

```typescript
// Carga y valida todas las variables de entorno al arrancar la app.
// Si falta alguna variable requerida, la app lanza un error antes de levantar el servidor.

import { z } from 'zod';
import dotenv from 'dotenv';

dotenv.config();

const envSchema = z.object({
  DATABASE_URL:     z.string().url(),
  JWT_SECRET:       z.string().min(1),
  JWT_EXPIRES_IN:   z.string().min(1),
  PORT:             z.string().default('3000'),
  NODE_ENV:         z.enum(['development', 'production', 'test']),
  APP_NAME:         z.string().min(1),
  APP_DESCRIPTION:  z.string().min(1),
  APP_VERSION:      z.string().min(1),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('❌ Variables de entorno inválidas:');
  console.error(parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const config = parsed.data;
```

> **¿Por qué Zod en `config.ts`?**  
> Igual que `pydantic-settings` en FastAPI, Zod valida cada variable al arrancar. Si falta `JWT_SECRET` o `DATABASE_URL`, la app termina con un error claro antes de aceptar cualquier request.

### `prisma/schema.prisma`

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
}

model User {
  id        Int      @id @default(autoincrement())
  name      String   @db.VarChar(100)
  email     String   @unique @db.VarChar(255)
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())

  @@map("users")
}
```

> **`@@map("users")`** — mapea el modelo `User` a la tabla `users` en PostgreSQL, siguiendo la convención de nombres en snake_case para la BD.  
> ⚠️ A partir de **Prisma 7**, la propiedad `url` ya no se define en `schema.prisma`. La URL de conexión se mueve a `prisma.config.ts`.

### `prisma.config.ts`

```typescript
// A partir de Prisma 7, este archivo centraliza la configuración de conexión
// para Prisma Migrate y Prisma Client.
// Debe estar en la raíz del proyecto (junto a package.json).

import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: env('DATABASE_URL'),
  },
});
```

> **¿Por qué `env('DATABASE_URL')` en lugar de `process.env.DATABASE_URL`?**  
> El helper `env()` de `prisma/config` lanza un error claro si la variable no está definida, antes de que Prisma intente conectarse. Es equivalente al comportamiento de `pydantic-settings` en FastAPI.

### `src/app.ts`

```typescript
// Configura la instancia de Express: middlewares, rutas y Swagger.
// No levanta el servidor — eso lo hace server.ts.

import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';
import { config } from './config';
import { userRouter } from './users/user.router';

export const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json());

// Swagger
const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title:       config.APP_NAME,
      description: config.APP_DESCRIPTION,
      version:     config.APP_VERSION,
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type:         'http',
          scheme:       'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  apis: ['./src/**/*.router.ts'],  // Lee los comentarios JSDoc de todos los routers
});

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routers versionados
app.use('/api/v1/users', userRouter);
```

### `src/server.ts`

```typescript
// Punto de entrada del servidor.
// Importa la app configurada y la pone a escuchar en el puerto definido en .env.

import { app } from './app';
import { config } from './config';

const PORT = parseInt(config.PORT, 10);

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📄 Swagger UI en http://localhost:${PORT}/api/docs`);
});
```

---

## Esqueleto de Capas — Arquitectura Multicapa

### `src/users/user.types.ts`
```typescript
// Interfaces y DTOs del dominio User.
// Los tipos del modelo de BD los exporta @prisma/client automáticamente.

export interface CreateUserDto {
  name:  string;
  email: string;
}

export interface UserResponse {
  id:        number;
  name:      string;
  email:     string;
  isActive:  boolean;
  createdAt: Date;
}
```

### `src/users/user.schema.ts`
```typescript
// Esquemas Zod para validar el body de los requests.
// Zod valida en runtime; TypeScript infiere los tipos en tiempo de compilación.

import { z } from 'zod';

export const createUserSchema = z.object({
  name:  z.string().min(1, 'El nombre es requerido').max(100),
  email: z.string().email('Email inválido'),
});

// Tipo inferido automáticamente desde el schema
export type CreateUserInput = z.infer<typeof createUserSchema>;
```

### `src/users/user.repository.ts`
```typescript
// Acceso a datos. Abstrae Prisma del resto de la aplicación.
// Solo esta capa conoce @prisma/client.

import { PrismaClient, User } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { CreateUserDto } from './user.types';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma   = new PrismaClient({ adapter });

export const userRepository = {
  findAll: (): Promise<User[]> => {
    return prisma.user.findMany({ orderBy: { createdAt: 'desc' } });
  },

  findById: (id: number): Promise<User | null> => {
    return prisma.user.findUnique({ where: { id } });
  },

  findByEmail: (email: string): Promise<User | null> => {
    return prisma.user.findUnique({ where: { email } });
  },

  create: (data: CreateUserDto): Promise<User> => {
    return prisma.user.create({ data });
  },

  deactivate: (id: number): Promise<User> => {
    return prisma.user.update({
      where: { id },
      data:  { isActive: false },
    });
  },
};
```

### `src/users/user.service.ts`
```typescript
// Lógica de negocio. Orquesta el repositorio y lanza errores HTTP si algo falla.

import { User } from '@prisma/client';
import { userRepository } from './user.repository';
import { CreateUserInput } from './user.schema';

export const userService = {
  getAll: (): Promise<User[]> => {
    return userRepository.findAll();
  },

  getById: async (id: number): Promise<User> => {
    const user = await userRepository.findById(id);
    if (!user) {
      throw Object.assign(new Error('Usuario no encontrado'), { statusCode: 404 });
    }
    return user;
  },

  create: async (data: CreateUserInput): Promise<User> => {
    const existing = await userRepository.findByEmail(data.email);
    if (existing) {
      throw Object.assign(new Error('El email ya está registrado'), { statusCode: 400 });
    }
    return userRepository.create(data);
  },

  deactivate: async (id: number): Promise<User> => {
    await userService.getById(id);  // Lanza 404 si no existe
    return userRepository.deactivate(id);
  },
};
```

### `src/users/user.router.ts`
```typescript
// Endpoints HTTP del dominio User.
// Express 5: los async handlers propagan errores automáticamente — no se necesita try/catch.

import { Router, Request, Response } from 'express';
import { userService } from './user.service';
import { createUserSchema } from './user.schema';

export const userRouter = Router();

/**
 * @swagger
 * /api/v1/users:
 *   get:
 *     summary: Listar todos los usuarios
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de usuarios
 */
userRouter.get('/', async (_req: Request, res: Response) => {
  const users = await userService.getAll();
  res.json(users);
});

/**
 * @swagger
 * /api/v1/users/{id}:
 *   get:
 *     summary: Obtener un usuario por ID
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Usuario encontrado
 *       404:
 *         description: Usuario no encontrado
 */
userRouter.get('/:id', async (req: Request, res: Response) => {
  const user = await userService.getById(Number(req.params.id));
  res.json(user);
});

/**
 * @swagger
 * /api/v1/users:
 *   post:
 *     summary: Crear un nuevo usuario
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email]
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *     responses:
 *       201:
 *         description: Usuario creado
 *       400:
 *         description: Datos inválidos o email duplicado
 */
userRouter.post('/', async (req: Request, res: Response) => {
  const parsed = createUserSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ errors: parsed.error.flatten().fieldErrors });
    return;
  }
  const user = await userService.create(parsed.data);
  res.status(201).json(user);
});

/**
 * @swagger
 * /api/v1/users/{id}/deactivate:
 *   post:
 *     summary: Desactivar un usuario
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Usuario desactivado
 *       404:
 *         description: Usuario no encontrado
 */
userRouter.post('/:id/deactivate', async (req: Request, res: Response) => {
  const user = await userService.deactivate(Number(req.params.id));
  res.json(user);
});
```

> **¿Por qué no hay `try/catch` en los routers?**  
> Express 5 captura automáticamente los errores de promesas rechazadas en handlers `async` y los pasa al error handler. En Express 4 era necesario envolver todo en `try/catch` con `next(err)`.

---

## Configurar y ejecutar Prisma

```bash
# Crear la primera migración (lee schema.prisma y genera el SQL)
npx prisma migrate dev --name create_users_table

# Generar el cliente con los tipos actualizados
npx prisma generate
```

> ⚠️ Asegúrate de que la base de datos exista en PostgreSQL antes de migrar:
> ```sql
> CREATE DATABASE express_db;
> ```

---

## Verificación Final

```bash
npm run dev
```

- `http://localhost:3000/api/docs` → Swagger UI carga correctamente ✅
- `http://localhost:3000/api/v1/users` → `[]` (lista vacía) ✅

---

## Endpoints disponibles tras el scaffolding

| Método | URL | Acción | Auth |
|--------|-----|--------|------|
| GET | `/api/v1/users` | Listar usuarios | JWT |
| POST | `/api/v1/users` | Crear usuario | JWT |
| GET | `/api/v1/users/:id` | Ver usuario | JWT |
| POST | `/api/v1/users/:id/deactivate` | Desactivar usuario | JWT |
| GET | `/api/docs` | Swagger UI interactivo | No |

> Cuando el proyecto crezca y necesite una `v2`, basta con agregar `app.use('/api/v2/users', userRouterV2)` en `app.ts` sin romper los clientes que usan `v1`.

---

## Errores frecuentes y soluciones

| Error | Causa | Solución |
|-------|-------|----------|
| `❌ Variables de entorno inválidas` al arrancar | Variable faltante o malformada en `.env` | Verificar que todas las variables del `.env.example` estén en `.env` |
| `Can't reach database server` | BD no creada o `DATABASE_URL` incorrecta | Crear la BD con `CREATE DATABASE express_db;` y verificar `.env` |
| `Prisma Client is not generated` | Cliente desactualizado | Ejecutar `npx prisma generate` |
| `P1001: Can't reach database` | PostgreSQL no está corriendo | Iniciar el servicio de PostgreSQL |
| `The datasource property url is no longer supported` | Prisma 7 — la URL ya no va en `schema.prisma` | Crear `prisma.config.ts` en la raíz con `datasource.url` |
| `PrismaConfigEnvError: Missing required env variable` | `DATABASE_URL` no está definida en `.env` | Verificar que `.env` existe y tiene `DATABASE_URL` |
| `ERROR: permiso denegado al esquema public` | El usuario de BD no tiene permisos sobre el esquema `public` | Ejecutar `GRANT ALL ON SCHEMA public TO <usuario>;` como superusuario en psql |
| `PrismaClientInitializationError: needs to be constructed with valid options` | Prisma 7 — en runtime el cliente necesita el adaptador explícito | Instalar `@prisma/adapter-pg` y pasar `new PrismaPg(...)` al constructor |

---

*DSD-2303 · Desarrollo de Servicios Web · Instituto Tecnológico de Oaxaca*
