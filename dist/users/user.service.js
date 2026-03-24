"use strict";
// Lógica de negocio. Orquesta el repositorio y lanza errores HTTP si algo falla.
Object.defineProperty(exports, "__esModule", { value: true });
exports.userService = void 0;
const user_repository_1 = require("./user.repository");
exports.userService = {
    getAll: () => {
        return user_repository_1.userRepository.findAll();
    },
    getById: async (id) => {
        const user = await user_repository_1.userRepository.findById(id);
        if (!user) {
            throw Object.assign(new Error('Usuario no encontrado'), { statusCode: 404 });
        }
        return user;
    },
    create: async (data) => {
        const existing = await user_repository_1.userRepository.findByEmail(data.email);
        if (existing) {
            throw Object.assign(new Error('El email ya está registrado'), { statusCode: 400 });
        }
        return user_repository_1.userRepository.create(data);
    },
    deactivate: async (id) => {
        await exports.userService.getById(id); // Lanza 404 si no existe
        return user_repository_1.userRepository.deactivate(id);
    },
};
