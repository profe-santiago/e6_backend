"use strict";
// Endpoints HTTP del dominio User.
// Express 5: los async handlers propagan errores automáticamente — no se necesita try/catch.
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRouter = void 0;
const express_1 = require("express");
const user_service_1 = require("./user.service");
const user_schema_1 = require("./user.schema");
exports.userRouter = (0, express_1.Router)();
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
exports.userRouter.get('/', async (_req, res) => {
    const users = await user_service_1.userService.getAll();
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
exports.userRouter.get('/:id', async (req, res) => {
    const user = await user_service_1.userService.getById(Number(req.params.id));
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
exports.userRouter.post('/', async (req, res) => {
    const parsed = user_schema_1.createUserSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({ errors: parsed.error.flatten().fieldErrors });
        return;
    }
    const user = await user_service_1.userService.create(parsed.data);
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
exports.userRouter.post('/:id/deactivate', async (req, res) => {
    const user = await user_service_1.userService.deactivate(Number(req.params.id));
    res.json(user);
});
