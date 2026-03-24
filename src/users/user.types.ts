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