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