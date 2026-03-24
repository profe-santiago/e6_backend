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