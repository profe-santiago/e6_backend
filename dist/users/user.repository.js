"use strict";
// Acceso a datos. Abstrae Prisma del resto de la aplicación.
// Solo esta capa conoce @prisma/client.
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRepository = void 0;
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const adapter = new adapter_pg_1.PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new client_1.PrismaClient({ adapter });
exports.userRepository = {
    findAll: () => {
        return prisma.user.findMany({ orderBy: { createdAt: 'desc' } });
    },
    findById: (id) => {
        return prisma.user.findUnique({ where: { id } });
    },
    findByEmail: (email) => {
        return prisma.user.findUnique({ where: { email } });
    },
    create: (data) => {
        return prisma.user.create({ data });
    },
    deactivate: (id) => {
        return prisma.user.update({
            where: { id },
            data: { isActive: false },
        });
    },
};
