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