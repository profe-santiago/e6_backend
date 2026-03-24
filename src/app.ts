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