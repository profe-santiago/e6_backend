// Esquemas Zod para validar el body de los requests.
// Zod valida en runtime; TypeScript infiere los tipos en tiempo de compilación.

import { z } from 'zod';

export const createUserSchema = z.object({
  name:  z.string().min(1, 'El nombre es requerido').max(100),
  email: z.string().email('Email inválido'),
});

// Tipo inferido automáticamente desde el schema
export type CreateUserInput = z.infer<typeof createUserSchema>;