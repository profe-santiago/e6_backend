"use strict";
// Esquemas Zod para validar el body de los requests.
// Zod valida en runtime; TypeScript infiere los tipos en tiempo de compilación.
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUserSchema = void 0;
const zod_1 = require("zod");
exports.createUserSchema = zod_1.z.object({
    name: zod_1.z.string().min(1, 'El nombre es requerido').max(100),
    email: zod_1.z.string().email('Email inválido'),
});
